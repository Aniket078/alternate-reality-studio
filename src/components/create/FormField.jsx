import { AlertCircle } from 'lucide-react';

export function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  children,
  className = '',
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="text-sm font-medium text-studio-text"
        >
          {label}
          {required && (
            <span className="ml-1 text-studio-accent" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {hint && (
          <span className="text-[11px] text-studio-muted">{hint}</span>
        )}
      </div>

      {children}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
