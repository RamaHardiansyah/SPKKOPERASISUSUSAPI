"use client"

import { useState, useEffect } from "react"
import { dataStore } from "@/lib/data-store"
import type { Anggota } from "@/lib/db-types"
import { Search, Plus, Edit, Trash2, X } from "lucide-react"

export default function ManajemenAnggotaView() {
  const [anggota, setAnggota] = useState<Anggota[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [currentAnggota, setCurrentAnggota] = useState<Partial<Anggota>>({})

  useEffect(() => {
    const loadData = () => {
      const freshData = dataStore.getAnggota()
      setAnggota(freshData)
    }

    loadData()

    const interval = setInterval(loadData, 1000)

    return () => clearInterval(interval)
  }, [])

  const filteredAnggota = anggota.filter(
    (a) => a.nama.toLowerCase().includes(searchTerm.toLowerCase()) || a.nik.includes(searchTerm),
  )

  const handleAddAnggota = () => {
    setIsEditing(false)
    setCurrentAnggota({
      nama: "",
      nik: "",
      alamat: "",
      no_telepon: "",
      email: "",
      status: "aktif",
    })
    setIsModalOpen(true)
  }

  const handleEditAnggota = (a: Anggota) => {
    setIsEditing(true)
    setCurrentAnggota(a)
    setIsModalOpen(true)
  }

  const handleDeleteAnggota = (id: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus anggota ini?")) {
      const newAnggota = anggota.filter((a) => a.id !== id)
      setAnggota(newAnggota)
      dataStore.setAnggota(newAnggota)
    }
  }

  const handleSaveAnggota = () => {
    if (!currentAnggota.nama || !currentAnggota.nik) {
      alert("Nama dan NIK wajib diisi!")
      return
    }

    let newAnggota: Anggota[]
    if (isEditing && currentAnggota.id) {
      newAnggota = anggota.map((a) => (a.id === currentAnggota.id ? ({ ...a, ...currentAnggota } as Anggota) : a))
    } else {
      const newId = anggota.length > 0 ? Math.max(...anggota.map((a) => a.id)) + 1 : 1
      const tanggal = new Date().toISOString().split("T")[0]
      newAnggota = [
        ...anggota,
        {
          ...currentAnggota,
          id: newId,
          tanggal_bergabung: tanggal,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        } as Anggota,
      ]
    }

    setAnggota(newAnggota)
    dataStore.setAnggota(newAnggota)
    setIsModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text">Manajemen Anggota</h1>
        <button
          onClick={handleAddAnggota}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tambah Anggota
        </button>
      </div>

      {/* Search */}
      <div className="bg-surface rounded-xl p-4 shadow-sm border border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            placeholder="Cari berdasarkan nama atau NIK..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface rounded-xl shadow-sm border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface-secondary">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  No
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  NIK
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Nama
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Alamat
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  No. Telepon
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredAnggota.map((a, index) => (
                <tr key={a.id} className="hover:bg-surface-secondary transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text">{index + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text font-mono">{a.nik}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text">{a.nama}</td>
                  <td className="px-6 py-4 text-sm text-text-secondary max-w-xs truncate">{a.alamat}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text">{a.no_telepon}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        a.status === "aktif" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditAnggota(a)}
                        className="text-info hover:text-blue-700 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteAnggota(a.id)}
                        className="text-danger hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold text-text">{isEditing ? "Edit Anggota" : "Tambah Anggota Baru"}</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-text-secondary hover:text-text transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Nama Lengkap *</label>
                <input
                  type="text"
                  value={currentAnggota.nama || ""}
                  onChange={(e) => setCurrentAnggota({ ...currentAnggota, nama: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Masukkan nama lengkap"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">NIK *</label>
                <input
                  type="text"
                  value={currentAnggota.nik || ""}
                  onChange={(e) => setCurrentAnggota({ ...currentAnggota, nik: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-mono"
                  placeholder="16 digit NIK"
                  maxLength={16}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Alamat</label>
                <textarea
                  value={currentAnggota.alamat || ""}
                  onChange={(e) => setCurrentAnggota({ ...currentAnggota, alamat: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Masukkan alamat lengkap"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">No. Telepon</label>
                  <input
                    type="tel"
                    value={currentAnggota.no_telepon || ""}
                    onChange={(e) => setCurrentAnggota({ ...currentAnggota, no_telepon: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="08xxxxxxxxxx"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Email</label>
                  <input
                    type="email"
                    value={currentAnggota.email || ""}
                    onChange={(e) => setCurrentAnggota({ ...currentAnggota, email: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Status</label>
                <select
                  value={currentAnggota.status || "aktif"}
                  onChange={(e) =>
                    setCurrentAnggota({ ...currentAnggota, status: e.target.value as "aktif" | "nonaktif" })
                  }
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="aktif">Aktif</option>
                  <option value="nonaktif">Non-aktif</option>
                </select>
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
                onClick={handleSaveAnggota}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
              >
                {isEditing ? "Simpan Perubahan" : "Tambah Anggota"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
