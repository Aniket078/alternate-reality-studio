import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  Film,
  Languages,
  Palette,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { StatusBadge } from '../ui/StatusBadge';

function formatCreatedDate(isoString) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(isoString));
  } catch {
    return 'Just now';
  }
}

export function ProjectCard({ project, viewMode = 'grid' }) {
  if (viewMode === 'list') {
    return (
      <Link to={`/projects/${project.id}`} className="group block focus-visible:rounded-2xl">
        <Card hoverable className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-5">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#090B10]">
              <Film className="h-[18px] w-[18px] text-studio-accent" strokeWidth={1.75} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate font-display text-[15px] font-semibold text-studio-text transition-colors group-hover:text-white">
                  {project.title}
                </h3>
                <StatusBadge tone="accent">{project.status}</StatusBadge>
              </div>
              <p className="mt-0.5 truncate text-xs text-studio-muted">
                {project.idea}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-studio-muted">
            <span className="font-mono text-[11px] text-studio-text/85">
              {project.aspectRatio}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-studio-secondary" />
              {project.durationLabel}
            </span>
            <span className="hidden items-center gap-1 sm:inline-flex">
              <Languages className="h-3.5 w-3.5 text-studio-accent" />
              {project.language}
            </span>
            <span className="hidden md:inline">{formatCreatedDate(project.createdAt)}</span>
            <ArrowUpRight className="h-4 w-4 text-studio-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-studio-accent" />
          </div>
        </Card>
      </Link>
    );
  }

  return (
    <Link to={`/projects/${project.id}`} className="group block h-full focus-visible:rounded-2xl">
      <Card hoverable className="flex h-full flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <StatusBadge tone="accent" dot>
                {project.status}
              </StatusBadge>
              <span className="rounded-md border border-white/[0.08] bg-[#090B10]/70 px-2 py-0.5 font-mono text-[10px] text-studio-muted">
                {project.aspectRatio}
              </span>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-studio-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-studio-accent" />
          </div>

          <h3 className="mt-4 line-clamp-1 font-display text-base font-semibold text-studio-text transition-colors group-hover:text-white">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-studio-muted">
            {project.idea}
          </p>
        </div>

        <div className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-[11px] text-studio-muted">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-studio-secondary" />
              {project.durationLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Languages className="h-3.5 w-3.5 text-studio-accent" />
              {project.language}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
              <Palette className="h-3.5 w-3.5 shrink-0 text-studio-muted" />
              <span className="truncate">{project.visualStyle}</span>
            </span>
            <span className="shrink-0">{formatCreatedDate(project.createdAt)}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
