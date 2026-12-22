import { MateriKategori } from '../types';

export interface TemplatePackage {
  jenjangKey: string; // e.g. 'jenjang-cbr-1', 'jenjang-cbr-2', etc.
  jenjangName: string;
  semester: number;
  kategori: MateriKategori;
  items: string[];
}

export const defaultCurriculumTemplates: TemplatePackage[] = [
  // --- KELAS 1 SD SEMESTER 1 ---
  {
    jenjangKey: 'jenjang-cbr-1',
    jenjangName: 'Kelas 1 SD',
    semester: 1,
    kategori: 'AKHLAKUL KARIMAH',
    items: [
      'Mengenal dan mempraktikkan sifat jujur di rumah dan TPQ',
      'Mengenal sifat amanah terhadap barang titipan / tugas',
      'Memahami pentingnya tertib dan disiplin saat mengaji',
      'Adab berbicara sopan kepada orang tua dan ustadz/ustadzah',
      'Menghindari berkata kasar atau mengolok-olok teman',
      'Membiasakan mengucap salam dan berjabat tangan',
      'Menjaga kebersihan meja, tempat duduk, dan sandal di masjid',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-1',
    jenjangName: 'Kelas 1 SD',
    semester: 1,
    kategori: 'ALIM',
    items: [
      'Membaca Tilawaty / Iqro Jilid 1-2 dengan makhroj yang benar',
      'Menulis huruf hijaiyah bersambung dasar (Kitabaty 1)',
      'Hafalan Surat Pendek: An-Nas, Al-Falaq, Al-Ikhlas',
      'Hafalan Doa: Doa masuk dan keluar kamar mandi',
      'Hafalan Doa: Doa kebaikan dunia dan akhirat (Rabbana Atina)',
      'Hafalan Asmaul Husna 1 - 20',
      'Mengenal 6 Rukun Iman dan maknanya',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-1',
    jenjangName: 'Kelas 1 SD',
    semester: 1,
    kategori: 'FAQIH',
    items: [
      'Praktik thoharoh: Tata cara istinja yang benar dan bersih',
      'Praktik wudlu tartil sesuai sunnah Rasulullah SAW',
      'Hafalan niat dan doa setelah wudlu',
      'Praktik gerakan sholat fardlu (Rukuk, I\'tidal, Sujud)',
      'Hafalan bacaan takbiratul ihram dan surat Al-Fatihah',
      'Mengenal waktu-waktu sholat lima waktu',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-1',
    jenjangName: 'Kelas 1 SD',
    semester: 1,
    kategori: 'KEMANDIRIAN',
    items: [
      'Menyiapkan buku dan tas mengaji sendiri tanpa bantuan',
      'Merapikan sandal dan sepatu di rak dengan rapi',
      'Makan dan minum menggunakan tangan kanan sambil duduk',
      'Mampu mencuci tangan dan mengeringkan sendiri',
    ],
  },

  // --- KELAS 2 SD SEMESTER 1 ---
  {
    jenjangKey: 'jenjang-cbr-2',
    jenjangName: 'Kelas 2 SD',
    semester: 1,
    kategori: 'AKHLAKUL KARIMAH',
    items: [
      'Menerapkan Enam Thobiat Luhur (Rukun, Kompak, Kerjasama Baik)',
      'Berbakti kepada orang tua (birrul walidain)',
      'Tolong-menolong antar sesama teman di kelas',
      'Menepati janji dan tidak berbohong',
      'Menjaga ketenangan saat adzan dan iqomah berkumandang',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-2',
    jenjangName: 'Kelas 2 SD',
    semester: 1,
    kategori: 'ALIM',
    items: [
      'Membaca Tilawaty / Iqro Jilid 2-3 dengan tajwid dasar',
      'Menulis kata dalam bahasa Arab dengan kaidah yang benar',
      'Hafalan Surat Pendek: Al-Lahab, An-Nasr, Al-Kafirun',
      'Hafalan Doa: Doa keluar rumah dan naik kendaraan',
      'Hafalan Doa: Doa bercermin dan berpakaian',
      'Hafalan Asmaul Husna 21 - 40',
      'Mengenal 5 Rukun Islam dan penjelasannya',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-2',
    jenjangName: 'Kelas 2 SD',
    semester: 1,
    kategori: 'FAQIH',
    items: [
      'Mengenal macam-macam najis (Mukhaffafah, Mutawassithah, Mughalladhah)',
      'Praktik tayamum saat tidak ada air',
      'Praktik bacaan ruku, sujud, dan duduk di antara dua sujud',
      'Praktik sholat Shubuh dan hafalan bacaan tasyahhud awal',
      'Mengetahui hal-hal yang membatalkan wudlu dan sholat',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-2',
    jenjangName: 'Kelas 2 SD',
    semester: 1,
    kategori: 'KEMANDIRIAN',
    items: [
      'Memakai pakaian dan mengancingkan baju sendiri',
      'Menjaga kebersihan perlengkapan sholat (mukena/sarung/peci)',
      'Merapikan tempat tidur sendiri setelah bangun tidur',
      'Mengembalikan perlengkapan mengaji ke tempat semula',
    ],
  },

  // --- KELAS 3 SD SEMESTER 1 ---
  {
    jenjangKey: 'jenjang-cbr-3',
    jenjangName: 'Kelas 3 SD',
    semester: 1,
    kategori: 'AKHLAKUL KARIMAH',
    items: [
      'Memahami dan menerapkan Mujhid-Muzhid (Bekerja Keras & Hemat)',
      'Menghormati orang yang lebih tua dan menyayangi yang lebih muda',
      'Menghindari sifat dengki, sombong, dan riya',
      'Gemar berinfaq dan bersedekah di kotak amal TPQ',
      'Menjaga lisan dari perkataan ghibah dan adu domba',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-3',
    jenjangName: 'Kelas 3 SD',
    semester: 1,
    kategori: 'ALIM',
    items: [
      'Membaca Al-Qur\'an Juz 1 atau Tilawaty Jilid 4 dengan tartil',
      'Hukum Nun Sukun dan Tanwin (Idzhar, Idgham, Ikhfa, Iqlab)',
      'Hafalan Surat: Al-Kautsar, Al-Ma\'un, Quraisy, Al-Fil',
      'Hafalan Doa: Doa mohon perlindungan dari godaan setan',
      'Hafalan Doa: Doa menjenguk orang sakit',
      'Hafalan Asmaul Husna 41 - 60',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-3',
    jenjangName: 'Kelas 3 SD',
    semester: 1,
    kategori: 'FAQIH',
    items: [
      'Praktik Sholat Fardlu 4 rakaat secara lengkap dan tertib',
      'Hafalan Tasyahhud Akhir dan Shalawat Ibrahimiyyah',
      'Ketentuan dan syarat sah sholat fardlu',
      'Praktik adzan dan iqomah untuk santri laki-laki',
      'Mengenal adab dan sunnah-sunnah sholat berjamaah',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-3',
    jenjangName: 'Kelas 3 SD',
    semester: 1,
    kategori: 'KEMANDIRIAN',
    items: [
      'Mampu mencuci piring dan gelas sendiri setelah makan',
      'Menata jadwal belajar dan mengaji harian secara mandiri',
      'Membantu orang tua membersihkan rumah',
    ],
  },

  // --- KELAS 4 SD SEMESTER 1 ---
  {
    jenjangKey: 'jenjang-cbr-4',
    jenjangName: 'Kelas 4 SD',
    semester: 1,
    kategori: 'AKHLAKUL KARIMAH',
    items: [
      'Pengamalan 4 Tali Keimanan: Syukur, Ridho, Sabar, Tawakkal',
      'Sifat Amanah dan Qona\'ah dalam kehidupan sehari-hari',
      'Adab bergaul di lingkungan sekolah dan masyarakat umum',
      'Membela kebenaran dan membiasakan musyawarah mufakat',
      'Menjauhi perilaku mubadzir (boros) dan malas',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-4',
    jenjangName: 'Kelas 4 SD',
    semester: 1,
    kategori: 'ALIM',
    items: [
      'Kelancaran membaca Al-Qur\'an dengan makharijul huruf fasih',
      'Hukum Mad Thabi\'i dan macam-macam Mad Far\'i',
      'Hafalan Surat: Al-Humazah, Al-Ashr, At-Takatsur, Al-Qari\'ah',
      'Hafalan Doa: Doa mohon ampunan kedua orang tua',
      'Hafalan Asmaul Husna 61 - 80',
      'Menulis ayat Al-Qur\'an dengan kaidah Rasm Utsmani',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-4',
    jenjangName: 'Kelas 4 SD',
    semester: 1,
    kategori: 'FAQIH',
    items: [
      'Syarat, rukun, dan ketentuan puasa Ramadhan',
      'Praktik sholat tarawih, witir, dan sujud tilawah',
      'Mengenal tata cara sholat jamak dan qashar bagi musafir',
      'Memahami macam-macam sholat sunnah rawatib',
      'Zakat fitrah dan tata cara penyalurannya',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-4',
    jenjangName: 'Kelas 4 SD',
    semester: 1,
    kategori: 'KEMANDIRIAN',
    items: [
      'Mampu mencuci pakaian sederhana dan menjemurnya',
      'Menyiapkan seragam dan peralatan sekolah tanpa disuruh',
      'Mengatur uang saku dan belajar menabung secara mandiri',
    ],
  },

  // --- KELAS 5 SD SEMESTER 1 ---
  {
    jenjangKey: 'jenjang-cbr-5',
    jenjangName: 'Kelas 5 SD',
    semester: 1,
    kategori: 'AKHLAKUL KARIMAH',
    items: [
      'Memperdalam Enam Thobiat Luhur (Jujur, Amanah, Mujhid-Muzhid, Rukun, Kompak, Kerjasama Baik)',
      'Menjaga pandangan dan adab pergaulan lawan jenis islami',
      'Tanggung jawab moral terhadap generasi di bawahnya',
      'Ketaatan kepada Ulil Amri / pengurus / pimpinan lembaga',
      'Membiasakan budaya minta maaf dan berterima kasih',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-5',
    jenjangName: 'Kelas 5 SD',
    semester: 1,
    kategori: 'ALIM',
    items: [
      'Membaca Al-Qur\'an tartil dengan kaidah Gharib & Musykilat',
      'Hukum Waqaf dan Ibtida\' dalam tilawah Al-Qur\'an',
      'Hafalan Surat: Al-\'Adiyat, Al-Zalzalah, Al-Bayyinah, Al-Qadr',
      'Hafalan Asmaul Husna 81 - 99 lengkap',
      'Hafalan Hadits: Menuntut ilmu adalah kewajiban setiap muslim',
      'Hafalan Hadits: Kebersihan sebagian dari iman',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-5',
    jenjangName: 'Kelas 5 SD',
    semester: 1,
    kategori: 'FAQIH',
    items: [
      'Memahami tanda-tanda baligh bagi laki-laki dan perempuan',
      'Tata cara mandi wajib (jinabat) yang sah menurut syariat',
      'Ketentuan sholat Jum\'at dan khutbah Jum\'at',
      'Praktik sholat jenazah 4 takbir lengkap',
      'Mengenal hukum makanan halal dan haram',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-5',
    jenjangName: 'Kelas 5 SD',
    semester: 1,
    kategori: 'KEMANDIRIAN',
    items: [
      'Mampu memasak makanan sederhana (telur, mie, nasi)',
      'Membantu menjaga kebersihan musholla/masjid TPQ',
      'Memimpin doa bersama di kelas secara bergiliran',
    ],
  },

  // --- KELAS 6 SD SEMESTER 1 ---
  {
    jenjangKey: 'jenjang-cbr-6',
    jenjangName: 'Kelas 6 SD',
    semester: 1,
    kategori: 'AKHLAKUL KARIMAH',
    items: [
      'Menjadi teladan bagi santri adik kelas di TPQ',
      'Memiliki integritas tinggi, kejujuran akademis dan moral',
      'Menjaga ukhuwah islamiyyah dan kekompakan generus',
      'Semangat berkorban demi kelancaran kegiatan dakwah',
      'Berjiwa ksatria, pemaaf, dan berlapang dada',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-6',
    jenjangName: 'Kelas 6 SD',
    semester: 1,
    kategori: 'ALIM',
    items: [
      'Khatam Al-Qur\'an 30 Juz dengan tajwid dan makhorijul huruf',
      'Hafalan Juz \'Amma (Surat An-Naba s.d Al-Lail)',
      'Memahami makna terjemahan dasar surat-surat pendek',
      'Menghafal 10 Hadits Budi Pekerti Luhur Rasulullah SAW',
      'Mampu menulis kaligrafi Arab dasar (Khat Naskhi)',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-6',
    jenjangName: 'Kelas 6 SD',
    semester: 1,
    kategori: 'FAQIH',
    items: [
      'Penguasaan Fiqih Ibadah Praktis Sehari-hari',
      'Tata cara perawatan jenazah (memandikan, mengkafani, menyalatkan, menguburkan)',
      'Hukum Qurban dan Aqiqah dalam syariat Islam',
      'Mengenal dasar-dasar muamalah jual beli yang halal',
      'Menjaga kesucian dari hadats kecil dan hadats besar',
    ],
  },
  {
    jenjangKey: 'jenjang-cbr-6',
    jenjangName: 'Kelas 6 SD',
    semester: 1,
    kategori: 'KEMANDIRIAN',
    items: [
      'Mampu menjadi asisten pengajar adik kelas PAUD/Kelas 1 SD',
      'Kemandirian menyelesaikan tugas sekolah & TPQ tepat waktu',
      'Kesiapan mental dan spiritual menyongsong jenjang Pra-Remaja (SMP)',
    ],
  },
];
