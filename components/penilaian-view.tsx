"use client"

import { useState, useEffect } from "react"
import { dataStore } from "@/lib/data-store"
import type { Anggota, Kriteria, Penilaian } from "@/lib/db-types"
import { Save, Calendar, Info } from "lucide-react"

interface PenilaianViewProps {
  anggotaData: Anggota[]
  penilaianData: Penilaian[]
  isAdmin: boolean
  currentUserId: string | null
}

export default function PenilaianView({ anggotaData, penilaianData, isAdmin, currentUserId }: PenilaianViewProps) {
  const [kriteria, setKriteria] = useState<Kriteria[]>([])
  const [selectedAnggota, setSelectedAnggota] = useState<number>(anggotaData[0]?.id || 1)
  const [periode, setPeriode] = useState("2024-12")
  const [nilaiInput, setNilaiInput] = useState<Record<number, { nilai: number; catatan: string }>>({})

  useEffect(() => {
    setKriteria(dataStore.getKriteria())
  }, [])

  const currentAnggota = anggotaData.find((a) => a.id === selectedAnggota)

  useEffect(() => {
    const currentPenilaian = penilaianData.filter((p) => p.anggota_id === selectedAnggota && p.periode === periode)
    const initialValues: Record<number, { nilai: number; catatan: string }> = {}
    currentPenilaian.forEach((p) => {
      initialValues[p.kriteria_id] = {
        nilai: p.nilai,
        catatan: p.catatan || "",
      }
    })
    setNilaiInput(initialValues)
  }, [selectedAnggota, periode, penilaianData])

  const handleSavePenilaian = () => {
    const hasEmptyValues = kriteria.some((k) => !nilaiInput[k.id] || nilaiInput[k.id].nilai === 0)

    if (hasEmptyValues) {
      alert("Mohon lengkapi semua nilai kriteria!")
      return
    }

    const currentPenilaianData = dataStore.getPenilaian()
    const filteredPenilaian = currentPenilaianData.filter(
      (p) => !(p.anggota_id === selectedAnggota && p.periode === periode),
    )

    const newPenilaianEntries: Penilaian[] = kriteria.map((k, index) => ({
      id: currentPenilaianData.length > 0 ? Math.max(...currentPenilaianData.map((p) => p.id)) + index + 1 : index + 1,
      anggota_id: selectedAnggota,
      kriteria_id: k.id,
      nilai: nilaiInput[k.id].nilai,
      periode: periode,
      catatan: nilaiInput[k.id].catatan,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }))

    const updatedPenilaian = [...filteredPenilaian, ...newPenilaianEntries]
    dataStore.setPenilaian(updatedPenilaian)

    alert("Penilaian berhasil disimpan!")
  }

  const handleNilaiChange = (kriteriaId: number, field: "nilai" | "catatan", value: string | number) => {
    setNilaiInput({
      ...nilaiInput,
      [kriteriaId]: {
        ...nilaiInput[kriteriaId],
        [field]: field === "nilai" ? Number(value) : value,
      },
    })
  }

  const currentPenilaian = penilaianData.filter((p) => p.anggota_id === selectedAnggota && p.periode === periode)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text">{isAdmin ? "Input Penilaian" : "Penilaian Saya"}</h1>
        {isAdmin && (
          <button
            onClick={handleSavePenilaian}
            className="flex items-center gap-2 bg-success text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Save className="w-4 h-4" />
            Simpan Penilaian
          </button>
        )}
      </div>

      {!isAdmin && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-800">
            <p className="font-semibold mb-1">Informasi Penilaian</p>
            <p>Anda dapat melihat riwayat penilaian yang telah diberikan oleh admin untuk periode ini.</p>
          </div>
        </div>
      )}

      {/* Selection Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {isAdmin && (
          <div className="bg-surface rounded-xl p-6 shadow-sm border border-border">
            <label className="block text-sm font-medium text-text-secondary mb-2">Pilih Anggota</label>
            <select
              value={selectedAnggota}
              onChange={(e) => setSelectedAnggota(Number(e.target.value))}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {anggotaData.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nama} - {a.nik}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className={`bg-surface rounded-xl p-6 shadow-sm border border-border ${!isAdmin ? "md:col-span-2" : ""}`}>
          <label className="block text-sm font-medium text-text-secondary mb-2">Periode Penilaian</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="month"
              value={periode}
              onChange={(e) => isAdmin && setPeriode(e.target.value)}
              readOnly={!isAdmin}
              className={`w-full pl-10 pr-4 py-2 border border-border rounded-lg ${
                isAdmin
                  ? "bg-surface cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
                  : "bg-surface-secondary cursor-not-allowed"
              }`}
            />
          </div>
        </div>
      </div>

      {/* Anggota Info */}
      {currentAnggota && (
        <div className="bg-gradient-to-r from-primary to-primary-light text-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-2">Informasi Anggota</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-primary-light text-sm">Nama</p>
              <p className="font-semibold">{currentAnggota.nama}</p>
            </div>
            <div>
              <p className="text-primary-light text-sm">NIK</p>
              <p className="font-semibold font-mono">{currentAnggota.nik}</p>
            </div>
            <div>
              <p className="text-primary-light text-sm">No. Telepon</p>
              <p className="font-semibold">{currentAnggota.no_telepon}</p>
            </div>
          </div>
        </div>
      )}

      {/* Penilaian Form */}
      <div className="bg-surface rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="px-6 py-4 bg-surface-secondary border-b border-border">
          <h3 className="font-semibold text-text">{isAdmin ? "Form Penilaian Kriteria" : "Riwayat Penilaian"}</h3>
        </div>
        <div className="p-6 space-y-4">
          {kriteria.map((k) => {
            const nilai = currentPenilaian.find((p) => p.kriteria_id === k.id)
            return (
              <div key={k.id} className="p-4 bg-surface-secondary rounded-lg border border-border-light">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-text">{k.nama_kriteria}</h4>
                    <p className="text-xs text-text-secondary mt-1">{k.deskripsi}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded font-semibold">
                        Bobot: {k.bobot}%
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded font-semibold ${
                          k.jenis === "benefit" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}
                      >
                        {k.jenis === "benefit" ? "Benefit" : "Cost"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1">Nilai</label>
                    <input
                      type="number"
                      value={nilaiInput[k.id]?.nilai || nilai?.nilai || 0}
                      onChange={(e) => handleNilaiChange(k.id, "nilai", e.target.value)}
                      disabled={!isAdmin}
                      className={`w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                        !isAdmin ? "bg-surface-secondary cursor-not-allowed" : ""
                      }`}
                      placeholder="Masukkan nilai"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1">Catatan</label>
                    <input
                      type="text"
                      value={nilaiInput[k.id]?.catatan || nilai?.catatan || ""}
                      onChange={(e) => handleNilaiChange(k.id, "catatan", e.target.value)}
                      disabled={!isAdmin}
                      className={`w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                        !isAdmin ? "bg-surface-secondary cursor-not-allowed" : ""
                      }`}
                      placeholder="Tambahkan catatan"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
