import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import {
    personalInfo,
    education,
    workExperience,
    skills,
    certificates,
    projects,
    personalSummary
} from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError } from "@/lib/api-utils";

// GET - Retrieve all CV data for the user
export async function GET(request: NextRequest) {
    try {
        const user = await requireAuth();

        // Get all CV data in parallel
        const [
            personalInfoResult,
            educationResult,
            experienceResult,
            skillsResult,
            certificatesResult,
            projectsResult,
            summaryResult
        ] = await Promise.all([
            db.select().from(personalInfo).where(eq(personalInfo.userId, user.id)).limit(1),
            db.select().from(education).where(eq(education.userId, user.id)).orderBy(education.endYear),
            db.select().from(workExperience).where(eq(workExperience.userId, user.id)).orderBy(workExperience.startDate),
            db.select().from(skills).where(eq(skills.userId, user.id)).limit(1),
            db.select().from(certificates).where(eq(certificates.userId, user.id)).orderBy(certificates.issueDate),
            db.select().from(projects).where(eq(projects.userId, user.id)).orderBy(projects.startDate),
            db.select().from(personalSummary).where(eq(personalSummary.userId, user.id)).limit(1)
        ]);

        const cvData = {
            personalInfo: personalInfoResult[0] || null,
            education: educationResult || [],
            workExperience: experienceResult || [],
            skills: skillsResult[0] || { hardSkills: [], softSkills: [], languages: [] },
            certificates: certificatesResult || [],
            projects: projectsResult || [],
            personalSummary: summaryResult[0] || null,
            completionStatus: {
                personalInfo: personalInfoResult.length > 0,
                education: educationResult.length > 0,
                workExperience: experienceResult.length > 0,
                skills: skillsResult.length > 0,
                certificates: certificatesResult.length > 0,
                projects: projectsResult.length > 0,
                personalSummary: summaryResult.length > 0
            }
        };

        // Calculate overall completion percentage
        const completedSections = Object.values(cvData.completionStatus).filter(Boolean).length;
        const totalSections = Object.keys(cvData.completionStatus).length;
        cvData.completionStatus.overall = Math.round((completedSections / totalSections) * 100);

        return apiResponse(cvData, 200, "CV data retrieved successfully");
    } catch (error) {
        return handleApiError(error);
    }
}