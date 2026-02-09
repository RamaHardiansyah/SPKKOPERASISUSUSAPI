// Mock database yang shared across all API routes
// Data ini akan persist selama server berjalan

export interface User {
  id: string
  username: string
  password: string
  namaLengkap: string
  email: string
  role: "admin" | "anggota"
  anggotaId: string | null
}

export interface AnggotaData {
  id: string
  namaLengkap: string
  nik: string
  alamat: string
  noTelepon: string
  email: string
  tanggalBergabung: string
}

// Shared database - akan persist di memory selama server running
export const usersDatabase: User[] = [
  {
    id: "1",
    username: "admin",
    password: "admin123",
    namaLengkap: "Administrator",
    email: "admin@koperasi.com",
    role: "admin",
    anggotaId: null,
  },
  {
    id: "2",
    username: "budi",
    password: "budi123",
    namaLengkap: "Budi Santoso",
    email: "budi@koperasi.com",
    role: "anggota",
    anggotaId: "1",
  },
  {
    id: "3",
    username: "siti",
    password: "siti123",
    namaLengkap: "Siti Aminah",
    email: "siti@koperasi.com",
    role: "anggota",
    anggotaId: "2",
  },
  {
    id: "4",
    username: "ahmad",
    password: "ahmad123",
    namaLengkap: "Ahmad Dahlan",
    email: "ahmad@koperasi.com",
    role: "anggota",
    anggotaId: "3",
  },
  {
    id: "5",
    username: "dewi",
    password: "dewi123",
    namaLengkap: "Dewi Lestari",
    email: "dewi@koperasi.com",
    role: "anggota",
    anggotaId: "4",
  },
]

export const anggotaDatabase: AnggotaData[] = [
  {
    id: "1",
    namaLengkap: "Budi Santoso",
    nik: "3201010101010001",
    alamat: "Jl. Merdeka No. 1",
    noTelepon: "081234567801",
    email: "budi@koperasi.com",
    tanggalBergabung: "2024-01-01",
  },
  {
    id: "2",
    namaLengkap: "Siti Aminah",
    nik: "3201010101010002",
    alamat: "Jl. Mawar No. 2",
    noTelepon: "081234567802",
    email: "siti@koperasi.com",
    tanggalBergabung: "2024-01-01",
  },
  {
    id: "3",
    namaLengkap: "Ahmad Dahlan",
    nik: "3201010101010003",
    alamat: "Jl. Melati No. 3",
    noTelepon: "081234567803",
    email: "ahmad@koperasi.com",
    tanggalBergabung: "2024-01-01",
  },
  {
    id: "4",
    namaLengkap: "Dewi Lestari",
    nik: "3201010101010004",
    alamat: "Jl. Kenanga No. 4",
    noTelepon: "081234567804",
    email: "dewi@koperasi.com",
    tanggalBergabung: "2024-01-01",
  },
]

// Helper functions
export function findUserByUsername(username: string): User | undefined {
  return usersDatabase.find((user) => user.username === username)
}

export function findUserByEmail(email: string): User | undefined {
  return usersDatabase.find((user) => user.email === email)
}

export function findAnggotaByNIK(nik: string): AnggotaData | undefined {
  return anggotaDatabase.find((anggota) => anggota.nik === nik)
}

export function addUser(user: User): void {
  usersDatabase.push(user)
  console.log("[v0] User added:", user.username, "Total users:", usersDatabase.length)
}

export function addAnggota(anggota: AnggotaData): void {
  anggotaDatabase.push(anggota)
  console.log("[v0] Anggota added:", anggota.namaLengkap, "Total anggota:", anggotaDatabase.length)
}

export function getNextUserId(): string {
  return String(usersDatabase.length + 1)
}

export function getNextAnggotaId(): string {
  return String(anggotaDatabase.length + 1)
}
