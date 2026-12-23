import {
  Clock,
  Film,
  Languages,
  Monitor,
  Palette,
  Ratio,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { StatusBadge } from '../ui/StatusBadge';

export function StorySummaryPanel({
  title,
  idea,
  format,
  duration,
  visualStyle,
  language,
}) {
  const isVertical = format.aspectRatio === '9:16';

  return (
    <Card className="p-5 sm:p-6 xl:sticky xl:top-[92px]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Monitor className="h-4 w-4 text-studio-accent" />
          <h3 className="font-display text-sm font-semibold text-studio-text">
            Project Blueprint
          </h3>
        </div>
        <StatusBadge tone="neutral" dot>
          Draft
        </StatusBadge>
      </div>

      {/* Framing wireframe only — not fake video output */}
      <div className="mt-4 flex min-h-[240px] items-center justify-center rounded-2xl border border-white/[0.07] bg-[#090B10]/90 p-5">
        <div
          className={`relative flex flex-col items-center justify-center rounded-xl border border-dashed border-white/[0.14] bg-studio-card/45 px-5 py-7 text-center transition-all duration-300 ${
            isVertical
              ? 'aspect-[9/16] w-full max-w-[175px]'
              : 'aspect-video w-full'
          }`}
        >
          <span className="absolute left-2.5 top-2.5 h-3 w-3 border-l-2 border-t-2 border-studio-accent/55" />
          <span className="absolute right-2.5 top-2.5 h-3 w-3 border-r-2 border-t-2 border-studio-accent/55" />
          <span className="absolute bottom-2.5 left-2.5 h-3 w-3 border-b-2 border-l-2 border-studio-secondary/55" />
          <span className="absolute bottom-2.5 right-2.5 h-3 w-3 border-b-2 border-r-2 border-studio-secondary/55" />

          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-[#090B10]">
            <Film className="h-4 w-4 text-studio-accent" strokeWidth={1.75} />
          </div>
          <p className="mt-3 line-clamp-2 text-xs font-medium text-studio-text">
            {title.trim() || 'Untitled Project'}
          </p>
          <span className="mt-1 font-mono text-[10px] tracking-wider text-studio-muted">
            {format.aspectRatio} · {duration.shortLabel}
          </span>
        </div>
      </div>

      <dl className="mt-5 divide-y divide-white/[0.06] text-xs">
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="flex items-center gap-2 text-studio-muted">
            <Ratio className="h-3.5 w-3.5 text-studio-accent" />
            Format
          </dt>
          <dd className="text-right font-medium text-studio-text">
            {format.label}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="flex items-center gap-2 text-studio-muted">
            <Clock className="h-3.5 w-3.5 text-studio-secondary" />
            Duration
          </dt>
          <dd className="text-right font-medium text-studio-text">
            {duration.label}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="flex items-center gap-2 text-studio-muted">
            <Palette className="h-3.5 w-3.5 text-studio-accent" />
            Visual Style
          </dt>
          <dd className="text-right font-medium text-studio-text">
            {visualStyle}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="flex items-center gap-2 text-studio-muted">
            <Languages className="h-3.5 w-3.5 text-studio-secondary" />
            Language
          </dt>
          <dd className="text-right font-medium text-studio-text">
            {language}
          </dd>
        </div>
      </dl>

      <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#090B10]/55 p-3.5">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-studio-muted/80">
          Story Concept
        </p>
        <p className="mt-1.5 line-clamp-4 text-xs leading-relaxed text-studio-muted">
          {idea.trim() || 'Start describing your story idea to preview your project brief here.'}
        </p>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-studio-muted/80">
        Creating this project saves your brief in frontend state only. AI video generation is not connected yet.
      </p>
    </Card>
  );
}
