# Tech Stack Document

This document explains, in everyday language, the technology choices behind our CV Generator application. It’s designed to help everyone—from non-technical stakeholders to new team members—understand why we picked each tool and how they work together.

## Frontend Technologies

Our frontend is what the user sees and interacts with. We chose modern tools to make it fast, responsive, and easy to maintain.

- **Next.js (App Router, version 15)**
  - A React-based framework that helps us build pages that load quickly and feel smooth.
  - Supports server-side rendering (SSR) and server actions, so parts of the app can update without a full page reload.

- **TypeScript**
  - A version of JavaScript with extra checks, reducing bugs by catching mistakes early.
  - Lets us define the shape of user data (e.g., what a “WorkExperience” entry must include).

- **Tailwind CSS (v4)**
  - A utility-based styling system that gives us pre-defined building blocks for design.
  - Speeds up styling by letting us apply simple class names instead of writing custom CSS.

- **shadcn/ui**
  - A collection of pre-built, accessible UI components (Input, Button, Card, Textarea, etc.).
  - Ensures consistent look and feel across forms and layouts without starting from scratch.

- **next-themes**
  - Enables theme switching (light/dark mode) so users can work comfortably in different lighting.

## Backend Technologies

The backend powers data storage, user accounts, and server-side logic. Here’s how it comes together:

- **Next.js API Routes & Server Actions**
  - Built-in endpoints where we handle creating, reading, updating, and deleting CV data.
  - Server actions allow form submissions to be processed directly on the server for better performance.

- **Better Auth**
  - A user authentication service that manages sign-up, sign-in, and session handling.
  - Ensures each user can only access their own CV data, keeping information private.

- **PostgreSQL**
  - A reliable, open-source relational database for storing structured CV information (personal details, education, experience, etc.).

- **Drizzle ORM**
  - An object-relational mapping tool that connects our TypeScript code to PostgreSQL tables.
  - Simplifies database queries by letting us work with familiar code objects instead of raw SQL.

- **Zod (Validation Library)**
  - Defines rules for the data we accept (e.g., “companyName” must not be empty).
  - Runs checks both on the user’s browser and on the server to prevent bad data from entering our database.

## Infrastructure and Deployment

To ensure the application is reliable and easy to deploy, we use containerization and version control best practices.

- **Docker and Docker Compose**
  - Packages the application and its database into containers that run the same way on any machine.
  - Lets new developers start the project locally with a single command, avoiding “it works on my machine” issues.

- **Environment Variables (.env files)**
  - Securely store sensitive information (database URLs, authentication secrets) outside of our code.

- **Version Control (Git & GitHub)**
  - Tracks every change to our code, making it easy to collaborate and review updates.

- **CI/CD Pipeline (GitHub Actions)**
  - Automatically runs tests and builds the application whenever code is pushed.
  - Deploys the latest version to our hosting platform if everything passes, ensuring stable releases.

- **Hosting (Vercel)**
  - A platform specialized for Next.js deployments.
  - Provides global CDN, automatic scaling, and easy rollbacks if something goes wrong.

## Third-Party Integrations

These services and libraries extend the app’s capabilities without reinventing the wheel:

- **@react-pdf/renderer**
  - Converts our CV data into downloadable PDF files using React components.
  - Makes it easy to design multiple CV templates and let users choose their preferred layout.

- **Better Auth** (again, from authentication)
  - Handles secure user sessions so we don’t maintain our own login system from scratch.

- **(Optional) Zustand or Jotai**
  - Lightweight state-management libraries recommended for complex form interactions (adding/deleting multiple education entries, for example).  
  - Helps keep the form data in sync across components before saving to the server.

## Security and Performance Considerations

Keeping user data safe and the interface snappy are top priorities.

- **Authentication & Authorization**
  - Better Auth ensures only logged-in users can see or edit their own CVs.
  - API routes check user sessions on every request.

- **Data Validation**
  - Zod schemas run both client- and server-side to stop invalid data early.

- **Error Handling**
  - All form submissions display clear, user-friendly messages if something goes wrong (validation errors, server timeouts).

- **Performance Optimizations**
  - Next.js server-side rendering and incremental static regeneration keep page loads fast.
  - Tailwind CSS’s built-in purge process removes unused styles, reducing download size.

## Conclusion and Overall Tech Stack Summary

We built the CV Generator using a modern, full-stack approach that balances development speed, user experience, and long-term maintainability. Our choices:

- Frontend: Next.js + TypeScript + Tailwind CSS + shadcn/ui + next-themes  
- Backend: Next.js API Routes + Better Auth + PostgreSQL + Drizzle ORM + Zod  
- Infrastructure: Docker & Docker Compose + Git/GitHub + GitHub Actions + Vercel  
- Integrations: @react-pdf/renderer (PDF export), optional Zustand/Jotai (form state)

These technologies work together to provide a secure, scalable, and user-friendly platform for creating, saving, and exporting professional CVs. By relying on proven frameworks and libraries, we ensure high code quality, quick development cycles, and a smooth experience for both users and developers.