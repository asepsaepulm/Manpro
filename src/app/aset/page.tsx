'use client';

import Link from 'next/link';
import { Monitor, AlertTriangle, Printer, Pencil } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import Badge from '@/components/ui/Badge';
import StatCard from '@/components/ui/StatCard';

export default function AsetPage() {
  const { state } = useAppContext();

  const totalAset = state.assets.length + 5237;
  const totalRusak = state.assets.filter((a) => a.condition === 'Rusak').length + 41;

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="font-bold" style={{ fontSize: 24, color: '#1a1d2e' }}>
          Inventaris Aset Kampus
        </h1>
        <p style={{ fontSize: 13.5, color: '#94a3b8', marginTop: 2 }}>
          Database 5000+ aset, scan QR, dan pencatatan siklus hidup.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="flex gap-4">
        <StatCard
          iconBg="#dbeafe"
          icon={<Monitor size={22} style={{ color: '#2563eb' }} />}
          label="Total Aset"
          value={totalAset.toLocaleString('id-ID')}
        />
        <StatCard
          iconBg="#fee2e2"
          icon={<AlertTriangle size={22} style={{ color: '#dc2626' }} />}
          label="Kondisi Rusak"
          value={totalRusak}
        />
      </div>

      {/* Table Card */}
      <div
        className="rounded-2xl p-6"
        style={{ background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a1d2e' }}>Daftar Aset</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => alert('Mencetak QR Code...')}
              className="flex items-center gap-1.5 rounded-xl px-4 py-2 font-semibold"
              style={{ fontSize: 13, border: '1.5px solid #e2e8f0', color: '#475569', background: '#fff' }}
            >
              <Printer size={15} />
              Print QR
            </button>
            <Link
              href="/aset/tambah"
              className="flex items-center gap-1.5 rounded-xl px-4 py-2 font-semibold text-white"
              style={{
                background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
                fontSize: 13,
                textDecoration: 'none',
                boxShadow: '0 2px 8px rgba(79,70,229,0.25)',
              }}
            >
              + Tambah Aset
            </Link>
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
              {['KODE ASET', 'NAMA BARANG', 'LOKASI', 'KONDISI', 'AKSI'].map((h) => (
                <th
                  key={h}
                  className="pb-3 text-left"
                  style={{ fontSize: 11, fontWeight: 600, color: '#94a3b8', letterSpacing: '0.06em' }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {state.assets.map((asset) => (
              <tr key={asset.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                <td className="py-4" style={{ fontSize: 13, fontWeight: 600, color: '#4f46e5' }}>
                  {asset.code}
                </td>
                <td className="py-4" style={{ fontSize: 13.5, fontWeight: 500, color: '#1a1d2e' }}>
                  {asset.name}
                </td>
                <td className="py-4" style={{ fontSize: 13, color: '#475569' }}>
                  {asset.location}
                </td>
                <td className="py-4">
                  <Badge
                    text={asset.condition}
                    variant={
                      asset.condition === 'Baik'
                        ? 'success'
                        : asset.condition === 'Rusak'
                        ? 'danger'
                        : 'warning'
                    }
                  />
                </td>
                <td className="py-4">
                  <button
                    onClick={() => alert('Fitur edit aset akan segera hadir!')}
                    className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium"
                    style={{ fontSize: 12.5, border: '1.5px solid #e2e8f0', color: '#475569', background: '#fff' }}
                  >
                    <Pencil size={13} />
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
