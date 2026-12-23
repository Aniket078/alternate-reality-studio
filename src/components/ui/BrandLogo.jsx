import { useId } from 'react';

export function BrandLogo({ collapsed = false, className = '' }) {
  const uid = useId();
  const gradientId = `ars-prism-${uid}`;
  const glowId = `ars-glow-${uid}`;

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#090B10] ring-1 ring-white/10 shadow-[0_0_24px_-8px_rgba(167,139,250,0.65)] transition-transform duration-300 group-hover:scale-105">
        <svg
          width="24"
          height="24"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradientId} x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="55%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
            <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="14" cy="14" r="11" fill={`url(#${glowId})`} />
          <rect
            x="4.5"
            y="6.5"
            width="14.5"
            height="14.5"
            rx="4"
            stroke={`url(#${gradientId})`}
            strokeWidth="1.75"
            strokeOpacity="0.95"
          />
          <rect
            x="9.5"
            y="3.5"
            width="14"
            height="14"
            rx="4"
            stroke="#38BDF8"
            strokeWidth="1.4"
            strokeOpacity="0.55"
            strokeDasharray="2.5 2.5"
          />
          <path
            d="M11.75 11.1L16.35 13.75L11.75 16.4V11.1Z"
            fill="#F5F5F7"
          />
        </svg>
      </div>

      {!collapsed && (
        <div className="flex min-w-0 flex-col leading-none">
          <span className="truncate font-display text-[15px] font-semibold tracking-tight text-studio-text">
            Alternate Reality
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-studio-accent">
            <span className="inline-block h-1 w-1 rounded-full bg-studio-secondary" />
            Studio
          </span>
        </div>
      )}
    </div>
  );
}
