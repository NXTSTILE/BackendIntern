from rest_framework import status, viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.shortcuts import get_object_or_404

from .models import User, Task
from .serializers import (
    UserSerializer,
    UserRegistrationSerializer,
    TaskSerializer
)


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['role'] = user.role
        token['username'] = user.username
        return token


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    """User registration endpoint"""
    if request.method == 'POST':
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = CustomTokenObtainPairSerializer.get_token(user)
            return Response({
                'user': UserSerializer(user).data,
                'tokens': {
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                }
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_current_user(request):
    """Get current authenticated user"""
    serializer = UserSerializer(request.user)
    return Response(serializer.data)


class TaskViewSet(viewsets.ModelViewSet):
    """
    CRUD API for Tasks
    - List: GET /api/v1/tasks/
    - Create: POST /api/v1/tasks/
    - Retrieve: GET /api/v1/tasks/{id}/
    - Update: PUT/PATCH /api/v1/tasks/{id}/
    - Delete: DELETE /api/v1/tasks/{id}/
    """
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        """Filter tasks by current user, admins see all"""
        user = self.request.user
        if user.role == 'admin':
            return Task.objects.all()
        return Task.objects.filter(user=user)

    def perform_create(self, serializer):
        """Create task for current user"""
        serializer.save(user=self.request.user)

    @action(detail=False, methods=['get'])
    def my_tasks(self, request):
        """Get current user's tasks"""
        tasks = Task.objects.filter(user=request.user)
        serializer = self.get_serializer(tasks, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def by_status(self, request):
        """Filter tasks by status"""
        status_filter = request.query_params.get('status')
        if not status_filter:
            return Response(
                {'error': 'status parameter is required'},
                status=status.HTTP_400_BAD_REQUEST
            )

        tasks = self.get_queryset().filter(status=status_filter)
        serializer = self.get_serializer(tasks, many=True)
        return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_only_stats(request):
    """Admin-only endpoint: Get system statistics"""
    if request.user.role != 'admin':
        return Response(
            {'error': 'Only admins can access this resource'},
            status=status.HTTP_403_FORBIDDEN
        )

    stats = {
        'total_users': User.objects.count(),
        'total_tasks': Task.objects.count(),
        'completed_tasks': Task.objects.filter(status='completed').count(),
        'pending_tasks': Task.objects.filter(status='pending').count(),
    }
    return Response(stats)
