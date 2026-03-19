# Course Enrollment System

A full stack web application built with Java 21 + Spring Boot (backend) and React + Vite (frontend).

---

## Prerequisites

- Java 21
- Maven
- MySQL
- Node.js 18+
- VS Code with Spring Boot Extension Pack

---

## Database Setup

Open MySQL and run:

```sql
CREATE DATABASE course_enrollment_db;
```

Then open `backend/src/main/resources/application.properties` and update:

```properties
spring.datasource.username=root
spring.datasource.password=yourpassword
```

---

## Run the Backend

```bash
cd backend
./mvnw spring-boot:run
```

Backend starts at: http://localhost:8080

Spring Boot will auto-create all tables (users, courses, enrollments) on first run.

---

## Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend starts at: http://localhost:5173

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new student |
| POST | /api/auth/login | Login and get JWT token |
| GET | /api/courses | Get all courses |
| GET | /api/courses/{id} | Get course by ID |
| GET | /api/courses/{id}/students | Get enrolled students |
| POST | /api/enrollments | Enroll in a course |
| GET | /api/enrollments/my | Get my enrolled courses |
| DELETE | /api/enrollments/{id} | Unenroll from a course |

---

## Team

| Name | Role |
|------|------|
| Arjun | Backend Dev 1 — Auth, Entities, JWT |
| Priya | Backend Dev 2 — Course & Enrollment APIs |
| Keerthi | Frontend Dev 1 — Setup, Auth Pages |
| Ravi | Frontend Dev 2 — Course UI Pages |
