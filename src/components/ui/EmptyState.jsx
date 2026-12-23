export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  secondaryAction,
  className = '',
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-dashed border-white/[0.12] bg-studio-card/70 px-6 py-14 text-center sm:px-10 sm:py-16 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(45% 55% at 50% 35%, rgba(167, 139, 250, 0.1) 0%, rgba(56, 189, 248, 0.04) 45%, rgba(9, 11, 16, 0) 75%)',
        }}
      />

      <div className="relative mx-auto flex max-w-md flex-col items-center">
        {Icon && (
          <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.09] bg-[#090B10]/80 shadow-[0_0_40px_-10px_rgba(167,139,250,0.45)]">
            <Icon className="h-7 w-7 text-studio-accent" strokeWidth={1.65} />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-studio-card bg-studio-secondary" />
          </div>
        )}

        <h3 className="font-display text-lg font-semibold tracking-tight text-studio-text sm:text-xl">
          {title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-studio-muted">
          {description}
        </p>

        {(action || secondaryAction) && (
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {action}
            {secondaryAction}
          </div>
        )}
      </div>
    </div>
  );
}
