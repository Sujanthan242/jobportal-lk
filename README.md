# JobPortal LK — Full-Stack Job Board (Spring Boot + React)

> A full-stack job portal for Sri Lankan job seekers and companies: companies post jobs,
> candidates search and apply, and both sides track applications — secured with JWT
> role-based authentication.

![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4-brightgreen)
![React](https://img.shields.io/badge/React-19-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38bdf8)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-ready-336791)
![JWT](https://img.shields.io/badge/Auth-JWT-purple)

## Demo Video

▶️ [Watch the 84-second demo](docs/demo.mp4) — job search, candidate registration,
applying for a job, and the company view of received applications.

## Key Features

- **Role-based accounts** — register as a **Candidate** or a **Company**
- **JWT authentication** — stateless Spring Security with BCrypt password hashing
- **Job posting** — companies publish openings with location, type and salary range
- **Job search** — public job list with keyword + location search
- **Applications** — candidates apply with a cover letter (duplicate applications are blocked)
- **Dashboards** — candidates track their applications; companies see who applied to their jobs
- **Responsive UI** — clean React + Tailwind interface that works on mobile and desktop
- **Seed data** — a demo company and sample jobs load on first run, so it works out of the box

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Backend  | Java 21, Spring Boot 3.4, Spring Web, Spring Data JPA, Spring Security |
| Auth     | JWT (HS256), BCrypt |
| Database | H2 (local development), PostgreSQL (production profile included) |
| Frontend | React 19, Vite, React Router, Tailwind CSS 4, Axios |
| Build    | Maven (backend), npm (frontend) |

## Architecture

```mermaid
flowchart LR
    subgraph Frontend["React + Tailwind (Vite)"]
        UI[Pages & Components]
        API[Axios API client<br/>attaches JWT]
    end
    subgraph Backend["Spring Boot REST API"]
        F[JwtAuthFilter] --> C[Controllers]
        C --> S[Services]
        S --> R[Spring Data JPA<br/>Repositories]
    end
    UI --> API -->|REST + Bearer JWT| F
    R --> DB[(H2 / PostgreSQL)]
```

The backend follows a layered architecture — **controller → service → repository** —
with DTOs at the API boundary so entities are never exposed directly.

## Screenshots

| Home + Search | Job Details + Apply |
|---------------|---------------------|
| ![Home page](docs/screenshots/home.png) | ![Job details](docs/screenshots/job-details.png) |

| Post a Job (Company) | Applications Received (Company) |
|----------------------|---------------------------------|
| ![Post a job](docs/screenshots/post-job.png) | ![Company applications](docs/screenshots/company-applications.png) |

| Login | My Applications (Candidate) |
|-------|-----------------------------|
| ![Login](docs/screenshots/login.png) | ![My applications](docs/screenshots/my-applications.png) |

## Getting Started

### Prerequisites
- Java 21
- Maven 3.9+ (or use the included `./mvnw` wrapper)
- Node.js 18+

### 1. Run the backend
```bash
cd backend
./mvnw spring-boot:run
```
API runs at `http://localhost:8080`. It uses an H2 file database locally and seeds
sample jobs on first run.

**Demo company login:** `hr@techsolutions.lk` / `demo1234`

To use PostgreSQL instead (verified with PostgreSQL 16):

1. Install PostgreSQL and start the server.
2. Create the database and a user for the app:
   ```sql
   CREATE USER jobportal WITH PASSWORD 'choose-a-password';
   CREATE DATABASE jobportal OWNER jobportal;
   ```
3. Point the backend at it and run with the `postgres` profile:
   ```bash
   export DB_URL=jdbc:postgresql://localhost:5432/jobportal
   export DB_USERNAME=jobportal
   export DB_PASSWORD=choose-a-password
   ./mvnw spring-boot:run -Dspring-boot.run.profiles=postgres
   ```
Hibernate creates the tables automatically and the demo company + sample jobs
are seeded on first run, same as with H2.

### 2. Run the frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### 3. Run tests
```bash
cd backend
./mvnw test
```

## API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register as candidate or company, returns JWT |
| POST | `/api/auth/login` | Public | Login, returns JWT |
| GET | `/api/jobs?keyword=&location=` | Public | List jobs with optional search |
| GET | `/api/jobs/{id}` | Public | Job details |
| POST | `/api/jobs` | Company | Post a new job |
| GET | `/api/jobs/my` | Company | Jobs posted by my company |
| POST | `/api/applications/{jobId}` | Candidate | Apply for a job |
| GET | `/api/applications/my` | Candidate | My applications |
| GET | `/api/applications/company` | Company | Applications received for my jobs |

## Project Structure

```
job-portal/
├── backend/                          # Spring Boot REST API
│   └── src/main/java/com/sujanthan/jobportal/
│       ├── controller/               # REST endpoints
│       ├── service/                  # business logic
│       ├── repository/               # Spring Data JPA repositories
│       ├── model/                    # JPA entities (AppUser, JobPost, JobApplication)
│       ├── dto/                      # request/response records
│       ├── security/                 # JWT utility + auth filter
│       └── config/                   # security config + demo data seeder
└── frontend/                         # React + Tailwind app
    └── src/
        ├── pages/                    # Home, JobDetails, Login, Register, PostJob, dashboards
        ├── components/               # Navbar, JobCard
        └── services/                 # Axios client + auth helpers
```

## What I Learned

Built while following the Telusko Java + Spring Boot course (Navin Reddy), applying each
section to a real project instead of only watching:

- **Spring Framework** — dependency injection and constructor injection throughout
- **Spring Boot + REST** — building a clean REST API with controllers and DTOs
- **Spring Data JPA** — entities, relationships (`@ManyToOne`), derived queries and JPQL search
- **Spring Security + JWT** — stateless authentication, role-based authorization
  (`COMPANY` / `CANDIDATE`), BCrypt password hashing
- **React + Tailwind** — component-based UI, routing, protected actions by role,
  and handling JWTs on the client

## Future Improvements

- Resume upload for candidates (file storage + download for companies)
- Application status updates (shortlisted / rejected) by companies
- Email notifications on new applications
- Pagination and sorting for the job list
- Docker Compose setup and cloud deployment
- Admin panel for moderation

## Author

**Ramesh Sujanthan** — BICT (Software) undergraduate, South Eastern University of Sri Lanka.
Backend-first developer focused on Java, Spring Boot and building real products.

- GitHub: [github.com/Sujanthan242](https://github.com/Sujanthan242)
- LinkedIn: [linkedin.com/in/ramesh-sujanthan](https://www.linkedin.com/in/ramesh-sujanthan)
