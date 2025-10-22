import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { personalSummary } from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError, getValidatedBody } from "@/lib/api-utils";
import { personalSummarySchema } from "@/lib/validations/cv";

// GET - Retrieve personal summary for the user
export async function GET(request: NextRequest) {
    try {
        const user = await requireAuth();

        const result = await db
            .select()
            .from(personalSummary)
            .where(eq(personalSummary.userId, user.id))
            .limit(1);

        if (result.length === 0) {
            return apiResponse(null, 200, "Personal summary not found");
        }

        return apiResponse(result[0]);
    } catch (error) {
        return handleApiError(error);
    }
}

// POST - Create personal summary
export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth();

        // Check if personal summary already exists for this user
        const existing = await db
            .select()
            .from(personalSummary)
            .where(eq(personalSummary.userId, user.id))
            .limit(1);

        if (existing.length > 0) {
            return apiError("Personal summary already exists. Use PUT to update.", 409);
        }

        const body = await getValidatedBody(request, personalSummarySchema);

        const result = await db
            .insert(personalSummary)
            .values({
                ...body,
                userId: user.id,
            })
            .returning();

        return apiResponse(result[0], 201, "Personal summary created successfully");
    } catch (error) {
        return handleApiError(error);
    }
}

// PUT - Update personal summary
export async function PUT(request: NextRequest) {
    try {
        const user = await requireAuth();

        const body = await getValidatedBody(request, personalSummarySchema);

        const result = await db
            .update(personalSummary)
            .set({
                ...body,
                updatedAt: new Date(),
            })
            .where(eq(personalSummary.userId, user.id))
            .returning();

        if (result.length === 0) {
            return apiError("Personal summary not found", 404);
        }

        return apiResponse(result[0], 200, "Personal summary updated successfully");
    } catch (error) {
        return handleApiError(error);
    }
}

// DELETE - Delete personal summary
export async function DELETE(request: NextRequest) {
    try {
        const user = await requireAuth();

        const result = await db
            .delete(personalSummary)
            .where(eq(personalSummary.userId, user.id))
            .returning();

        if (result.length === 0) {
            return apiError("Personal summary not found", 404);
        }

        return apiResponse(null, 200, "Personal summary deleted successfully");
    } catch (error) {
        return handleApiError(error);
    }
}