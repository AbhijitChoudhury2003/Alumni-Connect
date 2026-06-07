import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const { token } = req.nextauth;
    const path = req.nextUrl.pathname;

    if (path.startsWith("/admin") && token?.role !== "Admin") {
      return NextResponse.redirect(new URL("/", req.url));
    }
    if (path.startsWith("/alumni") && token?.role !== "Alumni") {
      return NextResponse.redirect(new URL("/", req.url));
    }
    if (path.startsWith("/student") && token?.role !== "Student") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/admin/:path*", "/alumni/:path*", "/student/:path*", "/dashboard/:path*"],
};
