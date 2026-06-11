'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserCog, MoveRight } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import Badge from '@/components/ui/Badge';

export default function HelpdeskPage() {
  const { state, dispatch } = useAppContext();
  const router = useRouter();

  const getTechnicianByLocation = (location?: string) => {
    if (!location) return 'Teknisi Umum';
    if (location.includes('Lab Komputer') || location.includes('Server')) return 'Pak Budi (IT)';
    if (location.includes('Ruang Kuliah') || location.includes('Gedung')) return 'Pak Joko (Fasilitas)';
    if (location.includes('Kantin') || location.includes('Taman')) return 'Pak Ujang (Lingkungan)';
    if (location.includes('Parkir')) return 'Pak Slamet (Keamanan)';
    return 'Teknisi Umum';
  };

  const handleAssign = (id: string, location?: string) => {
    const technician = getTechnicianByLocation(location);
    dispatch({ type: 'ASSIGN_TICKET', payload: { id, technician: `${technician} (Auto)` } });
  };

  const handleResolve = (id: string) => {
    dispatch({ type: 'RESOLVE_TICKET', payload: id });
  };

  const getStatusVariant = (status: string) => {
    if (status === 'Terbuka') return 'danger';
    if (status === 'Diproses') return 'warning';
    return 'success';
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="font-bold" style={{ fontSize: 24, color: '#1a1d2e' }}>
          Helpdesk Pemeliharaan
        </h1>
        <p style={{ fontSize: 13.5, color: '#94a3b8', marginTop: 2 }}>
          Penugasan teknisi dan eskalasi SLA.
        </p>
      </div>

      {/* Table Card */}
      <div
        className="rounded-2xl p-6"
        style={{ background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a1d2e' }}>Semua Tiket</h2>
          <button
            onClick={() => router.push('/helpdesk/buat')}
            className="flex items-center gap-1.5 rounded-xl px-4 py-2 font-semibold text-white"
            style={{
              background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
              fontSize: 13,
              boxShadow: '0 2px 8px rgba(79,70,229,0.25)',
            }}
          >
            + Buat Tiket
          </button>
        </div>

        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
              {['TIKET', 'PELAPOR', 'KENDALA', 'STATUS / TEKNISI', 'TINDAKAN'].map((h) => (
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
            {state.tickets.map((ticket) => (
              <tr key={ticket.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                <td className="py-4" style={{ fontSize: 13, fontWeight: 700, color: '#4f46e5' }}>
                  {ticket.ticketId}
                </td>
                <td className="py-4" style={{ fontSize: 13.5, color: '#475569' }}>
                  {ticket.reporter}
                </td>
                <td className="py-4" style={{ fontSize: 13.5, color: '#475569' }}>
                  {ticket.problem}
                </td>
                <td className="py-4">
                  <div className="flex flex-col gap-1">
                    <Badge text={ticket.status} variant={getStatusVariant(ticket.status)} />
                    <span style={{ fontSize: 11.5, color: '#94a3b8' }}>
                      {ticket.technician ? `Teknisi: ${ticket.technician}` : 'Belum ada teknisi'}
                    </span>
                  </div>
                </td>
                <td className="py-4">
                  {ticket.status === 'Terbuka' ? (
                    <button
                      onClick={() => handleAssign(ticket.id, ticket.location)}
                      className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-semibold text-white"
                      style={{
                        fontSize: 12,
                        background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
                      }}
                    >
                      <UserCog size={13} />
                      Assign Teknisi
                    </button>
                  ) : (
                    <button
                      onClick={() => ticket.status === 'Diproses' ? handleResolve(ticket.id) : undefined}
                      className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium"
                      style={{ fontSize: 12, border: '1.5px solid #e2e8f0', color: '#475569', background: '#fff' }}
                    >
                      <MoveRight size={13} />
                      {ticket.status === 'Diproses' ? 'Selesaikan Tiket' : 'Detail Selesai'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
