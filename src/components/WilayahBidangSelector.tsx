import React, { useState } from 'react';
import { Plus, Trash2, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface WilayahBidangSelectorProps {
  value: string;
  onChange: (bidangId: string) => void;
  label?: string;
}

export const WilayahBidangSelector: React.FC<WilayahBidangSelectorProps> = ({
  value,
  onChange,
  label = 'Wilayah Bidang',
}) => {
  const { bidangList, addBidang, deleteBidang, tpqList } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [newNamaBidang, setNewNamaBidang] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const selectedBidang = bidangList.find((b) => b.id === value);
  const linkedTpqCount = selectedBidang
    ? tpqList.filter((t) => t.bidangId === selectedBidang.id).length
    : 0;

  const generateKodeBidang = (nama: string) => {
    const words = nama
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);
    const suffix =
      words.length >= 2
        ? words.slice(0, 2).map((w) => w.slice(0, 3)).join('')
        : (words[0] || 'BDG').slice(0, 5);
    return `BDG-${suffix}`;
  };

  const handleAddCustom = () => {
    setErrorMsg('');
    const trimmed = newNamaBidang.trim();
    if (!trimmed) {
      setErrorMsg('Nama wilayah bidang tidak boleh kosong.');
      return;
    }
    const exists = bidangList.some(
      (b) => b.namaBidang.trim().toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      setErrorMsg('Wilayah bidang tersebut sudah ada di daftar.');
      return;
    }

    const created = addBidang({
      kodeBidang: generateKodeBidang(trimmed),
      namaBidang: trimmed,
      keterangan: 'Ditambahkan secara mandiri',
    });
    onChange(created.id);
    setNewNamaBidang('');
    setIsAdding(false);
  };

  const handleDeleteSelected = () => {
    if (!selectedBidang) return;
    if (bidangList.length <= 1) {
      setErrorMsg('Minimal harus ada satu wilayah bidang.');
      setConfirmDelete(false);
      return;
    }
    const nextBidang = bidangList.find((b) => b.id !== selectedBidang.id);
    deleteBidang(selectedBidang.id);
    onChange(nextBidang?.id || '');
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
            title="Tambah Wilayah Bidang baru"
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
            disabled={!selectedBidang || bidangList.length <= 1}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-rose-50 hover:bg-rose-100 disabled:opacity-40 text-rose-700 border border-rose-200 font-semibold text-[11px] transition-colors"
            title="Hapus Wilayah Bidang yang dipilih"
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
        {bidangList.length === 0 ? (
          <option value="">Belum ada wilayah bidang</option>
        ) : (
          bidangList.map((b) => (
            <option key={b.id} value={b.id}>
              {b.namaBidang}
            </option>
          ))
        )}
      </select>

      {isAdding && (
        <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
          <p className="text-[11px] font-semibold text-emerald-900">
            Ketik Nama Wilayah Bidang Baru:
          </p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newNamaBidang}
              onChange={(e) => {
                setNewNamaBidang(e.target.value);
                setErrorMsg('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCustom();
                }
              }}
              placeholder="Contoh: Bidang Kenjeran & Bulak"
              className="flex-1 px-3 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              autoFocus
            />
            <button
              type="button"
              onClick={handleAddCustom}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px]"
              title="Simpan Wilayah Bidang"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Simpan</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAdding(false);
                setNewNamaBidang('');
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

      {confirmDelete && selectedBidang && (
        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
          <span className="text-rose-800">
            Hapus <strong>{selectedBidang.namaBidang}</strong>
            {linkedTpqCount > 0 ? ` (terkait ${linkedTpqCount} lembaga)` : ''}?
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
