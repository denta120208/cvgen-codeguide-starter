import { NextRequest, NextResponse } from "next/server";
import { eq, and, desc } from "drizzle-orm";
import { db } from "@/db";
import { workExperience } from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError, getValidatedBody } from "@/lib/api-utils";
import { workExperienceSchema } from "@/lib/validations/cv";

// GET - Retrieve all work experience entries for the user
export async function GET(request: NextRequest) {
    try {
        const user = await requireAuth();

        const result = await db
            .select()
            .from(workExperience)
            .where(eq(workExperience.userId, user.id))
            .orderBy(desc(workExperience.startDate));

        return apiResponse(result);
    } catch (error) {
        return handleApiError(error);
    }
}

// POST - Create new work experience entry
export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth();

        const body = await getValidatedBody(request, workExperienceSchema);

        const result = await db
            .insert(workExperience)
            .values({
                ...body,
                startDate: new Date(body.startDate),
                endDate: body.endDate ? new Date(body.endDate) : null,
                userId: user.id,
            })
            .returning();

        return apiResponse(result[0], 201, "Work experience entry created successfully");
    } catch (error) {
        return handleApiError(error);
    }
}