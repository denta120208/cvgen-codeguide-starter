import { NextRequest, NextResponse } from "next/server";
import { auth } from "./auth";

// Get current user from session
export async function getCurrentUser() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        return null;
    }

    return session.user;
}

// Authentication middleware for API routes
export async function requireAuth() {
    const user = await getCurrentUser();

    if (!user) {
        throw new Error("Unauthorized: Please sign in to continue");
    }

    return user;
}

// Standard API response helper
export function apiResponse<T>(
    data: T,
    status: number = 200,
    message?: string
) {
    return NextResponse.json(
        {
            success: true,
            data,
            message,
        },
        { status }
    );
}

// Error response helper
export function apiError(
    message: string,
    status: number = 400,
    details?: any
) {
    return NextResponse.json(
        {
            success: false,
            error: message,
            details,
        },
        { status }
    );
}

// Handle API errors consistently
export function handleApiError(error: unknown) {
    console.error("API Error:", error);

    if (error instanceof Error) {
        if (error.message.includes("Unauthorized")) {
            return apiError(error.message, 401);
        }
        if (error.message.includes("Validation")) {
            return apiError(error.message, 400);
        }
        if (error.message.includes("Not found")) {
            return apiError(error.message, 404);
        }
    }

    return apiError("Internal server error", 500);
}

// Extract and validate request body
export async function getValidatedBody<T>(request: NextRequest, schema: any): Promise<T> {
    try {
        const body = await request.json();
        return schema.parse(body) as T;
    } catch (error) {
        if (error instanceof Error && error.name === "ZodError") {
            const validationErrors = (error as any).errors.map((err: any) => ({
                field: err.path.join("."),
                message: err.message,
            }));
            throw new Error(`Validation failed: ${JSON.stringify(validationErrors)}`);
        }
        throw new Error("Invalid request body");
    }
}

// Get query parameters safely
export function getQueryParams(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const params: Record<string, string> = {};

    searchParams.forEach((value, key) => {
        params[key] = value;
    });

    return params;
}