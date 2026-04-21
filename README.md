# Task Management API - Internship Assignment

A scalable REST API with JWT authentication, role-based access control, and a React frontend for task management.

## 📋 Features

### Backend (Django REST Framework)
- ✅ **User Authentication**: Registration & login with JWT tokens
- ✅ **Role-Based Access Control**: Admin and User roles with endpoint authorization
- ✅ **CRUD APIs**: Full CRUD operations for tasks
- ✅ **API Versioning**: API routes prefixed with `/api/v1/`
- ✅ **Input Validation**: Server-side validation with helpful error messages
- ✅ **API Documentation**: Swagger/OpenAPI docs at `/api/docs/`
- ✅ **Security**: Password hashing, CORS support, JWT token refresh

### Frontend (React)
- ✅ **User Registration & Login**: Complete authentication flow
- ✅ **Protected Dashboard**: JWT-protected task management interface
- ✅ **Task CRUD**: Create, read, update, delete tasks
- ✅ **Task Filtering**: Filter tasks by status (pending, in-progress, completed)
- ✅ **Responsive Design**: Mobile-friendly UI
- ✅ **Admin Panel**: Dashboard showing system statistics (admin only)

### Security & Scalability
- ✅ **JWT Token Handling**: Access & refresh tokens with automatic refresh
- ✅ **Input Sanitization**: Validation on both frontend and backend
- ✅ **CORS Configuration**: Properly configured for development
- ✅ **Scalable Structure**: Modular backend & frontend code
- ✅ **Error Handling**: Comprehensive error messages throughout

## 🚀 Quick Start

### Backend Setup

1. **Install dependencies**:
```bash
pip install -r requirements.txt
```

2. **Apply migrations**:
```bash
python manage.py migrate
```

3. **Create admin user** (optional):
```bash
python manage.py createsuperuser
```

4. **Run development server**:
```bash
python manage.py runserver
```

Backend will be available at `http://localhost:8000`

### Frontend Setup

1. **Install dependencies**:
```bash
cd frontend
npm install
```

2. **Run development server**:
```bash
npm run dev
```

Frontend will be available at `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:8000/api/v1
```

### Authentication Endpoints

#### Register User
```
POST /auth/register/
Body: {
  "username": "john_doe",
  "email": "john@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "password": "securepass123",
  "password2": "securepass123"
}
Response: {
  "user": { id, username, email, role },
  "tokens": { "access": "...", "refresh": "..." }
}
```

#### Login
```
POST /auth/login/
Body: {
  "username": "john_doe",
  "password": "securepass123"
}
Response: {
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Refresh Token
```
POST /auth/refresh/
Body: {
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
Response: {
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Get Current User
```
GET /auth/me/
Headers: Authorization: Bearer {access_token}
Response: { id, username, email, role, created_at }
```

### Task Endpoints

#### List Tasks
```
GET /tasks/
Headers: Authorization: Bearer {access_token}
Query: ?status=pending  (optional)
Response: {
  "count": 10,
  "next": "...",
  "previous": null,
  "results": [...]
}
```

#### Create Task
```
POST /tasks/
Headers: Authorization: Bearer {access_token}
Body: {
  "title": "My Task",
  "description": "Task description",
  "status": "pending",
  "priority": 1,
  "due_date": "2024-05-31"
}
```

#### Retrieve Task
```
GET /tasks/{id}/
Headers: Authorization: Bearer {access_token}
```

#### Update Task
```
PUT /tasks/{id}/
PATCH /tasks/{id}/
Headers: Authorization: Bearer {access_token}
Body: { fields to update }
```

#### Delete Task
```
DELETE /tasks/{id}/
Headers: Authorization: Bearer {access_token}
```

### Admin Endpoints

#### Get System Statistics
```
GET /admin/stats/
Headers: Authorization: Bearer {admin_access_token}
Response: {
  "total_users": 50,
  "total_tasks": 150,
  "pending_tasks": 45,
  "completed_tasks": 100
}
```

## 🔐 Security Best Practices

1. **JWT Token Storage**: Tokens are stored in `localStorage` (frontend)
2. **Password Hashing**: Django's PBKDF2 algorithm with salt
3. **CORS Protection**: Configured for specific origins
4. **Input Validation**: All inputs validated on backend
5. **Role-Based Access**: Admin-only endpoints verified on backend

## 📦 Deployment & Scalability

### Database Optimization
- Use PostgreSQL for production instead of SQLite
- Add database indexes on frequently queried fields
- Implement query caching with Redis

### Caching
- Implement Redis caching for task lists
- Cache admin statistics (update every 5 minutes)

### API Scaling
- Use Django REST Framework's throttling system
- Implement pagination (default: 10 items per page)
- Use CDN for static assets

### Docker Deployment
```bash
# Build backend Docker image
docker build -t internassign-api .

# Build frontend Docker image
cd frontend && docker build -t internassign-frontend .
```

### Load Balancing
- Deploy multiple API instances behind Nginx reverse proxy
- Use AWS ELB, Azure Load Balancer, or equivalent

## 📝 Project Structure

```
internassign/
├── api/                          # Django app
│   ├── models.py                 # User & Task models
│   ├── views.py                  # API views & viewsets
│   ├── serializers.py            # DRF serializers
│   ├── urls.py                   # API routes
│   └── admin.py                  # Admin panel config
├── internassign/                 # Project settings
│   ├── settings.py               # Django configuration
│   ├── urls.py                   # Main URL configuration
│   └── wsgi.py                   # WSGI application
├── frontend/                     # React application
│   ├── src/
│   │   ├── components/           # React components
│   │   ├── pages/                # Page components
│   │   ├── services/             # API service
│   │   ├── styles/               # CSS files
│   │   ├── App.jsx               # Main app component
│   │   └── main.jsx              # Entry point
│   ├── package.json              # Frontend dependencies
│   └── vite.config.js            # Vite configuration
├── manage.py                     # Django CLI
└── requirements.txt              # Python dependencies
```

## 🧪 Testing

### Backend
```bash
python manage.py test api
```

### Frontend
```bash
cd frontend
npm run test  # Currently no test runner configured
```

## 🔌 API Documentation (Swagger)

Visit `http://localhost:8000/api/docs/` for interactive API documentation.

## 🛠 Tech Stack

- **Backend**: Django 4.2, Django REST Framework 3.14
- **Authentication**: djangorestframework-simplejwt 5.2
- **Frontend**: React 18, React Router 6, Axios
- **Build Tool**: Vite
- **Database**: SQLite (development), PostgreSQL (production)
- **API Docs**: drf-yasg (Swagger/OpenAPI)

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Primetrade.ai Hiring Team**

---

**Submission Requirements Checklist**:
- [x] Backend REST API with authentication
- [x] User registration & login with password hashing
- [x] JWT token-based authentication
- [x] Role-based access (user vs admin)
- [x] CRUD APIs for tasks
- [x] API versioning (/api/v1/)
- [x] Error handling & validation
- [x] API documentation (Swagger)
- [x] Database schema (User, Task models)
- [x] React frontend with UI
- [x] User registration/login in frontend
- [x] Protected dashboard (JWT required)
- [x] Task CRUD UI
- [x] Error/success messages
- [x] Security: JWT handling, input validation
- [x] Scalable project structure
- [x] GitHub-ready with README

## 🚀 Next Steps

1. Push to GitHub
2. Create a `Postman Collection` (optional) for API testing
3. Deploy to production platform (Heroku, AWS, etc.)
4. Add comprehensive unit tests
