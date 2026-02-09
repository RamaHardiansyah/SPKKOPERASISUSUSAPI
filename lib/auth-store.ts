import { dataStore } from "./data-store"

export function createAnggotaFromUser(
  userId: string,
  data: {
    namaLengkap: string
    nik: string
    alamat: string
    noTelepon: string
    email: string
  },
) {
  const anggota = dataStore.getAnggota()

  // Check if anggota already exists
  const exists = anggota.some((a) => a.nik === data.nik)
  if (exists) return

  const newId = anggota.length > 0 ? Math.max(...anggota.map((a) => a.id)) + 1 : 1
  const tanggal = new Date().toISOString().split("T")[0]

  const newAnggota = {
    id: newId,
    nama: data.namaLengkap,
    nik: data.nik,
    alamat: data.alamat,
    no_telepon: data.noTelepon,
    email: data.email,
    status: "aktif" as const,
    tanggal_bergabung: tanggal,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  anggota.push(newAnggota)
  dataStore.setAnggota(anggota)
}
