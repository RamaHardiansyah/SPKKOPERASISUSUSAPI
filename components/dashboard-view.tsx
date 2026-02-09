import { Users, ClipboardList, FileCheck, Trophy, CheckCircle } from "lucide-react"
import type { AnggotaWithScore } from "@/lib/db-types"

interface DashboardViewProps {
  totalAnggota: number
  totalKriteria: number
  totalPenilaian: number
  rankingData: AnggotaWithScore[]
  isAdmin: boolean
}

export default function DashboardView({
  totalAnggota,
  totalKriteria,
  totalPenilaian,
  rankingData,
  isAdmin,
}: DashboardViewProps) {
  const displayRankingData = isAdmin ? rankingData : rankingData.slice(0, 1)

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface rounded-xl p-6 shadow-sm border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Total Anggota</p>
              <p className="text-3xl font-bold text-primary mt-2">{totalAnggota}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-6 shadow-sm border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Kriteria</p>
              <p className="text-3xl font-bold text-success mt-2">{totalKriteria}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <ClipboardList className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-6 shadow-sm border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Penilaian</p>
              <p className="text-3xl font-bold text-warning mt-2">{totalPenilaian}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <FileCheck className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-6 shadow-sm border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Ranking</p>
              <p className="text-3xl font-bold text-primary-light mt-2">{rankingData.length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Trophy className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-surface rounded-xl p-6 shadow-sm border border-border">
        <h2 className="text-xl font-bold text-text mb-4">Fitur Sistem Koperasi</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-text">Manajemen Anggota Koperasi</h3>
              <p className="text-sm text-text-secondary mt-1">Kelola data anggota dengan mudah dan terstruktur</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-text">Kriteria Penilaian Fleksibel</h3>
              <p className="text-sm text-text-secondary mt-1">Atur kriteria penilaian sesuai kebutuhan koperasi</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-text">Sistem Penilaian Otomatis</h3>
              <p className="text-sm text-text-secondary mt-1">Hitung nilai anggota secara otomatis dengan metode SAW</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-text">Laporan & Ranking Real-time</h3>
              <p className="text-sm text-text-secondary mt-1">Monitor performa anggota dengan ranking yang akurat</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performers */}
      <div className="bg-surface rounded-xl p-6 shadow-sm border border-border">
        <h2 className="text-xl font-bold text-text mb-4">{isAdmin ? "Top 3 Anggota Terbaik" : "Ranking Anda"}</h2>
        <div className="space-y-3">
          {displayRankingData.map((anggota) => (
            <div key={anggota.id} className="flex items-center justify-between p-4 bg-surface-secondary rounded-lg">
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    anggota.ranking_posisi === 1
                      ? "bg-yellow-400 text-yellow-900"
                      : anggota.ranking_posisi === 2
                        ? "bg-gray-300 text-gray-700"
                        : "bg-orange-400 text-orange-900"
                  }`}
                >
                  {anggota.ranking_posisi}
                </div>
                <div>
                  <p className="font-semibold text-text">{anggota.nama}</p>
                  <p className="text-sm text-text-secondary">{anggota.nik}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary text-lg">{((anggota.total_nilai || 0) * 100).toFixed(2)}</p>
                <p className="text-xs text-text-muted">Skor Total</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
