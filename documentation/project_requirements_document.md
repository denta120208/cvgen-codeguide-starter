# Project Requirements Document (PRD)

## 1. Project Overview

The **CV Generator Application** is a full-stack web app designed to help users effortlessly create, edit, and download professional resumes. Built on a robust starter template (`cvgen-codeguide-starter`), it provides secure user authentication, a sleek interactive dashboard, and structured data storage. By guiding users through well-organized form sections—Personal Info, Education, Work Experience, Skills—and generating polished PDF outputs, it solves the time-consuming and error-prone process of manual CV formatting.

This project is being built to streamline resume creation for job seekers and professionals who need a fast, reliable way to craft multiple CV versions. Key objectives include:
- Ensuring each user’s data remains private and scoped to their account.
- Delivering a responsive, accessible UI that updates previews in real time.
- Producing high-quality, downloadable PDFs from user data.
- Achieving sub-second form response times and PDF generation under 5 seconds.


## 2. In-Scope vs. Out-of-Scope

### In-Scope (v1)
- User sign-up, login, and session management via Better Auth.
- Protected `/dashboard` area where users fill out CV details.
- Form sections for Personal Information, Education, Work Experience, and Skills.
- Type-safe data storage in PostgreSQL via Drizzle ORM, with tables linked to user IDs.
- API routes (or Next.js Server Actions) to save, update, and fetch CV data.
- Client-side and server-side validation using Zod schemas.
- PDF generation using `@react-pdf/renderer`, with two initial template options (e.g., Modern & Classic).
- Dark/light mode theme support via `next-themes`.
- Docker and Docker Compose setup for easy local development.
- Responsive layout and basic accessibility compliance (WCAG 2.1).

### Out-of-Scope (v1)
- Drag-and-drop reordering of CV sections.
- Management of multiple CV versions per user.
- Real-time multi-user collaboration or sharing features.
- Advanced analytics or usage tracking.
- Mobile-only native app or React Native build.
- Third-party payment integrations or premium templates.


## 3. User Flow

When a new user arrives, they land on the homepage with clear call-to-action buttons for “Sign Up” and “Login.” Upon clicking “Sign Up,” they provide an email and password (Better Auth handles verification). After successful authentication, the user is redirected to `/dashboard`. Here, a left-hand sidebar lists CV sections; the main pane displays the Personal Information form by default. The user fills in fields (name, contact, photo), then clicks “Next” to move to Education, Work Experience, and Skills forms. Each form validates input in real time and displays helpful error messages if required fields are missing.

After completing all sections, the user sees a live preview pane of their CV, updated instantly as they edit. They can switch between the Modern or Classic template using a dropdown. When satisfied, they click “Download PDF.” The system calls a server endpoint that takes their structured data, renders the PDF via `@react-pdf/renderer`, and returns a file download. The user can revisit the dashboard any time, modify entries, save updates, or re-download their CV.


## 4. Core Features

- **Authentication Module**: Sign-up, login, logout, password reset handled by Better Auth. Session cookies or JWT to secure all API routes.
- **Protected Dashboard**: Next.js App Router enforces server-side protection of `/dashboard` routes.
- **Form Components**: Reusable UI modules (Input, Textarea, Card, Button) from shadcn/ui and Tailwind CSS for each CV section.
- **Data Models & ORM**: Drizzle ORM schemas for `users`, `personal_info`, `education`, `work_experience`, and `skills`. Each record linked by `user_id`.
- **API Endpoints / Server Actions**:
  - `GET /api/cv` – Fetch current user’s CV data.
  - `POST /api/cv` – Create or update CV sections.
  - `POST /api/cv/pdf` – Generate and return PDF.
- **Validation Layer**: Zod schemas enforce required fields (e.g., `companyName`, `startDate`, `position`) on client & server.
- **PDF Generation**: React-based templates rendered via `@react-pdf/renderer` and streamed back to the client.
- **Theme Management**: Dark/light mode switching with `next-themes`.
- **Dockerization**: `docker-compose.yml` spins up Next.js and PostgreSQL containers with environment variable support.


## 5. Tech Stack & Tools

- **Frontend Framework**: Next.js 15 (App Router) with TypeScript 5.
- **Backend & API**: Next.js Server Actions or API Routes, Node.js 20.
- **Authentication**: Better Auth.
- **Database**: PostgreSQL, managed with Drizzle ORM.
- **Styling**: Tailwind CSS v4 + shadcn/ui components.
- **PDF Library**: `@react-pdf/renderer`.
- **Validation**: Zod for schema definitions and parsing.
- **Theming**: `next-themes` for dark/light mode.
- **Containerization**: Docker & Docker Compose.
- **IDE & Plugins (optional)**: VSCode with Cursor for AI code suggestions, Windsurf for productivity.


## 6. Non-Functional Requirements

- **Performance**:
  - Page load time < 1 second on 3G slow-4G.
  - PDF generation < 5 seconds for a typical 2-page CV.
- **Security**:
  - HTTPS enforced for all endpoints.
  - Secure cookie flags (HttpOnly, Secure, SameSite).
  - Input sanitization and strict validation to prevent injection.
- **Compliance**:
  - GDPR-compatible data handling (users can delete their data).
  - Accessibility: WCAG 2.1 AA standards for forms and navigation.
- **Scalability**:
  - Stateless Next.js app layer behind a load balancer.
  - Connection pooling for PostgreSQL.
- **Usability**:
  - Mobile-first responsive design.
  - Inline form validation with clear error messaging.


## 7. Constraints & Assumptions

- **Constraints**:
  - Must use Next.js 15 and Better Auth (no alternative SSO for v1).
  - PostgreSQL version ≥ 13 required by Drizzle ORM.
  - Server resources limited to a single EC2-small instance (memory < 2GB).
- **Assumptions**:
  - Users have modern browsers (Chrome, Firefox, Edge) with JS enabled.
  - Internet connection of at least 3G speed for reasonable performance.
  - Environment variables configured for production (e.g., database URL, auth secrets).


## 8. Known Issues & Potential Pitfalls

- **PDF Layout Drift**: Complex CSS can behave differently in PDF.  
  *Mitigation*: Restrict styling to simple Flexbox and inline styles supported by `@react-pdf/renderer`.

- **Large Data Sets**: Users adding dozens of roles or schools may slow form rendering.  
  *Mitigation*: Implement pagination or collapsible sections in the UI.

- **API Rate Limits**: If deployed on free hosting tiers, API calls may be throttled.  
  *Mitigation*: Batch save operations and debounce form autosave.

- **Authentication Downtime**: Outages in Better Auth service could lock out users.  
  *Mitigation*: Provide maintenance page and retry logic; consider backup auth solution in v2.

- **Type Mismatches**: Schema changes in Drizzle without updating Zod can cause runtime errors.  
  *Mitigation*: Add CI checks to ensure Drizzle types and Zod schemas stay in sync.

---
This PRD captures all core requirements and boundaries for the initial CV Generator launch. It provides a clear blueprint for building the app, defining features, user experiences, and the technology ecosystem needed to avoid ambiguity in subsequent technical documents.