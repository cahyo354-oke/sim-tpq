import React from 'react';
import { useApp } from '../context/AppContext';
import { Users, Award, BookOpen, CheckCircle } from 'lucide-react';

interface DashboardViewProps {
  setActiveTab: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ setActiveTab }) => {
  const { currentUser, tpqList, santriList, nilaiList, settings } = useApp();

  let visibleTpq = tpqList;
  if (currentUser.role === 'admin_bidang') {
    visibleTpq = tpqList.filter((t) => t.bidangId === currentUser.bidangId);
  } else if (currentUser.role === 'admin_tpq' || currentUser.role === 'guru') {
    visibleTpq = tpqList.filter((t) => t.id === currentUser.tpqId);
  }

  const visibleTpqIds = visibleTpq.map((t) => t.id);
  const visibleSantri = santriList.filter((s) => visibleTpqIds.includes(s.tpqId));

  const totalSantriAktif = visibleSantri.filter((s) => s.statusAktif === 'Aktif').length;
  const totalNilaiInput = nilaiList.filter((n) => {
    const s = santriList.find((st) => st.id === n.santriId);
    return s && visibleTpqIds.includes(s.tpqId) && n.tahunAjaran === settings.tahunAjaranAktif && n.semester === settings.semesterAktif;
  }).length;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-800 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-8 translate-y-8 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10">
          <span className="inline-block px-3 py-1 bg-amber-400 text-emerald-950 font-semibold text-xs rounded-full mb-3 shadow-sm">
            {currentUser.role === 'admin_ppg' && 'Super Admin • PPG Daerah Surabaya Utara'}
            {currentUser.role === 'admin_bidang' && 'Admin Bidang Wilayah'}
            {currentUser.role === 'admin_tpq' && 'Admin / Pimpinan Institusi'}
            {currentUser.role === 'guru' && 'Wali Kelas / Pengajar'}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Selamat Datang, {currentUser.nama}</h2>
        </div>
      </div>

      {/* Stats Grid (Hanya Santri Aktif & Entri Penilaian Rapor) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Santri / Generus Aktif</p>
            <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{totalSantriAktif}</p>
            <p className="text-[11px] text-emerald-600 mt-1 font-medium">Dari {visibleSantri.length} total terdaftar</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-100">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Entri Penilaian Rapor</p>
            <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{totalNilaiInput}</p>
            <p className="text-[11px] text-emerald-600 mt-1 font-medium">Semester {settings.semesterAktif} ({settings.tahunAjaranAktif})</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-100">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Quick Actions & Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900">Akses Cepat & Navigasi Tugas</h3>
          <p className="text-xs text-slate-500">Pilih menu di bawah ini sesuai hak akses peran Anda untuk mulai bekerja:</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {currentUser.role === 'guru' && (
              <>
                <button
                  onClick={() => setActiveTab('input_nilai')}
                  className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50 text-left transition-all flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0 group-hover:scale-105 transition-transform">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-900">Input Nilai Rapor (0-5)</p>
                    <p className="text-[11px] text-emerald-700 mt-0.5">Beri penilaian per butir materi untuk santri binaan kelas.</p>
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab('catatan_moral')}
                  className="p-4 rounded-xl border border-teal-200 bg-teal-50/50 hover:bg-teal-50 text-left transition-all flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold shrink-0 group-hover:scale-105 transition-transform">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-teal-900">Pesan Moral Evaluasi</p>
                    <p className="text-[11px] text-teal-700 mt-0.5">Isi narasi perkembangan karakter dan akademik santri.</p>
                  </div>
                </button>
              </>
            )}

            {(currentUser.role === 'admin_tpq' || currentUser.role === 'admin_ppg') && (
              <>
                <button
                  onClick={() => setActiveTab('santri')}
                  className="p-4 rounded-xl border border-slate-200 hover:border-emerald-500 text-left transition-all flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Manajemen Santri / Generus</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Kelola biodata, foto, mutasi, dan status aktif santri.</p>
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab('rapor_tpq')}
                  className="p-4 rounded-xl border border-slate-200 hover:border-emerald-500 text-left transition-all flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Cetak Biodata & Rapor A4</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Unduh dan cetak rapor resmi siap cetak.</p>
                  </div>
                </button>
              </>
            )}

            {currentUser.role === 'admin_bidang' && (
              <button
                onClick={() => setActiveTab('tpq')}
                className="p-4 rounded-xl border border-slate-200 hover:border-emerald-500 text-left transition-all flex items-start gap-3 group"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Pantau Lembaga di Wilayah Bidang</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Periksa progres pengisian nilai rapor lembaga binaan.</p>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Legend & Info Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>Skala Penilaian Rapor</span>
          </h4>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
              <span className="font-semibold text-slate-700">0 = Belum menerima</span>
              <span className="text-slate-500 text-[11px]">Belum diajarkan</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-rose-50 text-rose-800">
              <span className="font-semibold">1 = Sangat kurang</span>
              <span className="text-[11px]">Perlu bimbingan intens</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-amber-50 text-amber-800">
              <span className="font-semibold">2 = Kurang</span>
              <span className="text-[11px]">Cukup berkembang</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-sky-50 text-sky-800">
              <span className="font-semibold">3 = Cukup</span>
              <span className="text-[11px]">Sesuai standar</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-teal-50 text-teal-800">
              <span className="font-semibold">4 = Baik</span>
              <span className="text-[11px]">Mahir & aktif</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-50 text-emerald-800 font-bold">
              <span>5 = Sangat baik</span>
              <span className="text-[11px]">Sangat istimewa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
