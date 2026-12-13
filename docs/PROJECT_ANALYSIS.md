# Project Analysis: MediCore Hospital Management System

## 1. Existing Repository Overview
- **Repository URL**: `https://github.com/HingeSejal/MediCore-Hospital-Management-System`
- **Local Workspace**: `c:\Users\sejal\OneDrive\Documents\projects\Medicore`
- **Current Git Branch**: `main`
- **Initial Working-Tree State**: The remote GitHub repository was initialized as an empty repository with 0 commits and no files or branches.
- **Git Status**: Successfully connected and tracked to `origin/main`. Initialized project baseline with a secure `.gitignore`.

---

## 2. Reference Backend Analysis
- **Reference Repository**: `https://github.com/Anuj-Kumar-Sharma/spring-boot-data-jpa-hospital-management-system/tree/master/src/main`
- **Primary Purpose**: Demonstrates a Spring Boot Data JPA Hospital Management System with Spring Security 6, JWT, and OAuth2.

### Technology Stack & Versions in Reference
- **Language**: Java (`<java.version>21</java.version>` specified in reference `pom.xml`; local environment runs Java 17 LTS `17.0.12`).
- **Framework**: Spring Boot (`3.5.3` listed in reference parent POM, which is an invalid non-existent version on Maven Central; standard production versions are Spring Boot 3.3.x or 3.4.x).
- **Persistence**: Spring Data JPA with Hibernate.
- **Database**: PostgreSQL (`jdbc:postgresql://localhost:5432/hospitalDB`).
- **Security**: Spring Security 6, OAuth2 Client, JJWT (io.jsonwebtoken 0.12.6).
- **Utility / Mapping**: ModelMapper 3.2.0, Project Lombok.
- **Base Context Path**: `server.servlet.context-path=/api/v1`.

### Backend Package Organization
```text
com.codingshuttle.youtube.hospitalManagement
├── config
│   └── AppConfig.java                 # ModelMapper, PasswordEncoder, AuthenticationManager
├── controller
│   ├── AdminController.java           # Admin patient listing and doctor onboarding
│   ├── AuthController.java            # Login and signup endpoints
│   ├── DoctorController.java          # Doctor appointments listing
│   ├── HospitalController.java        # Public doctor catalog
│   └── PatientController.java         # Patient appointment booking and profile
├── dto
│   ├── AppointmentResponseDto.java
│   ├── BloodGroupCountResponseEntity.java
│   ├── CreateAppointmentRequestDto.java
│   ├── DoctorResponseDto.java
│   ├── LoginRequestDto.java
│   ├── LoginResponseDto.java
│   ├── OnboardDoctorRequestDto.java
│   ├── PatientResponseDto.java
│   ├── SignUpRequestDto.java
│   └── SignupResponseDto.java
├── entity
│   ├── Appointment.java
│   ├── Department.java
│   ├── Doctor.java
│   ├── Insurance.java
│   ├── Patient.java
│   ├── User.java
│   └── type
│       ├── AuthProviderType.java      # GOOGLE, GITHUB, FACEBOOK, TWITTER, EMAIL
│       ├── BloodGroupType.java         # A_POSITIVE, B_POSITIVE, etc.
│       ├── PermissionType.java         # PATIENT_READ, APPOINTMENT_WRITE, etc.
│       └── RoleType.java               # ADMIN, DOCTOR, PATIENT
├── error
│   ├── ApiError.java
│   └── GlobalExceptionHandler.java
├── repository
│   ├── AppointmentRepository.java
│   ├── DepartmentRepository.java
│   ├── DoctorRepository.java
│   ├── InsuranceRepository.java
│   ├── PatientRepository.java
│   └── UserRepository.java
├── security
│   ├── AuthService.java
│   ├── AuthUtil.java                  # JWT generation/parsing & OAuth helper
│   ├── CustomUserDetailsService.java
│   ├── JwtAuthFilter.java             # Bearer token interceptor
│   ├── OAuth2SuccessHandler.java
│   ├── RolePermissionMapping.java
│   └── WebSecurityConfig.java         # SecurityFilterChain configuration
└── service
    ├── AppointmentService.java
    ├── DoctorService.java
    ├── InsuranceService.java
    └── PatientService.java
```

---

## 3. Verified Backend APIs in Reference Implementation

| HTTP Method | Full Endpoint Path | Controller | Description | Access / Role Required |
|---|---|---|---|---|
| `POST` | `/api/v1/auth/signup` | `AuthController` | User registration (creates `User` and `Patient`) | Public |
| `POST` | `/api/v1/auth/login` | `AuthController` | User authentication returning JWT & `userId` | Public |
| `GET` | `/api/v1/public/doctors` | `HospitalController` | List all doctors in hospital | Public |
| `POST` | `/api/v1/patients/appointments` | `PatientController` | Book a new appointment | `ROLE_PATIENT` (via `@Secured`) |
| `GET` | `/api/v1/patients/profile` | `PatientController` | Fetch patient profile (currently hardcoded ID 4) | Authenticated |
| `GET` | `/api/v1/doctors/appointments` | `DoctorController` | Fetch logged-in doctor's appointments | `ROLE_DOCTOR` or `ROLE_ADMIN` |
| `GET` | `/api/v1/admin/patients` | `AdminController` | Paginated patient list (`page`, `size`) | `ROLE_ADMIN` |
| `POST` | `/api/v1/admin/onBoardNewDoctor` | `AdminController` | Promote existing user to doctor | `ROLE_ADMIN` |

---

## 4. Architecture and Data Flow

```text
React SPA (Vite + React Router + Axios)
                │
                │ HTTP Requests with Bearer JWT Header
                ▼
        Spring Boot Web MVC (Context Path: /api/v1)
                │
                ├── JwtAuthFilter (validates JWT, loads User into SecurityContext)
                ├── WebSecurityConfig (CORS, Role/Permission authorization)
                │
                ▼
           Controllers (AdminController, AuthController, DoctorController, etc.)
                │
                ▼
          Service Layer (AppointmentService, DoctorService, PatientService, AuthService)
                │
                ▼
         Data Access (Spring Data JPA Repositories)
                │
                ▼
      Relational Database (PostgreSQL / Local dev profile)
```

---

## 5. Differences Between User's Repository & Reference Repository
1. **Repository State**:
   - The user's target repository (`HingeSejal/MediCore-Hospital-Management-System`) was completely empty prior to this integration.
   - The reference repository is a standalone educational backend with no frontend and several unparameterized settings.
2. **Project Structure**:
   - Target repository will follow a clean multi-module structure:
     - `backend/`: Spring Boot application adapted from the reference with stability and security enhancements.
     - `frontend/`: React + Vite application adhering to backend REST endpoints.
     - `docs/`: Dedicated documentation suite.

---

## 6. Issues and Gaps Discovered in Reference Implementation

### Security Defects
1. **Committed OAuth Credentials**: Reference `src/main/resources/application.yml` contained hardcoded Google, GitHub, and Twitter client secrets. These must be replaced with environment variable placeholders (`${GOOGLE_CLIENT_ID:}` etc.) to protect secrets.
2. **Hardcoded JWT Secret**: Reference `application.properties` hardcoded `jwt.secretKey`. This should default gracefully for local development or read from `${JWT_SECRET_KEY:...}` without committing sensitive production keys.
3. **Missing CORS Configuration**: `WebSecurityConfig` does not configure CORS. Browser calls from the React dev server (`http://localhost:5173`) will fail due to Same-Origin Policy (SOP). CORS must be explicitly enabled for `http://localhost:5173` and allowed headers/methods.

### Functional & Code Quality Gaps
1. **Hardcoded Patient Profile**: In `PatientController.getPatientProfile()`, line 28 hardcodes `Long patientId = 4L;` and the method is declared `private` instead of `public`. It must dynamically extract the authenticated patient's identity.
2. **No Overlapping Appointment Protection**: `AppointmentService.createNewAppointment` saves appointments without verifying if the requested doctor or patient is already occupied at `appointmentTime`.
3. **Missing Patient Appointment List Endpoint**: Patients have no endpoint to view their own booked appointments. Only doctors have `GET /doctors/appointments`.
4. **Missing Cancellation Endpoint**: No endpoint exists to delete or cancel an appointment (`DELETE /appointments/{id}`).
5. **No Controller for Insurance**: `InsuranceService` implements insurance association methods, but no REST controller exposes them.

### Compatibility & Build Issues
1. **Java & Spring Boot Version Mismatch**:
   - Reference `pom.xml` configured `<java.version>21</java.version>` and parent `3.5.3` (which does not exist).
   - Local system runs Java 17 LTS (`17.0.12`) with Maven 3.9.16.
   - Aligning to Spring Boot 3.3.5 / 3.4.0 with Java 17 ensures full compatibility with the local development environment.
2. **PostgreSQL Dependency for Builds**:
   - Reference `application.properties` sets `spring.jpa.hibernate.ddl-auto=create` and requires PostgreSQL at `localhost:5432`.
   - Adding an H2 fallback profile ensures compilation, unit testing, and isolated execution without requiring a live external PostgreSQL instance.
