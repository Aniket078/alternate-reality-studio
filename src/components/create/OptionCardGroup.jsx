import { Check } from 'lucide-react';

export function OptionCardGroup({
  label,
  icon: LabelIcon,
  options,
  value,
  onChange,
  columnsClass = 'grid-cols-1 sm:grid-cols-2',
  tone = 'accent',
  compact = false,
}) {
  const activeBorder =
    tone === 'secondary'
      ? 'border-studio-secondary/60 bg-studio-secondary/[0.11] shadow-[0_0_24px_-12px_rgba(56,189,248,0.55)]'
      : 'border-studio-accent/60 bg-studio-accent/[0.12] shadow-[0_0_24px_-12px_rgba(167,139,250,0.55)]';
  const activeIconWrap =
    tone === 'secondary'
      ? 'bg-studio-secondary/15 text-studio-secondary ring-studio-secondary/30'
      : 'bg-studio-accent/15 text-studio-accent ring-studio-accent/30';
  const activeCheck =
    tone === 'secondary'
      ? 'bg-studio-secondary text-[#090B10]'
      : 'bg-studio-accent text-[#090B10]';

  return (
    <fieldset>
      <legend className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-studio-muted">
        {LabelIcon && (
          <LabelIcon
            className={`h-3.5 w-3.5 ${
              tone === 'secondary' ? 'text-studio-secondary' : 'text-studio-accent'
            }`}
          />
        )}
        <span>{label}</span>
      </legend>

      <div
        role="radiogroup"
        aria-label={label}
        className={`grid gap-2.5 ${columnsClass}`}
      >
        {options.map((option) => {
          const isSelected = option.id === value;
          const OptionIcon = option.icon;

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(option.id)}
              className={`group relative flex w-full items-start gap-3 rounded-xl border text-left transition-all duration-200 hover:-translate-y-0.5 ${
                compact ? 'px-3.5 py-3' : 'p-4'
              } ${
                isSelected
                  ? activeBorder
                  : 'border-white/[0.08] bg-[#090B10]/65 hover:border-white/[0.18] hover:bg-[#090B10]/90'
              }`}
            >
              {OptionIcon && (
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-1 transition-colors ${
                    isSelected
                      ? activeIconWrap
                      : 'bg-white/[0.04] text-studio-muted ring-white/[0.08] group-hover:text-studio-text'
                  }`}
                >
                  <OptionIcon className="h-4 w-4" strokeWidth={1.85} />
                </div>
              )}

              <div className="min-w-0 flex-1 pr-5">
                <span
                  className={`block text-[13.5px] font-medium leading-snug ${
                    isSelected ? 'text-studio-text' : 'text-studio-text/90'
                  }`}
                >
                  {option.label}
                </span>
                {option.description && (
                  <span className="mt-0.5 block text-[11.5px] leading-relaxed text-studio-muted">
                    {option.description}
                  </span>
                )}
              </div>

              <span
                aria-hidden="true"
                className={`absolute right-3 top-3 flex h-[18px] w-[18px] items-center justify-center rounded-full transition-all duration-200 ${
                  isSelected
                    ? activeCheck
                    : 'border border-white/[0.14] bg-transparent'
                }`}
              >
                {isSelected && <Check className="h-3 w-3" strokeWidth={2.75} />}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
