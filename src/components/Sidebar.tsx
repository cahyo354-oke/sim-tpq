import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  Building2,
  BookOpen,
  Users,
  GraduationCap,
  FileText,
  Settings,
  Award,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, onClose }) => {
  const { currentUser } = useApp();

  if (!isOpen) return null;

  const getNavItems = () => {
    switch (currentUser.role) {
      case 'admin_ppg':
        return [
          { id: 'dashboard', label: 'Dashboard Statistik', icon: LayoutDashboard },
          { id: 'kelola_akun', label: 'Kelola Akun Pengguna', icon: Users },
          { id: 'bidang', label: 'Master Bidang Wilayah', icon: Building2 },
          { id: 'tpq', label: 'Kelola Seluruh Lembaga', icon: Building2 },
          { id: 'materi', label: 'Master Jenjang & Materi', icon: BookOpen },
          { id: 'santri_all', label: 'Database Semua Santri', icon: Users },
        ];
      case 'admin_bidang':
        return [
          { id: 'dashboard', label: 'Dashboard Wilayah', icon: LayoutDashboard },
          { id: 'tpq', label: 'Lembaga di Bawah Bidang', icon: Building2 },
          { id: 'santri_all', label: 'Database Santri Bidang', icon: Users },
        ];
      case 'admin_tpq':
        return [
          { id: 'dashboard', label: 'Dashboard Utama', icon: LayoutDashboard },
          { id: 'profil_tpq', label: 'Profil Institusi & Logo', icon: Settings },
          { id: 'guru', label: 'Manajemen Pengajar & Wali Kelas', icon: GraduationCap },
          { id: 'santri', label: 'Database Santri / Generus', icon: Users },
          { id: 'rapor_tpq', label: 'Cetak Biodata & Rapor', icon: FileText },
        ];
      case 'guru':
        return [
          { id: 'dashboard', label: 'Dashboard Wali Kelas', icon: LayoutDashboard },
          { id: 'input_nilai', label: 'Input Nilai Rapor (0-5)', icon: Award },
          { id: 'catatan_moral', label: 'Pesan Moral Evaluasi', icon: FileText },
          { id: 'rapor_tpq', label: 'Cetak Rapor Siswa', icon: FileText },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Overlay Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity print:hidden"
        onClick={onClose}
      />

      {/* Slide-in Drawer */}
      <aside className="fixed top-0 left-0 bottom-0 z-50 w-72 bg-white border-r border-slate-200 p-5 flex flex-col justify-between shadow-2xl animate-in slide-in-from-left duration-200 print:hidden overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
            <div>
              <p className="text-xs font-bold text-emerald-950 uppercase tracking-wider">Menu Utama</p>
              <p className="text-[11px] text-slate-500 truncate max-w-[170px]">{currentUser.nama}</p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              title="Tutup Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                      : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-emerald-700'}`} />
                  <span className="truncate text-left">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400 text-center">
          Sistem Manajemen Pendidikan
        </div>
      </aside>
    </>
  );
};
