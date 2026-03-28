import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const path = request.nextUrl.pathname;

  const authRoutes = ["/signin", "/signup"];
  const protectedRoutes = ["/course"];

  if (token && authRoutes.includes(path)) {
    return NextResponse.redirect(new URL("/course", request.url));
  }

  if (!token && protectedRoutes.includes(path)) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/signin", "/signup", "/course"],
};
