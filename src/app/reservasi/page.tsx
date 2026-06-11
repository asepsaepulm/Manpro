'use client';

import Link from 'next/link';
import { useAppContext } from '@/context/AppContext';
import Badge from '@/components/ui/Badge';

export default function ReservasiPage() {
  const { state, dispatch } = useAppContext();

  const handleApprove = (id: string) => {
    dispatch({ type: 'APPROVE_RESERVATION', payload: id });
  };

  const handleReject = (id: string) => {
    dispatch({ type: 'REJECT_RESERVATION', payload: id });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="font-bold" style={{ fontSize: 24, color: '#1a1d2e' }}>
          Manajemen &amp; Reservasi Ruang
        </h1>
        <p style={{ fontSize: 13.5, color: '#94a3b8', marginTop: 2 }}>
          Deteksi konflik jadwal dan kelola penggunaan ruang.
        </p>
      </div>

      {/* Table Card */}
      <div
        className="rounded-2xl p-6"
        style={{ background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a1d2e' }}>Daftar Permintaan Reservasi</h2>
          <Link
            href="/reservasi/tambah"
            className="flex items-center gap-1.5 rounded-xl px-4 py-2 font-semibold text-white"
            style={{
              background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
              fontSize: 13,
              textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(79,70,229,0.25)',
            }}
          >
            + Tambah Data Ruang
          </Link>
        </div>

        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
              {['RUANGAN', 'PEMOHON', 'JADWAL', 'STATUS KONFLIK', 'AKSI'].map((h) => (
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
            {state.reservations.map((res) => (
              <tr
                key={res.id}
                style={{ borderBottom: '1px solid #f8fafc' }}
                className="group"
              >
                <td className="py-4" style={{ fontSize: 14, fontWeight: 600, color: '#1a1d2e' }}>
                  {res.room}
                </td>
                <td className="py-4" style={{ fontSize: 13.5, color: '#475569' }}>
                  {res.requester}
                </td>
                <td className="py-4" style={{ fontSize: 13.5, color: '#475569' }}>
                  {res.schedule}
                </td>
                <td className="py-4">
                  {res.conflictNote ? (
                    <Badge text={res.conflictNote} variant="danger" />
                  ) : (
                    <Badge text="Aman" variant="success" />
                  )}
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApprove(res.id)}
                      className="rounded-xl px-4 py-1.5 font-semibold text-white"
                      style={{
                        fontSize: 12.5,
                        background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
                        boxShadow: '0 2px 6px rgba(79,70,229,0.2)',
                      }}
                    >
                      Setujui
                    </button>
                    <button
                      onClick={() => handleReject(res.id)}
                      className="rounded-xl px-4 py-1.5 font-semibold"
                      style={{ fontSize: 12.5, border: '1.5px solid #e2e8f0', color: '#ef4444', background: '#fff' }}
                    >
                      Tolak
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p style={{ fontSize: 12.5, color: '#94a3b8', marginTop: 16 }}>
          Menampilkan {state.reservations.length} dari {state.reservations.length} permintaan
        </p>
      </div>
    </div>
  );
}
