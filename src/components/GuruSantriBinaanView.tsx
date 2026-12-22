import React from 'react';
import { useApp } from '../context/AppContext';
import { Users, Award, BookOpen, FileText } from 'lucide-react';

interface GuruSantriBinaanViewProps {
  setActiveTab: (tab: string) => void;
}

export const GuruSantriBinaanView: React.FC<GuruSantriBinaanViewProps> = ({ setActiveTab }) => {
  const { currentUser, tpqList, santriList, jenjangList, guruList } = useApp();

  const currentTpq = tpqList.find((t) => t.id === currentUser.tpqId) || tpqList[0];
  const currentGuru = guruList.find((g) => g.tpqId === currentTpq?.id) || guruList[0];
  
  // Filter santri for this teacher (either matching teacher's jenjangBinaanId or all active santri in TPQ)
  const tpqSantri = santriList.filter(
    (s) => s.tpqId === currentTpq?.id && s.statusAktif === 'Aktif'
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Daftar Generus Binaan Wali Kelas</h2>
          <p className="text-xs text-slate-500 mt-1">
            {currentTpq?.namaTpq} • Wali Kelas: {currentUser.nama}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('input_nilai')}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
          >
            <Award className="w-4 h-4" />
            <span>Mulai Input Nilai Rapor</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                <th className="p-4">Foto & NIS</th>
                <th className="p-4">Nama Lengkap Generus</th>
                <th className="p-4">Jenjang Binaan</th>
                <th className="p-4">Tempat, Tanggal Lahir</th>
                <th className="p-4">Orang Tua / Wali</th>
                <th className="p-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tpqSantri.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    Belum ada data generus binaan di TPQ ini.
                  </td>
                </tr>
              ) : (
                tpqSantri.map((s) => {
                  const jenjang = jenjangList.find((j) => j.id === s.jenjangId);
                  return (
                    <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 flex items-center gap-3">
                        <img
                          src={s.fotoUrl}
                          alt={s.namaLengkap}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 shadow-sm shrink-0"
                        />
                        <span className="font-mono font-semibold text-emerald-800">{s.nis}</span>
                      </td>
                      <td className="p-4 font-bold text-slate-900">{s.namaLengkap}</td>
                      <td className="p-4 font-medium text-slate-700">{jenjang?.namaJenjang || '-'}</td>
                      <td className="p-4 text-slate-600">{s.tempatLahir}, {s.tanggalLahir}</td>
                      <td className="p-4 text-slate-600">
                        {s.namaAyah} ({s.noHpAyah})
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => setActiveTab('input_nilai')}
                          className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold rounded-lg transition-colors inline-flex items-center gap-1"
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>Beri Nilai</span>
                        </button>
                        <button
                          onClick={() => setActiveTab('catatan_moral')}
                          className="px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold rounded-lg transition-colors inline-flex items-center gap-1"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Pesan Moral</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
