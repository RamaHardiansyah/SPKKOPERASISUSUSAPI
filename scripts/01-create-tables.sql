-- Create tables for Koperasi Susu Sapi Management System

-- Table for members/anggota
CREATE TABLE IF NOT EXISTS anggota (
  id SERIAL PRIMARY KEY,
  nama VARCHAR(255) NOT NULL,
  nik VARCHAR(20) UNIQUE NOT NULL,
  alamat TEXT,
  no_telepon VARCHAR(20),
  tanggal_bergabung DATE DEFAULT CURRENT_DATE,
  status VARCHAR(20) DEFAULT 'aktif',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for assessment criteria
CREATE TABLE IF NOT EXISTS kriteria (
  id SERIAL PRIMARY KEY,
  nama_kriteria VARCHAR(255) NOT NULL,
  bobot DECIMAL(5,2) NOT NULL,
  jenis VARCHAR(20) NOT NULL, -- 'benefit' or 'cost'
  deskripsi TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for assessments/penilaian
CREATE TABLE IF NOT EXISTS penilaian (
  id SERIAL PRIMARY KEY,
  anggota_id INTEGER NOT NULL REFERENCES anggota(id) ON DELETE CASCADE,
  kriteria_id INTEGER NOT NULL REFERENCES kriteria(id) ON DELETE CASCADE,
  nilai DECIMAL(10,2) NOT NULL,
  periode VARCHAR(20) NOT NULL, -- e.g., '2024-01', '2024-Q1'
  catatan TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(anggota_id, kriteria_id, periode)
);

-- Table for ranking results
CREATE TABLE IF NOT EXISTS ranking (
  id SERIAL PRIMARY KEY,
  anggota_id INTEGER NOT NULL REFERENCES anggota(id) ON DELETE CASCADE,
  periode VARCHAR(20) NOT NULL,
  total_nilai DECIMAL(10,4) NOT NULL,
  ranking_posisi INTEGER NOT NULL,
  metode VARCHAR(50) DEFAULT 'SAW', -- Simple Additive Weighting
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(anggota_id, periode)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_penilaian_anggota ON penilaian(anggota_id);
CREATE INDEX IF NOT EXISTS idx_penilaian_kriteria ON penilaian(kriteria_id);
CREATE INDEX IF NOT EXISTS idx_penilaian_periode ON penilaian(periode);
CREATE INDEX IF NOT EXISTS idx_ranking_periode ON ranking(periode);
CREATE INDEX IF NOT EXISTS idx_ranking_posisi ON ranking(ranking_posisi);
