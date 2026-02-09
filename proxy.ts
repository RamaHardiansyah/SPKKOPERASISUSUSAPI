import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  const session = request.cookies.get("session")
  const isLoginPage = request.nextUrl.pathname === "/login"
  const isRegisterPage = request.nextUrl.pathname === "/register"
  const isRootPage = request.nextUrl.pathname === "/"

  // If user is logged in and tries to access login page, redirect to dashboard
  if (session && isLoginPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  // If user is not logged in and tries to access protected pages, redirect to login
  if (!session && !isLoginPage && !isRegisterPage && !isRootPage) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)"],
}
