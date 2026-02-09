import { NextResponse } from "next/server"
import {
  findUserByUsername,
  findUserByEmail,
  findAnggotaByNIK,
  addUser,
  addAnggota,
  getNextUserId,
  getNextAnggotaId,
  type User,
  type AnggotaData,
} from "@/lib/mock-database"

export async function POST(request: Request) {
  try {
    const data = await request.json()

    console.log("[v0] Registration attempt for username:", data.username)

    // Validasi input
    if (
      !data.username ||
      !data.password ||
      !data.namaLengkap ||
      !data.nik ||
      !data.alamat ||
      !data.noTelepon ||
      !data.email
    ) {
      return NextResponse.json({ success: false, error: "Semua field harus diisi" }, { status: 400 })
    }

    // Check if username already exists
    if (findUserByUsername(data.username)) {
      console.log("[v0] Username already exists:", data.username)
      return NextResponse.json({ success: false, error: "Username sudah digunakan" }, { status: 400 })
    }

    // Check if email already exists
    if (findUserByEmail(data.email)) {
      console.log("[v0] Email already exists:", data.email)
      return NextResponse.json({ success: false, error: "Email sudah terdaftar" }, { status: 400 })
    }

    // Check if NIK already exists
    if (findAnggotaByNIK(data.nik)) {
      console.log("[v0] NIK already exists:", data.nik)
      return NextResponse.json({ success: false, error: "NIK sudah terdaftar" }, { status: 400 })
    }

    // Generate new IDs
    const newAnggotaId = getNextAnggotaId()
    const newUserId = getNextUserId()

    // Add new anggota
    const newAnggota: AnggotaData = {
      id: newAnggotaId,
      namaLengkap: data.namaLengkap,
      nik: data.nik,
      alamat: data.alamat,
      noTelepon: data.noTelepon,
      email: data.email,
      tanggalBergabung: new Date().toISOString().split("T")[0],
    }
    addAnggota(newAnggota)

    // Add new user
    const newUser: User = {
      id: newUserId,
      username: data.username,
      password: data.password, // In production, hash this with bcrypt
      namaLengkap: data.namaLengkap,
      email: data.email,
      role: "anggota",
      anggotaId: newAnggotaId,
    }
    addUser(newUser)

    console.log("[v0] Registration successful for:", data.username)

    return NextResponse.json({ success: true, message: "Registrasi berhasil! Silakan login." })
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ success: false, error: "Terjadi kesalahan saat registrasi" }, { status: 500 })
  }
}
