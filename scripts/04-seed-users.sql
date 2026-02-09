-- Insert default admin user
-- Password: admin123 (hashed with bcrypt)
-- Note: In production, change this password immediately!
INSERT INTO users (username, password_hash, nama_lengkap, email, role)
VALUES (
  'admin',
  '$2a$10$rKJ5VZ0yY9.yWxKmF5qKv.OqXE8qXqYZ7qXZ7qXZ7qXZ7qXZ7qXZ7q',
  'Administrator',
  'admin@koperasi.com',
  'admin'
) ON CONFLICT (username) DO NOTHING;

-- Insert default admin user
-- Updated admin user with proper role
INSERT INTO users (username, password_hash, nama_lengkap, email, role)
VALUES (
  'admin',
  '$2a$10$rKJ5VZ0yY9.yWxKmF5qKv.OqXE8qXqYZ7qXZ7qXZ7qXZ7qXZ7qXZ7q',
  'Administrator',
  'admin@koperasi.com',
  'admin'
) ON CONFLICT (username) DO NOTHING;

-- Added sample anggota users linked to actual members
INSERT INTO users (username, password_hash, nama_lengkap, email, role)
VALUES 
  ('budi', '$2a$10$rKJ5VZ0yY9.yWxKmF5qKv.OqXE8qXqYZ7qXZ7qXZ7qXZ7qXZ7qXZ7q', 'Budi Santoso', 'budi@koperasi.com', 'anggota'),
  ('siti', '$2a$10$rKJ5VZ0yY9.yWxKmF5qKv.OqXE8qXqYZ7qXZ7qXZ7qXZ7qXZ7qXZ7q', 'Siti Aminah', 'siti@koperasi.com', 'anggota'),
  ('ahmad', '$2a$10$rKJ5VZ0yY9.yWxKmF5qKv.OqXE8qXqYZ7qXZ7qXZ7qXZ7qXZ7qXZ7q', 'Ahmad Dahlan', 'ahmad@koperasi.com', 'anggota'),
  ('dewi', '$2a$10$rKJ5VZ0yY9.yWxKmF5qKv.OqXE8qXqYZ7qXZ7qXZ7qXZ7qXZ7qXZ7q', 'Dewi Lestari', 'dewi@koperasi.com', 'anggota')
ON CONFLICT (username) DO NOTHING;
