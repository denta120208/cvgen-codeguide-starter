import {
    pgTable,
    text,
    integer,
    decimal,
    timestamp,
    jsonb,
    varchar,
    date
} from "drizzle-orm/pg-core";
import { user } from "./auth";

// Personal Information Table
export const personalInfo = pgTable("personal_info", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" })
        .unique(),

    // Required fields
    fullName: varchar("full_name", { length: 255 }).notNull(),
    birthPlace: varchar("birth_place", { length: 255 }).notNull(),
    birthDate: date("birth_date").notNull(),
    address: varchar("address", { length: 500 }).notNull(),
    phone: varchar("phone", { length: 20 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),

    // Optional fields
    linkedin: varchar("linkedin", { length: 500 }),
    github: varchar("github", { length: 500 }),
    portfolio: varchar("portfolio", { length: 500 }),

    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

// Education Table
export const education = pgTable("education", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),

    // Required fields
    institutionName: varchar("institution_name", { length: 255 }).notNull(),
    major: varchar("major", { length: 255 }).notNull(),
    startYear: integer("start_year").notNull(),
    endYear: integer("end_year").notNull(),

    // Optional fields
    gpa: decimal("gpa", { precision: 3, scale: 2 }),
    averageScore: integer("average_score"), // For Indonesian high schools
    description: text("description"),

    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

// Work Experience Table
export const workExperience = pgTable("work_experience", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),

    // Required fields
    company: varchar("company", { length: 255 }).notNull(),
    position: varchar("position", { length: 255 }).notNull(),
    startDate: date("start_date").notNull(),
    endDate: date("end_date"), // null for current jobs

    // Optional fields
    location: varchar("location", { length: 255 }),
    description: text("description"),
    achievements: jsonb("achievements"), // Array of bullet points
    type: varchar("type", { length: 50 }).default("full-time"), // full-time, part-time, internship, freelance, project

    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

// Skills Table
export const skills = pgTable("skills", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" })
        .unique(), // One record per user

    hardSkills: jsonb("hard_skills").notNull(), // Array of skill objects
    softSkills: jsonb("soft_skills").notNull(), // Array of skill objects
    languages: jsonb("languages"), // Array of language objects

    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

// Certificates Table
export const certificates = pgTable("certificates", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),

    // Required fields
    name: varchar("name", { length: 255 }).notNull(),
    issuer: varchar("issuer", { length: 255 }).notNull(),
    issueDate: date("issue_date").notNull(),

    // Optional fields
    expiryDate: date("expiry_date"),
    credentialId: varchar("credential_id", { length: 255 }),
    credentialUrl: varchar("credential_url", { length: 500 }),
    description: text("description"),

    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

// Projects Table
export const projects = pgTable("projects", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),

    // Required fields
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description").notNull(),
    technologies: jsonb("technologies").notNull(), // Array of technology strings

    // Optional fields
    startDate: date("start_date"),
    endDate: date("end_date"),
    githubUrl: varchar("github_url", { length: 500 }),
    demoUrl: varchar("demo_url", { length: 500 }),
    projectUrl: varchar("project_url", { length: 500 }),
    features: jsonb("features"), // Array of feature strings
    role: varchar("role", { length: 255 }), // User's role in the project
    teamSize: integer("team_size"),

    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

// Personal Summary Table
export const personalSummary = pgTable("personal_summary", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" })
        .unique(), // One record per user

    summaryText: text("summary_text").notNull(),

    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

// CV Templates Table
export const cvTemplates = pgTable("cv_templates", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description").notNull(),
    category: varchar("category", { length: 100 }).notNull(), // modern, classic, creative, etc.
    previewImageUrl: varchar("preview_image_url", { length: 500 }),
    isPremium: boolean("ispremium").default(false).notNull(),
    isActive: boolean("isactive").default(true).notNull(),

    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

// CV Versions Table (for tracking generated CVs)
export const cvVersions = pgTable("cv_versions", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    templateId: text("template_id")
        .references(() => cvTemplates.id, { onDelete: "set null" }),

    name: varchar("name", { length: 255 }).notNull(),
    fileUrl: varchar("file_url", { length: 500 }), // Path to generated PDF
    templateData: jsonb("template_data"), // Snapshot of data at generation time

    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

// TypeScript types for the schemas
export type PersonalInfo = typeof personalInfo.$inferSelect;
export type NewPersonalInfo = typeof personalInfo.$inferInsert;

export type Education = typeof education.$inferSelect;
export type NewEducation = typeof education.$inferInsert;

export type WorkExperience = typeof workExperience.$inferSelect;
export type NewWorkExperience = typeof workExperience.$inferInsert;

export type Skills = typeof skills.$inferSelect;
export type NewSkills = typeof skills.$inferInsert;

export type Certificate = typeof certificates.$inferSelect;
export type NewCertificate = typeof certificates.$inferInsert;

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;

export type PersonalSummary = typeof personalSummary.$inferSelect;
export type NewPersonalSummary = typeof personalSummary.$inferInsert;

export type CvTemplate = typeof cvTemplates.$inferSelect;
export type NewCvTemplate = typeof cvTemplates.$inferInsert;

export type CvVersion = typeof cvVersions.$inferSelect;
export type NewCvVersion = typeof cvVersions.$inferInsert;