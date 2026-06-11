import { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  iconBg: string;
  label: string;
  value: string | number;
  sub?: string;
  badge?: { text: string; color: string; bg: string };
}

export default function StatCard({ icon, iconBg, label, value, sub, badge }: StatCardProps) {
  return (
    <div
      className="rounded-2xl p-5 flex items-start gap-4 flex-1"
      style={{ background: '#ffffff', border: '1px solid #e8ecf4', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
    >
      <div
        className="flex items-center justify-center rounded-xl flex-shrink-0"
        style={{ width: 46, height: 46, background: iconBg }}
      >
        {icon}
      </div>
      <div>
        <p style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>{label}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <p style={{ fontSize: 26, fontWeight: 700, color: '#1a1d2e', lineHeight: 1.1 }}>{value}</p>
          {badge && (
            <span
              className="flex items-center gap-0.5 rounded-full px-2 py-0.5"
              style={{ fontSize: 11, fontWeight: 600, color: badge.color, background: badge.bg }}
            >
              {badge.text}
            </span>
          )}
        </div>
        {sub && <p style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 2 }}>{sub}</p>}
      </div>
    </div>
  );
}
