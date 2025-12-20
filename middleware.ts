import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const response = NextResponse.next();

    // 1. Security Headers
    // Content Security Policy
    const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-inline' 'unsafe-eval';
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data: https://tor.cloud.appwrite.io https://cloud.appwrite.io;
    font-src 'self' data:;
    connect-src 'self' https://tor.cloud.appwrite.io https://cloud.appwrite.io;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    block-all-mixed-content;
    upgrade-insecure-requests;
  `.replace(/\s{2,}/g, " ").trim();

    response.headers.set("Content-Security-Policy", cspHeader);
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set("X-XSS-Protection", "1; mode=block");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    response.headers.set(
        "Strict-Transport-Security",
        "max-age=31536000; includeSubDomains; preload"
    );
    response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

    // 2. Simple API Rate Limiting (Simulated)
    // In a real app, you would use Redis or an external store for distributed limiting.
    // For now, this is a placeholder to demonstrate the architecture.
    if (request.nextUrl.pathname.startsWith("/api")) {
        // Add rate limit headers
        response.headers.set("X-RateLimit-Limit", "100");
        response.headers.set("X-RateLimit-Remaining", "99");
    }

    return response;
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (api routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        "/((?!_next/static|_next/image|favicon.ico).*)",
    ],
};
