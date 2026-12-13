# API Integration Inventory: MediCore Hospital Management System

This document catalogs all verified REST API endpoints from the backend implementation, their specifications, authentication requirements, and current React frontend integration status.

**Base URL**: `http://localhost:8080/api/v1`

---

## 1. Authentication Endpoints (`/api/v1/auth`)

### 1.1 User Sign Up
- **Method**: `POST`
- **URL**: `/api/v1/auth/signup`
- **Auth Required**: None (Public)
- **Request Body**:
  ```json
  {
    "username": "user@example.com",
    "password": "StrongPassword123",
    "name": "Jane Doe",
    "roles": ["PATIENT"]
  }
  ```
- **Response**: `200 OK`
  ```json
  {
    "id": 1,
    "username": "user@example.com"
  }
  ```
- **Frontend Feature**: Registration Page (Patient registration form)
- **Integration Status**: Ready for Phase 3/4 integration

### 1.2 User Login
- **Method**: `POST`
- **URL**: `/api/v1/auth/login`
- **Auth Required**: None (Public)
- **Request Body**:
  ```json
  {
    "username": "user@example.com",
    "password": "StrongPassword123"
  }
  ```
- **Response**: `200 OK`
  ```json
  {
    "jwt": "eyJhbGciOi...",
    "userId": 1
  }
  ```
- **Frontend Feature**: Login Page & Global Authentication Context (stores JWT in secure memory/storage and sets Axios Bearer header)
- **Integration Status**: Ready for Phase 3/4 integration

---

## 2. Public Endpoints (`/api/v1/public`)

### 2.1 Get All Doctors
- **Method**: `GET`
- **URL**: `/api/v1/public/doctors`
- **Auth Required**: None (Public)
- **Response**: `200 OK`
  ```json
  [
    {
      "id": 1,
      "name": "Dr. Rakesh Mehta",
      "specialization": "Cardiology",
      "email": "rakesh.mehta@example.com"
    }
  ]
  ```
- **Frontend Feature**: Doctor Directory / Appointment booking dropdown
- **Integration Status**: Ready for Phase 3/4 integration

---

## 3. Patient Endpoints (`/api/v1/patients`)

### 3.1 Book New Appointment
- **Method**: `POST`
- **URL**: `/api/v1/patients/appointments`
- **Auth Required**: `Bearer <token>` (Role: `PATIENT`)
- **Request Body**:
  ```json
  {
    "doctorId": 1,
    "patientId": 1,
    "appointmentTime": "2026-11-01T10:30:00",
    "reason": "Routine Consultation"
  }
  ```
- **Response**: `201 CREATED`
  ```json
  {
    "id": 10,
    "appointmentTime": "2026-11-01T10:30:00",
    "reason": "Routine Consultation",
    "doctor": {
      "id": 1,
      "name": "Dr. Rakesh Mehta",
      "specialization": "Cardiology",
      "email": "rakesh.mehta@example.com"
    }
  }
  ```
- **Frontend Feature**: Book Appointment Modal / Form
- **Integration Status**: Ready for Phase 3/4 integration

### 3.2 Get Patient Profile
- **Method**: `GET`
- **URL**: `/api/v1/patients/profile`
- **Auth Required**: `Bearer <token>`
- **Response**: `200 OK`
  ```json
  {
    "id": 1,
    "name": "Aarav Sharma",
    "gender": "MALE",
    "birthDate": "1990-05-10",
    "bloodGroup": "O_POSITIVE"
  }
  ```
- **Frontend Feature**: Patient Dashboard Header & Profile Page
- **Backend Note**: Reference implementation currently has hardcoded ID `4L` and `private` method visibility; scheduled for cleanup in Phase 2.
- **Integration Status**: Pending Phase 2 backend fix

---

## 4. Doctor Endpoints (`/api/v1/doctors`)

### 4.1 Get All Appointments of Logged-In Doctor
- **Method**: `GET`
- **URL**: `/api/v1/doctors/appointments`
- **Auth Required**: `Bearer <token>` (Role: `DOCTOR` or `ADMIN`)
- **Response**: `200 OK`
  ```json
  [
    {
      "id": 1,
      "appointmentTime": "2026-11-01T10:30:00",
      "reason": "General Checkup",
      "doctor": {
        "id": 1,
        "name": "Dr. Rakesh Mehta",
        "specialization": "Cardiology",
        "email": "rakesh.mehta@example.com"
      }
    }
  ]
  ```
- **Frontend Feature**: Doctor Dashboard & Schedule Calendar
- **Integration Status**: Ready for Phase 3/4 integration

---

## 5. Admin Endpoints (`/api/v1/admin`)

### 5.1 Get All Patients (Paginated)
- **Method**: `GET`
- **URL**: `/api/v1/admin/patients?page=0&size=10`
- **Auth Required**: `Bearer <token>` (Role: `ADMIN`)
- **Query Params**:
  - `page`: zero-indexed page number (default: 0)
  - `size`: page size (default: 10)
- **Response**: `200 OK`
  ```json
  [
    {
      "id": 1,
      "name": "Aarav Sharma",
      "gender": "MALE",
      "birthDate": "1990-05-10",
      "bloodGroup": "O_POSITIVE"
    }
  ]
  ```
- **Frontend Feature**: Admin Patient Management Table
- **Integration Status**: Ready for Phase 3/4 integration

### 5.2 Onboard New Doctor
- **Method**: `POST`
- **URL**: `/api/v1/admin/onBoardNewDoctor`
- **Auth Required**: `Bearer <token>` (Role: `ADMIN`)
- **Request Body**:
  ```json
  {
    "userId": 2,
    "name": "Dr. Sneha Kapoor",
    "specialization": "Dermatology"
  }
  ```
- **Response**: `201 CREATED`
  ```json
  {
    "id": 2,
    "name": "Dr. Sneha Kapoor",
    "specialization": "Dermatology",
    "email": null
  }
  ```
- **Frontend Feature**: Admin Doctor Onboarding Form
- **Integration Status**: Ready for Phase 3/4 integration

---

## 6. Missing Endpoints & Identified Gaps for Future Enhancement

1. **Patient Appointments View**:
   - `GET /api/v1/patients/appointments` does not exist in reference. Currently patients cannot view their historical or upcoming appointments.
2. **Appointment Status / Cancellation**:
   - No `DELETE /api/v1/appointments/{id}` or `PUT /api/v1/appointments/{id}/cancel` endpoint exists.
3. **Doctor Reassignment**:
   - Method `reAssignAppointmentToAnotherDoctor` exists in `AppointmentService`, but lacks a controller endpoint.
4. **CORS Support**:
   - Missing from `WebSecurityConfig`; must allow origin `http://localhost:5173`.
