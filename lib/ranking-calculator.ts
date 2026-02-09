import type { Anggota, Kriteria, Penilaian, AnggotaWithScore } from "./db-types"

export interface NormalisasiResult {
  anggota_id: number
  kriteria_id: number
  nilai_asli: number
  nilai_normalisasi: number
}

export function hitungNormalisasi(penilaian: Penilaian[], kriteria: Kriteria[]): NormalisasiResult[] {
  const hasil: NormalisasiResult[] = []

  kriteria.forEach((k) => {
    const nilaiKriteria = penilaian.filter((p) => p.kriteria_id === k.id)
    const nilaiArray = nilaiKriteria.map((p) => p.nilai)

    if (nilaiArray.length === 0) return

    const maxNilai = Math.max(...nilaiArray)
    const minNilai = Math.min(...nilaiArray)

    nilaiKriteria.forEach((p) => {
      let nilaiNormalisasi: number

      if (k.jenis === "benefit") {
        // Untuk kriteria benefit: normalisasi = nilai / max
        nilaiNormalisasi = maxNilai > 0 ? p.nilai / maxNilai : 0
      } else {
        // Untuk kriteria cost: normalisasi = min / nilai
        nilaiNormalisasi = p.nilai > 0 ? minNilai / p.nilai : 0
      }

      hasil.push({
        anggota_id: p.anggota_id,
        kriteria_id: p.kriteria_id,
        nilai_asli: p.nilai,
        nilai_normalisasi: nilaiNormalisasi,
      })
    })
  })

  return hasil
}

export function hitungRanking(anggota: Anggota[], kriteria: Kriteria[], penilaian: Penilaian[]): AnggotaWithScore[] {
  // Normalisasi nilai
  const normalisasi = hitungNormalisasi(penilaian, kriteria)

  // Hitung skor akhir untuk setiap anggota
  const hasilAnggota: AnggotaWithScore[] = anggota.map((a) => {
    const nilaiAnggota = normalisasi.filter((n) => n.anggota_id === a.id)

    let totalNilai = 0
    nilaiAnggota.forEach((n) => {
      const kriteriaData = kriteria.find((k) => k.id === n.kriteria_id)
      if (kriteriaData) {
        const bobot = kriteriaData.bobot / 100 // Convert percentage to decimal
        totalNilai += n.nilai_normalisasi * bobot
      }
    })

    return {
      ...a,
      total_nilai: totalNilai,
      penilaian: penilaian.filter((p) => p.anggota_id === a.id),
    }
  })

  // Urutkan berdasarkan total nilai (descending)
  hasilAnggota.sort((a, b) => (b.total_nilai || 0) - (a.total_nilai || 0))

  // Tambahkan ranking posisi
  hasilAnggota.forEach((a, index) => {
    a.ranking_posisi = index + 1
  })

  return hasilAnggota
}
