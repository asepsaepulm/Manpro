interface ProgressBarProps {
  label: string;
  percentage: number;
  color?: string;
}

export default function ProgressBar({ label, percentage, color = '#6366f1' }: ProgressBarProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span style={{ fontSize: 13, color: '#475569', fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: 13, color: '#1a1d2e', fontWeight: 700 }}>{percentage}%</span>
      </div>
      <div
        className="rounded-full overflow-hidden"
        style={{ height: 9, background: '#f1f5f9' }}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${percentage}%`,
            background: color,
            transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
      </div>
    </div>
  );
}
