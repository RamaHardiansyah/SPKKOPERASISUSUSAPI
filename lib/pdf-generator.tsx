export interface RankingPDFData {
  periode: string
  rankingData: Array<{
    ranking_posisi?: number
    nama: string
    nik: string
    no_telepon: string
    total_nilai: number
  }>
}

export function generateRankingPDF(data: RankingPDFData) {
  const { periode, rankingData } = data

  // Create HTML content for PDF
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 40px;
      color: #333;
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
      border-bottom: 3px solid #7c3aed;
      padding-bottom: 20px;
    }
    .header h1 {
      color: #7c3aed;
      margin: 0;
      font-size: 24px;
    }
    .header p {
      margin: 5px 0;
      color: #666;
    }
    .info-box {
      background: #f3f4f6;
      padding: 15px;
      border-radius: 8px;
      margin-bottom: 20px;
    }
    .info-box p {
      margin: 5px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
    }
    thead {
      background: #7c3aed;
      color: white;
    }
    th, td {
      padding: 12px;
      text-align: left;
      border: 1px solid #ddd;
    }
    th {
      font-weight: bold;
      font-size: 12px;
      text-transform: uppercase;
    }
    tbody tr:nth-child(even) {
      background: #f9fafb;
    }
    tbody tr:hover {
      background: #f3f4f6;
    }
    .rank-1 {
      background: #fef3c7 !important;
      font-weight: bold;
    }
    .rank-2 {
      background: #e5e7eb !important;
      font-weight: bold;
    }
    .rank-3 {
      background: #fed7aa !important;
      font-weight: bold;
    }
    .score {
      font-weight: bold;
      color: #7c3aed;
    }
    .footer {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 2px solid #e5e7eb;
      font-size: 11px;
      color: #666;
    }
    .method-info {
      background: #dbeafe;
      border-left: 4px solid #3b82f6;
      padding: 15px;
      margin-top: 20px;
      border-radius: 4px;
    }
    .method-info h3 {
      margin: 0 0 10px 0;
      color: #1e40af;
      font-size: 14px;
    }
    .method-info p {
      margin: 5px 0;
      font-size: 12px;
      color: #1e3a8a;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Koperasi Susu Sapi Makmur</h1>
    <p>Laporan Ranking Anggota</p>
  </div>

  <div class="info-box">
    <p><strong>Periode Penilaian:</strong> ${periode}</p>
    <p><strong>Tanggal Cetak:</strong> ${new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}</p>
    <p><strong>Total Anggota Dinilai:</strong> ${rankingData.length}</p>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 10%;">Peringkat</th>
        <th style="width: 30%;">Nama Anggota</th>
        <th style="width: 20%;">NIK</th>
        <th style="width: 20%;">No. Telepon</th>
        <th style="width: 20%; text-align: right;">Skor Total</th>
      </tr>
    </thead>
    <tbody>
      ${rankingData
        .map(
          (anggota) => `
        <tr class="${anggota.ranking_posisi === 1 ? "rank-1" : anggota.ranking_posisi === 2 ? "rank-2" : anggota.ranking_posisi === 3 ? "rank-3" : ""}">
          <td style="text-align: center; font-weight: bold;">${anggota.ranking_posisi}</td>
          <td>${anggota.nama}</td>
          <td>${anggota.nik}</td>
          <td>${anggota.no_telepon}</td>
          <td style="text-align: right;" class="score">${((anggota.total_nilai || 0) * 100).toFixed(2)}</td>
        </tr>
      `,
        )
        .join("")}
    </tbody>
  </table>

  <div class="method-info">
    <h3>Metode Perhitungan: SAW (Simple Additive Weighting)</h3>
    <p>• Nilai kriteria dinormalisasi berdasarkan jenis (benefit/cost)</p>
    <p>• Nilai normalisasi dikalikan dengan bobot masing-masing kriteria</p>
    <p>• Total skor dihitung dari penjumlahan seluruh nilai terbobot</p>
    <p>• Anggota diurutkan berdasarkan total skor tertinggi</p>
  </div>

  <div class="footer">
    <p>© ${new Date().getFullYear()} Koperasi Susu Sapi Makmur - Sistem Manajemen Koperasi</p>
    <p>Dokumen ini dibuat secara otomatis oleh sistem.</p>
  </div>
</body>
</html>
  `

  // Create blob and download
  const blob = new Blob([htmlContent], { type: "text/html" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `Ranking_Anggota_${periode}_${new Date().getTime()}.html`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)

  // Also open in new window for printing to PDF
  const printWindow = window.open("", "_blank")
  if (printWindow) {
    printWindow.document.write(htmlContent)
    printWindow.document.close()
    setTimeout(() => {
      printWindow.print()
    }, 250)
  }
}
