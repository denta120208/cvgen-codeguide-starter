# Frontend Guideline Document for CV Generator Application

## 1. Frontend Architecture

Our frontend is built on **Next.js 15** using the App Router and **TypeScript**. We use:
- **Tailwind CSS v4** for utility-first styling
- **shadcn/ui** for accessible, pre-built UI components (Buttons, Inputs, Cards, etc.)
- **next-themes** for light/dark mode support
- **Better Auth** for secure user sign-in and session handling
- **Drizzle ORM** with **PostgreSQL** for data storage (on the backend) but accessed via Server Actions and API routes
- **Docker & Docker Compose** to spin up the frontend server and database together

This architecture is:
- **Scalable**: File-based routing and component folders let us add new pages or features without tangled imports. Server and client code live side-by-side, so we can gradually move logic to server actions or keep it in the browser as needed.
- **Maintainable**: TypeScript and Drizzle’s type-safe schemas ensure we catch errors early. We keep UI code in `/components`, page logic in `/app`, and data schemas in `/db`.
- **Performant**: Next.js handles code splitting by route, lazy-loads components, and can statically pre-render pages for faster load times.

---

## 2. Design Principles

1. **Usability**: Every form field has a clear label, placeholder, and concise help text. We guide users through each CV section step by step.
2. **Accessibility (A11y)**: shadcn/ui components come with proper ARIA attributes. We ensure color contrast, keyboard navigation, and screen-reader support.
3. **Responsiveness**: Layouts adapt seamlessly from mobile to desktop. Tailwind’s responsive utilities (`sm:`, `md:`, `lg:`) help us tailor spacing and grid layouts.
4. **Consistency**: Reusable components and a single source of truth for colors, typography, and spacing guarantee a uniform look.
5. **Clarity**: Minimalist design with clear calls to action, immediate validation feedback, and real-time previews keep the interface straightforward.

---

## 3. Styling and Theming

**Styling Approach**
- We use **Tailwind CSS** for the core styling approach. It speeds up development with utility classes and purges unused CSS in production.
- **shadcn/ui** provides a layer of ready-made components (with Tailwind under the hood) that follow our design system.

**Theming**
- Managed by **next-themes**. Users can switch between light and dark modes, and our `ThemeProvider` ensures the entire app updates colors accordingly.

**Visual Style**
- **Modern Flat Design**: Clean lines, minimal shadows, generous white space.
- We avoid heavy glassmorphism to keep the focus on content and readability.

**Color Palette**
- Primary: #1F2937 (Dark Slate)
- Secondary: #3B82F6 (Medium Blue)
- Accent: #10B981 (Teal Green)
- Background Light: #F9FAFB
- Background Dark: #111827
- Text Light: #111827
- Text Dark: #F3F4F6
- Error/Warning: #EF4444 (Red)

**Typography**
- Font Family: **Inter**, a modern, highly legible sans-serif
- Headings: weight 600–700
- Body text: weight 400–500
- Line-height: 1.5 for paragraphs, 1.25 for headings

---

## 4. Component Structure

We follow a **component-based** architecture:

- `/components/ui/`: Shared UI building blocks from shadcn/ui (Button, Input, Checkbox, Card, Modal).
- `/components/cv/`: CV-specific components (e.g., `CVSectionWrapper`, `PersonalInfoForm`, `ExperienceList`, `SkillTag`).
- `/components/cv-templates/`: Template layouts for final PDF rendering (e.g., `ModernTemplate.tsx`, `ClassicTemplate.tsx`).

**Why component-based?**
- **Reusability**: We avoid duplication by breaking UI into small, focused pieces.
- **Testability**: Each component can be tested in isolation.
- **Readability**: Clear folder structure helps new developers find and update code quickly.

---

## 5. State Management

- **Local State**: We use React’s built-in `useState` and `useReducer` for simple form interactions and toggles.
- **Form State**: As forms grow complex, we recommend **Zustand** or **Jotai** for client-side form data before saving.
- **Server State**: Next.js Server Actions or React Query (optional) for fetching and mutating CV data via our API routes.
- **Validation**: **Zod** schemas run on both client and server, giving instant form feedback and preventing invalid data from reaching the database.

This hybrid approach ensures:
- Fast, snappy UI updates
- Type-safe data flow end-to-end
- Clear separation between local UI state and persistent server data

---

## 6. Routing and Navigation

- **File-based Routing** with Next.js App Router:
  - `/app/page.tsx` – Public landing page or sign-in page
  - `/app/dashboard/page.tsx` – Main CV editor dashboard (protected)
  - `/app/dashboard/[section]/page.tsx` – Lazy-loaded CV section pages if needed

- **Protected Routes**: We wrap the `/dashboard` layout with an auth check (Better Auth) to redirect unauthenticated users to the sign-in page.

- **API Routes**: All CV CRUD operations live under `/app/api/cv/`:
  - `GET /api/cv` – fetch user’s saved CV data
  - `POST /api/cv` – create or update CV data
  - `DELETE /api/cv/:id` – remove an entry (experience, education)

- **Navigation**: We use `next/link` for client-side transitions and a sidebar or top nav in the dashboard layout to jump between CV sections.

---

## 7. Performance Optimization

1. **Code Splitting**: Next.js automatically splits code by route. We also dynamically import heavy components (like PDF preview) only when needed.
2. **Image Optimization**: Use `next/image` for profile pictures or logos to serve optimized formats (WebP/AVIF).
3. **Lazy Loading**: Form sections or template previews load on demand.
4. **Tree Shaking & Purge CSS**: Tailwind CSS purges unused styles in production builds.
5. **Caching**: Leverage HTTP caching headers for static assets and CDN delivery when deployed.
6. **Server-Side Rendering (SSR) & Static Generation**: Pages that don’t change per user (like landing pages) can be statically generated. The dashboard uses SSR for personalized data.

These strategies minimize initial bundle size and speed up page loads, leading to a smoother user experience.

---

## 8. Testing and Quality Assurance

- **Unit Tests**: Jest + React Testing Library for individual components and hooks (e.g., form validation logic).
- **Integration Tests**: Test interactions between components and API calls, ensuring forms submit data and update the UI correctly.
- **End-to-End (E2E)**: Cypress or Playwright to simulate user flows: sign-in, fill out a CV section, save, and download PDF.
- **Type Checking**: `tsc --noEmit` as part of the CI pipeline to catch type errors.
- **Linting & Formatting**: ESLint with TypeScript rules, Prettier for consistent code style.
- **Accessibility Audits**: `axe-core` integration in tests to catch color contrast or ARIA issues.

Continuous integration runs these checks on every pull request, ensuring stable and reliable frontend code.

---

## 9. Conclusion and Overall Frontend Summary

This guideline lays out a clear, modern frontend setup for our CV Generator:

- **Architecture**: Next.js + TypeScript + Tailwind + shadcn/ui, with a clean separation of concerns.
- **Design**: User-focused, accessible, and responsive interfaces.
- **Styling**: Flat, modern look with a well-defined color palette and typography.
- **Components**: Modular and reusable blocks for fast development and easy maintenance.
- **State & Data**: Hybrid approach with React state, optional Zustand/Jotai, Zod validation, and Server Actions.
- **Navigation**: File-based routing with protected dashboard and RESTful API routes.
- **Performance**: Code splitting, optimized assets, and SSR/static generation.
- **Quality**: Robust testing, type safety, and accessibility checks.

By following these guidelines, any developer—regardless of their background—can quickly understand, maintain, and extend the frontend, delivering a high-quality, user-friendly CV building experience.