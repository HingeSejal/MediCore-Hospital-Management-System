# MediCore - Hospital Management System

A full-stack, enterprise-grade Hospital Management System built with **Spring Boot 3 (Data JPA + Spring Security 6 + JJWT + OAuth2)** on the backend and **React 18 + Vite + Tailwind CSS** on the frontend, implementing pixel-perfect medical dashboards and clinical scheduling workflows.

---

## 🏗️ Project Architecture

```text
Medicore/
├── backend/                              # Spring Boot 3.3.5 / Java 17 REST API
│   ├── src/main/java/com/codingshuttle/youtube/hospitalManagement/
│   │   ├── config/                       # ModelMapper, PasswordEncoder, AuthManager
│   │   ├── controller/                   # Auth, Public, Patients, Doctors, Admin
│   │   ├── dto/                          # DTO request & response contracts
│   │   ├── entity/                       # User, Doctor, Patient, Appointment, Dept, Insurance
│   │   ├── error/                        # GlobalExceptionHandler, ApiError
│   │   ├── repository/                   # Spring Data JPA Repositories
│   │   ├── security/                     # WebSecurityConfig (CORS), JWT Filter, AuthUtil
│   │   └── service/                      # Clinical and user business logic
│   └── src/main/resources/
│       ├── application.properties        # Server port (8080), context-path (/api/v1), H2/PostgreSQL
│       └── application.yml               # OAuth2 providers (Google, GitHub)
│
├── frontend/                             # React + Vite + Tailwind CSS SPA
│   ├── src/
│   │   ├── api/                          # REST API Client & Service bindings (Doctors, Appointments)
│   │   ├── components/
│   │   │   ├── DashboardView.jsx         # Executive Medical Dashboard (KPI cards, charts, activity)
│   │   │   ├── WeeklyScheduleView.jsx    # Doctor Timetable (7 AM - 2 PM, live status indicator)
│   │   │   ├── CalendarGridView.jsx      # Tablet/Desktop Appointments Grid (pastel cards)
│   │   │   ├── Sidebar.jsx               # Dark Executive & Clean Slate sidebars
│   │   │   ├── Header.jsx                # Search with ⌘K, Notifications, Export CSV
│   │   │   └── NewAppointmentModal.jsx   # Live Booking Modal (connected to Spring Boot API)
│   │   └── data/mockData.js              # High-fidelity clinical sample data
│   └── index.html
│
└── docs/                                 # Architectural analysis, changelog, API specifications
    ├── API_INTEGRATION.md
    ├── CHANGELOG_AND_ENHANCEMENTS.md
    ├── PROJECT_ANALYSIS.md
    └── PROJECT_PROGRESS.md
```

---

## 🚀 Quick Start Guide

### 1. Start the Backend API (Port 8080)
The backend runs on Java 17 and Spring Boot 3.3.5 with an in-memory H2 database (with PostgreSQL compatibility mode) enabled by default for instant zero-configuration local development.

```powershell
cd backend
mvn spring-boot:run
```
* **Base URL:** `http://localhost:8080/api/v1`
* **H2 Console:** `http://localhost:8080/api/v1/h2-console` (JDBC URL: `jdbc:h2:mem:hospitalDB`)
* **Default Admin Account:** `admin@medicore.com` / `Admin@123`
* **Default Patient Account:** `patient@medicore.com` / `Patient@123`

### 2. Start the Frontend UI (Port 5173)

```powershell
cd frontend
npm run dev
```
* Open your browser at: `http://localhost:5173`

---

## 📡 REST API Overview

| Method | Endpoint | Description | Role / Access |
|---|---|---|---|
| `POST` | `/api/v1/auth/signup` | Register a new user | Public |
| `POST` | `/api/v1/auth/login` | Authenticate and obtain JWT token | Public |
| `GET` | `/api/v1/public/doctors` | List all doctors in hospital | Public |
| `POST` | `/api/v1/patients/appointments` | Book clinical appointment | `PATIENT`, `ADMIN` |
| `GET` | `/api/v1/patients/profile` | Authenticated patient profile | Authenticated |
| `GET` | `/api/v1/patients/appointments` | My booked appointments | `PATIENT` |
| `GET` | `/api/v1/doctors/appointments` | Appointments for logged-in doctor | `DOCTOR`, `ADMIN` |
| `GET` | `/api/v1/admin/patients` | Paginated patient directory | `ADMIN` |
| `POST` | `/api/v1/admin/onBoardNewDoctor` | Promote user to doctor profile | `ADMIN` |

---

## 🛡️ Security Features
* **CORS Enabled**: Configured in `WebSecurityConfig` allowing origins `http://localhost:5173` and `http://localhost:3000`.
* **Stateful Secret Protection**: Parameterized JWT and OAuth2 secrets via environment variables (`JWT_SECRET_KEY`, `GOOGLE_CLIENT_ID`, etc.).
* **Role & Permission Mapping**: Granular RBAC enforcing endpoint security.
