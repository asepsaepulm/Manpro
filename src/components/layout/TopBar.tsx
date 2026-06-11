'use client';

import { Search, Bell, Settings } from 'lucide-react';

export default function TopBar() {
  return (
    <header
      className="flex items-center justify-between px-7 py-3.5"
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #e8ecf4',
        position: 'sticky',
        top: 0,
        zIndex: 40,
      }}
    >
      {/* Search */}
      <div className="relative flex items-center" style={{ width: 340 }}>
        <Search
          size={16}
          className="absolute left-3.5"
          style={{ color: '#94a3b8' }}
        />
        <input
          type="text"
          placeholder="Cari ruang, aset, tiket..."
          className="w-full rounded-full pl-10 pr-4 py-2 text-sm outline-none"
          style={{
            background: '#f1f5f9',
            border: '1.5px solid #e2e8f0',
            fontSize: 13,
            color: '#475569',
          }}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          className="relative flex items-center justify-center rounded-full"
          style={{ width: 36, height: 36, background: '#f8fafc', border: '1.5px solid #e2e8f0' }}
        >
          <Bell size={16} style={{ color: '#64748b' }} />
          <span
            className="absolute top-1 right-1 rounded-full"
            style={{ width: 7, height: 7, background: '#ef4444' }}
          />
        </button>
        <button
          className="flex items-center justify-center rounded-full"
          style={{ width: 36, height: 36, background: '#f8fafc', border: '1.5px solid #e2e8f0' }}
        >
          <Settings size={16} style={{ color: '#64748b' }} />
        </button>
      </div>
    </header>
  );
}
