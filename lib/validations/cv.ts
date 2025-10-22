import { z } from "zod";

// Personal Information Schema
export const personalInfoSchema = z.object({
    fullName: z.string().min(1, "Nama lengkap wajib diisi").max(255),
    birthPlace: z.string().min(1, "Tempat lahir wajib diisi").max(255),
    birthDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Format tanggal lahir tidak valid",
    }),
    address: z.string().min(1, "Alamat wajib diisi").max(500),
    phone: z.string()
        .min(10, "Nomor telepon minimal 10 digit")
        .max(20, "Nomor telepon maksimal 20 digit")
        .regex(/^[+]?[0-9\s-]*$/, "Format nomor telepon tidak valid"),
    email: z.string().email("Format email tidak valid").max(255),
    linkedin: z.string().url("Format URL LinkedIn tidak valid").optional().nullable(),
    github: z.string().url("Format URL GitHub tidak valid").optional().nullable(),
    portfolio: z.string().url("Format URL portofolio tidak valid").optional().nullable(),
});

// Education Schema
export const educationSchema = z.object({
    institutionName: z.string().min(1, "Nama institusi wajib diisi").max(255),
    major: z.string().min(1, "Jurusan wajib diisi").max(255),
    startYear: z.number()
        .int("Tahun harus berupa angka")
        .min(1950, "Tahun tidak valid")
        .max(new Date().getFullYear(), "Tahun tidak boleh lebih dari tahun sekarang"),
    endYear: z.number()
        .int("Tahun harus berupa angka")
        .min(1950, "Tahun tidak valid")
        .max(new Date().getFullYear() + 10, "Tahun tidak valid"),
    gpa: z.number()
        .min(0, "IPK minimal 0")
        .max(4, "IPK maksimal 4")
        .optional(),
    averageScore: z.number()
        .int("Nilai rata-rata harus berupa angka")
        .min(0, "Nilai minimal 0")
        .max(100, "Nilai maksimal 100")
        .optional(),
    description: z.string().max(1000, "Deskripsi maksimal 1000 karakter").optional(),
});

// Work Experience Schema
export const workExperienceSchema = z.object({
    company: z.string().min(1, "Nama perusahaan wajib diisi").max(255),
    position: z.string().min(1, "Posisi wajib diisi").max(255),
    startDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Format tanggal mulai tidak valid",
    }),
    endDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Format tanggal selesai tidak valid",
    }).optional().nullable(),
    location: z.string().max(255, "Lokasi maksimal 255 karakter").optional(),
    description: z.string().max(2000, "Deskripsi maksimal 2000 karakter").optional(),
    achievements: z.array(z.string().max(500, "Pencapaian maksimal 500 karakter")).optional(),
    type: z.enum(["full-time", "part-time", "internship", "freelance", "project"]).default("full-time"),
});

// Skills Schema
export const skillsSchema = z.object({
    hardSkills: z.array(z.object({
        name: z.string().min(1, "Nama skill wajib diisi").max(100),
        level: z.enum(["beginner", "intermediate", "advanced", "expert"]),
        category: z.string().max(100).optional(),
    })).default([]),
    softSkills: z.array(z.object({
        name: z.string().min(1, "Nama skill wajib diisi").max(100),
        level: z.enum(["beginner", "intermediate", "advanced", "expert"]),
    })).default([]),
    languages: z.array(z.object({
        name: z.string().min(1, "Nama bahasa wajib diisi").max(100),
        proficiency: z.enum(["basic", "conversational", "fluent", "native"]),
    })).optional().default([]),
});

// Certificate Schema
export const certificateSchema = z.object({
    name: z.string().min(1, "Nama sertifikat wajib diisi").max(255),
    issuer: z.string().min(1, "Penerbit wajib diisi").max(255),
    issueDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Format tanggal terbit tidak valid",
    }),
    expiryDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Format tanggal kedaluwarsa tidak valid",
    }).optional().nullable(),
    credentialId: z.string().max(255, "ID kredensial maksimal 255 karakter").optional(),
    credentialUrl: z.string().url("Format URL kredensial tidak valid").optional().nullable(),
    description: z.string().max(1000, "Deskripsi maksimal 1000 karakter").optional(),
});

// Project Schema
export const projectSchema = z.object({
    name: z.string().min(1, "Nama proyek wajib diisi").max(255),
    description: z.string().min(1, "Deskripsi proyek wajib diisi").max(2000),
    technologies: z.array(z.string().min(1).max(100)).min(1, "Minimal 1 teknologi harus dipilih"),
    startDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Format tanggal mulai tidak valid",
    }).optional(),
    endDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Format tanggal selesai tidak valid",
    }).optional().nullable(),
    githubUrl: z.string().url("Format URL GitHub tidak valid").optional().nullable(),
    demoUrl: z.string().url("Format URL demo tidak valid").optional().nullable(),
    projectUrl: z.string().url("Format URL proyek tidak valid").optional().nullable(),
    features: z.array(z.string().max(200, "Fitur maksimal 200 karakter")).optional(),
    role: z.string().max(255, "Peran maksimal 255 karakter").optional(),
    teamSize: z.number().int("Ukuran tim harus berupa angka").min(1, "Ukuran tim minimal 1").optional(),
});

// Personal Summary Schema
export const personalSummarySchema = z.object({
    summaryText: z.string()
        .min(50, "Ringkasan diri minimal 50 karakter")
        .max(500, "Ringkasan diri maksimal 500 karakter"),
});

// Export types for use in API routes
export type PersonalInfoInput = z.infer<typeof personalInfoSchema>;
export type EducationInput = z.infer<typeof educationSchema>;
export type WorkExperienceInput = z.infer<typeof workExperienceSchema>;
export type SkillsInput = z.infer<typeof skillsSchema>;
export type CertificateInput = z.infer<typeof certificateSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type PersonalSummaryInput = z.infer<typeof personalSummarySchema>;