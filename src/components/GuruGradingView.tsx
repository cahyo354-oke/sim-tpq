import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Award, BookOpen, Check, Lock, Sparkles, User, Calendar } from 'lucide-react';
import { MateriKategori } from '../types';

export const GuruGradingView: React.FC<{ mode: 'grading' | 'moral' }> = ({ mode }) => {
  const { currentUser, tpqList, santriList, materiList, jenjangList, nilaiList, saveNilai, catatanList, saveCatatan, settings, updateSettings, guruList } = useApp();

  const currentTpq = tpqList.find((t) => t.id === currentUser.tpqId) || tpqList[0];
  const tpqSantri = santriList.filter((s) => s.tpqId === currentTpq?.id && s.statusAktif === 'Aktif');

  const [selectedSantriId, setSelectedSantriId] = useState(tpqSantri[0]?.id || '');
  const selectedSantri = santriList.find((s) => s.id === selectedSantriId) || tpqSantri[0];

  const currentJenjangId = selectedSantri?.jenjangId || jenjangList[0]?.id;
  const filteredMateri = materiList.filter((m) => m.jenjangId === currentJenjangId && m.semester === settings.semesterAktif);

  // Moral message state
  const existingCatatan = catatanList.find(
    (c) => c.santriId === selectedSantriId && c.tahunAjaran === settings.tahunAjaranAktif && c.semester === settings.semesterAktif
  );

  const [akhlakText, setAkhlakText] = useState(existingCatatan?.akhlak || '');
  const [alimFaqihText, setAlimFaqihText] = useState(existingCatatan?.alimFaqih || '');
  const [kemandirianText, setKemandirianText] = useState(existingCatatan?.kemandirian || '');
  const [savedMsg, setSavedMsg] = useState('');

  // Update local state when santri or academic period changes
  React.useEffect(() => {
    const c = catatanList.find(
      (item) => item.santriId === selectedSantriId && item.tahunAjaran === settings.tahunAjaranAktif && item.semester === settings.semesterAktif
    );
    if (c) {
      setAkhlakText(c.akhlak);
      setAlimFaqihText(c.alimFaqih);
      setKemandirianText(c.kemandirian);
    } else {
      setAkhlakText('');
      setAlimFaqihText('');
      setKemandirianText('');
    }
  }, [selectedSantriId, settings.tahunAjaranAktif, settings.semesterAktif, catatanList]);

  const handleSaveMoral = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSantriId) return;

    const guru = guruList.find((g) => g.tpqId === currentTpq.id) || guruList[0];

    saveCatatan({
      santriId: selectedSantriId,
      tahunAjaran: settings.tahunAjaranAktif,
      semester: settings.semesterAktif,
      akhlak: akhlakText,
      alimFaqih: alimFaqihText,
      kemandirian: kemandirianText,
      guruId: guru?.id || 'guru-1',
    });

    setSavedMsg('Catatan & pesan moral berhasil disimpan!');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const kategoriList: MateriKategori[] = ['AKHLAKUL KARIMAH', 'ALIM', 'FAQIH', 'KEMANDIRIAN'];

  if (currentTpq?.isLocked || settings.isGlobalLocked) {
    return (
      <div className="bg-rose-50 border border-rose-200 text-rose-800 p-8 rounded-2xl text-center space-y-3">
        <Lock className="w-10 h-10 text-rose-600 mx-auto" />
        <h3 className="text-lg font-bold">Pengisian Rapor Terkunci</h3>
        <p className="text-xs text-rose-600 max-w-md mx-auto">
          Pengisian nilai dan catatan rapor saat ini sedang dikunci oleh pimpinan atau super admin.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Academic Period / Santri Selectors */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {mode === 'grading' ? 'Input Penilaian Rapor (Skala 0–5)' : 'Catatan & Pesan Moral Evaluasi'}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {currentTpq?.namaTpq} • Silakan pilih tahun ajaran, semester, dan generus di bawah ini.
            </p>
          </div>

          {/* Academic Period Dropdowns */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
              <Calendar className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="font-medium text-slate-600">Tahun:</span>
              <select
                value={settings.tahunAjaranAktif}
                onChange={(e) => updateSettings({ tahunAjaranAktif: e.target.value })}
                className="bg-white font-bold text-slate-900 rounded px-2 py-1 border border-slate-200 focus:ring-1 focus:ring-emerald-500"
              >
                <option value="2024/2025">2024/2025</option>
                <option value="2025/2026">2025/2026</option>
                <option value="2026/2027">2026/2027</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
              <span className="font-medium text-slate-600">Semester:</span>
              <select
                value={settings.semesterAktif}
                onChange={(e) => updateSettings({ semesterAktif: Number(e.target.value) })}
                className="bg-white font-bold text-slate-900 rounded px-2 py-1 border border-slate-200 focus:ring-1 focus:ring-emerald-500"
              >
                <option value={1}>1 (Ganjil)</option>
                <option value={2}>2 (Genap)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 w-full max-w-md">
            <label className="text-xs font-bold text-slate-700 whitespace-nowrap">Pilih Generus:</label>
            <select
              value={selectedSantriId}
              onChange={(e) => setSelectedSantriId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-500"
            >
              {tpqSantri.map((s) => (
                <option key={s.id} value={s.id}>{s.namaLengkap} ({s.nis})</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {savedMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{savedMsg}</span>
        </div>
      )}

      {/* MODE 1: GRID GRADING (0-5) */}
      {mode === 'grading' && selectedSantri && (
        <div className="space-y-6">
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={selectedSantri.fotoUrl}
                alt={selectedSantri.namaLengkap}
                className="w-12 h-12 rounded-xl object-cover border border-emerald-300"
              />
              <div>
                <h4 className="font-bold text-emerald-900 text-sm">{selectedSantri.namaLengkap}</h4>
                <p className="text-xs text-emerald-700">NIS: {selectedSantri.nis} • Jenjang: {jenjangList.find((j) => j.id === selectedSantri.jenjangId)?.namaJenjang}</p>
              </div>
            </div>
            <div className="hidden sm:block text-right text-xs text-emerald-800">
              <span className="font-semibold">Skala:</span> 0 (Belum) s.d 5 (Sangat Baik)
            </div>
          </div>

          {kategoriList.map((kat) => {
            const materiItems = filteredMateri.filter((m) => m.kategori === kat);
            if (materiItems.length === 0) return null;

            return (
              <div key={kat} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-xs sm:text-sm tracking-wide">{kat}</h3>
                  <span className="text-[11px] font-semibold text-slate-500">{materiItems.length} Butir Materi</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {materiItems.map((m) => {
                    const existingNilai = nilaiList.find(
                      (n) =>
                        n.santriId === selectedSantriId &&
                        n.materiId === m.id &&
                        n.tahunAjaran === settings.tahunAjaranAktif &&
                        n.semester === settings.semesterAktif
                    );
                    const currentVal = existingNilai ? existingNilai.nilai : 0;

                    return (
                      <div key={m.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
                        <p className="text-xs font-medium text-slate-800 flex-1">{m.namaMateri}</p>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {[0, 1, 2, 3, 4, 5].map((score) => {
                            const isSelected = currentVal === score;
                            return (
                              <button
                                key={score}
                                onClick={() => saveNilai(selectedSantriId, m.id, score)}
                                className={`w-9 h-9 rounded-xl font-bold text-xs transition-all flex items-center justify-center border ${
                                  isSelected
                                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md scale-105'
                                    : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300'
                                }`}
                                title={`Nilai ${score}`}
                              >
                                {score}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODE 2: MORAL NOTES */}
      {mode === 'moral' && selectedSantri && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <img
              src={selectedSantri.fotoUrl}
              alt={selectedSantri.namaLengkap}
              className="w-12 h-12 rounded-xl object-cover border"
            />
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">{selectedSantri.namaLengkap}</h3>
              <p className="text-xs text-slate-500">Halaman 3 Rapor — Narasi Pesan Moral & Evaluasi</p>
            </div>
          </div>

          <form onSubmit={handleSaveMoral} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-800 mb-1">
                1. AKHLAKUL KARIMAH (Penerapan Akhlak, Adab kepada Orang Tua & Guru)
              </label>
              <textarea
                rows={3}
                required
                value={akhlakText}
                onChange={(e) => setAkhlakText(e.target.value)}
                placeholder="Tuliskan catatan perkembangan akhlak dan adab generus..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 font-medium text-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-800 mb-1">
                2. ALIM & FAQIH (Kelancaran Bacaan, Menulis Arab, dan Hafalan)
              </label>
              <textarea
                rows={3}
                required
                value={alimFaqihText}
                onChange={(e) => setAlimFaqihText(e.target.value)}
                placeholder="Tuliskan catatan kemajuan ilmu agama, hafalan, dan pemahaman ibadah..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 font-medium text-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-800 mb-1">
                3. KEMANDIRIAN (Kemandirian dalam Ibadah, Belajar, dan Kegiatan Harian)
              </label>
              <textarea
                rows={3}
                required
                value={kemandirianText}
                onChange={(e) => setKemandirianText(e.target.value)}
                placeholder="Tuliskan catatan kemandirian generus..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 font-medium text-slate-900"
              />
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
                type="submit"
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Simpan Catatan Rapor</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
