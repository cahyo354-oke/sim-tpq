import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { UserProfile, UserRole } from '../types';
import { WilayahBidangSelector } from './WilayahBidangSelector';
import { TpqSelector } from './TpqSelector';

export const SuperAdminUsersView: React.FC = () => {
  const { currentUser, profiles, addUserProfile, updateUserProfile, deleteUserProfile, bidangList, tpqList } = useApp();

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [nama, setNama] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const [role, setRole] = useState<UserRole>('admin_bidang');
  const [bidangId, setBidangId] = useState(bidangList[0]?.id || '');
  const [tpqId, setTpqId] = useState(tpqList[0]?.id || '');

  if (currentUser.role !== 'admin_ppg') {
    return null;
  }

  const handleOpenAdd = () => {
    setEditingId(null);
    setNama('');
    setUsername('');
    setPassword('password123');
    setShowPassword(false);
    setFormError('');
    setRole('admin_bidang');
    setBidangId(bidangList[0]?.id || '');
    setTpqId(tpqList[0]?.id || '');
    setShowModal(true);
  };

  const handleEdit = (p: UserProfile) => {
    setEditingId(p.id);
    setNama(p.nama);
    setUsername(p.username);
    setPassword('');
    setShowPassword(false);
    setFormError('');
    setRole(p.role);
    setBidangId(p.bidangId || bidangList[0]?.id || '');
    setTpqId(p.tpqId || tpqList[0]?.id || '');
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const cleanUsername = username.trim();
    const isDuplicate = profiles.some(
      (p) =>
        p.id !== editingId &&
        p.username.trim().toLowerCase() === cleanUsername.toLowerCase()
    );
    if (isDuplicate) {
      setFormError('Username sudah digunakan akun lain. Gunakan username berbeda.');
      return;
    }

    if (editingId) {
      const existing = profiles.find((p) => p.id === editingId);
      updateUserProfile(editingId, {
        nama,
        username: cleanUsername,
        password: password ? password : existing?.password || 'password123',
        role,
        bidangId: role === 'admin_bidang' || role === 'admin_tpq' || role === 'guru' ? bidangId : undefined,
        tpqId: role === 'admin_tpq' || role === 'guru' ? tpqId : undefined,
      });
    } else {
      addUserProfile({
        nama,
        username: cleanUsername,
        password: password || 'password123',
        role,
        bidangId: role === 'admin_bidang' || role === 'admin_tpq' || role === 'guru' ? bidangId : undefined,
        tpqId: role === 'admin_tpq' || role === 'guru' ? tpqId : undefined,
      });
    }
    setShowModal(false);
  };

  const getRoleBadge = (r: UserRole) => {
    switch (r) {
      case 'admin_ppg': return { label: 'Admin PPG (Super Admin)', color: 'bg-amber-100 text-amber-800' };
      case 'admin_bidang': return { label: 'Admin Bidang Wilayah', color: 'bg-emerald-100 text-emerald-800' };
      case 'admin_tpq': return { label: 'Admin TPQ', color: 'bg-teal-100 text-teal-800' };
      case 'guru': return { label: 'Guru / Wali Kelas', color: 'bg-sky-100 text-sky-800' };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Kelola Akun Pengguna Sistem</h2>
          <p className="text-xs text-slate-500 mt-1">
            Super Admin dapat mengelola akun untuk Admin Bidang Wilayah, Admin TPQ, dan Guru / Wali Kelas.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Akun Baru</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                <th className="p-4">Nama Pengguna</th>
                <th className="p-4">Username</th>
                <th className="p-4">Peran (Role)</th>
                <th className="p-4">Penugasan Bidang / TPQ</th>
                <th className="p-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {profiles.map((p) => {
                const badge = getRoleBadge(p.role);
                const bidang = bidangList.find((b) => b.id === p.bidangId);
                const tpq = tpqList.find((t) => t.id === p.tpqId);

                return (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold text-slate-900">{p.nama}</td>
                    <td className="p-4 text-slate-600 font-mono">{p.username}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 text-[11px] font-semibold rounded-full ${badge.color}`}>
                        {badge.label}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">
                      {p.role === 'admin_bidang' && <span>Bidang: {bidang?.namaBidang || '-'}</span>}
                      {p.role === 'admin_tpq' && <span>TPQ: {tpq?.namaTpq || '-'}</span>}
                      {p.role === 'guru' && <span>Guru di TPQ: {tpq?.namaTpq || '-'}</span>}
                      {p.role === 'admin_ppg' && <span className="text-amber-700 font-semibold">Akses Penuh PPG</span>}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition-colors inline-flex"
                        title="Edit Akun"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      {p.role !== 'admin_ppg' && (
                        <button
                          onClick={() => deleteUserProfile(p.id)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors inline-flex"
                          title="Hapus Akun"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL ADD/EDIT USER */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">{editingId ? 'Edit Akun Pengguna' : 'Tambah Akun Pengguna Baru'}</h3>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Ustadz Ahmad, S.Pd"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              {formError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 px-3 py-2 rounded-xl text-xs">
                  {formError}
                </div>
              )}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setFormError('');
                  }}
                  placeholder="contoh: guru_ahmad"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Password {editingId && <span className="font-normal text-slate-400">(kosongkan jika tidak diubah)</span>}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required={!editingId}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={editingId ? 'Biarkan kosong untuk mempertahankan' : 'Masukkan password'}
                    className="w-full px-3 pr-10 py-2 rounded-xl border border-slate-200"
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
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Peran (Role)</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-medium"
                >
                  <option value="admin_bidang">Admin Bidang Wilayah</option>
                  <option value="admin_tpq">Admin TPQ</option>
                  <option value="guru">Guru / Wali Kelas</option>
                  <option value="admin_ppg">Admin PPG (Super Admin)</option>
                </select>
              </div>

              {(role === 'admin_bidang' || role === 'admin_tpq' || role === 'guru') && (
                <WilayahBidangSelector
                  value={bidangId}
                  onChange={setBidangId}
                />
              )}

              {(role === 'admin_tpq' || role === 'guru') && (
                <TpqSelector
                  value={tpqId}
                  onChange={setTpqId}
                  bidangId={bidangId}
                />
              )}

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded-xl text-slate-600 font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-xl shadow-md"
                >
                  Simpan Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
