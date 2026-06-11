interface BadgeProps {
  text: string;
  variant: 'success' | 'danger' | 'warning' | 'info' | 'default';
}

const variantStyles = {
  success: { background: '#dcfce7', color: '#16a34a' },
  danger: { background: '#fee2e2', color: '#dc2626' },
  warning: { background: '#fef9c3', color: '#ca8a04' },
  info: { background: '#dbeafe', color: '#2563eb' },
  default: { background: '#f1f5f9', color: '#475569' },
};

export default function Badge({ text, variant }: BadgeProps) {
  const style = variantStyles[variant];
  return (
    <span
      className="inline-flex items-center w-fit rounded-full px-2.5 py-0.5 font-semibold"
      style={{ fontSize: 11.5, ...style }}
    >
      {text}
    </span>
  );
}
