import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Printer, Download, Users, User, FileText, Check, Info } from 'lucide-react';
import { MateriKategori, Santri } from '../types';

export const PrintModal: React.FC = () => {
  const { currentUser, tpqList, santriList, jenjangList, materiList, nilaiList, catatanList, settings, guruList } = useApp();

  const currentTpq = tpqList.find((t) => t.id === currentUser.tpqId) || tpqList[0];
  const tpqSantri = santriList.filter((s) => s.tpqId === currentTpq?.id && s.statusAktif === 'Aktif');
  const [selectedSantriId, setSelectedSantriId] = useState(tpqSantri[0]?.id || '');
  const [printType, setPrintType] = useState<'biodata' | 'rapor'>('rapor');
  const [printScope, setPrintScope] = useState<'single' | 'all'>('single');
  const [showPdfHint, setShowPdfHint] = useState(false);

  const selectedSantri = santriList.find((s) => s.id === selectedSantriId) || tpqSantri[0];
  const guruBinaan = guruList.find((g) => g.tpqId === currentTpq?.id) || guruList[0];

  const kategoriList: MateriKategori[] = ['AKHLAKUL KARIMAH', 'ALIM', 'FAQIH', 'KEMANDIRIAN'];

  // Current formatted date in Indonesian
  const currentDateFormatted = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handlePrintSingle = () => {
    setPrintScope('single');
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handlePrintAll = () => {
    setPrintScope('all');
    setPrintType('rapor');
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleSavePdf = () => {
    setShowPdfHint(true);
    setTimeout(() => {
      window.print();
    }, 300);
    setTimeout(() => {
      setShowPdfHint(false);
    }, 5000);
  };

  // Helper to render report card for a single student
  const renderStudentRapor = (santri: Santri, isFirst: boolean) => {
    const jenjang = jenjangList.find((j) => j.id === santri.jenjangId);
    const filteredMateri = materiList.filter(
      (m) => m.jenjangId === santri.jenjangId && m.semester === settings.semesterAktif
    );
    const catatan = catatanList.find(
      (c) =>
        c.santriId === santri.id &&
        c.tahunAjaran === settings.tahunAjaranAktif &&
        c.semester === settings.semesterAktif
    );

    return (
      <div
        key={santri.id}
        className={`space-y-10 ${!isFirst ? 'student-break pt-8 border-t-4 border-slate-300 print:border-none print:pt-0' : ''}`}
      >
        {/* PAGE 1 & 2: HEADER & KATEGORI MATERI + NILAI RATA-RATA & PREDIKAT */}
        <div className="space-y-6">
          <div className="border-b-2 border-emerald-900 pb-4 text-center space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
              LAPORAN HASIL BELAJAR GENERUS
            </p>
            <h3 className="text-xl font-extrabold text-slate-900">
              {currentTpq?.namaTpq.toUpperCase()}
            </h3>
            <p className="text-xs text-slate-600">
              Tahun Ajaran: {settings.tahunAjaranAktif} • Semester: {settings.semesterAktif} • Jenjang: {jenjang?.namaJenjang}
            </p>
          </div>

          {/* Identity Summary */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 grid grid-cols-2 gap-4 text-xs">
            <div>
              <p>
                <span className="font-semibold text-slate-600">Nama Lengkap:</span>{' '}
                <strong className="text-slate-900">{santri.namaLengkap}</strong>
              </p>
              <p>
                <span className="font-semibold text-slate-600">Nomor Induk (NIS):</span>{' '}
                <strong className="text-slate-900">{santri.nis}</strong>
              </p>
            </div>
            <div>
              <p>
                <span className="font-semibold text-slate-600">Kelompok / Desa:</span>{' '}
                <strong className="text-slate-900">
                  {currentTpq?.kelompok} / {currentTpq?.desa}
                </strong>
              </p>
              <p>
                <span className="font-semibold text-slate-600">Daerah:</span>{' '}
                <strong className="text-slate-900">{currentTpq?.daerah}</strong>
              </p>
            </div>
          </div>

          {/* Categories Table with Average & Predikat Calculation */}
          <div className="space-y-6">
            {kategoriList.map((kat) => {
              const items = filteredMateri.filter((m) => m.kategori === kat);
              if (items.length === 0) return null;

              // Calculate average score for this category
              let totalScore = 0;
              let scoredCount = 0;
              items.forEach((m) => {
                const n = nilaiList.find(
                  (item) =>
                    item.santriId === santri.id &&
                    item.materiId === m.id &&
                    item.tahunAjaran === settings.tahunAjaranAktif &&
                    item.semester === settings.semesterAktif
                );
                if (n) {
                  totalScore += n.nilai;
                  scoredCount++;
                }
              });
              const avgScore = scoredCount > 0 ? (totalScore / scoredCount).toFixed(1) : '0.0';
              const avgNum = Number(avgScore);

              let predikat = 'E';
              let predikatLabel = 'Sangat Kurang';
              if (avgNum >= 4.5) {
                predikat = 'A';
                predikatLabel = 'Sangat Baik (Istimewa)';
              } else if (avgNum >= 3.5) {
                predikat = 'B';
                predikatLabel = 'Baik';
              } else if (avgNum >= 2.5) {
                predikat = 'C';
                predikatLabel = 'Cukup';
              } else if (avgNum >= 1.5) {
                predikat = 'D';
                predikatLabel = 'Kurang';
              }

              return (
                <div key={kat} className="space-y-2">
                  <div className="bg-emerald-900 text-white px-3 py-2 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between text-xs font-bold gap-1">
                    <span>KATEGORI: {kat}</span>
                    <span className="bg-emerald-800 px-3 py-1 rounded text-amber-300">
                      Rata-Rata: {avgScore} / 5.0 — Predikat:{' '}
                      <strong className="text-white underline">{predikat}</strong> ({predikatLabel})
                    </span>
                  </div>
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-300 text-slate-700 font-semibold bg-slate-50">
                        <th className="p-2.5 w-12 text-center">No</th>
                        <th className="p-2.5">Butir Materi Penilaian</th>
                        <th className="p-2.5 w-24 text-center">Nilai (0-5)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {items.map((m, i) => {
                        const n = nilaiList.find(
                          (item) =>
                            item.santriId === santri.id &&
                            item.materiId === m.id &&
                            item.tahunAjaran === settings.tahunAjaranAktif &&
                            item.semester === settings.semesterAktif
                        );
                        return (
                          <tr key={m.id}>
                            <td className="p-2.5 text-center text-slate-500">{i + 1}</td>
                            <td className="p-2.5 font-medium text-slate-900">{m.namaMateri}</td>
                            <td className="p-2.5 text-center font-bold text-emerald-800 text-sm">
                              {n ? n.nilai : '-'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>
        </div>

        {/* PAGE 3: PESAN MORAL & SIGNATURES */}
        <div className="space-y-6 pt-8 border-t-2 border-dashed border-slate-300 page-break">
          <div className="text-center">
            <h4 className="text-base font-bold text-emerald-900 uppercase">
              Halaman 3 — Catatan & Pesan Moral Evaluasi
            </h4>
            <p className="text-xs text-slate-500">
              Evaluasi perkembangan karakter dan akademik santri: {santri.namaLengkap} ({santri.nis})
            </p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
              <p className="font-bold text-emerald-900">1. AKHLAKUL KARIMAH</p>
              <p className="text-slate-800 leading-relaxed">
                {catatan?.akhlak || '(Belum diisi oleh wali kelas)'}
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
              <p className="font-bold text-emerald-900">2. ALIM & FAQIH</p>
              <p className="text-slate-800 leading-relaxed">
                {catatan?.alimFaqih || '(Belum diisi oleh wali kelas)'}
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
              <p className="font-bold text-emerald-900">3. KEMANDIRIAN</p>
              <p className="text-slate-800 leading-relaxed">
                {catatan?.kemandirian || '(Belum diisi oleh wali kelas)'}
              </p>
            </div>
          </div>

          {/* Signatures */}
          <div className="grid grid-cols-3 gap-4 pt-10 text-center text-xs">
            <div>
              <p className="text-slate-600">Orang Tua / Wali</p>
              <div className="h-16" />
              <p className="font-bold underline text-slate-900">({santri.namaAyah})</p>
            </div>
            <div>
              <p className="text-slate-600">Wali Kelas</p>
              <div className="h-16" />
              <p className="font-bold underline text-slate-900">
                ({guruBinaan?.namaLengkap || 'Ustadz/ah'})
              </p>
            </div>
            <div>
              <p className="text-slate-600">{currentTpq?.desa}, {currentDateFormatted}</p>
              <p className="text-slate-600">Pimpinan Lembaga {currentTpq?.namaTpq}</p>
              <div className="h-16" />
              <p className="font-bold underline text-slate-900">({currentTpq?.namaKetua})</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Control Toolbar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col space-y-4 print:hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Cetak & Simpan PDF Rapor Generus</h2>
            <p className="text-xs text-slate-500 mt-1">
              Format resmi A4 dengan rata-rata nilai, predikat (A-E), dan opsi cetak massal semua santri.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleSavePdf}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
              title="Simpan dokumen sebagai file PDF"
            >
              <Download className="w-4 h-4" />
              <span>Simpan PDF</span>
            </button>

            <button
              onClick={handlePrintAll}
              className="flex items-center gap-2 px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
              title="Cetak langsung semua rapor santri dalam satu dokumen"
            >
              <Users className="w-4 h-4" />
              <span>Cetak Rapor Semua Santri ({tpqSantri.length})</span>
            </button>

            <button
              onClick={handlePrintSingle}
              className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
              title="Cetak santri yang sedang dipilih saat ini"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Santri Terpilih</span>
            </button>
          </div>
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label className="font-semibold text-slate-600">Pilih Santri:</label>
              <select
                value={selectedSantriId}
                onChange={(e) => {
                  setSelectedSantriId(e.target.value);
                  setPrintScope('single');
                }}
                disabled={printScope === 'all'}
                className={`px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold text-slate-900 focus:ring-1 focus:ring-emerald-500 ${
                  printScope === 'all' ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {tpqSantri.map((s) => (
                  <option key={s.id} value={s.id}>{s.namaLengkap} ({s.nis})</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl font-semibold">
              <button
                onClick={() => {
                  setPrintType('rapor');
                }}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  printType === 'rapor' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Rapor Hasil Belajar (3 Hal)
              </button>
              <button
                onClick={() => {
                  setPrintType('biodata');
                  setPrintScope('single');
                }}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  printType === 'biodata' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Biodata Generus
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl font-semibold">
            <button
              onClick={() => setPrintScope('single')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                printScope === 'single' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>1 Santri</span>
            </button>
            <button
              onClick={() => {
                setPrintScope('all');
                setPrintType('rapor');
              }}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                printScope === 'all' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Semua Santri ({tpqSantri.length})</span>
            </button>
          </div>
        </div>

        {/* Tips Simpan PDF */}
        {showPdfHint && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 p-3 rounded-xl text-xs flex items-center gap-2 animate-in fade-in">
            <Info className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Petunjuk Simpan PDF:</strong> Pada jendela pratinjau cetak browser yang terbuka, ubah opsi <em>Tujuan (Destination)</em> menjadi <strong>"Simpan sebagai PDF / Save as PDF"</strong>, lalu klik Simpan.
            </span>
          </div>
        )}
      </div>

      {/* PRINTABLE PREVIEW SHEET (A4) */}
      <div className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-lg max-w-4xl mx-auto space-y-8 text-slate-900 print:shadow-none print:border-none print:p-0">
        
        {/* ==================== BIODATA GENERUS (SINGLE) ==================== */}
        {printType === 'biodata' && selectedSantri && (
          <div className="space-y-6">
            <div className="border-b-2 border-emerald-900 pb-4 text-center space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
                PENGURUS PENDIDIKAN GENERASI (PPG) {currentTpq?.daerah}
              </p>
              <h3 className="text-xl font-extrabold text-slate-900">
                LEMBAGA PENDIDIKAN {currentTpq?.namaTpq.toUpperCase()}
              </h3>
              <p className="text-xs text-slate-600">
                {currentTpq?.alamat} • Kelompok {currentTpq?.kelompok} • Desa {currentTpq?.desa}
              </p>
            </div>

            <div className="text-center py-2">
              <h4 className="text-lg font-bold underline underline-offset-4 text-emerald-900">
                BIODATA GENERUS
              </h4>
              <p className="text-xs text-slate-500">Nomor Induk Siswa (NIS): {selectedSantri.nis}</p>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
              <div className="md:col-span-1 flex flex-col items-center">
                <div className="w-32 h-44 rounded-lg border-2 border-slate-300 overflow-hidden shadow-sm bg-slate-50 flex items-center justify-center">
                  <img
                    src={selectedSantri.fotoUrl}
                    alt={selectedSantri.namaLengkap}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[11px] font-semibold text-slate-500 mt-2">Ukuran Foto 3 x 4</span>
              </div>

              <div className="md:col-span-3 space-y-3 text-xs">
                <table className="w-full border-collapse">
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-semibold text-slate-600 w-44">Nama Lengkap</td>
                      <td className="py-2.5 font-bold text-slate-900">: {selectedSantri.namaLengkap}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-semibold text-slate-600">Nomor Induk Siswa (NIS)</td>
                      <td className="py-2.5 font-bold text-slate-900">: {selectedSantri.nis}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-semibold text-slate-600">Tempat, Tanggal Lahir</td>
                      <td className="py-2.5 text-slate-900">
                        : {selectedSantri.tempatLahir}, {selectedSantri.tanggalLahir}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-semibold text-slate-600">Jenis Kelamin</td>
                      <td className="py-2.5 text-slate-900">: {selectedSantri.jenisKelamin}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-semibold text-slate-600">Jenjang / Kelas</td>
                      <td className="py-2.5 font-bold text-emerald-800">
                        : {jenjangList.find((j) => j.id === selectedSantri.jenjangId)?.namaJenjang}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-semibold text-slate-600">Nama Ayah & No. HP</td>
                      <td className="py-2.5 text-slate-900">
                        : {selectedSantri.namaAyah} ({selectedSantri.noHpAyah})
                      </td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-semibold text-slate-600">Nama Ibu & No. HP</td>
                      <td className="py-2.5 text-slate-900">
                        : {selectedSantri.namaIbu} ({selectedSantri.noHpIbu})
                      </td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-semibold text-slate-600">Alamat Lengkap</td>
                      <td className="py-2.5 text-slate-900">: {selectedSantri.alamat}</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-2.5 font-semibold text-slate-600">Status Keaktifan</td>
                      <td className="py-2.5 font-bold text-emerald-700">: {selectedSantri.statusAktif}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Legenda Skala Penilaian */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-1 mt-6">
              <p className="font-bold text-slate-800 mb-1">Keterangan Skala Penilaian Rapor (0 – 5):</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-slate-600">
                <div><strong>0</strong> = Belum menerima materi</div>
                <div><strong>1</strong> = Sangat kurang</div>
                <div><strong>2</strong> = Kurang</div>
                <div><strong>3</strong> = Cukup</div>
                <div><strong>4</strong> = Baik</div>
                <div><strong>5</strong> = Sangat baik</div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== LAPORAN HASIL BELAJAR (SINGLE SANTRI) ==================== */}
        {printType === 'rapor' && printScope === 'single' && selectedSantri && (
          renderStudentRapor(selectedSantri, true)
        )}

        {/* ==================== LAPORAN HASIL BELAJAR (SEMUA SANTRI MASSAL) ==================== */}
        {printType === 'rapor' && printScope === 'all' && (
          <div className="space-y-12">
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs flex items-center justify-between print:hidden">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Menampilkan rapor hasil belajar untuk <strong>semua {tpqSantri.length} santri aktif</strong> di {currentTpq?.namaTpq}. Setiap santri akan tercetak pada halaman tersendiri secara rapi.
                </span>
              </div>
              <button
                onClick={handlePrintAll}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold shrink-0"
              >
                Cetak Sekarang
              </button>
            </div>

            {tpqSantri.map((santri, index) => renderStudentRapor(santri, index === 0))}
          </div>
        )}

      </div>
    </div>
  );
};
