-- ==============================================================================
-- SISTEM INFORMASI PROFIL & RAPOR GENERUS TPQ
-- Supabase / PostgreSQL Database Schema & RLS Policies
-- ==============================================================================

-- 1. MASTER BIDANG (Kelompok Wilayah / Cabang)
CREATE TABLE IF NOT EXISTS bidang (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kode_bidang VARCHAR(50) UNIQUE NOT NULL,
    nama_bidang VARCHAR(150) NOT NULL,
    keterangan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. MASTER TPQ (Taman Pendidikan Al-Qur'an)
CREATE TABLE IF NOT EXISTS tpq (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bidang_id UUID REFERENCES bidang(id) ON DELETE CASCADE,
    nama_tpq VARCHAR(150) NOT NULL,
    kelompok VARCHAR(100) NOT NULL,
    desa VARCHAR(100) NOT NULL,
    daerah VARCHAR(100) NOT NULL DEFAULT 'Surabaya Utara',
    alamat TEXT,
    nama_ketua VARCHAR(150),
    no_telp_ketua VARCHAR(50),
    logo_url TEXT,
    is_locked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. PROFILES / USERS (Multi-peran: admin_ppg, admin_bidang, admin_tpq, guru)
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE, -- linked to auth.users if using Supabase Auth
    nama VARCHAR(150) NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash TEXT,
    role VARCHAR(50) CHECK (role IN ('admin_ppg', 'admin_bidang', 'admin_tpq', 'guru')) NOT NULL,
    bidang_id UUID REFERENCES bidang(id) ON DELETE SET NULL,
    tpq_id UUID REFERENCES tpq(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. MASTER JENJANG (PAUD, Kelas 1-6 SD, Pra-Remaja, Remaja)
CREATE TABLE IF NOT EXISTS master_jenjang (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama_jenjang VARCHAR(100) NOT NULL,
    urutan INT NOT NULL,
    deskripsi TEXT
);

-- 5. MASTER MATERI (Kategori: Akhlakul Karimah, Alim, Faqih, Kemandirian)
CREATE TABLE IF NOT EXISTS master_materi (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    jenjang_id UUID REFERENCES master_jenjang(id) ON DELETE CASCADE,
    kategori VARCHAR(50) CHECK (kategori IN ('AKHLAKUL KARIMAH', 'ALIM', 'FAQIH', 'KEMANDIRIAN')) NOT NULL,
    semester INT CHECK (semester IN (1, 2)) NOT NULL,
    nama_materi TEXT NOT NULL,
    urutan INT DEFAULT 0
);

-- 6. GURU / USTADZ
CREATE TABLE IF NOT EXISTS guru (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tpq_id UUID REFERENCES tpq(id) ON DELETE CASCADE,
    nama_lengkap VARCHAR(150) NOT NULL,
    nip VARCHAR(50),
    jenis_kelamin VARCHAR(20),
    no_hp VARCHAR(50),
    jenjang_binaan_id UUID REFERENCES master_jenjang(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. SANTRI / GENERUS
CREATE TABLE IF NOT EXISTS santri (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tpq_id UUID REFERENCES tpq(id) ON DELETE CASCADE,
    nis VARCHAR(50) UNIQUE NOT NULL,
    nama_lengkap VARCHAR(150) NOT NULL,
    tempat_lahir VARCHAR(100),
    tanggal_lahir DATE,
    jenis_kelamin VARCHAR(20) CHECK (jenis_kelamin IN ('Laki-laki', 'Perempuan')),
    nama_ayah VARCHAR(150),
    no_hp_ayah VARCHAR(50),
    nama_ibu VARCHAR(150),
    no_hp_ibu VARCHAR(50),
    alamat TEXT,
    foto_url TEXT,
    jenjang_id UUID REFERENCES master_jenjang(id) ON DELETE SET NULL,
    status_aktif VARCHAR(20) DEFAULT 'Aktif' CHECK (status_aktif IN ('Aktif', 'Pindah', 'Lulus', 'Nonaktif')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. NILAI RAPOR (Skala 0-5)
CREATE TABLE IF NOT EXISTS nilai_rapor (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    santri_id UUID REFERENCES santri(id) ON DELETE CASCADE,
    materi_id UUID REFERENCES master_materi(id) ON DELETE CASCADE,
    tahun_ajaran VARCHAR(20) NOT NULL,
    semester INT CHECK (semester IN (1, 2)) NOT NULL,
    nilai INT CHECK (nilai BETWEEN 0 AND 5) DEFAULT 0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(santri_id, materi_id, tahun_ajaran, semester)
);

-- 9. CATATAN / PESAN MORAL RAPOR (Hal 3: Tri Sukses)
CREATE TABLE IF NOT EXISTS catatan_rapor (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    santri_id UUID REFERENCES santri(id) ON DELETE CASCADE,
    tahun_ajaran VARCHAR(20) NOT NULL,
    semester INT CHECK (semester IN (1, 2)) NOT NULL,
    akhlak TEXT,
    alim_faqih TEXT,
    kemandirian TEXT,
    guru_id UUID REFERENCES guru(id) ON DELETE SET NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(santri_id, tahun_ajaran, semester)
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

ALTER TABLE bidang ENABLE ROW LEVEL SECURITY;
ALTER TABLE tpq ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE master_jenjang ENABLE ROW LEVEL SECURITY;
ALTER TABLE master_materi ENABLE ROW LEVEL SECURITY;
ALTER TABLE guru ENABLE ROW LEVEL SECURITY;
ALTER TABLE santri ENABLE ROW LEVEL SECURITY;
ALTER TABLE nilai_rapor ENABLE ROW LEVEL SECURITY;
ALTER TABLE catatan_rapor ENABLE ROW LEVEL SECURITY;

-- Admin PPG can manage everything
CREATE POLICY "Admin PPG Full Access" ON profiles
    FOR ALL USING (auth.uid() IN (SELECT user_id FROM profiles WHERE role = 'admin_ppg'));

-- Admin Bidang can view and manage TPQs in their bidang
CREATE POLICY "Admin Bidang Access" ON tpq
    FOR ALL USING (
        bidang_id IN (SELECT bidang_id FROM profiles WHERE user_id = auth.uid() AND role = 'admin_bidang')
        OR
        EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role = 'admin_ppg')
    );

-- Admin TPQ can manage data within their TPQ
CREATE POLICY "Admin TPQ Access" ON santri
    FOR ALL USING (
        tpq_id IN (SELECT tpq_id FROM profiles WHERE user_id = auth.uid() AND role = 'admin_tpq')
        OR
        EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role IN ('admin_ppg', 'admin_bidang'))
    );

-- Guru can manage scores and notes for their assigned santri / classes
CREATE POLICY "Guru Grading Access" ON nilai_rapor
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles p
            JOIN guru g ON g.tpq_id = p.tpq_id
            WHERE p.user_id = auth.uid() AND p.role = 'guru'
        )
        OR
        EXISTS (SELECT 1 FROM profiles WHERE user_id = auth.uid() AND role IN ('admin_ppg', 'admin_bidang', 'admin_tpq'))
    );
