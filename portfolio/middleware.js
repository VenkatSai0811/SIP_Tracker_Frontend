import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("token");
  console.log(`Token: ${token?.value || "No token"}`);

  const pathname = request.nextUrl.pathname;

  // Protected routes that require authentication
  const protectedRoutes = [
    "/dashboard",
    "/investors",
    "/funds",
    "/sips",
    "/investor-details",
    "/projects",
  ];

  // Check if the current route is protected
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route),
  );

  // If accessing protected route without token, redirect to login
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }



  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/investors/:path*",
    "/funds/:path*",
    "/sips/:path*",
    "/investor-details/:path*",
    "/projects/:path*",
    "/login/:path*",
  ],
};
