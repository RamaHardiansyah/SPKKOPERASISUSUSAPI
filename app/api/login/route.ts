import { NextResponse } from "next/server"
import { findUserByUsername } from "@/lib/mock-database"
import { cookies } from "next/headers"

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json()

    console.log("[v0] Login attempt for username:", username)

    // Find user
    const user = findUserByUsername(username)

    if (!user) {
      console.log("[v0] User not found:", username)
      return NextResponse.json({ success: false, error: "Username atau password salah" }, { status: 401 })
    }

    // Check password (in production, use bcrypt)
    if (user.password !== password) {
      console.log("[v0] Wrong password for user:", username)
      return NextResponse.json({ success: false, error: "Username atau password salah" }, { status: 401 })
    }

    console.log("[v0] Login successful for:", username, "Role:", user.role)

    // Create session data
    const sessionData = {
      id: user.id,
      username: user.username,
      namaLengkap: user.namaLengkap,
      email: user.email,
      role: user.role,
      anggotaId: user.anggotaId,
    }

    // Set cookie
    const cookieStore = await cookies()
    cookieStore.set("session", JSON.stringify(sessionData), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    })

    return NextResponse.json({
      success: true,
      user: sessionData,
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ success: false, error: "Terjadi kesalahan saat login" }, { status: 500 })
  }
}
