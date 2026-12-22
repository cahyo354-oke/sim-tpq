import React, { useState } from 'react';
import { Plus, Trash2, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface TpqSelectorProps {
  value: string;
  onChange: (tpqId: string) => void;
  bidangId?: string;
  label?: string;
}

export const TpqSelector: React.FC<TpqSelectorProps> = ({
  value,
  onChange,
  bidangId,
  label = 'Penugasan TPQ',
}) => {
  const { tpqList, bidangList, addTpq, deleteTpq, santriList, guruList } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [newNamaTpq, setNewNamaTpq] = useState('');
  const [newKelompok, setNewKelompok] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const selectedTpq = tpqList.find((t) => t.id === value);
  const linkedSantriCount = selectedTpq
    ? santriList.filter((s) => s.tpqId === selectedTpq.id).length
    : 0;
  const linkedGuruCount = selectedTpq
    ? guruList.filter((g) => g.tpqId === selectedTpq.id).length
    : 0;

  const handleAddCustom = () => {
    setErrorMsg('');
    const trimmedNama = newNamaTpq.trim();
    if (!trimmedNama) {
      setErrorMsg('Nama TPQ tidak boleh kosong.');
      return;
    }
    const exists = tpqList.some(
      (t) => t.namaTpq.trim().toLowerCase() === trimmedNama.toLowerCase()
    );
    if (exists) {
      setErrorMsg('Nama TPQ tersebut sudah ada di daftar.');
      return;
    }

    const targetBidangId = bidangId || bidangList[0]?.id || '';
    const created = addTpq({
      bidangId: targetBidangId,
      namaTpq: trimmedNama,
      kelompok: newKelompok.trim() || '-',
      desa: '-',
      daerah: 'Surabaya Utara',
      alamat: '-',
      namaKetua: '-',
      noTelpKetua: '-',
      logoUrl: '',
      isLocked: false,
    });
    onChange(created.id);
    setNewNamaTpq('');
    setNewKelompok('');
    setIsAdding(false);
  };

  const handleDeleteSelected = () => {
    if (!selectedTpq) return;
    if (tpqList.length <= 1) {
      setErrorMsg('Minimal harus ada satu TPQ / lembaga.');
      setConfirmDelete(false);
      return;
    }
    const nextTpq = tpqList.find((t) => t.id !== selectedTpq.id);
    deleteTpq(selectedTpq.id);
    onChange(nextTpq?.id || '');
    setConfirmDelete(false);
    setErrorMsg('');
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block font-semibold text-slate-700">{label}</label>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsAdding(!isAdding);
              setConfirmDelete(false);
              setErrorMsg('');
            }}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-semibold text-[11px] transition-colors"
            title="Tambah TPQ baru"
          >
            <Plus className="w-3 h-3" />
            <span>Tambah</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setConfirmDelete(!confirmDelete);
              setIsAdding(false);
              setErrorMsg('');
            }}
            disabled={!selectedTpq || tpqList.length <= 1}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-rose-50 hover:bg-rose-100 disabled:opacity-40 text-rose-700 border border-rose-200 font-semibold text-[11px] transition-colors"
            title="Hapus TPQ yang dipilih"
          >
            <Trash2 className="w-3 h-3" />
            <span>Hapus</span>
          </button>
        </div>
      </div>

      <select
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setConfirmDelete(false);
          setErrorMsg('');
        }}
        className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
      >
        {tpqList.length === 0 ? (
          <option value="">Belum ada TPQ</option>
        ) : (
          tpqList.map((t) => (
            <option key={t.id} value={t.id}>
              {t.namaTpq} ({t.kelompok})
            </option>
          ))
        )}
      </select>

      {isAdding && (
        <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
          <p className="text-[11px] font-semibold text-emerald-900">
            Tambah TPQ / Lembaga Baru:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              value={newNamaTpq}
              onChange={(e) => {
                setNewNamaTpq(e.target.value);
                setErrorMsg('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCustom();
                }
              }}
              placeholder="Nama TPQ (wajib)"
              className="w-full px-3 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              autoFocus
            />
            <input
              type="text"
              value={newKelompok}
              onChange={(e) => setNewKelompok(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCustom();
                }
              }}
              placeholder="Kelompok (opsional)"
              className="w-full px-3 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={handleAddCustom}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px]"
              title="Simpan TPQ"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Simpan</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAdding(false);
                setNewNamaTpq('');
                setNewKelompok('');
                setErrorMsg('');
              }}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-white border border-transparent hover:border-slate-200"
              title="Batal"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {confirmDelete && selectedTpq && (
        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
          <span className="text-rose-800">
            Hapus <strong>{selectedTpq.namaTpq}</strong>
            {linkedSantriCount > 0 || linkedGuruCount > 0
              ? ` (${linkedGuruCount} guru, ${linkedSantriCount} santri)`
              : ''}
            ?
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleDeleteSelected}
              className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold"
            >
              Ya, Hapus
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 font-medium"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {errorMsg && (
        <p className="text-[11px] text-rose-600 font-medium">{errorMsg}</p>
      )}
    </div>
  );
};
