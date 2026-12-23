const TONE_MAP = {
  accent: 'border-studio-accent/25 bg-studio-accent/10 text-studio-accent',
  secondary: 'border-studio-secondary/25 bg-studio-secondary/10 text-studio-secondary',
  neutral: 'border-white/[0.08] bg-white/[0.04] text-studio-muted',
};

export function StatusBadge({ children, tone = 'neutral', dot = false, className = '' }) {
  const dotColor =
    tone === 'accent'
      ? 'bg-studio-accent'
      : tone === 'secondary'
        ? 'bg-studio-secondary'
        : 'bg-studio-muted';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-wide ${
        TONE_MAP[tone] || TONE_MAP.neutral
      } ${className}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />}
      {children}
    </span>
  );
}
