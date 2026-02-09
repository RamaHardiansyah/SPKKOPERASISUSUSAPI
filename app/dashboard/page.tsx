"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Users, ClipboardList, FileCheck, Trophy, LogOut, User } from "lucide-react"
import { dataStore } from "@/lib/data-store"
import { hitungRanking } from "@/lib/ranking-calculator"
import { logout, getSession } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import DashboardView from "@/components/dashboard-view"
import ManajemenAnggotaView from "@/components/manajemen-anggota-view"
import KriteriaPenilaianView from "@/components/kriteria-penilaian-view"
import PenilaianView from "@/components/penilaian-view"
import RankingLaporanView from "@/components/ranking-laporan-view"
import type { Anggota, Kriteria, Penilaian } from "@/lib/db-types"

type TabType = "dashboard" | "anggota" | "kriteria" | "penilaian" | "ranking"

export default function DashboardPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabType>("dashboard")
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [anggotaData, setAnggotaData] = useState<Anggota[]>([])
  const [kriteriaData, setKriteriaData] = useState<Kriteria[]>([])
  const [penilaianData, setPenilaianData] = useState<Penilaian[]>([])
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const checkAuth = async () => {
      const session = await getSession()
      if (!session) {
        router.push("/login")
      } else {
        setUser(session)
        setIsLoading(false)
      }
    }
    checkAuth()
  }, [router])

  useEffect(() => {
    if (!isLoading && user) {
      setAnggotaData(dataStore.getAnggota())
      setKriteriaData(dataStore.getKriteria())
      setPenilaianData(dataStore.getPenilaian())
    }
  }, [isLoading, user, activeTab, refreshKey])

  const refreshData = () => {
    setRefreshKey((prev) => prev + 1)
  }

  const handleLogout = async () => {
    await logout()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-text-muted">Memuat...</p>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const isAdmin = user.role === "admin"
  const filteredAnggota = isAdmin ? anggotaData : anggotaData.filter((a) => a.id === user.anggotaId)

  const filteredPenilaian = isAdmin ? penilaianData : penilaianData.filter((p) => p.anggota_id === user.anggotaId)

  const totalAnggota = anggotaData.filter((a) => a.status === "aktif").length
  const totalKriteria = kriteriaData.length
  const totalPenilaian = penilaianData.length
  const rankingData = hitungRanking(anggotaData, kriteriaData, penilaianData)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Koperasi Susu Sapi Makmur</h1>
              <p className="text-primary-light text-sm mt-1">Selamat datang di sistem manajemen koperasi</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 bg-primary-dark px-4 py-2 rounded-lg">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">{user.namaLengkap}</span>
                  <span className="text-xs text-primary-light capitalize">{user.role}</span>
                </div>
              </div>
              <Button onClick={handleLogout} variant="ghost" size="sm" className="text-white hover:bg-primary-dark">
                <LogOut className="w-4 h-4 mr-2" />
                Keluar
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-surface border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
                activeTab === "dashboard"
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-text-secondary hover:text-primary hover:bg-surface-secondary"
              }`}
            >
              <Trophy className="w-4 h-4" />
              Dashboard
            </button>
            {isAdmin && (
              <button
                onClick={() => setActiveTab("anggota")}
                className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
                  activeTab === "anggota"
                    ? "border-primary text-primary bg-primary/5"
                    : "border-transparent text-text-secondary hover:text-primary hover:bg-surface-secondary"
                }`}
              >
                <Users className="w-4 h-4" />
                Manajemen Anggota
              </button>
            )}
            {isAdmin && (
              <button
                onClick={() => setActiveTab("kriteria")}
                className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
                  activeTab === "kriteria"
                    ? "border-primary text-primary bg-primary/5"
                    : "border-transparent text-text-secondary hover:text-primary hover:bg-surface-secondary"
                }`}
              >
                <ClipboardList className="w-4 h-4" />
                Kriteria Penilaian
              </button>
            )}
            <button
              onClick={() => setActiveTab("penilaian")}
              className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
                activeTab === "penilaian"
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-text-secondary hover:text-primary hover:bg-surface-secondary"
              }`}
            >
              <FileCheck className="w-4 h-4" />
              {isAdmin ? "Penilaian" : "Penilaian Saya"}
            </button>
            <button
              onClick={() => setActiveTab("ranking")}
              className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
                activeTab === "ranking"
                  ? "border-primary text-primary bg-primary/5"
                  : "border-transparent text-text-secondary hover:text-primary hover:bg-surface-secondary"
              }`}
            >
              <Trophy className="w-4 h-4" />
              {isAdmin ? "Ranking & Laporan" : "Ranking Saya"}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === "dashboard" && (
          <DashboardView
            totalAnggota={totalAnggota}
            totalKriteria={totalKriteria}
            totalPenilaian={totalPenilaian}
            rankingData={rankingData}
            isAdmin={isAdmin}
          />
        )}
        {activeTab === "anggota" && isAdmin && <ManajemenAnggotaView />}
        {activeTab === "kriteria" && isAdmin && <KriteriaPenilaianView />}
        {activeTab === "penilaian" && (
          <PenilaianView
            anggotaData={filteredAnggota}
            penilaianData={filteredPenilaian}
            isAdmin={isAdmin}
            currentUserId={user.anggotaId}
          />
        )}
        {activeTab === "ranking" && (
          <RankingLaporanView
            rankingData={isAdmin ? rankingData : rankingData.filter((r) => r.id === user.anggotaId)}
            isAdmin={isAdmin}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-border mt-12">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-text-muted text-sm">© 2025 Koperasi Susu Sapi Makmur. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
