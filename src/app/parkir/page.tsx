'use client';

import { ShieldCheck, ShieldX, Car, Bike } from 'lucide-react';
import ProgressBar from '@/components/ui/ProgressBar';
import { mockParkingZones, mockRFIDLogs } from '@/lib/mockData';

export default function ParkirPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="font-bold" style={{ fontSize: 24, color: '#1a1d2e' }}>
          Parkir &amp; Kontrol Akses
        </h1>
        <p style={{ fontSize: 13.5, color: '#94a3b8', marginTop: 2 }}>
          Monitoring kapasitas parkir dan log RFID akses gedung secara real-time.
        </p>
      </div>

      <div className="flex gap-4">
        {/* Parking Capacity */}
        <div
          className="flex flex-col gap-5 rounded-2xl p-6"
          style={{ flex: '1 1 0', background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        >
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a1d2e' }}>
            Utilisasi Kapasitas Parkir
          </h2>

          {/* Quick Stats */}
          <div className="flex gap-3">
            <div
              className="flex items-center gap-3 rounded-xl p-3 flex-1"
              style={{ background: '#fff7ed', border: '1px solid #fed7aa' }}
            >
              <Car size={20} style={{ color: '#ea580c' }} />
              <div>
                <p style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>Zona Mobil</p>
                <p style={{ fontSize: 16, fontWeight: 700, color: '#ea580c' }}>95%</p>
              </div>
            </div>
            <div
              className="flex items-center gap-3 rounded-xl p-3 flex-1"
              style={{ background: '#eef2ff', border: '1px solid #c7d2fe' }}
            >
              <Bike size={20} style={{ color: '#6366f1' }} />
              <div>
                <p style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>Zona Motor</p>
                <p style={{ fontSize: 16, fontWeight: 700, color: '#6366f1' }}>60%</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            {mockParkingZones.map((zone) => (
              <div key={zone.id} className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span style={{ fontSize: 13, color: '#475569', fontWeight: 500 }}>{zone.name}</span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: zone.percentage >= 90 ? '#dc2626' : zone.percentage >= 70 ? '#d97706' : '#16a34a',
                    }}
                  >
                    {zone.percentage}%
                    {zone.percentage >= 90 && ' ⚠ Hampir Penuh'}
                  </span>
                </div>
                <div className="rounded-full overflow-hidden" style={{ height: 10, background: '#f1f5f9' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${zone.percentage}%`,
                      background: zone.color,
                      transition: 'width 0.8s ease',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RFID Log */}
        <div
          className="flex flex-col gap-4 rounded-2xl p-6"
          style={{ width: 320, flexShrink: 0, background: '#fff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center justify-between">
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a1d2e' }}>Log RFID Akses Lab</h2>
            <span
              className="flex items-center gap-1 rounded-full px-2.5 py-1"
              style={{ fontSize: 11, fontWeight: 600, color: '#16a34a', background: '#dcfce7' }}
            >
              <span className="rounded-full" style={{ width: 6, height: 6, background: '#16a34a', display: 'inline-block' }} />
              Live
            </span>
          </div>

          <ul className="flex flex-col gap-2">
            {mockRFIDLogs.map((log) => (
              <li
                key={log.id}
                className="flex items-center gap-3 rounded-xl px-3 py-3"
                style={{
                  background: log.type === 'success' ? '#f0fdf4' : '#fff5f5',
                  border: `1px solid ${log.type === 'success' ? '#bbf7d0' : '#fecaca'}`,
                }}
              >
                <div
                  className="flex items-center justify-center rounded-full flex-shrink-0"
                  style={{
                    width: 32,
                    height: 32,
                    background: log.type === 'success' ? '#dcfce7' : '#fee2e2',
                  }}
                >
                  {log.type === 'success' ? (
                    <ShieldCheck size={16} style={{ color: '#16a34a' }} />
                  ) : (
                    <ShieldX size={16} style={{ color: '#dc2626' }} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p style={{ fontSize: 12.5, fontWeight: 600, color: '#1a1d2e', lineHeight: 1.3 }}>
                    {log.name}
                  </p>
                  <p style={{ fontSize: 11.5, color: '#64748b' }}>
                    {log.action} — {log.location}
                  </p>
                </div>
                <span style={{ fontSize: 11, color: '#94a3b8', flexShrink: 0 }}>{log.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
