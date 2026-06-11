'use client';

import { Store, Star, AlertCircle } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { mockTenants } from '@/lib/mockData';

export default function KantinPage() {
  const activeCount = mockTenants.filter((t) => t.status === 'Aktif').length;

  const getScoreColor = (score: number) => {
    if (score >= 90) return '#16a34a';
    if (score >= 75) return '#d97706';
    return '#dc2626';
  };

  const getScoreBg = (score: number) => {
    if (score >= 90) return '#dcfce7';
    if (score >= 75) return '#fef9c3';
    return '#fee2e2';
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="font-bold" style={{ fontSize: 24, color: '#1a1d2e' }}>
          Manajemen Kantin &amp; Tenant
        </h1>
        <p style={{ fontSize: 13.5, color: '#94a3b8', marginTop: 2 }}>
          Kelola sewa, skor kebersihan, dan status tenant kampus.
        </p>
      </div>

      {/* Summary */}
      <div className="flex gap-4">
        <div
          className="flex items-center gap-4 rounded-2xl p-5 flex-1"
          style={{ background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        >
          <div
            className="flex items-center justify-center rounded-xl"
            style={{ width: 46, height: 46, background: '#eef2ff' }}
          >
            <Store size={22} style={{ color: '#6366f1' }} />
          </div>
          <div>
            <p style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>Total Tenant Aktif</p>
            <p style={{ fontSize: 26, fontWeight: 700, color: '#1a1d2e' }}>{activeCount}</p>
          </div>
        </div>
        <div
          className="flex items-center gap-4 rounded-2xl p-5 flex-1"
          style={{ background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        >
          <div
            className="flex items-center justify-center rounded-xl"
            style={{ width: 46, height: 46, background: '#fef9c3' }}
          >
            <Star size={22} style={{ color: '#ca8a04' }} />
          </div>
          <div>
            <p style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>Rata-rata Skor Kebersihan</p>
            <p style={{ fontSize: 26, fontWeight: 700, color: '#1a1d2e' }}>
              {Math.round(mockTenants.reduce((acc, t) => acc + t.cleanScore, 0) / mockTenants.length)}
            </p>
          </div>
        </div>
        <div
          className="flex items-center gap-4 rounded-2xl p-5 flex-1"
          style={{ background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        >
          <div
            className="flex items-center justify-center rounded-xl"
            style={{ width: 46, height: 46, background: '#fee2e2' }}
          >
            <AlertCircle size={22} style={{ color: '#dc2626' }} />
          </div>
          <div>
            <p style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>Akan Kadaluarsa (30 hari)</p>
            <p style={{ fontSize: 26, fontWeight: 700, color: '#dc2626' }}>2</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div
        className="rounded-2xl p-6"
        style={{ background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
      >
        <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a1d2e', marginBottom: 20 }}>
          Daftar Tenant Aktif
        </h2>

        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
              {['NAMA TENANT', 'LOKASI', 'MASA SEWA BERAKHIR', 'SKOR KEBERSIHAN', 'STATUS'].map((h) => (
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
            {mockTenants.map((tenant) => (
              <tr key={tenant.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex items-center justify-center rounded-lg flex-shrink-0"
                      style={{ width: 34, height: 34, background: '#eef2ff' }}
                    >
                      <Store size={16} style={{ color: '#6366f1' }} />
                    </div>
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: '#1a1d2e' }}>
                      {tenant.name}
                    </span>
                  </div>
                </td>
                <td className="py-4" style={{ fontSize: 13, color: '#475569' }}>
                  {tenant.location}
                </td>
                <td className="py-4" style={{ fontSize: 13, color: '#475569' }}>
                  {tenant.leaseEnd}
                </td>
                <td className="py-4">
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-bold"
                    style={{
                      fontSize: 12,
                      color: getScoreColor(tenant.cleanScore),
                      background: getScoreBg(tenant.cleanScore),
                    }}
                  >
                    <Star size={11} />
                    {tenant.cleanScore}
                  </span>
                </td>
                <td className="py-4">
                  <Badge text={tenant.status} variant={tenant.status === 'Aktif' ? 'success' : 'default'} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
