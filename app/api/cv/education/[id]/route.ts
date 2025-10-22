import { NextRequest } from "next/server";
import { eq, and } from "drizzle-orm";
import { db } from "@/db";
import { education } from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError, getValidatedBody } from "@/lib/api-utils";
import { educationSchema } from "@/lib/validations/cv";

// PUT - Update specific education entry
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await requireAuth();
        const { id } = await params;

        const body = await getValidatedBody(request, educationSchema);

        const result = await db
            .update(education)
            .set({
                ...body,
                updatedAt: new Date(),
            })
            .where(and(
                eq(education.id, id),
                eq(education.userId, user.id)
            ))
            .returning();

        if (result.length === 0) {
            return apiError("Education entry not found", 404);
        }

        return apiResponse(result[0], 200, "Education entry updated successfully");
    } catch (error) {
        return handleApiError(error);
    }
}

// DELETE - Delete specific education entry
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await requireAuth();
        const { id } = await params;

        const result = await db
            .delete(education)
            .where(and(
                eq(education.id, id),
                eq(education.userId, user.id)
            ))
            .returning();

        if (result.length === 0) {
            return apiError("Education entry not found", 404);
        }

        return apiResponse(null, 200, "Education entry deleted successfully");
    } catch (error) {
        return handleApiError(error);
    }
}