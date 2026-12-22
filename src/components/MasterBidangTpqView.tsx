import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Building2, Plus, Edit, Trash2, Lock, Unlock, MapPin, Phone, User } from 'lucide-react';
import { TPQ, Bidang } from '../types';
import { WilayahBidangSelector } from './WilayahBidangSelector';

export const MasterBidangTpqView: React.FC<{ type: 'bidang' | 'tpq' }> = ({ type }) => {
  const {
    currentUser,
    bidangList,
    tpqList,
    addBidang,
    updateBidang,
    deleteBidang,
    addTpq,
    updateTpq,
    deleteTpq,
  } = useApp();

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states Bidang
  const [kodeBidang, setKodeBidang] = useState('');
  const [namaBidang, setNamaBidang] = useState('');
  const [keteranganBidang, setKeteranganBidang] = useState('');

  // Form states TPQ
  const [bidangId, setBidangId] = useState(bidangList[0]?.id || '');
  const [namaTpq, setNamaTpq] = useState('');
  const [kelompok, setKelompok] = useState('');
  const [desa, setDesa] = useState('');
  const [daerah, setDaerah] = useState('Surabaya Utara');
  const [alamat, setAlamat] = useState('');
  const [namaKetua, setNamaKetua] = useState('');
  const [noTelpKetua, setNoTelpKetua] = useState('');
  const [logoUrl, setLogoUrl] = useState('');

  const handleOpenAdd = () => {
    setEditingId(null);
    if (type === 'bidang') {
      setKodeBidang('');
      setNamaBidang('');
      setKeteranganBidang('');
    } else {
      setBidangId(bidangList[0]?.id || '');
      setNamaTpq('');
      setKelompok('');
      setDesa('');
      setDaerah('Surabaya Utara');
      setAlamat('');
      setNamaKetua('');
      setNoTelpKetua('');
      setLogoUrl('https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&q=80&w=200');
    }
    setShowModal(true);
  };

  const handleEditBidang = (b: Bidang) => {
    setEditingId(b.id);
    setKodeBidang(b.kodeBidang);
    setNamaBidang(b.namaBidang);
    setKeteranganBidang(b.keterangan);
    setShowModal(true);
  };

  const handleEditTpq = (t: TPQ) => {
    setEditingId(t.id);
    setBidangId(t.bidangId);
    setNamaTpq(t.namaTpq);
    setKelompok(t.kelompok);
    setDesa(t.desa);
    setDaerah(t.daerah);
    setAlamat(t.alamat);
    setNamaKetua(t.namaKetua);
    setNoTelpKetua(t.noTelpKetua);
    setLogoUrl(t.logoUrl);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'bidang') {
      if (editingId) {
        updateBidang(editingId, { kodeBidang, namaBidang, keterangan: keteranganBidang });
      } else {
        addBidang({ kodeBidang, namaBidang, keterangan: keteranganBidang });
      }
    } else {
      if (editingId) {
        updateTpq(editingId, { bidangId, namaTpq, kelompok, desa, daerah, alamat, namaKetua, noTelpKetua, logoUrl });
      } else {
        addTpq({ bidangId, namaTpq, kelompok, desa, daerah, alamat, namaKetua, noTelpKetua, logoUrl, isLocked: false });
      }
    }
    setShowModal(false);
  };

  // Filtered TPQ for Admin Bidang
  let visibleTpq = tpqList;
  if (currentUser.role === 'admin_bidang') {
    visibleTpq = tpqList.filter((t) => t.bidangId === currentUser.bidangId);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {type === 'bidang' ? 'Master Bidang Wilayah PPG' : 'Manajemen TPQ / Taman Pendidikan Al-Qur\'an'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {type === 'bidang'
              ? 'Kelola wilayah dakwah bidang di bawah PPG Daerah Surabaya Utara.'
              : 'Kelola data profil TPQ, kelompok, desa, ketua, dan status kunci pengisian rapor.'}
          </p>
        </div>
        {currentUser.role === 'admin_ppg' && (
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-emerald-600/20 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{type === 'bidang' ? 'Tambah Bidang Baru' : 'Tambah TPQ Baru'}</span>
          </button>
        )}
      </div>

      {/* TABLE BIDANG */}
      {type === 'bidang' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                  <th className="p-4">Kode Bidang</th>
                  <th className="p-4">Nama Bidang Wilayah</th>
                  <th className="p-4">Keterangan</th>
                  <th className="p-4 text-center">Jumlah TPQ</th>
                  <th className="p-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bidangList.map((b) => {
                  const countTpq = tpqList.filter((t) => t.bidangId === b.id).length;
                  return (
                    <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-4 font-mono font-semibold text-emerald-800">{b.kodeBidang}</td>
                      <td className="p-4 font-semibold text-slate-900">{b.namaBidang}</td>
                      <td className="p-4 text-slate-600">{b.keterangan}</td>
                      <td className="p-4 text-center">
                        <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-semibold rounded-full">
                          {countTpq} TPQ
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        {currentUser.role === 'admin_ppg' && (
                          <>
                            <button
                              onClick={() => handleEditBidang(b)}
                              className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition-colors inline-flex"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteBidang(b.id)}
                              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors inline-flex"
                              title="Hapus"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TABLE TPQ */}
      {type === 'tpq' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTpq.map((t) => {
            const bidang = bidangList.find((b) => b.id === t.bidangId);
            return (
              <div key={t.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between group hover:border-emerald-500 transition-all">
                <div className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={t.logoUrl || 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&q=80&w=200'}
                        alt={t.namaTpq}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-200 shadow-sm"
                      />
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm sm:text-base">{t.namaTpq}</h3>
                        <p className="text-xs text-emerald-700 font-medium">{t.kelompok} • {t.desa}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => updateTpq(t.id, { isLocked: !t.isLocked })}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        t.isLocked
                          ? 'bg-rose-100 text-rose-800 border-rose-300'
                          : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      }`}
                      title={t.isLocked ? 'Rapor Terkunci' : 'Rapor Terbuka'}
                    >
                      {t.isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Bidang: <strong className="text-slate-800">{bidang?.namaBidang || '-'}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{t.alamat} ({t.daerah})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Ketua: <strong className="text-slate-800">{t.namaKetua}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>HP: <strong className="text-slate-800">{t.noTelpKetua}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${t.isLocked ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {t.isLocked ? 'Terkunci' : 'Aktif / Terbuka'}
                  </span>
                  <div className="space-x-2">
                    {(currentUser.role === 'admin_ppg' || currentUser.role === 'admin_bidang' || currentUser.role === 'admin_tpq') && (
                      <button
                        onClick={() => handleEditTpq(t)}
                        className="text-emerald-700 hover:text-emerald-900 font-semibold"
                      >
                        Edit Profil
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL FORM */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-6 animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-slate-900">
              {editingId ? (type === 'bidang' ? 'Edit Bidang Wilayah' : 'Edit Profil TPQ') : (type === 'bidang' ? 'Tambah Bidang Baru' : 'Tambah TPQ Baru')}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {type === 'bidang' ? (
                <>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Kode Bidang</label>
                    <input
                      type="text"
                      required
                      value={kodeBidang}
                      onChange={(e) => setKodeBidang(e.target.value)}
                      placeholder="Contoh: BDG-SUTIM"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Nama Bidang Wilayah</label>
                    <input
                      type="text"
                      required
                      value={namaBidang}
                      onChange={(e) => setNamaBidang(e.target.value)}
                      placeholder="Contoh: Bidang Kenjeran & Bulak"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Keterangan</label>
                    <textarea
                      rows={3}
                      value={keteranganBidang}
                      onChange={(e) => setKeteranganBidang(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </>
              ) : (
                <>
                  <WilayahBidangSelector
                    value={bidangId}
                    onChange={setBidangId}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Nama TPQ</label>
                      <input
                        type="text"
                        required
                        value={namaTpq}
                        onChange={(e) => setNamaTpq(e.target.value)}
                        placeholder="Contoh: TPQ Al-Mubarok"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Nama Kelompok</label>
                      <input
                        type="text"
                        required
                        value={kelompok}
                        onChange={(e) => setKelompok(e.target.value)}
                        placeholder="Contoh: Kelompok Dharmahusada"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Desa / Kelurahan</label>
                      <input
                        type="text"
                        required
                        value={desa}
                        onChange={(e) => setDesa(e.target.value)}
                        placeholder="Contoh: Gubeng"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Daerah</label>
                      <input
                        type="text"
                        required
                        value={daerah}
                        onChange={(e) => setDaerah(e.target.value)}
                        placeholder="Contoh: Surabaya Utara"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Alamat Lengkap</label>
                    <textarea
                      rows={2}
                      value={alamat}
                      onChange={(e) => setAlamat(e.target.value)}
                      placeholder="Jl. Dharmahusada Indah..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Nama Ketua TPQ</label>
                      <input
                        type="text"
                        required
                        value={namaKetua}
                        onChange={(e) => setNamaKetua(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">No. HP Ketua</label>
                      <input
                        type="text"
                        required
                        value={noTelpKetua}
                        onChange={(e) => setNoTelpKetua(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">URL Logo TPQ</label>
                    <input
                      type="text"
                      value={logoUrl}
                      onChange={(e) => setLogoUrl(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold shadow-md shadow-emerald-600/20 transition-all"
                >
                  Simpan Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
