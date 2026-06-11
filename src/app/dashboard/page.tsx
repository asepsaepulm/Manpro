'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  Monitor,
  AlertTriangle,
  Activity,
  ChevronRight,
  Wifi,
  UserCheck,
  Key,
  ShieldX,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import StatCard from '@/components/ui/StatCard';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge from '@/components/ui/Badge';
import { mockRFIDLogs } from '@/lib/mockData';

const ROOM_TYPES = ['Ruang Kuliah', 'Lab Komputer', 'Auditorium', 'Ruang Rapat', 'Ruang Dosen'];

export default function DashboardPage() {
  const { state } = useAppContext();
  const router = useRouter();
  const [selectedRoom, setSelectedRoom] = useState('Ruang Kuliah');
  const [checkResult, setCheckResult] = useState<string | null>(null);

  const pendingTickets = state.tickets.filter((t) => t.status === 'Terbuka').length;

  const handleCekKetersediaan = () => {
    setCheckResult(`${selectedRoom} tersedia untuk pemesanan hari ini.`);
  };

  const rfidIcon = (type: 'success' | 'denied') => {
    if (type === 'denied') return <ShieldX size={16} style={{ color: '#ef4444' }} />;
    return <UserCheck size={16} style={{ color: '#10b981' }} />;
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="font-bold" style={{ fontSize: 24, color: '#1a1d2e' }}>
          Dasbor Fasilitas Terpadu
        </h1>
        <p style={{ fontSize: 13.5, color: '#94a3b8', marginTop: 2 }}>
          Ringkasan real-time operasional kampus Universitas Nusantara Raya
        </p>
      </div>

      {/* Stat Cards */}
      <div className="flex gap-4">
        <StatCard
          iconBg="#dbeafe"
          icon={<Monitor size={22} style={{ color: '#2563eb' }} />}
          label="Utilisasi Ruang (Live)"
          value="78%"
          sub="156 / 200 Ruang Terpakai"
          badge={{ text: '▲ +5%', color: '#16a34a', bg: '#dcfce7' }}
        />
        <StatCard
          iconBg="#ede9fe"
          icon={<Monitor size={22} style={{ color: '#7c3aed' }} />}
          label="Total Aset Aktif"
          value={state.assets.length + 5237}
          sub="84% dalam kondisi baik"
          badge={{ text: '—', color: '#64748b', bg: '#f1f5f9' }}
        />
        <StatCard
          iconBg="#fef9c3"
          icon={<AlertTriangle size={22} style={{ color: '#ca8a04' }} />}
          label="Tiket Tertunda"
          value={pendingTickets}
          sub="3 Kritis (Melebihi SLA)"
          badge={{ text: '▼ -2', color: '#dc2626', bg: '#fee2e2' }}
        />
      </div>

      {/* Middle Row */}
      <div className="flex gap-4">
        {/* Left: Building Occupancy */}
        <div
          className="flex flex-col gap-5 rounded-2xl p-6"
          style={{ flex: '1 1 0', background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center justify-between">
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a1d2e' }}>
              Status Hunian Gedung <span style={{ color: '#94a3b8', fontWeight: 400 }}>(IoT Sensor)</span>
            </h2>
            <Link
              href="/reservasi"
              className="rounded-lg px-3 py-1.5 text-xs font-medium"
              style={{ background: '#f1f5f9', color: '#475569', textDecoration: 'none', border: '1px solid #e2e8f0' }}
            >
              Lihat Detail Ruang
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            <ProgressBar label="Gedung A" percentage={85} color="#06b6d4" />
            <ProgressBar label="Gedung B" percentage={60} color="#8b5cf6" />
            <ProgressBar label="Gedung C" percentage={45} color="#10b981" />
          </div>
        </div>

        {/* Right: Quick Booking */}
        <div
          className="flex flex-col gap-4 rounded-2xl p-6"
          style={{
            width: 260,
            flexShrink: 0,
            background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
            boxShadow: '0 4px 16px rgba(79,70,229,0.3)',
          }}
        >
          <div>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Pemesanan Ruang Cepat</h3>
            <p style={{ fontSize: 12, color: '#c7d2fe', marginTop: 2 }}>
              Cek ketersediaan dan booking ruang langsung.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <label style={{ fontSize: 12, color: '#c7d2fe', fontWeight: 500 }}>Tipe Ruang</label>
            <select
              value={selectedRoom}
              onChange={(e) => { setSelectedRoom(e.target.value); setCheckResult(null); }}
              className="w-full rounded-xl px-3 py-2.5 text-sm outline-none"
              style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)', fontSize: 13 }}
            >
              {ROOM_TYPES.map((t) => (
                <option key={t} value={t} style={{ color: '#1a1d2e', background: '#fff' }}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleCekKetersediaan}
            className="w-full rounded-xl py-2.5 font-semibold"
            style={{ background: '#fff', color: '#4f46e5', fontSize: 13 }}
          >
            Cek Ketersediaan
          </button>
          {checkResult && (
            <p style={{ fontSize: 12, color: '#a5f3fc', textAlign: 'center' }}>{checkResult}</p>
          )}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex gap-4">
        {/* Maintenance Tickets Table */}
        <div
          className="flex flex-col gap-4 rounded-2xl p-6"
          style={{ flex: '1 1 0', background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center justify-between">
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a1d2e' }}>Tiket Pemeliharaan Terbaru</h2>
            <button
              onClick={() => router.push('/helpdesk/buat')}
              className="flex items-center gap-1.5 rounded-xl px-4 py-2 font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)', fontSize: 13 }}
            >
              + Buat Tiket
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                {['ID TIKET', 'LOKASI', 'MASALAH', 'STATUS', 'AKSI'].map((h) => (
                  <th
                    key={h}
                    className="pb-2 text-left"
                    style={{ fontSize: 11, fontWeight: 600, color: '#94a3b8', letterSpacing: '0.05em' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {state.tickets.slice(0, 3).map((ticket) => (
                <tr key={ticket.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                  <td className="py-3" style={{ fontSize: 13, fontWeight: 600, color: '#4f46e5' }}>
                    {ticket.ticketId}
                  </td>
                  <td className="py-3" style={{ fontSize: 13, color: '#475569' }}>
                    {ticket.location || 'N/A'}
                  </td>
                  <td className="py-3" style={{ fontSize: 13, color: '#475569' }}>
                    {ticket.problem}
                  </td>
                  <td className="py-3">
                    <Badge
                      text={ticket.status}
                      variant={
                        ticket.status === 'Terbuka'
                          ? 'danger'
                          : ticket.status === 'Diproses'
                          ? 'warning'
                          : 'success'
                      }
                    />
                  </td>
                  <td className="py-3">
                    <Link
                      href="/helpdesk"
                      className="rounded-lg px-3 py-1.5 font-medium"
                      style={{ fontSize: 12, background: '#f1f5f9', color: '#475569', textDecoration: 'none', border: '1px solid #e2e8f0' }}
                    >
                      Detail
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* RFID Log */}
        <div
          className="flex flex-col gap-4 rounded-2xl p-6"
          style={{ width: 260, flexShrink: 0, background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center justify-between">
            <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1d2e' }}>Log Akses (RFID)</h2>
            <button
              className="rounded-lg px-2.5 py-1 font-medium"
              style={{ fontSize: 11.5, background: '#f1f5f9', color: '#64748b', border: '1px solid #e2e8f0' }}
            >
              Lihat Semua
            </button>
          </div>
          <ul className="flex flex-col gap-3">
            {mockRFIDLogs.map((log) => (
              <li key={log.id} className="flex items-start gap-3">
                <div
                  className="flex items-center justify-center rounded-full flex-shrink-0 mt-0.5"
                  style={{
                    width: 30,
                    height: 30,
                    background: log.type === 'success' ? '#dcfce7' : '#fee2e2',
                  }}
                >
                  {rfidIcon(log.type)}
                </div>
                <div>
                  <p style={{ fontSize: 12.5, fontWeight: 500, color: '#1a1d2e', lineHeight: 1.3 }}>
                    {log.name} <span style={{ color: '#64748b', fontWeight: 400 }}>{log.action}</span>{' '}
                    {log.location}.
                  </p>
                  <p style={{ fontSize: 11, color: '#94a3b8', marginTop: 1 }}>{log.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
