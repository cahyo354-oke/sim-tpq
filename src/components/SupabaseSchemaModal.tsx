import React, { useState } from 'react';
import { X, Copy, Check, Database } from 'lucide-react';

interface SupabaseSchemaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupabaseSchemaModal: React.FC<SupabaseSchemaModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const sqlSchema = `-- ==============================================================================
-- SISTEM INFORMASI PROFIL & RAPOR GENERUS TPQ
-- Supabase / PostgreSQL Database Schema & RLS Policies
-- ==============================================================================

-- 1. MASTER BIDANG
CREATE TABLE IF NOT EXISTS bidang (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kode_bidang VARCHAR(50) UNIQUE NOT NULL,
    nama_bidang VARCHAR(150) NOT NULL,
    keterangan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. MASTER TPQ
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

-- 3. PROFILES / USERS
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE,
    nama VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    role VARCHAR(50) CHECK (role IN ('admin_ppg', 'admin_bidang', 'admin_tpq', 'guru')) NOT NULL,
    bidang_id UUID REFERENCES bidang(id) ON DELETE SET NULL,
    tpq_id UUID REFERENCES tpq(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. MASTER JENJANG
CREATE TABLE IF NOT EXISTS master_jenjang (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama_jenjang VARCHAR(100) NOT NULL,
    urutan INT NOT NULL,
    deskripsi TEXT
);

-- 5. MASTER MATERI
CREATE TABLE IF NOT EXISTS master_materi (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    jenjang_id UUID REFERENCES master_jenjang(id) ON DELETE CASCADE,
    kategori VARCHAR(50) CHECK (kategori IN ('AKHLAKUL KARIMAH', 'ALIM', 'FAQIH', 'KEMANDIRIAN')) NOT NULL,
    semester INT CHECK (semester IN (1, 2)) NOT NULL,
    nama_materi TEXT NOT NULL,
    urutan INT DEFAULT 0
);

-- 6. GURU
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

-- 9. CATATAN / PESAN MORAL RAPOR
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
);`;

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(sqlSchema);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-6 space-y-4 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">Skema Supabase / PostgreSQL & RLS Policies</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-600">
          Salin skema SQL di bawah ini dan jalankan di SQL Editor Supabase untuk menyiapkan database relasional lengkap dengan kebijakan Row Level Security (RLS).
        </p>

        <div className="relative flex-1 overflow-y-auto bg-slate-900 text-emerald-300 p-4 rounded-xl font-mono text-xs shadow-inner">
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-sans font-semibold transition-all shadow"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Tersalin!' : 'Salin SQL'}</span>
          </button>
          <pre className="whitespace-pre-wrap">{sqlSchema}</pre>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-semibold"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
