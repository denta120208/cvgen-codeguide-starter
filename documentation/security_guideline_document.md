# Security Guidelines for cvgen-codeguide-starter

This document outlines the security best practices and design principles to follow when building and extending the **cvgen-codeguide-starter** CV Generator application. Adhering to these guidelines ensures the application is robust, resilient, and trustworthy by design.

---

## 1. Authentication & Access Control

- Enforce mandatory login using Better Auth for all CV-related routes (e.g., `/dashboard`, `/api/cv/*`).
- Use strong, salted hashing (e.g., Argon2 or bcrypt) for any custom credential storage—avoid plaintext or weak algorithms.
- Configure sessions with:
  - Unpredictable, HTTP-only, Secure, SameSite=strict cookies.  
  - Idle and absolute timeouts (e.g., 30m idle, 24h absolute).
  - Secure session termination on logout or password change.
- Implement Role-Based Access Control (RBAC) if planning for admin or multi-tier user roles; every action (read, write, delete) must be checked server-side.
- Protect against brute-force attacks by rate-limiting login attempts and locking accounts or introducing exponential backoff.

## 2. Input Validation & Encoding

- Treat all user input in CV forms (personal info, education, work experience, skills) as untrusted.
- Define Zod schemas for each CV section and validate on both client and server:
  ```ts
  const EducationSchema = z.object({
    institution: z.string().min(1),
    degree: z.string().min(1),
    startDate: z.date(),
    endDate: z.date().optional(),
  });
  ```
- Use Drizzle ORM or parameterized queries—never interpolate raw input into SQL statements.
- Sanitize output when rendering previews or templates to prevent XSS. Employ context-aware encoding:
  - HTML escape in React (`{escape(userInput)}`) or use built-in React pretty-printing.
  - Content Security Policy (CSP) header:
    ```http
    Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
    ```

## 3. CSRF Protection

- For all state-changing requests (`POST`, `PUT`, `DELETE`), embed and verify anti-CSRF tokens (e.g., synchronizer token pattern).
- In Next.js API routes, use built-in CSRF libraries or roll your own middleware that checks a one-time token stored in a Secure, SameSite cookie.

## 4. Data Protection & Privacy

- Enforce HTTPS (TLS 1.2+) for all client–server and server–database communications.
- Never commit secrets (`DATABASE_URL`, JWT keys, API credentials) to source control. Use environment variables and a secrets manager (e.g., AWS Secrets Manager).
- Encrypt sensitive PII at rest if required by regulations (GDPR, CCPA). For example, use AES-256 for fields like national ID numbers.
- Limit database user privileges to only the necessary operations (least privilege). For example, the web user only needs `SELECT`, `INSERT`, `UPDATE`, `DELETE` on CV tables—not schema modifications.
- Mask or omit sensitive error details in responses; log full errors securely on the server only.

## 5. API & Service Security

- Version all CV-related endpoints (e.g., `/api/v1/cv`) to allow for secure deprecation of old versions.
- Implement rate limiting (e.g., 100 req/min per IP) and throttling to prevent abuse or DoS.
- Strictly configure CORS to allow only trusted origins (e.g., your production domain). Disallow wildcard (`*`).
- Use appropriate HTTP verbs. Do not accept data-modifying actions via `GET`.
- In JWT or token-based flows (if used), always validate `alg`, verify signatures, and check `exp` claims.

## 6. Web Application Security Hygiene

- Set the following security headers in the Next.js custom server or middleware:
  ```http
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer-when-downgrade
  ```
- Secure cookies (`HttpOnly; Secure; SameSite=Strict`) for both session and CSRF cookies.
- Avoid storing any sensitive data in `localStorage` or `sessionStorage`—use in-memory or cookie-based storage instead.
- Disable React devtools in production and remove any `console.log` or debug endpoints.

## 7. File Upload & PDF Generation

- If allowing user-uploaded assets (e.g., custom headshots), validate file type, size limits, and scan for malware.
- Store uploads outside the webroot or in a secured object store (e.g., AWS S3 with private ACLs).
- For PDF generation (`@react-pdf/renderer`):
  - Avoid injecting user HTML into PDF templates; build templates with safe React components only.
  - Validate all data before rendering to prevent crashes or malformed documents.

## 8. Infrastructure & Dependency Management

- Keep all dependencies (Next.js, Drizzle, Tailwind, `@react-pdf/renderer`, etc.) up to date and monitor for CVEs.
- Use lockfiles (`package-lock.json`) and scan with SCA tools (e.g., GitHub Dependabot).
- Harden Docker images:
  - Use minimal base images (e.g., `node:18-alpine`).
  - Drop unnecessary Linux capabilities and run as a non-root user.
- Disable debug or verbose logging in production.
- Regularly rotate secrets and credentials, and audit access to the production environment.

---

By following these guidelines, the **cvgen-codeguide-starter** will maintain a security-first posture as you develop new features and scale the CV Generator application. Always proactively consider security at every stage of design, implementation, testing, and deployment.