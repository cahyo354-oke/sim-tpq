import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookOpen, Plus, Trash2, FileSpreadsheet, Check, Sparkles, Copy, Download, Upload, X } from 'lucide-react';
import { MateriKategori } from '../types';
import { defaultCurriculumTemplates } from '../data/curriculumTemplates';

export const MasterMateriView: React.FC = () => {
  const { jenjangList, materiList, addMateri, deleteMateri } = useApp();
  const [selectedJenjangId, setSelectedJenjangId] = useState(jenjangList[1]?.id || jenjangList[0]?.id || '');
  const [selectedSemester, setSelectedSemester] = useState<number>(1);
  const [selectedKategori, setSelectedKategori] = useState<MateriKategori>('AKHLAKUL KARIMAH');

  // Single add form
  const [namaMateri, setNamaMateri] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Template modal state
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [activeTemplateTab, setActiveTemplateTab] = useState<'standard' | 'bulk' | 'csv'>('standard');

  // Bulk text state
  const [bulkKategori, setBulkKategori] = useState<MateriKategori>('AKHLAKUL KARIMAH');
  const [bulkText, setBulkText] = useState('');

  // CSV text state
  const [csvText, setCsvText] = useState('');
  const [copiedCsv, setCopiedCsv] = useState(false);

  const selectedJenjang = jenjangList.find((j) => j.id === selectedJenjangId) || jenjangList[0];

  const handleAddSingle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaMateri.trim()) return;

    addMateri({
      jenjangId: selectedJenjangId,
      kategori: selectedKategori,
      semester: selectedSemester,
      namaMateri: namaMateri.trim(),
      urutan:
        materiList.filter(
          (m) =>
            m.jenjangId === selectedJenjangId &&
            m.semester === selectedSemester &&
            m.kategori === selectedKategori
        ).length + 1,
    });
    setNamaMateri('');
    setSuccessMsg('Butir materi berhasil ditambahkan!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // Apply standard curriculum template
  const handleApplyStandardTemplate = (kategoriFilter?: MateriKategori) => {
    // Find matching template in defaultCurriculumTemplates
    const templates = defaultCurriculumTemplates.filter((t) => {
      const matchGrade =
        t.jenjangKey === selectedJenjangId ||
        t.jenjangName.toLowerCase() === selectedJenjang?.namaJenjang.toLowerCase() ||
        selectedJenjang?.namaJenjang.toLowerCase().includes(t.jenjangName.toLowerCase());
      const matchSem = t.semester === selectedSemester;
      const matchKat = kategoriFilter ? t.kategori === kategoriFilter : true;
      return matchGrade && matchSem && matchKat;
    });

    if (templates.length === 0) {
      // Fallback: apply default items for this category
      const fallbackItems: Record<MateriKategori, string[]> = {
        'AKHLAKUL KARIMAH': [
          'Menerapkan sifat jujur dan dapat dipercaya dalam keseharian',
          'Berbakti kepada kedua orang tua dan menghormati ustadz/ah',
          'Membiasakan 5S (Senyum, Salam, Sapa, Sopan, Santun)',
          'Menjaga kebersihan dan ketertiban di lingkungan tempat belajar',
        ],
        ALIM: [
          'Kelancaran membaca Al-Qur\'an / Tilawaty sesuai target jilid',
          'Penerapan hukum tajwid dasar dengan tartil dan fasih',
          'Hafalan surat-surat pendek pilihan',
          'Hafalan doa harian dan maknanya',
        ],
        FAQIH: [
          'Praktik bersuci (thoharoh) dan wudlu dengan tertib',
          'Praktik gerakan dan bacaan sholat fardlu secara tartil',
          'Memahami syarat sah dan hal-hal yang membatalkan ibadah',
        ],
        KEMANDIRIAN: [
          'Menyiapkan perlengkapan belajar & mengaji secara mandiri',
          'Merapikan kembali tempat dan sarana setelah digunakan',
          'Kemandirian dalam menyelesaikan tugas dan menjaga disiplin',
        ],
      };

      const catsToApply: MateriKategori[] = kategoriFilter ? [kategoriFilter] : ['AKHLAKUL KARIMAH', 'ALIM', 'FAQIH', 'KEMANDIRIAN'];
      let added = 0;
      catsToApply.forEach((kat) => {
        fallbackItems[kat].forEach((txt, idx) => {
          addMateri({
            jenjangId: selectedJenjangId,
            kategori: kat,
            semester: selectedSemester,
            namaMateri: txt,
            urutan: idx + 1,
          });
          added++;
        });
      });
      setSuccessMsg(`Berhasil menerapkan template standar (${added} materi)!`);
      setShowTemplateModal(false);
      setTimeout(() => setSuccessMsg(''), 3000);
      return;
    }

    let addedCount = 0;
    templates.forEach((tmpl) => {
      tmpl.items.forEach((txt, idx) => {
        addMateri({
          jenjangId: selectedJenjangId,
          kategori: tmpl.kategori,
          semester: selectedSemester,
          namaMateri: txt,
          urutan: idx + 1,
        });
        addedCount++;
      });
    });

    setSuccessMsg(`Berhasil menerapkan ${addedCount} materi template standar untuk ${selectedJenjang?.namaJenjang}!`);
    setShowTemplateModal(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // Bulk input multiple lines
  const handleApplyBulkText = () => {
    if (!bulkText.trim()) return;
    const lines = bulkText
      .split('\n')
      .map((l) => l.trim().replace(/^[-*•\d.]+\s*/, ''))
      .filter((l) => l.length > 0);

    if (lines.length === 0) return;

    lines.forEach((line, index) => {
      addMateri({
        jenjangId: selectedJenjangId,
        kategori: bulkKategori,
        semester: selectedSemester,
        namaMateri: line,
        urutan: index + 1,
      });
    });

    setBulkText('');
    setSuccessMsg(`Berhasil menambahkan ${lines.length} butir materi untuk kategori ${bulkKategori}!`);
    setShowTemplateModal(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // Load sample bulk text
  const handleLoadSampleBulk = () => {
    const sampleItems: Record<MateriKategori, string> = {
      'AKHLAKUL KARIMAH': `Membiasakan mengucap salam dan berjabat tangan\nAdab berbicara santun kepada orang tua dan ustadz/ah\nMenjaga kejujuran dan sifat amanah di sekolah dan TPQ\nMenjaga kebersihan perlengkapan dan ruang mengaji`,
      ALIM: `Membaca Tilawaty / Iqro sesuai target jilid dengan makhroj benar\nMenulis huruf hijaiyah dan kaidah sambung dasar\nHafalan Surat Pendek (Juz 'Amma)\nHafalan Doa Harian dan Asmaul Husna`,
      FAQIH: `Tata cara thoharoh dan istinja yang bersih\nPraktik wudlu tartil dan doa setelah wudlu\nPraktik gerakan sholat fardlu dan bacaannya\nMengenal rukun dan syarat sah sholat`,
      KEMANDIRIAN: `Menyiapkan buku dan tas mengaji sendiri\nMerapikan tempat tidur dan sandal di tempatnya\nMakan dan minum dengan tangan kanan sambil duduk\nMenjaga kerapian pakaian dan seragam`,
    };
    setBulkText(sampleItems[bulkKategori]);
  };

  // CSV Template handling
  const sampleCsvContent = `Jenjang;Semester;Kategori;Materi
${selectedJenjang?.namaJenjang};${selectedSemester};AKHLAKUL KARIMAH;Mengenal Enam Thobiat Luhur dalam keseharian
${selectedJenjang?.namaJenjang};${selectedSemester};AKHLAKUL KARIMAH;Adab sopan santun kepada orang tua dan pengajar
${selectedJenjang?.namaJenjang};${selectedSemester};ALIM;Kelancaran membaca Tilawaty dengan tartil
${selectedJenjang?.namaJenjang};${selectedSemester};ALIM;Hafalan Surat Pendek dan doa sehari-hari
${selectedJenjang?.namaJenjang};${selectedSemester};FAQIH;Praktik gerakan sholat fardlu dan bacaannya
${selectedJenjang?.namaJenjang};${selectedSemester};FAQIH;Tata cara bersuci dan wudlu yang benar
${selectedJenjang?.namaJenjang};${selectedSemester};KEMANDIRIAN;Menyiapkan perlengkapan mengaji sendiri
${selectedJenjang?.namaJenjang};${selectedSemester};KEMANDIRIAN;Merapikan sarana dan tempat belajar`;

  const handleCopyCsvTemplate = () => {
    navigator.clipboard.writeText(sampleCsvContent);
    setCopiedCsv(true);
    setTimeout(() => setCopiedCsv(false), 2000);
  };

  const handleImportCsv = () => {
    if (!csvText.trim()) return;
    const lines = csvText.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
    let imported = 0;

    lines.forEach((line) => {
      // Skip header if present
      if (line.toLowerCase().startsWith('jenjang') || line.toLowerCase().startsWith('kelas')) return;

      const parts = line.split(/[;,]/).map((p) => p.trim());
      if (parts.length >= 4) {
        const sem = Number(parts[1]) || selectedSemester;
        const kat = parts[2].toUpperCase() as MateriKategori;
        const mat = parts[3];

        if (mat) {
          addMateri({
            jenjangId: selectedJenjangId,
            kategori: ['AKHLAKUL KARIMAH', 'ALIM', 'FAQIH', 'KEMANDIRIAN'].includes(kat)
              ? kat
              : 'AKHLAKUL KARIMAH',
            semester: sem === 2 ? 2 : 1,
            namaMateri: mat,
            urutan: materiList.length + imported + 1,
          });
          imported++;
        }
      } else if (parts.length === 1 && parts[0]) {
        // Plain text import
        addMateri({
          jenjangId: selectedJenjangId,
          kategori: selectedKategori,
          semester: selectedSemester,
          namaMateri: parts[0],
          urutan: materiList.length + imported + 1,
        });
        imported++;
      }
    });

    setCsvText('');
    setSuccessMsg(`Berhasil mengimpor ${imported} butir materi dari format CSV!`);
    setShowTemplateModal(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const filteredMateri = materiList.filter(
    (m) => m.jenjangId === selectedJenjangId && m.semester === selectedSemester
  );

  const kategoriList: MateriKategori[] = ['AKHLAKUL KARIMAH', 'ALIM', 'FAQIH', 'KEMANDIRIAN'];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Master Jenjang & Materi Penilaian Rapor</h2>
          <p className="text-xs text-slate-500 mt-1">
            Daftar jenjang mencakup PAUD, Kelas 1–6 SD (Caberawit terurai), Pra-Remaja, dan Remaja.
          </p>
        </div>
        <button
          onClick={() => setShowTemplateModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all shrink-0"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Template Input Materi (Bulk & Cepat)</span>
        </button>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Filter Jenjang & Semester Bar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Pilih Jenjang / Kelas</label>
          <select
            value={selectedJenjangId}
            onChange={(e) => setSelectedJenjangId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500"
          >
            {jenjangList.map((j) => (
              <option key={j.id} value={j.id}>
                {j.namaJenjang} — {j.deskripsi}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Pilih Semester</label>
          <select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500"
          >
            <option value={1}>Semester 1 (Ganjil)</option>
            <option value={2}>Semester 2 (Genap)</option>
          </select>
        </div>
      </div>

      {/* Form Input Materi Satuan */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <span>Tambah Satu Butir Materi</span>
          </h3>
          <span className="text-[11px] text-slate-500">
            Target: <strong>{selectedJenjang?.namaJenjang}</strong> • Semester {selectedSemester}
          </span>
        </div>

        <form onSubmit={handleAddSingle} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Kategori Rapor</label>
            <select
              value={selectedKategori}
              onChange={(e) => setSelectedKategori(e.target.value as MateriKategori)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium"
            >
              {kategoriList.map((kat) => (
                <option key={kat} value={kat}>
                  {kat}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">Nama Butir Materi Penilaian</label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={namaMateri}
                onChange={(e) => setNamaMateri(e.target.value)}
                placeholder="Contoh: Mempraktikkan wudlu dan doa setelah wudlu secara tertib..."
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold flex items-center gap-1.5 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Grouped Category Materi Cards */}
      <div className="space-y-6">
        {kategoriList.map((kat) => {
          const items = filteredMateri.filter((m) => m.kategori === kat);
          return (
            <div key={kat} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-emerald-50 px-6 py-3 border-b border-emerald-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-emerald-950 text-xs sm:text-sm uppercase tracking-wide">{kat}</h4>
                  <p className="text-[11px] text-emerald-700">
                    {selectedJenjang?.namaJenjang} • Semester {selectedSemester}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-emerald-700 text-white font-semibold rounded-full text-[11px]">
                    {items.length} Butir Materi
                  </span>
                </div>
              </div>

              {items.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400 space-y-2">
                  <p>Belum ada butir materi untuk kategori ini pada semester dan jenjang terpilih.</p>
                  <button
                    onClick={() => handleApplyStandardTemplate(kat)}
                    className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-900 font-semibold underline text-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Terapkan Template Standar Kategori Ini</span>
                  </button>
                </div>
              ) : (
                <table className="w-full text-left border-collapse text-xs">
                  <tbody className="divide-y divide-slate-100">
                    {items.map((m, idx) => (
                      <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 w-12 text-center text-slate-400 font-mono">{idx + 1}</td>
                        <td className="p-4 font-medium text-slate-900">{m.namaMateri}</td>
                        <td className="p-4 text-right w-20">
                          <button
                            onClick={() => deleteMateri(m.id)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors inline-flex"
                            title="Hapus Materi"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          );
        })}
      </div>

      {/* ==================== TEMPLATE MODAL ==================== */}
      {showTemplateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 space-y-6 my-8 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-600" />
                  <span>Template Input Materi Cepat</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Target: <strong>{selectedJenjang?.namaJenjang}</strong> • Semester {selectedSemester}
                </p>
              </div>
              <button
                onClick={() => setShowTemplateModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Template Mode Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setActiveTemplateTab('standard')}
                className={`flex-1 py-2 rounded-lg transition-all ${
                  activeTemplateTab === 'standard' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                1. Paket Kurikulum Standar
              </button>
              <button
                onClick={() => setActiveTemplateTab('bulk')}
                className={`flex-1 py-2 rounded-lg transition-all ${
                  activeTemplateTab === 'bulk' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                2. Input Multi-Baris (Paste Teks)
              </button>
              <button
                onClick={() => setActiveTemplateTab('csv')}
                className={`flex-1 py-2 rounded-lg transition-all ${
                  activeTemplateTab === 'csv' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                3. Format CSV / Excel
              </button>
            </div>

            {/* TAB 1: PAKET KURIKULUM STANDAR */}
            {activeTemplateTab === 'standard' && (
              <div className="space-y-4 text-xs">
                <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-emerald-900 space-y-1">
                  <p className="font-bold">Paket Template Standar {selectedJenjang?.namaJenjang}</p>
                  <p className="text-[11px] text-emerald-700">
                    Sistem akan otomatis memasukkan materi baku untuk 4 kategori (Akhlakul Karimah, Alim, Faqih, Kemandirian) pada {selectedJenjang?.namaJenjang} Semester {selectedSemester}.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                  <p className="font-semibold text-slate-700">Cakupan Materi yang akan diterapkan:</p>
                  <ul className="list-disc list-inside space-y-1 text-slate-600 text-[11px]">
                    <li><strong>Akhlakul Karimah:</strong> Kejujuran, amanah, adab orang tua & pengajar, sopan santun.</li>
                    <li><strong>Alim:</strong> Tilawaty/Iqro sesuai tingkatan, tajwid, hafalan surat juz 'amma & doa.</li>
                    <li><strong>Faqih:</strong> Praktik thoharoh, wudlu, gerakan & bacaan sholat fardlu, rukun iman/islam.</li>
                    <li><strong>Kemandirian:</strong> Menata perlengkapan, kedisiplinan ibadah, merapikan sarana.</li>
                  </ul>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => setShowTemplateModal(false)}
                    className="px-4 py-2 border rounded-xl font-medium text-slate-600"
                  >
                    Batal
                  </button>
                  <button
                    onClick={() => handleApplyStandardTemplate()}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold shadow-md flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    <span>Terapkan Paket Template ke {selectedJenjang?.namaJenjang}</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: INPUT MULTI-BARIS (BULK PASTE) */}
            {activeTemplateTab === 'bulk' && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Pilih Kategori Sasaran</label>
                  <select
                    value={bulkKategori}
                    onChange={(e) => setBulkKategori(e.target.value as MateriKategori)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium"
                  >
                    {kategoriList.map((kat) => (
                      <option key={kat} value={kat}>
                        {kat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-semibold text-slate-700">
                      Tempelkan Daftar Materi (1 Baris = 1 Butir Materi)
                    </label>
                    <button
                      type="button"
                      onClick={handleLoadSampleBulk}
                      className="text-emerald-700 hover:text-emerald-900 font-semibold text-[11px] underline"
                    >
                      Muat Contoh Teks Kategori Ini
                    </button>
                  </div>
                  <textarea
                    rows={6}
                    value={bulkText}
                    onChange={(e) => setBulkText(e.target.value)}
                    placeholder="Contoh:&#10;Melafalkan huruf hijaiyah dengan tartil&#10;Menghafal doa makan dan selesai makan&#10;Menulis huruf arab tunggal"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono text-xs focus:ring-2 focus:ring-emerald-500"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Anda dapat langsung menyalin (copy) daftar materi dari Microsoft Word, Excel, silabus, atau PDF.
                  </p>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => setShowTemplateModal(false)}
                    className="px-4 py-2 border rounded-xl font-medium text-slate-600"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleApplyBulkText}
                    disabled={!bulkText.trim()}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl font-semibold shadow-md flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambahkan Semua Baris Materi</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: FORMAT CSV / EXCEL */}
            {activeTemplateTab === 'csv' && (
              <div className="space-y-4 text-xs">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-semibold text-slate-700">Struktur Format CSV / Excel:</label>
                    <button
                      type="button"
                      onClick={handleCopyCsvTemplate}
                      className="text-emerald-700 hover:text-emerald-900 font-semibold text-[11px] flex items-center gap-1"
                    >
                      {copiedCsv ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCsv ? 'Tersalin!' : 'Salin Contoh Format CSV'}</span>
                    </button>
                  </div>
                  <pre className="p-3 bg-slate-900 text-emerald-300 rounded-xl font-mono text-[11px] overflow-x-auto whitespace-pre-wrap">
                    {sampleCsvContent}
                  </pre>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Tempelkan Data CSV Anda di Bawah Ini:
                  </label>
                  <textarea
                    rows={4}
                    value={csvText}
                    onChange={(e) => setCsvText(e.target.value)}
                    placeholder="Jenjang;Semester;Kategori;Materi..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono text-xs focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => setShowTemplateModal(false)}
                    className="px-4 py-2 border rounded-xl font-medium text-slate-600"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleImportCsv}
                    disabled={!csvText.trim()}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl font-semibold shadow-md flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Impor Data CSV</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
