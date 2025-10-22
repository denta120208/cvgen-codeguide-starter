# Backend Structure Document

## 1. Backend Architecture

We’ve chosen a modern, modular architecture that keeps concerns separated and makes scaling easy.

• **Framework & Runtime**: Next.js 15 (App Router) running on Node.js.  
• **Language**: TypeScript for end-to-end type safety.  
• **Design Patterns**:  
  - **Separation of Concerns**: UI components, API logic, and database code live in separate folders.  
  - **Layered Approach**: Presentation layer (React components), service layer (business logic & validation), data layer (Drizzle ORM).  
• **Scalability**:  
  - Serverless functions (on Vercel) auto-scale with demand.  
  - Stateless API endpoints mean we can spin up more instances without sticky sessions.  
• **Maintainability**:  
  - Strict typing with TypeScript and Zod validation schemas.  
  - Clear folder structure (`/app`, `/db`, `/components`, `/lib`).  
• **Performance**:  
  - Server-side rendering and incremental static regeneration for public assets.  
  - Edge caching of static files and optimized API routes.

---

## 2. Database Management

We use a relational database for structured CV data, managed via Drizzle ORM.

• **Type**: SQL (relational).  
• **System**: PostgreSQL.  
• **ORM**: Drizzle ORM for type-safe queries and migrations.  
• **Connection Pooling**: Built-in pooling via the `pg` driver.  
• **Data Structure & Practices**:  
  - Each CV section lives in its own table, linked by foreign keys to `users`.  
  - Migrations via Drizzle’s CLI ensure consistent schema updates.  
  - Seed scripts populate template data and initial config.  
  - Regular backups and point-in-time recovery (PITR) on managed cloud DB.

---

## 3. Database Schema

### Human-Readable Overview

1. **users**  
   - id (UUID, primary key)  
   - email (text, unique)  
   - password_hash (text)  
   - created_at, updated_at (timestamps)

2. **personal_details**  
   - id (UUID)  
   - user_id (UUID, FK → users.id)  
   - full_name, address, phone, email  
   - photo_url (text)

3. **education**  
   - id (UUID)  
   - user_id (UUID, FK → users.id)  
   - institution, degree, field_of_study  
   - start_date, end_date (date)

4. **experience**  
   - id (UUID)  
   - user_id (UUID, FK → users.id)  
   - company, position, location  
   - start_date, end_date (date)  
   - description (text)

5. **skills**  
   - id (UUID)  
   - user_id (UUID, FK → users.id)  
   - name (text)  
   - proficiency (enum: beginner, intermediate, expert)

6. **cv_templates**  
   - id (UUID)  
   - name, description  
   - template_component (text reference)

7. **cv_versions**  
   - id (UUID)  
   - user_id (UUID, FK → users.id)  
   - template_id (UUID, FK → cv_templates.id)  
   - created_at (timestamp)

### SQL Schema (PostgreSQL)

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Personal Details
CREATE TABLE personal_details (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  full_name TEXT,
  address TEXT,
  phone TEXT,
  email TEXT,
  photo_url TEXT
);

-- Education
CREATE TABLE education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  institution TEXT,
  degree TEXT,
  field_of_study TEXT,
  start_date DATE,
  end_date DATE
);

-- Experience
CREATE TABLE experience (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  company TEXT,
  position TEXT,
  location TEXT,
  start_date DATE,
  end_date DATE,
  description TEXT
);

-- Skills
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT,
  proficiency TEXT CHECK (proficiency IN ('beginner','intermediate','expert'))
);

-- CV Templates
CREATE TABLE cv_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  description TEXT,
  template_component TEXT
);

-- CV Versions
CREATE TABLE cv_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  template_id UUID REFERENCES cv_templates(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
``` 

---

## 4. API Design and Endpoints

We use RESTful routes via Next.js API handlers and Server Actions.

### Authentication Endpoints
• POST `/api/auth/signup` – Create user account  
• POST `/api/auth/login` – Verify credentials, issue session cookie  
• POST `/api/auth/logout` – Clear session

### CV Data Endpoints
• GET `/api/cv` – List all CV versions for the current user  
• GET `/api/cv/:id` – Fetch a specific CV (all sections)  
• POST `/api/cv` – Create a new CV version  
• PUT `/api/cv/:id` – Update existing CV data  
• DELETE `/api/cv/:id` – Remove a CV version

### PDF & Templates
• GET `/api/cv/:id/pdf` – Generate and return a PDF for CV version `:id`  
• GET `/api/templates` – List available CV templates

Each endpoint:  
- Validates input with Zod schemas.  
- Checks session via Better Auth middleware.  
- Uses Drizzle ORM to read/write the database.

---

## 5. Hosting Solutions

### Production

• **Next.js App**: Hosted on Vercel.  
  - Zero-configuration deployments.  
  - Built-in Edge CDN and automatic HTTPS.  
• **PostgreSQL**: Managed service (e.g., Supabase, Aiven, or AWS RDS).  
  - Automated backups, scaling, and high availability.  

### Local Development

• **Docker & Docker Compose**:  
  - Spins up Next.js server and PostgreSQL with a single `docker-compose up`.  
  - Mirrors production environment variables via `.env.local`.

**Benefits**:  
- **Reliability**: Vercel’s SLA and managed DB.  
- **Scalability**: Automatic function scaling and DB read replicas.  
- **Cost-Effectiveness**: Pay-as-you-go serverless functions and managed database plans.

---

## 6. Infrastructure Components

• **Load Balancer**: Implicit with Vercel’s serverless function router.  
• **Content Delivery Network (CDN)**: Vercel Edge Network for all static assets and prerendered pages.  
• **Caching**:  
  - **Edge Cache** for static and SSR pages.  
  - **In-memory cache** (optional Redis/Upstash) for heavy queries or session data.  
• **Queueing & Background Jobs** (optional):  
  - Use a lightweight job queue (e.g., BullMQ) for PDF generation tasks.  
  - Offload heavy work from request/response cycle.

These pieces ensure fast content delivery, low latency, and smooth user experiences.

---

## 7. Security Measures

• **Authentication & Authorization**:  
  - Better Auth for session management via secure, HTTP-only cookies.  
  - Route guards in API handlers.  
• **Validation**:  
  - Zod schemas on both client and server.  
  - Prevents malformed or malicious data from reaching the database.  
• **Encryption**:  
  - TLS (HTTPS) in transit.  
  - Managed DB encryption at rest.  
• **Secrets Management**:  
  - All keys and connection strings in environment variables.  
  - No secrets committed to source control.  
• **OWASP Best Practices**:  
  - CSRF protection on forms and API requests.  
  - XSS prevention via automatic React escaping and strict Content Security Policy (CSP).

---

## 8. Monitoring and Maintenance

• **Logging**:  
  - Vercel function logs for request tracing.  
  - Application logs via a logger (e.g., Winston) shipped to a central service (Datadog, Logflare).  
• **Error Tracking**:  
  - Sentry for frontend and backend error reporting.  
• **Performance Monitoring**:  
  - Vercel Analytics and real-user monitoring tools.  
• **Health Checks & Alerts**:  
  - Automated uptime checks.  
  - Alerts on error rate spikes or high latency.  
• **Maintenance**:  
  - Regular dependency updates via Renovate or Dependabot.  
  - Database migrations run in CI/CD.  
  - Nightly backups and quarterly DR drills.

---

## 9. Conclusion and Overall Backend Summary

This backend structure provides a solid, secure, and scalable foundation for your CV Generator application. We’ve combined:

• Next.js 15 with serverless scaling.  
• TypeScript + Zod for type-safe code and validation.  
• PostgreSQL + Drizzle ORM for a relational, extendable data model.  
• Vercel + managed DB for a reliable hosting stack.  
• Best-in-class security and monitoring practices.

Unique aspects:

• Server Actions in Next.js App Router for simplified data fetching and form handling.  
• React-based PDF generation with `@react-pdf/renderer`.  
• Modular, component-driven schema that mirrors your CV sections for straightforward extension.

With this setup, developers can confidently build, deploy, and maintain a professional CV generator that meets user needs now and scales seamlessly in the future.