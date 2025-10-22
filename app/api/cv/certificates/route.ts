import { NextRequest, NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";
import { db } from "@/db";
import { certificates } from "@/db/schema/cv";
import { requireAuth, apiResponse, apiError, handleApiError, getValidatedBody } from "@/lib/api-utils";
import { certificateSchema } from "@/lib/validations/cv";

// GET - Retrieve all certificates for the user
export async function GET(request: NextRequest) {
    try {
        const user = await requireAuth();

        const result = await db
            .select()
            .from(certificates)
            .where(eq(certificates.userId, user.id))
            .orderBy(desc(certificates.issueDate));

        return apiResponse(result);
    } catch (error) {
        return handleApiError(error);
    }
}

// POST - Create new certificate entry
export async function POST(request: NextRequest) {
    try {
        const user = await requireAuth();

        const body = await getValidatedBody(request, certificateSchema);

        const result = await db
            .insert(certificates)
            .values({
                ...body,
                issueDate: new Date(body.issueDate),
                expiryDate: body.expiryDate ? new Date(body.expiryDate) : null,
                userId: user.id,
            })
            .returning();

        return apiResponse(result[0], 201, "Certificate created successfully");
    } catch (error) {
        return handleApiError(error);
    }
}