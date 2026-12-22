import React, { useState, useRef } from 'react';
import {
  FileSpreadsheet,
  Upload,
  Download,
  Copy,
  Check,
  X,
  Plus,
} from 'lucide-react';
import { Guru, MasterJenjang, Santri } from '../types';

interface ImportTemplateModalProps {
  type: 'guru' | 'santri';
  isOpen: boolean;
  onClose: () => void;
  tpqId: string;
  jenjangList: MasterJenjang[];
  onImportGuru: (items: Omit<Guru, 'id'>[]) => void;
  onImportSantri: (items: Omit<Santri, 'id'>[]) => void;
}

const DEFAULT_AVATAR =
  'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&q=80&w=300';

const splitRow = (line: string): string[] => {
  if (line.includes('\t')) {
    return line.split('\t').map((p) => p.trim());
  }
  if (line.includes(';')) {
    return line.split(';').map((p) => p.trim());
  }
  return line.split(',').map((p) => p.trim());
};

const resolveJenjangId = (raw: string | undefined, jenjangList: MasterJenjang[]): string => {
  const fallback = jenjangList[0]?.id || '';
  if (!raw || !raw.trim()) return fallback;
  const q = raw.trim().toLowerCase();
  const exact = jenjangList.find((j) => j.namaJenjang.toLowerCase() === q);
  if (exact) return exact.id;
  const partial = jenjangList.find(
    (j) =>
      j.namaJenjang.toLowerCase().includes(q) ||
      q.includes(j.namaJenjang.toLowerCase())
  );
  return partial ? partial.id : fallback;
};

const resolveGender = (raw: string | undefined): 'Laki-laki' | 'Perempuan' => {
  if (!raw) return 'Laki-laki';
  const q = raw.trim().toLowerCase();
  if (q === 'p' || q.startsWith('perem') || q.startsWith('w') || q === 'f') {
    return 'Perempuan';
  }
  return 'Laki-laki';
};

const resolveStatus = (
  raw: string | undefined
): 'Aktif' | 'Pindah' | 'Lulus' | 'Nonaktif' => {
  if (!raw) return 'Aktif';
  const q = raw.trim().toLowerCase();
  if (q.includes('pindah')) return 'Pindah';
  if (q.includes('lulus')) return 'Lulus';
  if (q.includes('non')) return 'Nonaktif';
  return 'Aktif';
};

export const ImportTemplateModal: React.FC<ImportTemplateModalProps> = ({
  type,
  isOpen,
  onClose,
  tpqId,
  jenjangList,
  onImportGuru,
  onImportSantri,
}) => {
  const [activeTab, setActiveTab] = useState<'csv' | 'bulk'>('csv');
  const [csvText, setCsvText] = useState('');
  const [bulkText, setBulkText] = useState('');
  const [defaultJenjangId, setDefaultJenjangId] = useState(jenjangList[0]?.id || '');
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const isGuru = type === 'guru';

  const sampleJenjang1 = jenjangList[1]?.namaJenjang || jenjangList[0]?.namaJenjang || 'Kelas 1 SD';
  const sampleJenjang2 = jenjangList[2]?.namaJenjang || jenjangList[0]?.namaJenjang || 'Kelas 2 SD';
  const sampleJenjang3 = jenjangList[4]?.namaJenjang || jenjangList[0]?.namaJenjang || 'Kelas 4 SD';

  const sampleGuruCsv = `Nama Lengkap;NIP;Jenis Kelamin;No HP;Jenjang Binaan
Ustadz Hasan Al-Banna, S.Pd.I;1990041201;Laki-laki;081234567801;${sampleJenjang1}
Ustadzah Fatimah Azzahra;1992081502;Perempuan;081234567802;${sampleJenjang2}
Ustadz Yusuf Maulana;1989112003;Laki-laki;081234567803;${sampleJenjang3}`;

  const sampleSantriCsv = `NIS;Nama Lengkap;Jenjang;Tempat Lahir;Tanggal Lahir;Jenis Kelamin;Nama Ayah;No HP Ayah;Nama Ibu;Alamat;Status
2026001;Ahmad Rayyan Al-Fatih;${sampleJenjang1};Surabaya;2018-03-12;Laki-laki;Budi Santoso;081234560001;Siti Rahma;Jl. Kenjeran No. 12;Aktif
2026002;Aisyah Humaira Putri;${sampleJenjang2};Surabaya;2017-07-25;Perempuan;Dedi Kurniawan;081234560002;Dewi Lestari;Jl. Kapas Krampung No. 8;Aktif
2026003;Muhammad Zidan Akbar;${sampleJenjang3};Sidoarjo;2015-11-04;Laki-laki;Agus Salim;081234560003;Rina Wati;Jl. Tambaksari No. 21;Aktif`;

  const sampleCsvContent = isGuru ? sampleGuruCsv : sampleSantriCsv;

  const sampleGuruBulk = `Ustadz Hasan Al-Banna | 1990041201 | L | 081234567801
Ustadzah Fatimah Azzahra | 1992081502 | P | 081234567802
Ustadz Yusuf Maulana | 1989112003 | L | 081234567803`;

  const sampleSantriBulk = `Ahmad Rayyan Al-Fatih | L | Budi Santoso | 081234560001
Aisyah Humaira Putri | P | Dedi Kurniawan | 081234560002
Muhammad Zidan Akbar | L | Agus Salim | 081234560003`;

  const handleCopyTemplate = () => {
    navigator.clipboard.writeText(sampleCsvContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCsv = () => {
    const bom = '\uFEFF';
    const blob = new Blob([bom + sampleCsvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', isGuru ? 'template_data_guru.csv' : 'template_data_santri.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    const reader = new FileReader();
    reader.onload = (evt) => {
      const content = String(evt.target?.result || '');
      setCsvText(content);
    };
    reader.onerror = () => {
      setErrorMsg('Gagal membaca file. Pastikan file berformat CSV atau TXT.');
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const parseGuruFromCsv = (text: string): Omit<Guru, 'id'>[] => {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
    const results: Omit<Guru, 'id'>[] = [];
    lines.forEach((line, idx) => {
      const lower = line.toLowerCase();
      if (lower.startsWith('nama lengkap') || lower.startsWith('nama;')) return;
      const parts = splitRow(line);
      const namaLengkap = parts[0];
      if (!namaLengkap) return;
      results.push({
        tpqId,
        namaLengkap,
        nip: parts[1] || `199${Math.floor(Math.random() * 899999 + 100000)}${idx}`,
        jenisKelamin: resolveGender(parts[2]),
        noHp: parts[3] || '-',
        jenjangBinaanId: parts[4]
          ? resolveJenjangId(parts[4], jenjangList)
          : defaultJenjangId || jenjangList[0]?.id || '',
      });
    });
    return results;
  };

  const parseSantriFromCsv = (text: string): Omit<Santri, 'id'>[] => {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
    const results: Omit<Santri, 'id'>[] = [];
    lines.forEach((line, idx) => {
      const lower = line.toLowerCase();
      if (lower.startsWith('nis;') || lower.startsWith('nis,') || lower.startsWith('nis\t')) {
        return;
      }
      const parts = splitRow(line);
      const namaLengkap = parts[1];
      if (!namaLengkap) return;
      results.push({
        tpqId,
        nis: parts[0] || `2026${Math.floor(Math.random() * 8999 + 1000)}${idx}`,
        namaLengkap,
        jenjangId: parts[2]
          ? resolveJenjangId(parts[2], jenjangList)
          : defaultJenjangId || jenjangList[0]?.id || '',
        tempatLahir: parts[3] || 'Surabaya',
        tanggalLahir: parts[4] || '2018-01-01',
        jenisKelamin: resolveGender(parts[5]),
        namaAyah: parts[6] || '-',
        noHpAyah: parts[7] || '-',
        namaIbu: parts[8] || '-',
        noHpIbu: parts[7] || '-',
        alamat: parts[9] || '-',
        fotoUrl: DEFAULT_AVATAR,
        statusAktif: resolveStatus(parts[10]),
      });
    });
    return results;
  };

  const parseGuruFromBulk = (text: string): Omit<Guru, 'id'>[] => {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim().replace(/^[-*•\d.]+\s*/, ''))
      .filter((l) => l.length > 0);
    return lines
      .map((line, idx) => {
        const parts = line.split('|').map((p) => p.trim());
        const namaLengkap = parts[0];
        if (!namaLengkap) return null;
        return {
          tpqId,
          namaLengkap,
          nip: parts[1] || `199${Math.floor(Math.random() * 899999 + 100000)}${idx}`,
          jenisKelamin: resolveGender(parts[2]),
          noHp: parts[3] || '-',
          jenjangBinaanId: defaultJenjangId || jenjangList[0]?.id || '',
        };
      })
      .filter(Boolean) as Omit<Guru, 'id'>[];
  };

  const parseSantriFromBulk = (text: string): Omit<Santri, 'id'>[] => {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim().replace(/^[-*•\d.]+\s*/, ''))
      .filter((l) => l.length > 0);
    return lines
      .map((line, idx) => {
        const parts = line.split('|').map((p) => p.trim());
        const namaLengkap = parts[0];
        if (!namaLengkap) return null;
        return {
          tpqId,
          nis: `2026${Math.floor(Math.random() * 8999 + 1000)}${idx}`,
          namaLengkap,
          jenjangId: defaultJenjangId || jenjangList[0]?.id || '',
          tempatLahir: 'Surabaya',
          tanggalLahir: '2018-01-01',
          jenisKelamin: resolveGender(parts[1]),
          namaAyah: parts[2] || '-',
          noHpAyah: parts[3] || '-',
          namaIbu: '-',
          noHpIbu: '-',
          alamat: '-',
          fotoUrl: DEFAULT_AVATAR,
          statusAktif: 'Aktif' as const,
        };
      })
      .filter(Boolean) as Omit<Santri, 'id'>[];
  };

  const parsedCsvCount = csvText.trim()
    ? isGuru
      ? parseGuruFromCsv(csvText).length
      : parseSantriFromCsv(csvText).length
    : 0;

  const parsedBulkCount = bulkText.trim()
    ? isGuru
      ? parseGuruFromBulk(bulkText).length
      : parseSantriFromBulk(bulkText).length
    : 0;

  const handleImportCsv = () => {
    setErrorMsg('');
    if (isGuru) {
      const items = parseGuruFromCsv(csvText);
      if (items.length === 0) {
        setErrorMsg('Tidak ada baris data guru yang valid. Periksa format kolom.');
        return;
      }
      onImportGuru(items);
    } else {
      const items = parseSantriFromCsv(csvText);
      if (items.length === 0) {
        setErrorMsg('Tidak ada baris data santri yang valid. Periksa format kolom.');
        return;
      }
      onImportSantri(items);
    }
    setCsvText('');
    onClose();
  };

  const handleImportBulk = () => {
    setErrorMsg('');
    if (isGuru) {
      const items = parseGuruFromBulk(bulkText);
      if (items.length === 0) {
        setErrorMsg('Masukkan minimal satu nama guru.');
        return;
      }
      onImportGuru(items);
    } else {
      const items = parseSantriFromBulk(bulkText);
      if (items.length === 0) {
        setErrorMsg('Masukkan minimal satu nama santri.');
        return;
      }
      onImportSantri(items);
    }
    setBulkText('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 space-y-5 my-8 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
              <span>
                {isGuru
                  ? 'Template Input Data Guru / Pengajar'
                  : 'Template Input Data Santri / Generus'}
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Unduh template CSV/Excel, unggah file, atau tempel daftar data secara massal.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg"
            title="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setActiveTab('csv');
              setErrorMsg('');
            }}
            className={`flex-1 py-2 rounded-lg transition-all ${
              activeTab === 'csv'
                ? 'bg-white text-emerald-900 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            1. Template CSV / Excel
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('bulk');
              setErrorMsg('');
            }}
            className={`flex-1 py-2 rounded-lg transition-all ${
              activeTab === 'bulk'
                ? 'bg-white text-emerald-900 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            2. Input Massal (Multi-Baris)
          </button>
        </div>

        {errorMsg && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-2.5 rounded-xl text-xs">
            {errorMsg}
          </div>
        )}

        {/* TAB 1: CSV / EXCEL */}
        {activeTab === 'csv' && (
          <div className="space-y-4 text-xs">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="font-semibold text-slate-700">
                  Contoh Struktur Kolom CSV / Excel:
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg font-semibold text-[11px] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh Template (.csv)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyTemplate}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-slate-600 hover:text-emerald-800 border border-slate-200 rounded-lg font-semibold text-[11px] transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Tersalin!' : 'Salin'}</span>
                  </button>
                </div>
              </div>
              <pre className="p-3 bg-slate-900 text-emerald-300 rounded-xl font-mono text-[11px] overflow-x-auto whitespace-pre">
                {sampleCsvContent}
              </pre>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="font-semibold text-slate-700">
                  Tempel Data dari Excel/CSV atau Unggah File:
                </label>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-900 font-semibold text-[11px] underline"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Pilih File CSV dari Perangkat</span>
                  </button>
                </div>
              </div>
              <textarea
                rows={5}
                value={csvText}
                onChange={(e) => {
                  setCsvText(e.target.value);
                  setErrorMsg('');
                }}
                placeholder={
                  isGuru
                    ? 'Nama Lengkap;NIP;Jenis Kelamin;No HP;Jenjang Binaan'
                    : 'NIS;Nama Lengkap;Jenjang;Tempat Lahir;Tanggal Lahir;Jenis Kelamin;Nama Ayah;No HP Ayah;Nama Ibu;Alamat;Status'
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono text-xs focus:ring-2 focus:ring-emerald-500"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>Mendukung pemisah titik koma (;), koma (,), atau salin langsung dari Excel (Tab).</span>
                {csvText.trim() && (
                  <span className="font-semibold text-emerald-700">
                    {parsedCsvCount} data siap diimpor
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-slate-200 rounded-xl font-medium text-slate-600 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleImportCsv}
                disabled={parsedCsvCount === 0}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl font-semibold shadow-md flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                <span>
                  Impor {parsedCsvCount > 0 ? `${parsedCsvCount} ` : ''}Data {isGuru ? 'Guru' : 'Santri'}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: MULTI-LINE BULK */}
        {activeTab === 'bulk' && (
          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {isGuru ? 'Jenjang Binaan Default' : 'Jenjang / Kelas Default'}
              </label>
              <select
                value={defaultJenjangId}
                onChange={(e) => setDefaultJenjangId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium"
              >
                {jenjangList.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.namaJenjang} — {j.deskripsi}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-slate-700">
                  Daftar {isGuru ? 'Guru' : 'Santri'} (1 Baris = 1 Data)
                </label>
                <button
                  type="button"
                  onClick={() => setBulkText(isGuru ? sampleGuruBulk : sampleSantriBulk)}
                  className="text-emerald-700 hover:text-emerald-900 font-semibold text-[11px] underline"
                >
                  Muat Contoh Data
                </button>
              </div>
              <textarea
                rows={6}
                value={bulkText}
                onChange={(e) => {
                  setBulkText(e.target.value);
                  setErrorMsg('');
                }}
                placeholder={
                  isGuru
                    ? 'Format cepat: Nama Lengkap | NIP | L/P | No HP\nContoh:\nUstadz Hasan Al-Banna | 1990041201 | L | 081234567801'
                    : 'Format cepat: Nama Lengkap | L/P | Nama Ayah | No HP Ayah\nContoh:\nAhmad Rayyan | L | Budi Santoso | 081234560001'
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono text-xs focus:ring-2 focus:ring-emerald-500"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>Anda cukup menulis nama saja per baris, atau lengkapi dengan pemisah |.</span>
                {bulkText.trim() && (
                  <span className="font-semibold text-emerald-700">
                    {parsedBulkCount} data siap ditambahkan
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-slate-200 rounded-xl font-medium text-slate-600 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleImportBulk}
                disabled={parsedBulkCount === 0}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl font-semibold shadow-md flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>
                  Tambahkan {parsedBulkCount > 0 ? `${parsedBulkCount} ` : ''}{isGuru ? 'Guru' : 'Santri'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
