'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Asset, AssetCondition } from '@/lib/mockData';
import DropZone from '@/components/ui/DropZone';

const CATEGORIES = ['IT', 'Furniture', 'Elektronik', 'Kendaraan', 'Laboratorium', 'Lainnya'];
const LOCATIONS = [
  'Lab Komputer A1',
  'Lab Komputer B2',
  'Ruang Kuliah 201',
  'Ruang Kuliah 202',
  'Ruang Kuliah 204',
  'Ruang Dosen Lt.2',
  'Gedung A Lobby',
  'Kantin Utama Lt.1',
  'Taman Kampus',
  'Gedung Rektorat',
];

export default function TambahAsetPage() {
  const { dispatch } = useAppContext();
  const router = useRouter();

  const [form, setForm] = useState({
    name: '',
    category: '',
    location: '',
    purchaseDate: '',
    condition: 'Baru' as 'Baru' | 'Bekas',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Nama aset wajib diisi.';
    if (!form.category) e.category = 'Kategori wajib dipilih.';
    if (!form.location) e.location = 'Lokasi wajib dipilih.';
    if (!form.purchaseDate) e.purchaseDate = 'Tanggal pembelian wajib diisi.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const generateCode = (category: string) => {
    const prefix = category === 'IT' ? 'AST-IT' : category === 'Furniture' ? 'AST-FR' : 'AST-GN';
    return `${prefix}-${String(Math.floor(Math.random() * 900) + 100)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const condition: AssetCondition = form.condition === 'Baru' ? 'Baik' : 'Perlu Perawatan';

    const newAsset: Asset = {
      id: Date.now().toString(),
      code: generateCode(form.category),
      name: form.name,
      location: form.location,
      condition,
      category: form.category,
      purchaseDate: form.purchaseDate,
    };

    dispatch({ type: 'ADD_ASSET', payload: newAsset });
    router.push('/aset');
  };

  const inputStyle = (field: string) => ({
    width: '100%',
    padding: '10px 14px',
    borderRadius: 10,
    border: `1.5px solid ${errors[field] ? '#fca5a5' : '#e2e8f0'}`,
    fontSize: 13.5,
    color: '#1a1d2e',
    outline: 'none',
    background: errors[field] ? '#fff5f5' : '#fff',
  });

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div>
        <Link
          href="/aset"
          className="flex items-center gap-1.5 text-sm font-medium mb-3"
          style={{ color: '#64748b', textDecoration: 'none' }}
        >
          <ArrowLeft size={15} /> Kembali ke Aset
        </Link>
        <h1 className="font-bold" style={{ fontSize: 24, color: '#1a1d2e' }}>
          Registrasi Aset Baru
        </h1>
        <p style={{ fontSize: 13.5, color: '#94a3b8', marginTop: 2 }}>
          Daftarkan aset kampus baru ke dalam sistem inventaris.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 rounded-2xl p-7"
        style={{ background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
      >
        {/* Nama Aset */}
        <div className="flex flex-col gap-1.5">
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
            Nama Aset <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            type="text"
            placeholder="Contoh: PC Desktop Dell i7"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            style={inputStyle('name')}
          />
          {errors.name && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.name}</p>}
        </div>

        {/* Kategori */}
        <div className="flex flex-col gap-1.5">
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
            Kategori <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <select
            value={form.category}
            onChange={(e) => update('category', e.target.value)}
            style={{ ...inputStyle('category'), appearance: 'none' }}
          >
            <option value="">Pilih kategori</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.category}</p>}
        </div>

        {/* Lokasi */}
        <div className="flex flex-col gap-1.5">
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
            Lokasi Penempatan <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <select
            value={form.location}
            onChange={(e) => update('location', e.target.value)}
            style={{ ...inputStyle('location'), appearance: 'none' }}
          >
            <option value="">Pilih lokasi</option>
            {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          {errors.location && <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.location}</p>}
        </div>

        {/* Tanggal Pembelian */}
        <div className="flex flex-col gap-1.5">
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
            Tanggal Pembelian <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            type="date"
            value={form.purchaseDate}
            onChange={(e) => update('purchaseDate', e.target.value)}
            style={inputStyle('purchaseDate')}
          />
          {errors.purchaseDate && (
            <p style={{ fontSize: 12, color: '#ef4444' }}>{errors.purchaseDate}</p>
          )}
        </div>

        {/* Kondisi Awal */}
        <div className="flex flex-col gap-2">
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
            Kondisi Awal <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <div className="flex gap-3">
            {(['Baru', 'Bekas'] as const).map((c) => (
              <label
                key={c}
                className="flex items-center gap-2 cursor-pointer flex-1 rounded-xl px-4 py-3"
                style={{
                  border: `1.5px solid ${form.condition === c ? '#6366f1' : '#e2e8f0'}`,
                  background: form.condition === c ? '#eef2ff' : '#fff',
                }}
              >
                <input
                  type="radio"
                  name="condition"
                  value={c}
                  checked={form.condition === c}
                  onChange={() => setForm((prev) => ({ ...prev, condition: c }))}
                  style={{ accentColor: '#6366f1' }}
                />
                <span style={{ fontSize: 13.5, fontWeight: 500, color: form.condition === c ? '#4f46e5' : '#374151' }}>
                  {c}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Foto Aset */}
        <DropZone label="Foto Aset (Opsional)" />

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <Link
            href="/aset"
            className="flex-1 text-center rounded-xl py-2.5 font-semibold"
            style={{ border: '1.5px solid #e2e8f0', color: '#64748b', textDecoration: 'none', fontSize: 13.5 }}
          >
            Batal
          </Link>
          <button
            type="submit"
            className="flex-1 rounded-xl py-2.5 font-semibold text-white"
            style={{
              background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
              fontSize: 13.5,
              boxShadow: '0 2px 8px rgba(79,70,229,0.3)',
            }}
          >
            Simpan Aset
          </button>
        </div>
      </form>
    </div>
  );
}
