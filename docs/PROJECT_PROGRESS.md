# Project Progress: MediCore Hospital Management System

## Current Stage: Stage 1 — Audit (Completed)

---

## 1. Stage 1 Audit Summary & System State

### Workspace & Version Control
- **Repository Remote**: `https://github.com/HingeSejal/MediCore-Hospital-Management-System.git`
- **Branch**: `main` (0 commits recorded on remote; clean local staging area with untracked components).
- **Tooling Verified**:
  - Java 17 LTS (`17.0.12`)
  - Apache Maven 3.9.16
  - Node.js `v24.19.0`
  - npm `11.17.0` (invoked via `npm.cmd` on Windows due to PowerShell execution policy)
  - MySQL Server 8.0 installed at `C:\Program Files\MySQL\MySQL Server 8.0\bin` (service currently stopped; port 3306 inactive)

### Backend Audit (`backend/`)
- **Status**: Compiles cleanly (`mvn clean test-compile` passes with 46 Java classes).
- **Key Discrepancies & Deficiencies**:
  1. **Database Stack**: `pom.xml` currently defines `postgresql` and `h2`, whereas the user requested **MySQL**. Missing `com.mysql:mysql-connector-j`.
  2. **Datasource Configuration**: `application.properties` points to `jdbc:h2:mem:hospitalDB`. Needs clean MySQL connection parameters (`jdbc:mysql://localhost:3306/medicore_db`).
  3. **OAuth2 Providers**: `application.yml` specifies `google` and `github`. LinkedIn is missing. `AuthProviderType` enum lacks `LINKEDIN`.
  4. **OAuth2 User Provisioning**: `OAuth2SuccessHandler` creates a `User` entity but fails to create the corresponding `Patient` record, causing null pointer / not found exceptions on subsequent profile requests.
  5. **JWT Claims & Response**: `LoginResponseDto` returns only `jwt` and `userId`. It lacks `roles` and user details needed for dynamic React role redirection.
  6. **Admin & Doctor API Gaps**: No dynamic stats endpoint exists for dashboard metric cards (total doctors, patients, appointments). Admins and Doctors cannot view hospital-wide appointments or manage doctor profiles.

### Frontend Audit (`frontend/`)
- **Status**: Builds cleanly with `npm.cmd run build` (Vite 6, React 18, Tailwind CSS).
- **Key Discrepancies & Deficiencies**:
  1. **Routing & HTTP Stack**: Missing `react-router-dom` and `axios`. Views are currently switched through local component state in `App.jsx`.
  2. **Role Portals**: Only the Admin dashboard screens are implemented. Dedicated Doctor and Patient portals, as well as a unified login screen, are not yet created.
  3. **Mock Data Reliance**: UI hardcodes counts (`300+`, `15.140`) and lists from `mockData.js`. Empty database states (count 0, empty lists) are not handled.
  4. **OAuth Redirect**: No frontend route handles `/oauth2/redirect?token=...`.

---

## 2. Controlled Execution Roadmap

- [x] **Stage 1 — Audit**: Comprehensive repository, backend, frontend, database, and authentication inspection.
- [x] **Stage 2 — Stabilize Backend** (code complete, awaiting MySQL startup from user):
  - Add MySQL connector dependency to `pom.xml`.
  - Add LinkedIn provider and update `AuthProviderType`.
  - Fix `OAuth2SuccessHandler` patient provisioning and frontend redirect.
  - Enhance `LoginResponseDto` and `AuthService` to include roles and user metadata.
  - Add admin statistics endpoint (`GET /api/v1/admin/stats`) returning real counts.
  - Add missing role endpoints (appointments, profile management).
- [ ] **Stage 3 — Complete Role-Based Access**:
  - Enforce RBAC in Spring Security for Admin, Doctor, Patient.
  - Test authentication endpoints with Postman.
- [ ] **Stage 4 — Connect React**:
  - Install `react-router-dom` and `axios`.
  - Build unified Login/Registration screen supporting credentials, Google, and LinkedIn.
  - Build distinct Admin, Doctor, and Patient dashboards.
  - Wire all cards and tables to live backend endpoints.
- [ ] **Stage 5 — Clean Database**:
  - Configure and verify clean MySQL schema in DBeaver with 0 records.
  - Ensure zero demo data and verify all counts display 0.
- [ ] **Stage 6 — Local Testing**:
  - End-to-end verification via Browser, Postman, terminal, and DBeaver.
- [ ] **Stage 7 — Documentation & Learning**:
  - Create `docs/LOCAL_SETUP.md`, `docs/POSTMAN_TESTING.md`, `docs/DEPLOYMENT.md`.
  - Trace end-to-end request lifecycle and explain all concepts.
- [ ] **Stage 8 — Deployment**:
  - Production readiness audit and free/low-cost deployment preparation.

---

## 3. Build and Test Status
- **Environment Checks**:
  - `java -version`: Java 17.0.12 LTS (Passed)
  - `mvn -v`: Apache Maven 3.9.16 (Passed)
  - `node -v`: Node.js v24.19.0 (Passed)
  - `npm.cmd -v`: npm 11.17.0 (Passed)
  - `git ls-remote origin`: Verified empty remote repo on GitHub (Passed)
- **Unit / Integration Tests**: Not yet applicable in Phase 1 (no code migrated yet).

---

## 4. Outstanding Errors & Blockers
- None. System tools and repository access are healthy and ready for Phase 2.

---

## 5. Key Decisions Made
1. **Module Layout**: Adopt a clean separation with `backend/` (Spring Boot application), `frontend/` (React + Vite application), and `docs/` (documentation) within the single Git repository.
2. **Java Version Alignment**: Target Java 17 with Spring Boot 3.3.5 / 3.4.0 in `backend/pom.xml` to match the developer's installed JDK 17.0.12.
3. **Database Dual Support**: Provide PostgreSQL configuration as the primary production database with an optional H2 in-memory profile for immediate zero-setup local dev/test execution.
4. **Strict Secret Protection**: Parameterize all OAuth client IDs, secrets, and JWT secret keys through environment variables with safe dev fallbacks; never commit real tokens or credentials.
5. **CORS Enabling**: Configure Spring Security to allow cross-origin requests from `http://localhost:5173` (Vite dev server).
6. **UI Scope**: In Phase 3, implement only foundational React structure, routing, context, and API clients, leaving specific UI designs flexible until the user provides UI screenshots in Phase 4.

---

## 6. Exact Next Steps (Phase 2 Proposed Plan)
Upon user approval, proceed with **Phase 2 — Backend Alignment**:
1. Create `backend/` directory and populate it with the verified reference implementation from `com.codingshuttle.youtube.hospitalManagement`.
2. Adapt package configuration and `pom.xml` for Java 17 and stable Spring Boot 3.3.x.
3. Apply critical compatibility fixes:
   - Configure CORS in `WebSecurityConfig` for React dev server (`http://localhost:5173`).
   - Parameterize OAuth2 and JWT secrets in `application.yml` and `application.properties`.
   - Fix `PatientController.getPatientProfile()` to dynamically look up the authenticated patient instead of hardcoding `4L`.
   - Add appointment overlap check in `AppointmentService`.
4. Compile backend with `mvn clean compile` and run tests.
5. Update documentation files with results before proceeding to Phase 3.

---

## 7. Future AI & Chatbot Integration Notes
- **Architectural Boundary**: The React frontend communicates strictly with backend REST endpoints via Axios; no direct third-party AI calls from the UI.
- **Backend Service Layer**: AI agents or medical assistant features can be integrated in `backend/src/main/java/.../service/ai/` implementing dedicated interfaces.
- **Privacy & Compliance**: Patient records, medical history, and PHI (Protected Health Information) must be anonymized or sanitized before dispatching prompts to external LLMs.
- **Configurability**: Model providers, endpoints, and API keys will be managed via Spring environment properties (`medicore.ai.enabled`, `medicore.ai.api-key`, etc.).
