import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-studio-accent text-[#090B10] font-semibold shadow-accent-glow hover:bg-[#B7A1FC] hover:shadow-accent-glow-lg hover:-translate-y-0.5 active:translate-y-0 focus-visible:ring-studio-accent',
  secondary:
    'bg-white/[0.04] text-studio-text border border-white/[0.1] hover:bg-white/[0.08] hover:border-studio-secondary/40 hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-transparent text-studio-muted hover:text-studio-text hover:bg-white/[0.05]',
  subtle:
    'bg-studio-card text-studio-text border border-white/[0.08] hover:border-studio-accent/40 hover:bg-studio-card-hover',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-xs gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-sm gap-2.5 rounded-xl',
};

export function Button({
  children,
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconRight: IconRight,
  disabled = false,
  type = 'button',
  ...props
}) {
  const baseClasses =
    'group inline-flex items-center justify-center whitespace-nowrap font-medium transition-all duration-200 ease-out cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none';
  const combined = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  const content = (
    <>
      {Icon && (
        <Icon
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-105"
          strokeWidth={variant === 'primary' ? 2.25 : 1.9}
        />
      )}
      <span>{children}</span>
      {IconRight && (
        <IconRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={1.9}
        />
      )}
    </>
  );

  if (to && !disabled) {
    return (
      <Link to={to} className={combined} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={combined} {...props}>
      {content}
    </button>
  );
}
