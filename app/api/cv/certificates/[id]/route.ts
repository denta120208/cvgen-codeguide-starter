import { NextRequest } from "next/server";
import { eq, and } from "drizzle-orm";
import { db } from "@/db";
import { certificates } from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError, getValidatedBody } from "@/lib/api-utils";
import { certificateSchema } from "@/lib/validations/cv";

// PUT - Update specific certificate entry
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await requireAuth();
        const { id } = await params;

        const body = await getValidatedBody(request, certificateSchema);

        const result = await db
            .update(certificates)
            .set({
                ...body,
                issueDate: new Date(body.issueDate),
                expiryDate: body.expiryDate ? new Date(body.expiryDate) : null,
                updatedAt: new Date(),
            })
            .where(and(
                eq(certificates.id, id),
                eq(certificates.userId, user.id)
            ))
            .returning();

        if (result.length === 0) {
            return apiError("Certificate not found", 404);
        }

        return apiResponse(result[0], 200, "Certificate updated successfully");
    } catch (error) {
        return handleApiError(error);
    }
}

// DELETE - Delete specific certificate entry
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const user = await requireAuth();
        const { id } = await params;

        const result = await db
            .delete(certificates)
            .where(and(
                eq(certificates.id, id),
                eq(certificates.userId, user.id)
            ))
            .returning();

        if (result.length === 0) {
            return apiError("Certificate not found", 404);
        }

        return apiResponse(null, 200, "Certificate deleted successfully");
    } catch (error) {
        return handleApiError(error);
    }
}