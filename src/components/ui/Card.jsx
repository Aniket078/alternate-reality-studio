export function Card({ children, className = '', hoverable = false, ...props }) {
  return (
    <div
      className={`rounded-2xl border border-white/[0.06] bg-studio-card shadow-card-subtle transition-all duration-200 ${
        hoverable
          ? 'hover:border-studio-accent/30 hover:bg-studio-card-hover hover:-translate-y-0.5'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
