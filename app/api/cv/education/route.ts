import { NextRequest, NextResponse } from "next/server";
import { eq, and } from "drizzle-orm";
import { db } from "@/db";
import { education } from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError, getValidatedBody, getQueryParams } from "@/lib/api-utils";
import { educationSchema } from "@/lib/validations/cv";

// GET - Retrieve all education entries for the user
export async function GET(request: NextRequest) {
    try {
        const user = await requireAuth();

        const result = await db
            .select()
            .from(education)
            .where(eq(education.userId, user.id))
            .orderBy(education.endYear);

        return apiResponse(result);
    } catch (error) {
        return handleApiError(error);
    }
}

// POST - Create new education entry
export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth();

        const body = await getValidatedBody(request, educationSchema);

        const result = await db
            .insert(education)
            .values({
                ...body,
                userId: user.id,
            })
            .returning();

        return apiResponse(result[0], 201, "Education entry created successfully");
    } catch (error) {
        return handleApiError(error);
    }
}