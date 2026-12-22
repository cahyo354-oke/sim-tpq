import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Building2, GraduationCap, Users, Lock, User, ArrowRight, BookOpen, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { UserRole } from '../types';

export const LoginScreen: React.FC<{ onLoginSuccess: () => void }> = ({ onLoginSuccess }) => {
  const { profiles, switchRole } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin_ppg');
  const [usernameInput, setUsernameInput] = useState('admin_ppg');
  const [passwordInput, setPasswordInput] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const roleInfo: Record<UserRole, { title: string; desc: string; icon: any; username: string }> = {
    admin_ppg: {
      title: 'Admin PPG (Super Admin)',
      desc: 'Mengelola master bidang, seluruh TPQ, akun pengguna (Admin Bidang, Admin TPQ, Guru), tahun ajaran, dan statistik.',
      icon: Shield,
      username: 'admin_ppg',
    },
    admin_bidang: {
      title: 'Admin Bidang Wilayah',
      desc: 'Mengelola dan memantau TPQ di bawah wilayah bidang dakwahnya serta rekap pengisian nilai.',
      icon: Building2,
      username: 'bidang_gubeng',
    },
    admin_tpq: {
      title: 'Admin TPQ (Operator/Ketua)',
      desc: 'Mengelola profil TPQ, guru/ustadz, wali kelas, database generus, dan cetak rapor A4.',
      icon: Users,
      username: 'tpq_almubarok',
    },
    guru: {
      title: 'Guru / Wali Kelas',
      desc: 'Mengisi nilai rapor per butir materi (skala 0–5) dan narasi pesan moral.',
      icon: GraduationCap,
      username: 'guru_siti',
    },
  };

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    setErrorMsg('');
    const found = profiles.find((p) => p.role === role);
    if (found) {
      setUsernameInput(found.username);
      setPasswordInput(found.password || 'password123');
    } else {
      setUsernameInput(roleInfo[role].username);
      setPasswordInput('password123');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const normalizedUsername = usernameInput.trim().toLowerCase();
    const matched = profiles.find(
      (p) => p.username.trim().toLowerCase() === normalizedUsername
    );

    if (!matched) {
      setErrorMsg('Username tidak ditemukan. Periksa kembali username Anda.');
      return;
    }

    const expectedPassword = matched.password || 'password123';
    if (passwordInput !== expectedPassword) {
      setErrorMsg('Password tidak sesuai. Silakan coba lagi.');
      return;
    }

    switchRole(matched.id);
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-emerald-900/20">
        
        {/* Left Side: Branding */}
        <div className="lg:col-span-5 bg-gradient-to-br from-emerald-900 to-teal-950 p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-4 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center shadow-inner text-amber-300 font-bold text-2xl border border-emerald-500">
              <BookOpen className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Sistem Manajemen Pendidikan</h1>
              <p className="text-emerald-300 text-xs mt-1">PPG Daerah Surabaya Utara</p>
            </div>
            <p className="text-xs text-emerald-100/80 leading-relaxed pt-2">
              Platform terpadu pengelolaan profil institusi pendidikan, manajemen pengajar, database santri, dan laporan hasil belajar santri.
            </p>
          </div>

          <div className="pt-8 relative z-10 text-[11px] text-emerald-300">
            © 2026 Sistem Manajemen Pendidikan • PPG Surabaya Utara
          </div>
        </div>

        {/* Right Side: Login Form & Role Selection */}
        <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Masuk ke Sistem</h2>
              <p className="text-xs text-slate-500 mt-1">Pilih peran Anda di bawah ini untuk masuk ke dashboard fungsional.</p>
            </div>

            {/* Role selector cards */}
            <div className="grid grid-cols-2 gap-3">
              {(['admin_ppg', 'admin_bidang', 'admin_tpq', 'guru'] as UserRole[]).map((role) => {
                const info = roleInfo[role];
                const Icon = info.icon;
                const isSelected = selectedRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleSelectRole(role)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2 ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/70 shadow-sm ring-2 ring-emerald-600/20'
                        : 'border-slate-200 hover:border-emerald-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className={`w-3 h-3 rounded-full border ${isSelected ? 'bg-emerald-600 border-emerald-600' : 'border-slate-300'}`} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 leading-tight">{info.title}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Role Description & Credentials */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-slate-800">{roleInfo[selectedRole].title}</p>
                <p>{roleInfo[selectedRole].desc}</p>
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 rounded-xl text-xs font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Username</label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      placeholder="Masukkan username"
                      value={usernameInput}
                      onChange={(e) => {
                        setUsernameInput(e.target.value);
                        setErrorMsg('');
                      }}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      placeholder="Masukkan password"
                      value={passwordInput}
                      onChange={(e) => {
                        setPasswordInput(e.target.value);
                        setErrorMsg('');
                      }}
                      className="w-full pl-9 pr-10 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                      title={showPassword ? 'Sembunyikan Password' : 'Tampilkan Password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Masuk ke Dashboard {roleInfo[selectedRole].title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="pt-6 border-t border-slate-100 text-center text-[11px] text-slate-400">
            Sistem Manajemen Pendidikan • PPG Surabaya Utara
          </div>
        </div>

      </div>
    </div>
  );
};
