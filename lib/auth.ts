"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

const usersDatabase = [
  {
    id: "1",
    username: "admin",
    password: "admin123",
    namaLengkap: "Administrator",
    email: "admin@koperasi.com",
    role: "admin" as const,
    anggotaId: null,
  },
  {
    id: "2",
    username: "budi",
    password: "budi123",
    namaLengkap: "Budi Santoso",
    email: "budi@koperasi.com",
    role: "anggota" as const,
    anggotaId: "1",
  },
  {
    id: "3",
    username: "siti",
    password: "siti123",
    namaLengkap: "Siti Aminah",
    email: "siti@koperasi.com",
    role: "anggota" as const,
    anggotaId: "2",
  },
  {
    id: "4",
    username: "ahmad",
    password: "ahmad123",
    namaLengkap: "Ahmad Dahlan",
    email: "ahmad@koperasi.com",
    role: "anggota" as const,
    anggotaId: "3",
  },
  {
    id: "5",
    username: "dewi",
    password: "dewi123",
    namaLengkap: "Dewi Lestari",
    email: "dewi@koperasi.com",
    role: "anggota" as const,
    anggotaId: "4",
  },
]

export async function register(data: {
  username: string
  password: string
  namaLengkap: string
  nik: string
  alamat: string
  noTelepon: string
  email: string
}) {
  // Check if username already exists
  const usernameExists = usersDatabase.some((user) => user.username === data.username)
  if (usernameExists) {
    return { success: false, error: "Username sudah digunakan" }
  }

  // Check if email already exists
  const emailExists = usersDatabase.some((user) => user.email === data.email)
  if (emailExists) {
    return { success: false, error: "Email sudah terdaftar" }
  }

  // Check if NIK already exists
  const nikExists = usersDatabase.some((user) => user.nik === data.nik)
  if (nikExists) {
    return { success: false, error: "NIK sudah terdaftar" }
  }

  // Generate new ID
  const newId = String(usersDatabase.length + 1)

  usersDatabase.push({
    id: newId,
    username: data.username,
    password: data.password,
    namaLengkap: data.namaLengkap,
    email: data.email,
    nik: data.nik,
    role: "anggota" as const,
    anggotaId: newId,
  })

  return { success: true, anggotaId: newId }
}

export async function login(username: string, password: string) {
  const user = usersDatabase.find((u) => u.username === username)

  if (!user || user.password !== password) {
    return { success: false, error: "Username atau password salah" }
  }

  const userData = {
    id: user.id,
    username: user.username,
    namaLengkap: user.namaLengkap,
    email: user.email,
    role: user.role,
    anggotaId: user.anggotaId,
  }

  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000)

  const cookieStore = await cookies()
  cookieStore.set("session", JSON.stringify(userData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  })

  return { success: true }
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete("session")
  redirect("/login")
}

export async function getSession() {
  const cookieStore = await cookies()
  const sessionData = cookieStore.get("session")?.value

  if (!sessionData) {
    return null
  }

  try {
    const userData = JSON.parse(sessionData)
    return userData
  } catch {
    return null
  }
}

export async function requireAuth() {
  const session = await getSession()

  if (!session) {
    redirect("/login")
  }

  return session
}

export async function requireAdmin() {
  const session = await requireAuth()

  if (session.role !== "admin") {
    redirect("/dashboard")
  }

  return session
}
