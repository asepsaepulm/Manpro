'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  CalendarDays,
  Package,
  Ticket,
  ParkingCircle,
  UtensilsCrossed,
  Building2,
  UserCircle2,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dasbor', icon: LayoutDashboard },
  { href: '/reservasi', label: 'Reservasi Ruang', icon: CalendarDays },
  { href: '/aset', label: 'Manajemen Aset', icon: Package },
  { href: '/helpdesk', label: 'Tiket Bantuan', icon: Ticket },
  { href: '/parkir', label: 'Parkir & Akses', icon: ParkingCircle },
  { href: '/kantin', label: 'Kantin & Tenant', icon: UtensilsCrossed },
];

export default function Sidebar() {
  const pathname = usePathname();

  const activeHref = useMemo(
    () => navItems.find(({ href }) => pathname === href || pathname.startsWith(href + '/'))?.href,
    [pathname]
  );

  return (
    <aside
      className="fixed top-0 left-0 h-full flex flex-col"
      style={{
        width: '220px',
        background: '#ffffff',
        borderRight: '1px solid #e8ecf4',
        zIndex: 50,
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: '1px solid #e8ecf4' }}>
        <div
          className="flex items-center justify-center rounded-xl"
          style={{ width: 38, height: 38, background: 'linear-gradient(135deg, #6366f1 0%, #818cf8 100%)' }}
        >
          <Building2 size={20} color="white" />
        </div>
        <div>
          <p className="font-bold leading-tight" style={{ fontSize: 14, color: '#1a1d2e' }}>
            UNR Area 6
          </p>
          <p style={{ fontSize: 10, color: '#94a3b8', fontWeight: 500 }}>Manajemen Kampus</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="flex flex-col gap-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = href === activeHref;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium"
                  style={{
                    fontSize: 13,
                    color: isActive ? '#4f46e5' : '#64748b',
                    background: isActive ? '#eef2ff' : 'transparent',
                    textDecoration: 'none',
                  }}
                >
                  <Icon
                    size={17}
                    style={{ color: isActive ? '#4f46e5' : '#94a3b8', flexShrink: 0 }}
                  />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Admin Profile */}
      <div className="px-3 py-4" style={{ borderTop: '1px solid #e8ecf4' }}>
        <div className="flex items-center gap-3 px-2">
          <div
            className="flex items-center justify-center rounded-full flex-shrink-0"
            style={{ width: 34, height: 34, background: '#eef2ff' }}
          >
            <UserCircle2 size={20} style={{ color: '#6366f1' }} />
          </div>
          <div className="min-w-0">
            <p className="font-semibold truncate" style={{ fontSize: 12.5, color: '#1a1d2e' }}>
              Admin
            </p>
            <p className="truncate" style={{ fontSize: 11, color: '#94a3b8' }}>
              Fakultas Teknik
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
