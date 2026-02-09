"use client"

import { useState } from "react"
import type { AnggotaWithScore } from "@/lib/db-types"
import { Trophy, Medal, Award, Download, Info } from "lucide-react"
import { generateRankingPDF } from "@/lib/pdf-generator"

interface RankingLaporanViewProps {
  rankingData: AnggotaWithScore[]
  isAdmin: boolean
}

export default function RankingLaporanView({ rankingData, isAdmin }: RankingLaporanViewProps) {
  const [periode] = useState("2024-12")

  const topThree = isAdmin ? rankingData.slice(0, 3) : rankingData

  const handleExportPDF = () => {
    console.log("[v0] Exporting PDF for periode:", periode)
    console.log("[v0] Ranking data:", rankingData)

    try {
      generateRankingPDF({
        periode,
        rankingData: rankingData.map((anggota) => ({
          ranking_posisi: anggota.ranking_posisi,
          nama: anggota.nama,
          nik: anggota.nik,
          no_telepon: anggota.no_telepon,
          total_nilai: anggota.total_nilai || 0,
        })),
      })
    } catch (error) {
      console.error("[v0] Error exporting PDF:", error)
      alert("Terjadi kesalahan saat mengekspor PDF. Silakan coba lagi.")
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text">{isAdmin ? "Ranking & Laporan" : "Ranking Saya"}</h1>
        {isAdmin && (
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 bg-success text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        )}
      </div>

      {!isAdmin && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-800">
            <p className="font-semibold mb-1">Informasi Ranking</p>
            <p>Berikut adalah posisi ranking Anda berdasarkan penilaian periode {periode}.</p>
          </div>
        </div>
      )}

      {/* Periode Info */}
      <div className="bg-gradient-to-r from-primary to-primary-light text-white rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-primary-light text-sm">Periode Penilaian</p>
            <p className="text-2xl font-bold mt-1">{periode}</p>
          </div>
          <div className="text-right">
            <p className="text-primary-light text-sm">{isAdmin ? "Total Anggota Dinilai" : "Peringkat Anda"}</p>
            <p className="text-2xl font-bold mt-1">
              {isAdmin ? rankingData.length : `#${rankingData[0]?.ranking_posisi || "-"}`}
            </p>
          </div>
        </div>
      </div>

      {/* Top Winners Display */}
      {isAdmin && topThree.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topThree.slice(0, 3).map((anggota, index) => (
            <div
              key={anggota.id}
              className={`bg-surface rounded-xl p-6 shadow-lg border-2 ${
                index === 0 ? "border-yellow-400" : index === 1 ? "border-gray-300" : "border-orange-400"
              }`}
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4">
                  {index === 0 && <Trophy className="w-12 h-12 text-yellow-400" />}
                  {index === 1 && <Medal className="w-12 h-12 text-gray-400" />}
                  {index === 2 && <Award className="w-12 h-12 text-orange-400" />}
                </div>
                <div
                  className={`inline-block px-3 py-1 rounded-full text-sm font-bold mb-2 ${
                    index === 0
                      ? "bg-yellow-100 text-yellow-800"
                      : index === 1
                        ? "bg-gray-100 text-gray-700"
                        : "bg-orange-100 text-orange-800"
                  }`}
                >
                  Peringkat {anggota.ranking_posisi}
                </div>
                <h3 className="font-bold text-lg text-text mb-1">{anggota.nama}</h3>
                <p className="text-sm text-text-secondary mb-3">{anggota.nik}</p>
                <div className="bg-primary/10 rounded-lg p-3">
                  <p className="text-xs text-text-muted uppercase tracking-wide">Skor Total</p>
                  <p className="text-2xl font-bold text-primary">{((anggota.total_nilai || 0) * 100).toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isAdmin && rankingData.length > 0 && (
        <div className="bg-surface rounded-xl p-8 shadow-lg border-2 border-primary">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 bg-primary/10">
              <Trophy className="w-12 h-12 text-primary" />
            </div>
            <div className="inline-block px-4 py-2 rounded-full text-base font-bold mb-3 bg-primary text-white">
              Peringkat {rankingData[0].ranking_posisi}
            </div>
            <h3 className="font-bold text-2xl text-text mb-2">{rankingData[0].nama}</h3>
            <p className="text-base text-text-secondary mb-4">{rankingData[0].nik}</p>
            <div className="bg-primary/10 rounded-lg p-4 max-w-xs mx-auto">
              <p className="text-sm text-text-muted uppercase tracking-wide">Skor Total Anda</p>
              <p className="text-4xl font-bold text-primary mt-1">
                {((rankingData[0].total_nilai || 0) * 100).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Full Ranking Table */}
      {isAdmin && (
        <div className="bg-surface rounded-xl shadow-sm border border-border overflow-hidden">
          <div className="px-6 py-4 bg-surface-secondary border-b border-border">
            <h3 className="font-semibold text-text">Peringkat Lengkap</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface-secondary">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Peringkat
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Nama Anggota
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    NIK
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    No. Telepon
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Skor Total
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rankingData.map((anggota) => (
                  <tr
                    key={anggota.id}
                    className={`hover:bg-surface-secondary transition-colors ${
                      anggota.ranking_posisi && anggota.ranking_posisi <= 3 ? "bg-primary/5" : ""
                    }`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                            anggota.ranking_posisi === 1
                              ? "bg-yellow-100 text-yellow-800"
                              : anggota.ranking_posisi === 2
                                ? "bg-gray-100 text-gray-700"
                                : anggota.ranking_posisi === 3
                                  ? "bg-orange-100 text-orange-800"
                                  : "bg-surface-secondary text-text-secondary"
                          }`}
                        >
                          {anggota.ranking_posisi}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-text">{anggota.nama}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-mono text-text-secondary">{anggota.nik}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text">{anggota.no_telepon}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="text-sm font-bold text-primary">
                        {((anggota.total_nilai || 0) * 100).toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      {anggota.ranking_posisi && anggota.ranking_posisi <= 3 && (
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                          Top Performer
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Metode Perhitungan Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h4 className="font-semibold text-blue-900 mb-3">Metode Perhitungan: SAW (Simple Additive Weighting)</h4>
        <div className="text-sm text-blue-800 space-y-2">
          <p>
            Sistem ini menggunakan metode SAW untuk menghitung ranking anggota berdasarkan kriteria yang telah
            ditentukan.
          </p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Nilai kriteria dinormalisasi berdasarkan jenis (benefit/cost)</li>
            <li>Nilai normalisasi dikalikan dengan bobot masing-masing kriteria</li>
            <li>Total skor dihitung dari penjumlahan seluruh nilai terbobot</li>
            <li>Anggota diurutkan berdasarkan total skor tertinggi</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
