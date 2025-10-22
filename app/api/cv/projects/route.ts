import { NextRequest, NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError, getValidatedBody } from "@/lib/api-utils";
import { projectSchema } from "@/lib/validations/cv";

// GET - Retrieve all projects for the user
export async function GET(request: NextRequest) {
    try {
        const user = await requireAuth();

        const result = await db
            .select()
            .from(projects)
            .where(eq(projects.userId, user.id))
            .orderBy(desc(projects.startDate));

        return apiResponse(result);
    } catch (error) {
        return handleApiError(error);
    }
}

// POST - Create new project entry
export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth();

        const body = await getValidatedBody(request, projectSchema);

        const result = await db
            .insert(projects)
            .values({
                ...body,
                startDate: body.startDate ? new Date(body.startDate) : null,
                endDate: body.endDate ? new Date(body.endDate) : null,
                userId: user.id,
            })
            .returning();

        return apiResponse(result[0], 201, "Project created successfully");
    } catch (error) {
        return handleApiError(error);
    }
}