import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Edit, Trash2, FileSpreadsheet, Check } from 'lucide-react';
import { Guru, Santri } from '../types';
import { ImportTemplateModal } from './ImportTemplateModal';

export const TpqManagementView: React.FC<{ activeSubTab: 'guru' | 'santri' | 'profil_tpq' }> = ({ activeSubTab }) => {
  const {
    currentUser,
    tpqList,
    updateTpq,
    guruList,
    addGuru,
    updateGuru,
    deleteGuru,
    santriList,
    addSantri,
    updateSantri,
    deleteSantri,
    jenjangList,
  } = useApp();

  const currentTpq = tpqList.find((t) => t.id === currentUser.tpqId) || tpqList[0];

  const [tab, setTab] = useState<'guru' | 'santri' | 'profil'>(
    activeSubTab === 'profil_tpq' ? 'profil' : activeSubTab
  );

  useEffect(() => {
    setTab(activeSubTab === 'profil_tpq' ? 'profil' : activeSubTab);
  }, [activeSubTab]);

  // Template import modal states
  const [importModalType, setImportModalType] = useState<'guru' | 'santri' | null>(null);
  const [importMsg, setImportMsg] = useState('');

  // Modal states
  const [showGuruModal, setShowGuruModal] = useState(false);
  const [editingGuruId, setEditingGuruId] = useState<string | null>(null);
  const [guruNama, setGuruNama] = useState('');
  const [guruNip, setGuruNip] = useState('');
  const [guruJk, setGuruJk] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [guruHp, setGuruHp] = useState('');
  const [guruJenjangId, setGuruJenjangId] = useState(jenjangList[0]?.id || '');

  const [showSantriModal, setShowSantriModal] = useState(false);
  const [editingSantriId, setEditingSantriId] = useState<string | null>(null);
  const [santriNis, setSantriNis] = useState('');
  const [santriNama, setSantriNama] = useState('');
  const [santriTempatLahir, setSantriTempatLahir] = useState('');
  const [santriTglLahir, setSantriTglLahir] = useState('');
  const [santriJk, setSantriJk] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [santriAyah, setSantriAyah] = useState('');
  const [santriHpAyah, setSantriHpAyah] = useState('');
  const [santriIbu, setSantriIbu] = useState('');
  const [santriHpIbu, setSantriHpIbu] = useState('');
  const [santriAlamat, setSantriAlamat] = useState('');
  const [santriFoto, setSantriFoto] = useState('');
  const [santriJenjangId, setSantriJenjangId] = useState(jenjangList[0]?.id || '');
  const [santriStatus, setSantriStatus] = useState<'Aktif' | 'Pindah' | 'Lulus' | 'Nonaktif'>('Aktif');

  // TPQ Profile edit
  const [namaTpq, setNamaTpq] = useState(currentTpq?.namaTpq || '');
  const [kelompok, setKelompok] = useState(currentTpq?.kelompok || '');
  const [desa, setDesa] = useState(currentTpq?.desa || '');
  const [alamat, setAlamat] = useState(currentTpq?.alamat || '');
  const [namaKetua, setNamaKetua] = useState(currentTpq?.namaKetua || '');
  const [noTelpKetua, setNoTelpKetua] = useState(currentTpq?.noTelpKetua || '');
  const [logoUrl, setLogoUrl] = useState(currentTpq?.logoUrl || '');
  const [profileMsg, setProfileMsg] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentTpq) {
      updateTpq(currentTpq.id, {
        namaTpq,
        kelompok,
        desa,
        alamat,
        namaKetua,
        noTelpKetua,
        logoUrl,
      });
      setProfileMsg('Profil TPQ berhasil diperbarui!');
      setTimeout(() => setProfileMsg(''), 3000);
    }
  };

  // Guru CRUD
  const handleOpenGuruModal = (g?: Guru) => {
    if (g) {
      setEditingGuruId(g.id);
      setGuruNama(g.namaLengkap);
      setGuruNip(g.nip);
      setGuruJk(g.jenisKelamin);
      setGuruHp(g.noHp);
      setGuruJenjangId(g.jenjangBinaanId);
    } else {
      setEditingGuruId(null);
      setGuruNama('');
      setGuruNip(`199${Math.floor(Math.random() * 899999 + 100000)}`);
      setGuruJk('Laki-laki');
      setGuruHp('081234567890');
      setGuruJenjangId(jenjangList[0]?.id || '');
    }
    setShowGuruModal(true);
  };

  const handleSaveGuru = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingGuruId) {
      updateGuru(editingGuruId, {
        namaLengkap: guruNama,
        nip: guruNip,
        jenisKelamin: guruJk,
        noHp: guruHp,
        jenjangBinaanId: guruJenjangId,
      });
    } else {
      addGuru({
        tpqId: currentTpq.id,
        namaLengkap: guruNama,
        nip: guruNip,
        jenisKelamin: guruJk,
        noHp: guruHp,
        jenjangBinaanId: guruJenjangId,
      });
    }
    setShowGuruModal(false);
  };

  // Santri CRUD
  const handleOpenSantriModal = (s?: Santri) => {
    if (s) {
      setEditingSantriId(s.id);
      setSantriNis(s.nis);
      setSantriNama(s.namaLengkap);
      setSantriTempatLahir(s.tempatLahir);
      setSantriTglLahir(s.tanggalLahir);
      setSantriJk(s.jenisKelamin);
      setSantriAyah(s.namaAyah);
      setSantriHpAyah(s.noHpAyah);
      setSantriIbu(s.namaIbu);
      setSantriHpIbu(s.noHpIbu);
      setSantriAlamat(s.alamat);
      setSantriFoto(s.fotoUrl);
      setSantriJenjangId(s.jenjangId);
      setSantriStatus(s.statusAktif);
    } else {
      setEditingSantriId(null);
      setSantriNis(`2025${Math.floor(Math.random() * 8999 + 1000)}`);
      setSantriNama('');
      setSantriTempatLahir('Surabaya');
      setSantriTglLahir('2020-01-01');
      setSantriJk('Laki-laki');
      setSantriAyah('');
      setSantriHpAyah('');
      setSantriIbu('');
      setSantriHpIbu('');
      setSantriAlamat('');
      setSantriFoto('https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&q=80&w=300');
      setSantriJenjangId(jenjangList[0]?.id || '');
      setSantriStatus('Aktif');
    }
    setShowSantriModal(true);
  };

  const handleSaveSantri = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSantriId) {
      updateSantri(editingSantriId, {
        nis: santriNis,
        namaLengkap: santriNama,
        tempatLahir: santriTempatLahir,
        tanggalLahir: santriTglLahir,
        jenisKelamin: santriJk,
        namaAyah: santriAyah,
        noHpAyah: santriHpAyah,
        namaIbu: santriIbu,
        noHpIbu: santriHpIbu,
        alamat: santriAlamat,
        fotoUrl: santriFoto,
        jenjangId: santriJenjangId,
        statusAktif: santriStatus,
      });
    } else {
      addSantri({
        tpqId: currentTpq.id,
        nis: santriNis,
        namaLengkap: santriNama,
        tempatLahir: santriTempatLahir,
        tanggalLahir: santriTglLahir,
        jenisKelamin: santriJk,
        namaAyah: santriAyah,
        noHpAyah: santriHpAyah,
        namaIbu: santriIbu,
        noHpIbu: santriHpIbu,
        alamat: santriAlamat,
        fotoUrl: santriFoto,
        jenjangId: santriJenjangId,
        statusAktif: santriStatus,
      });
    }
    setShowSantriModal(false);
  };

  const handleImportGuru = (items: Omit<Guru, 'id'>[]) => {
    items.forEach((item) => addGuru(item));
    setImportMsg(`Berhasil menambahkan ${items.length} data guru dari template!`);
    setTimeout(() => setImportMsg(''), 4000);
  };

  const handleImportSantri = (items: Omit<Santri, 'id'>[]) => {
    items.forEach((item) => addSantri(item));
    setImportMsg(`Berhasil menambahkan ${items.length} data santri dari template!`);
    setTimeout(() => setImportMsg(''), 4000);
  };

  const isBidangAdmin = currentUser.role === 'admin_bidang';
  const isReadOnly = isBidangAdmin || currentUser.role === 'guru';
  const bidangTpqList = isBidangAdmin ? tpqList.filter((t) => t.bidangId === currentUser.bidangId) : [];
  const bidangTpqIds = bidangTpqList.map((t) => t.id);

  const tpqGuru = isBidangAdmin
    ? guruList.filter((g) => bidangTpqIds.includes(g.tpqId))
    : guruList.filter((g) => g.tpqId === currentTpq?.id);

  const tpqSantri = isBidangAdmin
    ? santriList.filter((s) => bidangTpqIds.includes(s.tpqId))
    : santriList.filter((s) => s.tpqId === currentTpq?.id);

  return (
    <div className="space-y-6">
      {importMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-medium">{importMsg}</span>
        </div>
      )}
      {/* Sub-Tabs Header */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {isBidangAdmin ? 'Pemantauan Data Santri & Guru Wilayah Bidang' : currentTpq?.namaTpq}
          </h2>
          <p className="text-xs text-slate-500">
            {isBidangAdmin
              ? 'Mode Pemantauan Wilayah Bidang Dakwah • Hanya Memantau'
              : `${currentTpq?.kelompok} • Desa ${currentTpq?.desa} • ${currentTpq?.daerah}`}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
          {!isBidangAdmin && (
            <button
              onClick={() => setTab('profil')}
              className={`px-4 py-2 rounded-lg transition-all ${tab === 'profil' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Profil TPQ
            </button>
          )}
          <button
            onClick={() => setTab('guru')}
            className={`px-4 py-2 rounded-lg transition-all ${tab === 'guru' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            {isBidangAdmin ? 'Guru / Pengajar Bidang' : 'Manajemen Guru'} ({tpqGuru.length})
          </button>
          <button
            onClick={() => setTab('santri')}
            className={`px-4 py-2 rounded-lg transition-all ${tab === 'santri' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            {isBidangAdmin ? 'Santri / Generus Bidang' : 'Database Generus'} ({tpqSantri.length})
          </button>
        </div>
      </div>

      {/* TAB 1: PROFIL TPQ */}
      {tab === 'profil' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-2xl mx-auto space-y-6">
          <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Edit Informasi Profil TPQ</h3>
          {profileMsg && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl text-xs">
              {profileMsg}
            </div>
          )}
          <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama TPQ</label>
                <input
                  type="text"
                  required
                  value={namaTpq}
                  onChange={(e) => setNamaTpq(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Kelompok Wilayah</label>
                <input
                  type="text"
                  required
                  value={kelompok}
                  onChange={(e) => setKelompok(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Desa / Kelurahan</label>
                <input
                  type="text"
                  required
                  value={desa}
                  onChange={(e) => setDesa(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Ketua TPQ</label>
                <input
                  type="text"
                  required
                  value={namaKetua}
                  onChange={(e) => setNamaKetua(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">No. Telp / HP Ketua</label>
                <input
                  type="text"
                  required
                  value={noTelpKetua}
                  onChange={(e) => setNoTelpKetua(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">URL Logo TPQ</label>
                <input
                  type="text"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Alamat Lengkap</label>
              <textarea
                rows={2}
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-md transition-all"
              >
                Simpan Perubahan Profil
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 2: MANAJEMEN GURU */}
      {tab === 'guru' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                {isBidangAdmin ? 'Daftar Guru / Pengajar di Wilayah Bidang' : 'Daftar Guru / Ustadz & Wali Kelas'}
              </h3>
              {isBidangAdmin && (
                <p className="text-[11px] text-emerald-700 font-medium">Mode Pemantauan Bidang (Hanya Memantau)</p>
              )}
            </div>
            {!isReadOnly && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setImportModalType('guru')}
                  className="flex items-center gap-1.5 px-3 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-xl text-xs font-semibold transition-all"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Template Input Guru</span>
                </button>
                <button
                  onClick={() => handleOpenGuruModal()}
                  className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Guru</span>
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tpqGuru.map((g) => {
              const jenjang = jenjangList.find((j) => j.id === g.jenjangBinaanId);
              const guruTpq = tpqList.find((t) => t.id === g.tpqId);
              return (
                <div key={g.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
                        {g.namaLengkap.charAt(0)}
                      </div>
                      <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 text-[11px] font-semibold rounded-lg">
                        {g.jenisKelamin}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{g.namaLengkap}</h4>
                      <p className="text-xs text-slate-500">NIP: {g.nip}</p>
                    </div>
                    <div className="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
                      {isBidangAdmin && (
                        <p>Lembaga: <strong className="text-emerald-800">{guruTpq?.namaTpq || '-'}</strong></p>
                      )}
                      <p>Binaan Jenjang: <strong className="text-slate-800">{jenjang?.namaJenjang || '-'}</strong></p>
                      <p>No. HP: <strong className="text-slate-800">{g.noHp}</strong></p>
                    </div>
                  </div>

                  {!isReadOnly && (
                    <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                      <button
                        onClick={() => handleOpenGuruModal(g)}
                        className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteGuru(g.id)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: DATABASE SANTRI / GENERUS */}
      {tab === 'santri' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                {isBidangAdmin ? 'Database Santri / Generus Wilayah Bidang' : 'Database Generus / Santri TPQ'}
              </h3>
              {isBidangAdmin && (
                <p className="text-[11px] text-emerald-700 font-medium">Mode Pemantauan Bidang (Hanya Memantau)</p>
              )}
            </div>
            {!isReadOnly && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setImportModalType('santri')}
                  className="flex items-center gap-1.5 px-3 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-xl text-xs font-semibold transition-all"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Template Input Santri</span>
                </button>
                <button
                  onClick={() => handleOpenSantriModal()}
                  className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Generus Baru</span>
                </button>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                    <th className="p-4">Foto & NIS</th>
                    <th className="p-4">Nama Lengkap</th>
                    {isBidangAdmin && <th className="p-4">Lembaga TPQ</th>}
                    <th className="p-4">Jenjang</th>
                    <th className="p-4">TTL & Kelamin</th>
                    <th className="p-4">Orang Tua / Wali</th>
                    <th className="p-4 text-center">Status</th>
                    {!isReadOnly && <th className="p-4 text-right">Aksi</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {tpqSantri.map((s) => {
                    const jenjang = jenjangList.find((j) => j.id === s.jenjangId);
                    const santriTpq = tpqList.find((t) => t.id === s.tpqId);
                    return (
                      <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <img
                            src={s.fotoUrl || 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&q=80&w=300'}
                            alt={s.namaLengkap}
                            className="w-10 h-10 rounded-xl object-cover border border-slate-200 shadow-sm shrink-0"
                          />
                          <div>
                            <span className="font-mono font-semibold text-emerald-800">{s.nis}</span>
                          </div>
                        </td>
                        <td className="p-4 font-semibold text-slate-900">{s.namaLengkap}</td>
                        {isBidangAdmin && (
                          <td className="p-4 font-semibold text-emerald-800">{santriTpq?.namaTpq || '-'}</td>
                        )}
                        <td className="p-4 font-medium text-slate-700">{jenjang?.namaJenjang || '-'}</td>
                        <td className="p-4 text-slate-600">
                          {s.tempatLahir}, {s.tanggalLahir} <br />
                          <span className="text-[11px] text-slate-500">({s.jenisKelamin})</span>
                        </td>
                        <td className="p-4 text-slate-600">
                          Ayah: {s.namaAyah} ({s.noHpAyah})<br />
                          Ibu: {s.namaIbu}
                        </td>
                        <td className="p-4 text-center">
                          <span className={`px-2.5 py-1 text-[11px] font-semibold rounded-full ${
                            s.statusAktif === 'Aktif' ? 'bg-emerald-100 text-emerald-800' :
                            s.statusAktif === 'Pindah' ? 'bg-amber-100 text-amber-800' :
                            s.statusAktif === 'Lulus' ? 'bg-sky-100 text-sky-800' : 'bg-slate-100 text-slate-800'
                          }`}>
                            {s.statusAktif}
                          </span>
                        </td>
                        {!isReadOnly && (
                          <td className="p-4 text-right space-x-2">
                            <button
                              onClick={() => handleOpenSantriModal(s)}
                              className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition-colors inline-flex"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteSantri(s.id)}
                              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors inline-flex"
                              title="Hapus"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* GURU MODAL */}
      {showGuruModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">{editingGuruId ? 'Edit Data Guru' : 'Tambah Guru Baru'}</h3>
            <form onSubmit={handleSaveGuru} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  value={guruNama}
                  onChange={(e) => setGuruNama(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">NIP</label>
                  <input
                    type="text"
                    required
                    value={guruNip}
                    onChange={(e) => setGuruNip(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
                  <select
                    value={guruJk}
                    onChange={(e) => setGuruJk(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">No. HP</label>
                  <input
                    type="text"
                    required
                    value={guruHp}
                    onChange={(e) => setGuruHp(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Jenjang Binaan</label>
                  <select
                    value={guruJenjangId}
                    onChange={(e) => setGuruJenjangId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    {jenjangList.map((j) => (
                      <option key={j.id} value={j.id}>{j.namaJenjang}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowGuruModal(false)}
                  className="px-4 py-2 border rounded-xl text-slate-600 font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-xl shadow-md"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SANTRI MODAL */}
      {showSantriModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 my-8">
            <h3 className="text-lg font-bold text-slate-900">{editingSantriId ? 'Edit Biodata Generus' : 'Tambah Generus Baru'}</h3>
            <form onSubmit={handleSaveSantri} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nomor Induk Siswa (NIS)</label>
                  <input
                    type="text"
                    required
                    value={santriNis}
                    onChange={(e) => setSantriNis(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Jenjang</label>
                  <select
                    value={santriJenjangId}
                    onChange={(e) => setSantriJenjangId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    {jenjangList.map((j) => (
                      <option key={j.id} value={j.id}>{j.namaJenjang}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Lengkap Generus</label>
                <input
                  type="text"
                  required
                  value={santriNama}
                  onChange={(e) => setSantriNama(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tempat Lahir</label>
                  <input
                    type="text"
                    required
                    value={santriTempatLahir}
                    onChange={(e) => setSantriTempatLahir(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tanggal Lahir</label>
                  <input
                    type="date"
                    required
                    value={santriTglLahir}
                    onChange={(e) => setSantriTglLahir(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
                  <select
                    value={santriJk}
                    onChange={(e) => setSantriJk(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Ayah</label>
                  <input
                    type="text"
                    required
                    value={santriAyah}
                    onChange={(e) => setSantriAyah(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">No. HP Ayah</label>
                  <input
                    type="text"
                    required
                    value={santriHpAyah}
                    onChange={(e) => setSantriHpAyah(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Ibu</label>
                  <input
                    type="text"
                    required
                    value={santriIbu}
                    onChange={(e) => setSantriIbu(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Status Keaktifan</label>
                  <select
                    value={santriStatus}
                    onChange={(e) => setSantriStatus(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Pindah">Pindah TPQ</option>
                    <option value="Lulus">Lulus</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Alamat Lengkap</label>
                <textarea
                  rows={2}
                  value={santriAlamat}
                  onChange={(e) => setSantriAlamat(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">URL Foto 3x4 (Foto Warna)</label>
                <input
                  type="text"
                  value={santriFoto}
                  onChange={(e) => setSantriFoto(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowSantriModal(false)}
                  className="px-4 py-2 border rounded-xl text-slate-600 font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-xl shadow-md"
                >
                  Simpan Generus
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* IMPORT TEMPLATE MODAL */}
      {importModalType && currentTpq && (
        <ImportTemplateModal
          type={importModalType}
          isOpen={!!importModalType}
          onClose={() => setImportModalType(null)}
          tpqId={currentTpq.id}
          jenjangList={jenjangList}
          onImportGuru={handleImportGuru}
          onImportSantri={handleImportSantri}
        />
      )}
    </div>
  );
};
