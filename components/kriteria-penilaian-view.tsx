"use client"

import { useState, useEffect } from "react"
import { dataStore } from "@/lib/data-store"
import type { Kriteria } from "@/lib/db-types"
import { Plus, Edit, Trash2, TrendingUp, TrendingDown, X } from "lucide-react"

export default function KriteriaPenilaianView() {
  const [kriteria, setKriteria] = useState<Kriteria[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [currentKriteria, setCurrentKriteria] = useState<Partial<Kriteria>>({})

  useEffect(() => {
    setKriteria(dataStore.getKriteria())
  }, [])

  const totalBobot = kriteria.reduce((sum, k) => sum + k.bobot, 0)

  const handleAddKriteria = () => {
    setIsEditing(false)
    setCurrentKriteria({
      nama_kriteria: "",
      deskripsi: "",
      bobot: 0,
      jenis: "benefit",
    })
    setIsModalOpen(true)
  }

  const handleEditKriteria = (k: Kriteria) => {
    setIsEditing(true)
    setCurrentKriteria(k)
    setIsModalOpen(true)
  }

  const handleDeleteKriteria = (id: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus kriteria ini?")) {
      const newKriteria = kriteria.filter((k) => k.id !== id)
      setKriteria(newKriteria)
      dataStore.setKriteria(newKriteria)
    }
  }

  const handleSaveKriteria = () => {
    if (!currentKriteria.nama_kriteria || !currentKriteria.bobot) {
      alert("Nama kriteria dan bobot wajib diisi!")
      return
    }

    let newKriteria: Kriteria[]
    if (isEditing && currentKriteria.id) {
      newKriteria = kriteria.map((k) => (k.id === currentKriteria.id ? ({ ...k, ...currentKriteria } as Kriteria) : k))
    } else {
      const newId = kriteria.length > 0 ? Math.max(...kriteria.map((k) => k.id)) + 1 : 1
      newKriteria = [
        ...kriteria,
        {
          ...currentKriteria,
          id: newId,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        } as Kriteria,
      ]
    }

    setKriteria(newKriteria)
    dataStore.setKriteria(newKriteria)
    setIsModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text">Kriteria Penilaian</h1>
        <button
          onClick={handleAddKriteria}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tambah Kriteria
        </button>
      </div>

      {/* Total Bobot */}
      <div className="bg-surface rounded-xl p-6 shadow-sm border border-border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-text-secondary text-sm font-medium">Total Bobot Kriteria</p>
            <p className="text-3xl font-bold text-primary mt-2">{totalBobot}%</p>
          </div>
          <div
            className={`px-4 py-2 rounded-lg font-semibold ${
              totalBobot === 100 ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {totalBobot === 100 ? "Valid" : "Perlu Penyesuaian"}
          </div>
        </div>
      </div>

      {/* Kriteria Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {kriteria.map((k) => (
          <div
            key={k.id}
            className="bg-surface rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-text text-lg">{k.nama_kriteria}</h3>
                  {k.jenis === "benefit" ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded">
                      <TrendingUp className="w-3 h-3" />
                      Benefit
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded">
                      <TrendingDown className="w-3 h-3" />
                      Cost
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-secondary">{k.deskripsi}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div>
                <p className="text-xs text-text-muted uppercase tracking-wide">Bobot</p>
                <p className="text-2xl font-bold text-primary">{k.bobot}%</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleEditKriteria(k)}
                  className="p-2 text-info hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteKriteria(k.id)}
                  className="p-2 text-danger hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex gap-3">
          <div className="w-5 h-5 bg-info rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-white text-xs font-bold">i</span>
          </div>
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">Informasi Kriteria</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>
                <strong>Benefit:</strong> Semakin tinggi nilai, semakin baik (contoh: Produksi Susu)
              </li>
              <li>
                <strong>Cost:</strong> Semakin rendah nilai, semakin baik (contoh: Biaya Operasional)
              </li>
              <li>
                <strong>Total bobot harus 100%</strong> untuk perhitungan yang akurat
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl shadow-xl max-w-xl w-full">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold text-text">{isEditing ? "Edit Kriteria" : "Tambah Kriteria Baru"}</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-text-secondary hover:text-text transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Nama Kriteria *</label>
                <input
                  type="text"
                  value={currentKriteria.nama_kriteria || ""}
                  onChange={(e) => setCurrentKriteria({ ...currentKriteria, nama_kriteria: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Contoh: Produksi Susu"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Deskripsi</label>
                <textarea
                  value={currentKriteria.deskripsi || ""}
                  onChange={(e) => setCurrentKriteria({ ...currentKriteria, deskripsi: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Deskripsi kriteria"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Bobot (%) *</label>
                  <input
                    type="number"
                    value={currentKriteria.bobot || 0}
                    onChange={(e) => setCurrentKriteria({ ...currentKriteria, bobot: Number(e.target.value) })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="0-100"
                    min="0"
                    max="100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Jenis *</label>
                  <select
                    value={currentKriteria.jenis || "benefit"}
                    onChange={(e) =>
                      setCurrentKriteria({ ...currentKriteria, jenis: e.target.value as "benefit" | "cost" })
                    }
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="benefit">Benefit (Semakin tinggi semakin baik)</option>
                    <option value="cost">Cost (Semakin rendah semakin baik)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border border-border rounded-lg hover:bg-surface-secondary transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleSaveKriteria}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
              >
                {isEditing ? "Simpan Perubahan" : "Tambah Kriteria"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
