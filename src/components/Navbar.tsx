import React from 'react';
import { useApp } from '../context/AppContext';
import { BookOpen, Lock, Unlock, RefreshCw, LogOut, Menu } from 'lucide-react';

interface NavbarProps {
  onLogout: () => void;
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onLogout, onToggleSidebar }) => {
  const { currentUser, settings, updateSettings, resetToDefault } = useApp();

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin_ppg': return { label: 'Admin PPG (Super Admin)', color: 'bg-amber-100 text-amber-800 border-amber-300' };
      case 'admin_bidang': return { label: 'Admin Bidang', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      case 'admin_tpq': return { label: 'Admin Lembaga', color: 'bg-teal-100 text-teal-800 border-teal-300' };
      case 'guru': return { label: 'Guru / Wali Kelas', color: 'bg-sky-100 text-sky-800 border-sky-300' };
      default: return { label: role, color: 'bg-slate-100 text-slate-800 border-slate-300' };
    }
  };

  const badge = getRoleBadge(currentUser.role);

  return (
    <header className="sticky top-0 z-30 bg-emerald-950 text-white shadow-md border-b border-emerald-900 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Zone 1: Tombol Menu Utama & Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleSidebar}
            className="flex items-center gap-2 px-3 py-1.5 bg-emerald-900 hover:bg-emerald-800 text-emerald-100 hover:text-white rounded-xl border border-emerald-700/80 text-xs font-semibold shadow-sm transition-all"
            title="Klik untuk membuka Menu Utama"
          >
            <Menu className="w-4 h-4 text-amber-300" />
            <span className="hidden sm:inline">Menu Utama</span>
          </button>

          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center shadow-inner text-amber-300 font-bold text-lg border border-emerald-500">
            <BookOpen className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-bold tracking-tight text-white leading-tight">
              Sistem Manajemen Pendidikan
            </h1>
            <p className="text-[11px] text-emerald-300 hidden sm:block">PPG Surabaya Utara</p>
          </div>
        </div>

        {/* Zone 2: Academic Period & Status Dropdowns */}
        <div className="hidden lg:flex items-center gap-3 text-xs text-emerald-200">
          <div className="flex items-center gap-1.5 bg-emerald-900/80 px-2.5 py-1 rounded-lg border border-emerald-800">
            <BookOpen className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="text-emerald-300">Tahun:</span>
            <select
              value={settings.tahunAjaranAktif}
              onChange={(e) => updateSettings({ tahunAjaranAktif: e.target.value })}
              className="bg-emerald-900 text-white font-semibold rounded px-1.5 py-0.5 focus:outline-none focus:ring-1 focus:ring-amber-400 border-none cursor-pointer"
            >
              <option value="2024/2025">2024/2025</option>
              <option value="2025/2026">2025/2026</option>
              <option value="2026/2027">2026/2027</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-emerald-900/80 px-2.5 py-1 rounded-lg border border-emerald-800">
            <span className="text-emerald-300">Sem:</span>
            <select
              value={settings.semesterAktif}
              onChange={(e) => updateSettings({ semesterAktif: Number(e.target.value) })}
              className="bg-emerald-900 text-white font-semibold rounded px-1.5 py-0.5 focus:outline-none focus:ring-1 focus:ring-amber-400 border-none cursor-pointer"
            >
              <option value={1}>1 (Ganjil)</option>
              <option value={2}>2 (Genap)</option>
            </select>
          </div>

          <button
            onClick={() => updateSettings({ isGlobalLocked: !settings.isGlobalLocked })}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              settings.isGlobalLocked
                ? 'bg-rose-900/80 text-rose-200 border border-rose-700'
                : 'bg-emerald-900 text-emerald-200 hover:bg-emerald-800'
            }`}
            title="Kunci / Buka Pengisian Rapor Global"
          >
            {settings.isGlobalLocked ? <Lock className="w-3 h-3 text-rose-300" /> : <Unlock className="w-3 h-3 text-emerald-300" />}
            <span>{settings.isGlobalLocked ? 'Rapor Terkunci' : 'Rapor Terbuka'}</span>
          </button>
        </div>

        {/* Zone 3: Actions & Logout */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={resetToDefault}
            className="p-1.5 text-emerald-300 hover:text-white hover:bg-emerald-900 rounded-lg transition-colors"
            title="Reset Data Demo"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* User Info & Logout Button */}
          <div className="flex items-center gap-3 pl-2 border-l border-emerald-800">
            <div className="hidden md:block text-right">
              <p className="text-xs font-semibold leading-tight text-white truncate max-w-[140px]">{currentUser.nama}</p>
              <span className={`inline-block mt-0.5 px-1.5 py-0.2 text-[10px] font-medium rounded border ${badge.color}`}>
                {badge.label}
              </span>
            </div>

            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-900/80 hover:bg-rose-900 text-rose-100 rounded-lg text-xs font-semibold transition-colors border border-rose-700 shadow-sm"
              title="Keluar dari Aplikasi"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>

        </div>

      </div>
    </header>
  );
};
