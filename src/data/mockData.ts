import { Bidang, TPQ, MasterJenjang, MasterMateri, Guru, Santri, NilaiRapor, CatatanRapor, UserProfile, AppSettings } from '../types';

export const initialAppSettings: AppSettings = {
  tahunAjaranAktif: '2025/2026',
  semesterAktif: 1,
  isGlobalLocked: false,
};

export const initialProfiles: UserProfile[] = [
  {
    id: 'prof-ppg-1',
    nama: 'H. Ahmad Fauzi, S.Pd.I (Admin PPG)',
    username: 'admin_ppg',
    password: 'password123',
    role: 'admin_ppg',
  },
  {
    id: 'prof-bidang-1',
    nama: 'Ustadz Drs. H. M. Zaini (Admin Bidang Gubeng)',
    username: 'bidang_gubeng',
    password: 'password123',
    role: 'admin_bidang',
    bidangId: 'bidang-1',
  },
  {
    id: 'prof-tpq-1',
    nama: 'Ustadz Budi Santoso (Admin TPQ Al-Mubarok)',
    username: 'tpq_almubarok',
    password: 'password123',
    role: 'admin_tpq',
    bidangId: 'bidang-1',
    tpqId: 'tpq-1',
  },
  {
    id: 'prof-guru-1',
    nama: 'Ustadzah Siti Aminah, S.Pd (Wali Kelas PAUD)',
    username: 'guru_siti',
    password: 'password123',
    role: 'guru',
    bidangId: 'bidang-1',
    tpqId: 'tpq-1',
  },
];

export const initialBidang: Bidang[] = [
  {
    id: 'bidang-1',
    kodeBidang: 'BDG-GBG',
    namaBidang: 'Bidang Gubeng & Tambaksari',
    keterangan: 'Wilayah dakwah rayon Gubeng, Mulyorejo dan sekitarnya.',
  },
  {
    id: 'bidang-2',
    kodeBidang: 'BDG-TIM',
    namaBidang: 'Bidang Surabaya Timur',
    keterangan: 'Wilayah dakwah rayon Kenjeran, Bulak, dan Mulyorejo.',
  },
];

export const initialTpq: TPQ[] = [
  {
    id: 'tpq-1',
    bidangId: 'bidang-1',
    namaTpq: 'TPQ Al-Mubarok',
    kelompok: 'Kelompok Dharmahusada',
    desa: 'Gubeng',
    daerah: 'Surabaya Utara',
    alamat: 'Jl. Dharmahusada Indah Blok U/8, Surabaya',
    namaKetua: 'H. Abdullah Syafiq',
    noTelpKetua: '081234567890',
    logoUrl: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&q=80&w=200',
    isLocked: false,
  },
  {
    id: 'tpq-2',
    bidangId: 'bidang-1',
    namaTpq: 'TPQ Baitul Amin',
    kelompok: 'Kelompok Kertajaya',
    desa: 'Kertajaya',
    daerah: 'Surabaya Utara',
    alamat: 'Jl. Kertajaya Indah Timur VII/12, Surabaya',
    namaKetua: 'Drs. H. M. Sholeh',
    noTelpKetua: '081898765432',
    logoUrl: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=200',
    isLocked: false,
  },
  {
    id: 'tpq-3',
    bidangId: 'bidang-2',
    namaTpq: 'TPQ Nurul Huda',
    kelompok: 'Kelompok Kenjeran',
    desa: 'Bulak',
    daerah: 'Surabaya Utara',
    alamat: 'Jl. Kenjeran Baru No. 145, Surabaya',
    namaKetua: 'H. M. Qosim',
    noTelpKetua: '085678901234',
    logoUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=200',
    isLocked: false,
  },
];

export const initialMasterJenjang: MasterJenjang[] = [
  { id: 'jenjang-1', namaJenjang: 'PAUD', urutan: 1, deskripsi: 'Pendidikan Anak Usia Dini (Usia 4-6 Thn)' },
  { id: 'jenjang-cbr-1', namaJenjang: 'Kelas 1 SD', urutan: 2, deskripsi: 'Caberawit Kelas 1' },
  { id: 'jenjang-cbr-2', namaJenjang: 'Kelas 2 SD', urutan: 3, deskripsi: 'Caberawit Kelas 2' },
  { id: 'jenjang-cbr-3', namaJenjang: 'Kelas 3 SD', urutan: 4, deskripsi: 'Caberawit Kelas 3' },
  { id: 'jenjang-cbr-4', namaJenjang: 'Kelas 4 SD', urutan: 5, deskripsi: 'Caberawit Kelas 4' },
  { id: 'jenjang-cbr-5', namaJenjang: 'Kelas 5 SD', urutan: 6, deskripsi: 'Caberawit Kelas 5' },
  { id: 'jenjang-cbr-6', namaJenjang: 'Kelas 6 SD', urutan: 7, deskripsi: 'Caberawit Kelas 6' },
  { id: 'jenjang-4', namaJenjang: 'Pra-Remaja', urutan: 8, deskripsi: 'Tingkat SMP' },
  { id: 'jenjang-5', namaJenjang: 'Remaja', urutan: 9, deskripsi: 'Tingkat SMA / Mahasiswa' },
];

export const initialMasterMateri: MasterMateri[] = [
  // --- PAUD SEMESTER 1 ---
  // AKHLAKUL KARIMAH
  { id: 'mat-1', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Mengenal sifat jujur dalam keseharian', urutan: 1 },
  { id: 'mat-2', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Mengenal sifat amanah / dapat dipercaya', urutan: 2 },
  { id: 'mat-3', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Mujhid-muzhid (Enam Thobiat Luhur)', urutan: 3 },
  { id: 'mat-4', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Adab kepada orang tua & keluarga', urutan: 4 },
  { id: 'mat-5', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Adab kepada teman sebaya', urutan: 5 },
  { id: 'mat-6', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Adab kepada ulil amri / guru / muballigh', urutan: 6 },
  { id: 'mat-7', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Adab kepada tetangga & sekitar', urutan: 7 },
  { id: 'mat-8', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Cinta alam sekitar & lingkungan TPQ', urutan: 8 },
  { id: 'mat-9', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Membiasakan mengucapkan salam', urutan: 9 },
  { id: 'mat-10', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Berjabat tangan & cium tangan ustadz/ah', urutan: 10 },
  { id: 'mat-11', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Berbahasa halus / boso kepada orang tua', urutan: 11 },
  { id: 'mat-12', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Duduk tenang di masjid / tempat pengajian', urutan: 12 },
  { id: 'mat-13', jenjangId: 'jenjang-1', kategori: 'AKHLAKUL KARIMAH', semester: 1, namaMateri: 'Menjaga kebersihan kelas & perlengkapan', urutan: 13 },

  // ALIM
  { id: 'mat-14', jenjangId: 'jenjang-1', kategori: 'ALIM', semester: 1, namaMateri: 'Melafalkan huruf hijaiyah (Tilawaty PAUD Hal. 1-22)', urutan: 1 },
  { id: 'mat-15', jenjangId: 'jenjang-1', kategori: 'ALIM', semester: 1, namaMateri: 'Menulis huruf tunggal hijaiyah & angka arab (Kitabaty Hal. 1-22)', urutan: 2 },
  { id: 'mat-16', jenjangId: 'jenjang-1', kategori: 'ALIM', semester: 1, namaMateri: 'Hafalan Asmaul Husna 1 - 10', urutan: 3 },
  { id: 'mat-17', jenjangId: 'jenjang-1', kategori: 'ALIM', semester: 1, namaMateri: 'Hafalan Surat Al-Fatihah', urutan: 4 },
  { id: 'mat-18', jenjangId: 'jenjang-1', kategori: 'ALIM', semester: 1, namaMateri: 'Doa mau tidur & bangun tidur', urutan: 5 },
  { id: 'mat-19', jenjangId: 'jenjang-1', kategori: 'ALIM', semester: 1, namaMateri: 'Doa mau makan & selesai makan', urutan: 6 },
  { id: 'mat-20', jenjangId: 'jenjang-1', kategori: 'ALIM', semester: 1, namaMateri: 'Dasar-dasar aqidah & pengenalan Allah SWT', urutan: 7 },
  { id: 'mat-21', jenjangId: 'jenjang-1', kategori: 'ALIM', semester: 1, namaMateri: 'Mengenal rukun iman secara sederhana', urutan: 8 },

  // FAQIH
  { id: 'mat-22', jenjangId: 'jenjang-1', kategori: 'FAQIH', semester: 1, namaMateri: 'Memahami perbuatan baik berpahala / surga', urutan: 1 },
  { id: 'mat-23', jenjangId: 'jenjang-1', kategori: 'FAQIH', semester: 1, namaMateri: 'Kewajiban beribadah hanya kepada Allah', urutan: 2 },
  { id: 'mat-24', jenjangId: 'jenjang-1', kategori: 'FAQIH', semester: 1, namaMateri: 'Hafalan rukun iman', urutan: 3 },
  { id: 'mat-25', jenjangId: 'jenjang-1', kategori: 'FAQIH', semester: 1, namaMateri: 'Mengenal Lima Bab & Empat Tali Keimanan', urutan: 4 },
  { id: 'mat-26', jenjangId: 'jenjang-1', kategori: 'FAQIH', semester: 1, namaMateri: 'Praktik wudlu dan doa setelah wudlu', urutan: 5 },
  { id: 'mat-27', jenjangId: 'jenjang-1', kategori: 'FAQIH', semester: 1, namaMateri: 'Praktik gerakan sholat & bacaan dasarnya', urutan: 6 },
  { id: 'mat-28', jenjangId: 'jenjang-1', kategori: 'FAQIH', semester: 1, namaMateri: 'Menjaga kesucian & mengenal suci najis', urutan: 7 },

  // KEMANDIRIAN
  { id: 'mat-29', jenjangId: 'jenjang-1', kategori: 'KEMANDIRIAN', semester: 1, namaMateri: 'Makan dan minum secara mandiri', urutan: 1 },
  { id: 'mat-30', jenjangId: 'jenjang-1', kategori: 'KEMANDIRIAN', semester: 1, namaMateri: 'Mandi dan merapikan pakaian sendiri', urutan: 2 },
  { id: 'mat-31', jenjangId: 'jenjang-1', kategori: 'KEMANDIRIAN', semester: 1, namaMateri: 'Meletakkan peralatan makan di tempatnya', urutan: 3 },
  { id: 'mat-32', jenjangId: 'jenjang-1', kategori: 'KEMANDIRIAN', semester: 1, namaMateri: 'Menata perlengkapan pengajian & sekolah sendiri', urutan: 4 },
];

export const initialGuru: Guru[] = [
  {
    id: 'guru-1',
    tpqId: 'tpq-1',
    namaLengkap: 'Ustadzah Siti Aminah, S.Pd',
    nip: '198801212012',
    jenisKelamin: 'Perempuan',
    noHp: '081233445566',
    jenjangBinaanId: 'jenjang-1',
  },
  {
    id: 'guru-2',
    tpqId: 'tpq-1',
    namaLengkap: 'Ustadz Ahmad Zaki, S.Kom',
    nip: '199205142018',
    jenisKelamin: 'Laki-laki',
    noHp: '081355667788',
    jenjangBinaanId: 'jenjang-cbr-1',
  },
  {
    id: 'guru-3',
    tpqId: 'tpq-2',
    namaLengkap: 'Ustadzah Lailatul Fitri, M.Pd',
    nip: '199003122015',
    jenisKelamin: 'Perempuan',
    noHp: '081999888777',
    jenjangBinaanId: 'jenjang-1',
  },
];

export const initialSantri: Santri[] = [
  {
    id: 'santri-1',
    tpqId: 'tpq-1',
    nis: '202501001',
    namaLengkap: 'Muhammad Al Fatih Pratama',
    tempatLahir: 'Surabaya',
    tanggalLahir: '2020-05-12',
    jenisKelamin: 'Laki-laki',
    namaAyah: 'Budi Pratama, S.T.',
    noHpAyah: '081122334455',
    namaIbu: 'Dewi Lestari, S.E.',
    noHpIbu: '081122334466',
    alamat: 'Jl. Dharmahusada Indah Blok A/4, Surabaya',
    fotoUrl: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&q=80&w=300',
    jenjangId: 'jenjang-1',
    statusAktif: 'Aktif',
  },
  {
    id: 'santri-2',
    tpqId: 'tpq-1',
    nis: '202501002',
    namaLengkap: 'Aisyah Humairah Zahra',
    tempatLahir: 'Surabaya',
    tanggalLahir: '2020-09-18',
    jenisKelamin: 'Perempuan',
    namaAyah: 'Ahmad Dahlan',
    noHpAyah: '081234567811',
    namaIbu: 'Fatimah Az-Zahra',
    noHpIbu: '081234567822',
    alamat: 'Jl. Gubeng Kertajaya V/10, Surabaya',
    fotoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300',
    jenjangId: 'jenjang-1',
    statusAktif: 'Aktif',
  },
  {
    id: 'santri-3',
    tpqId: 'tpq-1',
    nis: '202501003',
    namaLengkap: 'Umar Faruq Al-Ayyubi',
    tempatLahir: 'Sidoarjo',
    tanggalLahir: '2019-11-04',
    jenisKelamin: 'Laki-laki',
    namaAyah: 'Usman Hidayat',
    noHpAyah: '081344556677',
    namaIbu: 'Khadijah',
    noHpIbu: '081344556688',
    alamat: 'Jl. Manyar Sabrangan 42, Surabaya',
    fotoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    jenjangId: 'jenjang-cbr-2',
    statusAktif: 'Aktif',
  },
  {
    id: 'santri-4',
    tpqId: 'tpq-2',
    nis: '202502001',
    namaLengkap: 'Fatimah Nur Aini',
    tempatLahir: 'Surabaya',
    tanggalLahir: '2020-02-15',
    jenisKelamin: 'Perempuan',
    namaAyah: 'Hasan Basri',
    noHpAyah: '081566778899',
    namaIbu: 'Siti Aminah',
    noHpIbu: '081566778800',
    alamat: 'Jl. Kertajaya Indah III/25, Surabaya',
    fotoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300',
    jenjangId: 'jenjang-1',
    statusAktif: 'Aktif',
  },
];

export const initialNilaiRapor: NilaiRapor[] = [
  // Santri 1 values (PAUD Sem 1)
  { id: 'nil-1', santriId: 'santri-1', materiId: 'mat-1', tahunAjaran: '2025/2026', semester: 1, nilai: 5 },
  { id: 'nil-2', santriId: 'santri-1', materiId: 'mat-2', tahunAjaran: '2025/2026', semester: 1, nilai: 5 },
  { id: 'nil-3', santriId: 'santri-1', materiId: 'mat-3', tahunAjaran: '2025/2026', semester: 1, nilai: 4 },
  { id: 'nil-4', santriId: 'santri-1', materiId: 'mat-4', tahunAjaran: '2025/2026', semester: 1, nilai: 5 },
  { id: 'nil-5', santriId: 'santri-1', materiId: 'mat-14', tahunAjaran: '2025/2026', semester: 1, nilai: 4 },
  { id: 'nil-6', santriId: 'santri-1', materiId: 'mat-15', tahunAjaran: '2025/2026', semester: 1, nilai: 4 },
  { id: 'nil-7', santriId: 'santri-1', materiId: 'mat-16', tahunAjaran: '2025/2026', semester: 1, nilai: 5 },
  { id: 'nil-8', santriId: 'santri-1', materiId: 'mat-22', tahunAjaran: '2025/2026', semester: 1, nilai: 4 },
  { id: 'nil-9', santriId: 'santri-1', materiId: 'mat-26', tahunAjaran: '2025/2026', semester: 1, nilai: 5 },
  { id: 'nil-10', santriId: 'santri-1', materiId: 'mat-29', tahunAjaran: '2025/2026', semester: 1, nilai: 5 },
];

export const initialCatatanRapor: CatatanRapor[] = [
  {
    id: 'cat-1',
    santriId: 'santri-1',
    tahunAjaran: '2025/2026',
    semester: 1,
    akhlak: 'Al Fatih menunjukkan semangat yang sangat baik dalam menerapkan Enam Thobiat Luhur. Selalu bersikap jujur, menghormati ustadz/ah, dan selalu mengucapkan salam saat masuk kelas TPQ.',
    alimFaqih: 'Kemampuan membaca huruf hijaiyah (Tilawaty) sudah sangat lancar dan tartil. Hafalan Asmaul Husna, Surat Al-Fatihah, serta doa sehari-hari sudah dikuasai dengan baik dan fasih.',
    kemandirian: 'Sangat mandiri dalam hal makan, minum, serta merapikan kembali perlengkapan pengajian tanpa harus diingatkan oleh orang tua atau guru.',
    guruId: 'guru-1',
  },
];
