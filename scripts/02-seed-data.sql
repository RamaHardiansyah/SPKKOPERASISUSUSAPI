-- Seed initial data for Koperasi Susu Sapi Management System

-- Insert sample anggota
INSERT INTO anggota (nama, nik, alamat, no_telepon, status) VALUES
('Budi Santoso', '3201010101850001', 'Jl. Raya Makmur No. 123, Bandung', '081234567890', 'aktif'),
('Siti Aminah', '3201010202860002', 'Jl. Susu Segar No. 45, Bandung', '081234567891', 'aktif'),
('Ahmad Fauzi', '3201010303870003', 'Jl. Ternak Jaya No. 67, Bandung', '081234567892', 'aktif'),
('Dewi Lestari', '3201010404880004', 'Jl. Maju Bersama No. 89, Bandung', '081234567893', 'aktif');

-- Insert sample kriteria
INSERT INTO kriteria (nama_kriteria, bobot, jenis, deskripsi) VALUES
('Produksi Susu (Liter/Bulan)', 30.00, 'benefit', 'Total produksi susu per bulan dalam liter'),
('Kualitas Susu (%)', 25.00, 'benefit', 'Persentase kualitas susu berdasarkan standar'),
('Ketepatan Pengiriman', 20.00, 'benefit', 'Tingkat ketepatan waktu pengiriman susu'),
('Kebersihan Kandang', 15.00, 'benefit', 'Skor kebersihan dan sanitasi kandang'),
('Biaya Operasional', 10.00, 'cost', 'Biaya operasional per bulan');

-- Insert sample penilaian for current period
INSERT INTO penilaian (anggota_id, kriteria_id, nilai, periode, catatan) VALUES
-- Budi Santoso assessments
(1, 1, 850, '2024-12', 'Produksi stabil'),
(1, 2, 92, '2024-12', 'Kualitas sangat baik'),
(1, 3, 95, '2024-12', 'Selalu tepat waktu'),
(1, 4, 88, '2024-12', 'Kandang bersih'),
(1, 5, 5000000, '2024-12', 'Biaya efisien'),

-- Siti Aminah assessments
(2, 1, 780, '2024-12', 'Produksi baik'),
(2, 2, 90, '2024-12', 'Kualitas baik'),
(2, 3, 92, '2024-12', 'Tepat waktu'),
(2, 4, 90, '2024-12', 'Kandang sangat bersih'),
(2, 5, 4800000, '2024-12', 'Biaya terkendali'),

-- Ahmad Fauzi assessments
(3, 1, 920, '2024-12', 'Produksi tertinggi'),
(3, 2, 88, '2024-12', 'Kualitas cukup baik'),
(3, 3, 85, '2024-12', 'Kadang terlambat'),
(3, 4, 85, '2024-12', 'Kandang cukup bersih'),
(3, 5, 5200000, '2024-12', 'Biaya tinggi'),

-- Dewi Lestari assessments
(4, 1, 800, '2024-12', 'Produksi konsisten'),
(4, 2, 94, '2024-12', 'Kualitas excellent'),
(4, 3, 98, '2024-12', 'Sangat disiplin'),
(4, 4, 92, '2024-12', 'Kandang sangat bersih'),
(4, 5, 4700000, '2024-12', 'Biaya paling efisien');
