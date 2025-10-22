import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { personalInfo } from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError, getValidatedBody } from "@/lib/api-utils";
import { personalInfoSchema } from "@/lib/validations/cv";

// GET - Retrieve personal information
export async function GET(request: NextRequest) {
    try {
        const user = await requireAuth();

        const result = await db
            .select()
            .from(personalInfo)
            .where(eq(personalInfo.userId, user.id))
            .limit(1);

        if (result.length === 0) {
            return apiResponse(null, 200, "Personal information not found");
        }

        return apiResponse(result[0]);
    } catch (error) {
        return handleApiError(error);
    }
}

// POST - Create personal information
export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth();

        // Check if personal info already exists for this user
        const existing = await db
            .select()
            .from(personalInfo)
            .where(eq(personalInfo.userId, user.id))
            .limit(1);

        if (existing.length > 0) {
            return apiError("Personal information already exists. Use PUT to update.", 409);
        }

        const body = await getValidatedBody(request, personalInfoSchema);

        const result = await db
            .insert(personalInfo)
            .values({
                ...body,
                birthDate: new Date(body.birthDate),
                userId: user.id,
            })
            .returning();

        return apiResponse(result[0], 201, "Personal information created successfully");
    } catch (error) {
        return handleApiError(error);
    }
}

// PUT - Update personal information
export async function PUT(request: NextRequest) {
    try {
        const user = await requireAuth();

        const body = await getValidatedBody(request, personalInfoSchema);

        const result = await db
            .update(personalInfo)
            .set({
                ...body,
                birthDate: new Date(body.birthDate),
                updatedAt: new Date(),
            })
            .where(eq(personalInfo.userId, user.id))
            .returning();

        if (result.length === 0) {
            return apiError("Personal information not found", 404);
        }

        return apiResponse(result[0], 200, "Personal information updated successfully");
    } catch (error) {
        return handleApiError(error);
    }
}

// DELETE - Delete personal information
export async function DELETE(request: NextRequest) {
    try {
        const user = await requireAuth();

        const result = await db
            .delete(personalInfo)
            .where(eq(personalInfo.userId, user.id))
            .returning();

        if (result.length === 0) {
            return apiError("Personal information not found", 404);
        }

        return apiResponse(null, 200, "Personal information deleted successfully");
    } catch (error) {
        return handleApiError(error);
    }
}