# EduPlat - Education Platform

A full-stack education platform where students can browse courses, take mock tests and interviews, and track progress. Tutors manage courses and tutoring videos. Admins manage students and tutors.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js (Vite), React Router, Axios |
| Backend | Spring Boot 3.2, Spring Security, JWT |
| Database | MySQL |

## Features

### Student
- Register and login
- Home page with navigation
- Browse and enroll in courses
- Mock tests and mock interviews
- Dashboard with enrolled courses, completed courses, and course status/progress

### Tutor
- Create, update, and delete courses
- Add, update, and delete tutoring videos (YouTube embed URLs)

### Admin
- View all students and tutors
- Add new students/tutors
- Delete students and tutors

## Prerequisites

- Java 21+
- Node.js 18+
- Maven 3.8+
- MySQL 8+

## Database Setup

1. Install and start MySQL
2. Update credentials in `backend/src/main/resources/application.properties` if needed:

```properties
spring.datasource.username=root
spring.datasource.password=root
```

The database `eduplat` is created automatically on first run.

## Running the Backend

```bash
cd backend
# Windows
.\mvnw.cmd spring-boot:run

# Linux/macOS
./mvnw spring-boot:run
```

If Maven is installed globally, you can use `mvn spring-boot:run` instead.

Backend runs at **http://localhost:8080**

## Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:5173**

## Demo Accounts

Seeded on first startup (password: `password123`):

| Role | Email |
|------|-------|
| Admin | admin@eduplat.com |
| Tutor | tutor@eduplat.com |
| Student | student@eduplat.com |

## API Endpoints

### Auth (public)
- `POST /api/auth/register` - Register (Student or Tutor)
- `POST /api/auth/login` - Login

### Courses
- `GET /api/courses` - List all courses (public)
- `GET /api/courses/my` - Tutor's courses
- `POST /api/courses` - Create course (Tutor)
- `PUT /api/courses/{id}` - Update course (Tutor)
- `DELETE /api/courses/{id}` - Delete course (Tutor)

### Videos
- `GET /api/videos/course/{courseId}` - List videos for a course
- `POST /api/videos` - Add video (Tutor)
- `PUT /api/videos/{id}` - Update video (Tutor)
- `DELETE /api/videos/{id}` - Delete video (Tutor)

### Enrollments (Student)
- `GET /api/enrollments` - My enrollments
- `GET /api/enrollments/dashboard` - Dashboard stats
- `POST /api/enrollments/course/{courseId}` - Enroll
- `PATCH /api/enrollments/{id}/progress` - Update progress

### Admin
- `GET /api/admin/students` - List students
- `GET /api/admin/tutors` - List tutors
- `POST /api/admin/users` - Create user
- `DELETE /api/admin/users/{id}` - Delete user

### Mock Tests & Interviews (public read)
- `GET /api/mock-tests`
- `GET /api/mock-interviews`

## Project Structure

```
EduPlat/
├── backend/          # Spring Boot API
│   └── src/main/java/com/eduplat/
│       ├── controller/
│       ├── service/
│       ├── model/
│       ├── repository/
│       ├── security/
│       └── config/
└── frontend/         # React app
    └── src/
        ├── components/
        ├── context/
        ├── pages/
        │   ├── student/
        │   ├── tutor/
        │   └── admin/
        └── services/
```
