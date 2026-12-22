export type UserRole = 'admin_ppg' | 'admin_bidang' | 'admin_tpq' | 'guru';

export interface UserProfile {
  id: string;
  nama: string;
  username: string;
  password?: string;
  role: UserRole;
  bidangId?: string;
  tpqId?: string;
}

export interface Bidang {
  id: string;
  kodeBidang: string;
  namaBidang: string;
  keterangan: string;
}

export interface TPQ {
  id: string;
  bidangId: string;
  namaTpq: string;
  kelompok: string;
  desa: string;
  daerah: string;
  alamat: string;
  namaKetua: string;
  noTelpKetua: string;
  logoUrl: string;
  isLocked: boolean;
}

export interface MasterJenjang {
  id: string;
  namaJenjang: string;
  urutan: number;
  deskripsi: string;
}

export type MateriKategori = 'AKHLAKUL KARIMAH' | 'ALIM' | 'FAQIH' | 'KEMANDIRIAN';

export interface MasterMateri {
  id: string;
  jenjangId: string;
  kategori: MateriKategori;
  semester: number;
  namaMateri: string;
  urutan: number;
}

export interface Guru {
  id: string;
  tpqId: string;
  namaLengkap: string;
  nip: string;
  jenisKelamin: 'Laki-laki' | 'Perempuan';
  noHp: string;
  jenjangBinaanId: string;
}

export interface Santri {
  id: string;
  tpqId: string;
  nis: string;
  namaLengkap: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: 'Laki-laki' | 'Perempuan';
  namaAyah: string;
  noHpAyah: string;
  namaIbu: string;
  noHpIbu: string;
  alamat: string;
  fotoUrl: string;
  jenjangId: string;
  statusAktif: 'Aktif' | 'Pindah' | 'Lulus' | 'Nonaktif';
}

export interface NilaiRapor {
  id: string;
  santriId: string;
  materiId: string;
  tahunAjaran: string;
  semester: number;
  nilai: number; // 0 - 5
}

export interface CatatanRapor {
  id: string;
  santriId: string;
  tahunAjaran: string;
  semester: number;
  akhlak: string;
  alimFaqih: string;
  kemandirian: string;
  guruId: string;
}

export interface AppSettings {
  tahunAjaranAktif: string;
  semesterAktif: number;
  isGlobalLocked: boolean;
}
