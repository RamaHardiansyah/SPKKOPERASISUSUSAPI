import { sampleAnggota, sampleKriteria, samplePenilaian } from "./sample-data"
import type { Anggota, Kriteria, Penilaian } from "./db-types"

class DataStore {
  private storageKey = "koperasi_data"

  getAnggota(): Anggota[] {
    if (typeof window === "undefined") return sampleAnggota
    const stored = localStorage.getItem(`${this.storageKey}_anggota`)
    return stored ? JSON.parse(stored) : sampleAnggota
  }

  setAnggota(anggota: Anggota[]): void {
    if (typeof window === "undefined") return
    localStorage.setItem(`${this.storageKey}_anggota`, JSON.stringify(anggota))
  }

  getKriteria(): Kriteria[] {
    if (typeof window === "undefined") return sampleKriteria
    const stored = localStorage.getItem(`${this.storageKey}_kriteria`)
    return stored ? JSON.parse(stored) : sampleKriteria
  }

  setKriteria(kriteria: Kriteria[]): void {
    if (typeof window === "undefined") return
    localStorage.setItem(`${this.storageKey}_kriteria`, JSON.stringify(kriteria))
  }

  getPenilaian(): Penilaian[] {
    if (typeof window === "undefined") return samplePenilaian
    const stored = localStorage.getItem(`${this.storageKey}_penilaian`)
    return stored ? JSON.parse(stored) : samplePenilaian
  }

  setPenilaian(penilaian: Penilaian[]): void {
    if (typeof window === "undefined") return
    localStorage.setItem(`${this.storageKey}_penilaian`, JSON.stringify(penilaian))
  }
}

export const dataStore = new DataStore()
