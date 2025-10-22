import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { skills } from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError, getValidatedBody } from "@/lib/api-utils";
import { skillsSchema } from "@/lib/validations/cv";

// GET - Retrieve skills for the user
export async function GET(request: NextRequest) {
    try {
        const user = await requireAuth();

        const result = await db
            .select()
            .from(skills)
            .where(eq(skills.userId, user.id))
            .limit(1);

        if (result.length === 0) {
            return apiResponse({
                hardSkills: [],
                softSkills: [],
                languages: [],
            }, 200, "Skills not found, returning empty structure");
        }

        return apiResponse(result[0]);
    } catch (error) {
        return handleApiError(error);
    }
}

// POST - Create skills entry
export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth();

        // Check if skills already exist for this user
        const existing = await db
            .select()
            .from(skills)
            .where(eq(skills.userId, user.id))
            .limit(1);

        if (existing.length > 0) {
            return apiError("Skills already exist. Use PUT to update.", 409);
        }

        const body = await getValidatedBody(request, skillsSchema);

        const result = await db
            .insert(skills)
            .values({
                ...body,
                userId: user.id,
            })
            .returning();

        return apiResponse(result[0], 201, "Skills created successfully");
    } catch (error) {
        return handleApiError(error);
    }
}

// PUT - Update skills
export async function PUT(request: NextRequest) {
    try {
        const user = await requireAuth();

        const body = await getValidatedBody(request, skillsSchema);

        const result = await db
            .update(skills)
            .set({
                ...body,
                updatedAt: new Date(),
            })
            .where(eq(skills.userId, user.id))
            .returning();

        if (result.length === 0) {
            return apiError("Skills not found", 404);
        }

        return apiResponse(result[0], 200, "Skills updated successfully");
    } catch (error) {
        return handleApiError(error);
    }
}

// DELETE - Delete skills
export async function DELETE(request: NextRequest) {
    try {
        const user = await requireAuth();

        const result = await db
            .delete(skills)
            .where(eq(skills.userId, user.id))
            .returning();

        if (result.length === 0) {
            return apiError("Skills not found", 404);
        }

        return apiResponse(null, 200, "Skills deleted successfully");
    } catch (error) {
        return handleApiError(error);
    }
}