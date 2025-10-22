import { NextRequest } from "next/server";
import { eq, and } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError, getValidatedBody } from "@/lib/api-utils";
import { projectSchema } from "@/lib/validations/cv";

// PUT - Update specific project entry
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await requireAuth();
        const { id } = await params;

        const body = await getValidatedBody(request, projectSchema);

        const result = await db
            .update(projects)
            .set({
                ...body,
                startDate: body.startDate ? new Date(body.startDate) : null,
                endDate: body.endDate ? new Date(body.endDate) : null,
                updatedAt: new Date(),
            })
            .where(and(
                eq(projects.id, id),
                eq(projects.userId, user.id)
            ))
            .returning();

        if (result.length === 0) {
            return apiError("Project not found", 404);
        }

        return apiResponse(result[0], 200, "Project updated successfully");
    } catch (error) {
        return handleApiError(error);
    }
}

// DELETE - Delete specific project entry
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await requireAuth();
        const { id } = await params;

        const result = await db
            .delete(projects)
            .where(and(
                eq(projects.id, id),
                eq(projects.userId, user.id)
            ))
            .returning();

        if (result.length === 0) {
            return apiError("Project not found", 404);
        }

        return apiResponse(null, 200, "Project deleted successfully");
    } catch (error) {
        return handleApiError(error);
    }
}