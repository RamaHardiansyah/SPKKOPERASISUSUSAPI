export interface Anggota {
  id: number
  nama: string
  nik: string
  alamat: string
  no_telepon: string
  tanggal_bergabung: string
  status: "aktif" | "tidak_aktif"
  created_at: string
  updated_at: string
}

export interface Kriteria {
  id: number
  nama_kriteria: string
  bobot: number
  jenis: "benefit" | "cost"
  deskripsi: string
  created_at: string
  updated_at: string
}

export interface Penilaian {
  id: number
  anggota_id: number
  kriteria_id: number
  nilai: number
  periode: string
  catatan: string
  created_at: string
  updated_at: string
}

export interface Ranking {
  id: number
  anggota_id: number
  periode: string
  total_nilai: number
  ranking_posisi: number
  metode: string
  created_at: string
}

export interface AnggotaWithScore extends Anggota {
  total_nilai?: number
  ranking_posisi?: number
  penilaian?: PenilaianWithKriteria[]
}

export interface PenilaianWithKriteria extends Penilaian {
  kriteria?: Kriteria
  anggota?: Anggota
}
