from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    register_user,
    get_current_user,
    TaskViewSet,
    admin_only_stats,
    CustomTokenObtainPairView
)
from rest_framework_simplejwt.views import TokenRefreshView

router = DefaultRouter()
router.register(r'tasks', TaskViewSet, basename='task')

urlpatterns = [
    # Authentication
    path('auth/register/', register_user, name='register'),
    path('auth/login/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/me/', get_current_user, name='current_user'),

    # Admin
    path('admin/stats/', admin_only_stats, name='admin_stats'),

    # Task routes
    path('', include(router.urls)),
]
