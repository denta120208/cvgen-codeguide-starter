import { NextRequest } from "next/server";
import { eq, and } from "drizzle-orm";
import { db } from "@/db";
import { workExperience } from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError, getValidatedBody } from "@/lib/api-utils";
import { workExperienceSchema } from "@/lib/validations/cv";

// PUT - Update specific work experience entry
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await requireAuth();
        const { id } = await params;

        const body = await getValidatedBody(request, workExperienceSchema);

        const result = await db
            .update(workExperience)
            .set({
                ...body,
                startDate: new Date(body.startDate),
                endDate: body.endDate ? new Date(body.endDate) : null,
                updatedAt: new Date(),
            })
            .where(and(
                eq(workExperience.id, id),
                eq(workExperience.userId, user.id)
            ))
            .returning();

        if (result.length === 0) {
            return apiError("Work experience entry not found", 404);
        }

        return apiResponse(result[0], 200, "Work experience entry updated successfully");
    } catch (error) {
        return handleApiError(error);
    }
}

// DELETE - Delete specific work experience entry
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await requireAuth();
        const { id } = await params;

        const result = await db
            .delete(workExperience)
            .where(and(
                eq(workExperience.id, id),
                eq(workExperience.userId, user.id)
            ))
            .returning();

        if (result.length === 0) {
            return apiError("Work experience entry not found", 404);
        }

        return apiResponse(null, 200, "Work experience entry deleted successfully");
    } catch (error) {
        return handleApiError(error);
    }
}