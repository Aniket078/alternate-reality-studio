import { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clapperboard,
  Clock,
  Film,
  Info,
  Languages,
  Palette,
  Plus,
  Ratio,
  X,
} from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { StatusBadge } from '../components/ui/StatusBadge';

function formatTimestamp(isoString) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(isoString));
  } catch {
    return 'Just created';
  }
}

export function ProjectDetailsPage() {
  const { projectId } = useParams();
  const location = useLocation();
  const { getProjectById } = useProjects();

  const [bannerVisible, setBannerVisible] = useState(
    Boolean(location.state?.justCreated)
  );

  const project = getProjectById(projectId);

  if (!project) {
    return (
      <div className="space-y-6 animate-fade-up">
        <Button
          to="/"
          variant="ghost"
          size="sm"
          icon={ArrowLeft}
          className="-ml-2"
        >
          Back to Dashboard
        </Button>

        <EmptyState
          icon={Clapperboard}
          title="Project not found"
          description="This project could not be found in your current frontend workspace state."
          action={
            <Button to="/create" variant="primary" size="md" icon={Plus}>
              Create New Video
            </Button>
          }
          secondaryAction={
            <Button to="/projects" variant="secondary" size="md">
              View My Projects
            </Button>
          }
        />
      </div>
    );
  }

  const isVertical = project.aspectRatio === '9:16';

  const specs = [
    {
      label: 'Video Format',
      value: project.formatLabel,
      icon: Ratio,
      iconClass: 'text-studio-accent bg-studio-accent/10',
    },
    {
      label: 'Duration',
      value: project.durationLabel,
      icon: Clock,
      iconClass: 'text-studio-secondary bg-studio-secondary/10',
    },
    {
      label: 'Visual Style',
      value: project.visualStyle,
      icon: Palette,
      iconClass: 'text-studio-accent bg-studio-accent/10',
    },
    {
      label: 'Language',
      value: project.language,
      icon: Languages,
      iconClass: 'text-studio-secondary bg-studio-secondary/10',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            to="/"
            variant="ghost"
            size="sm"
            icon={ArrowLeft}
            className="-ml-2"
          >
            Back to Dashboard
          </Button>
          <span className="text-studio-muted/40" aria-hidden="true">
            /
          </span>
          <Button to="/projects" variant="ghost" size="sm">
            My Projects
          </Button>
        </div>

        <Button to="/create" variant="secondary" size="sm" icon={Plus}>
          Create Another
        </Button>
      </div>

      {bannerVisible && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.08] px-4 py-3.5 text-sm text-emerald-100"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <p className="font-medium text-emerald-100">
                Project created successfully
              </p>
              <p className="mt-0.5 text-xs text-emerald-200/80">
                &ldquo;{project.title}&rdquo; has been saved to your frontend workspace state.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss confirmation"
            className="rounded-lg p-1 text-emerald-200/70 transition-colors hover:bg-emerald-400/10 hover:text-emerald-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <div className="space-y-6">
          <Card className="p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <StatusBadge tone="accent" dot>
                    {project.status}
                  </StatusBadge>
                  <span className="inline-flex items-center gap-1.5 text-xs text-studio-muted">
                    <Calendar className="h-3.5 w-3.5" />
                    Created {formatTimestamp(project.createdAt)}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-studio-text sm:text-3xl">
                  {project.title}
                </h2>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/[0.07] bg-[#090B10]/70 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-studio-muted">
                Story Idea
              </p>
              <p className="mt-2.5 whitespace-pre-wrap text-sm leading-relaxed text-studio-text/95">
                {project.idea}
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {specs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="flex items-center gap-3.5 rounded-xl border border-white/[0.06] bg-[#090B10]/55 p-4"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${spec.iconClass}`}
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-studio-muted">{spec.label}</p>
                      <p className="mt-0.5 truncate text-sm font-medium text-studio-text">
                        {spec.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <div className="flex items-start gap-3 rounded-2xl border border-studio-secondary/25 bg-studio-secondary/[0.07] px-4 py-3.5 text-xs leading-relaxed text-studio-text/90">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-studio-secondary" />
            <p>
              Your project brief is ready for the next development phase. AI script generation, scene breakdown, and video rendering are not connected yet.
            </p>
          </div>
        </div>

        <Card className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-sm font-semibold text-studio-text">
              Frame Specification
            </h3>
            <span className="font-mono text-[11px] text-studio-muted">
              {project.aspectRatio}
            </span>
          </div>

          <div className="mt-4 flex min-h-[260px] items-center justify-center rounded-2xl border border-white/[0.07] bg-[#090B10]/90 p-5">
            <div
              className={`relative flex flex-col items-center justify-center rounded-xl border border-dashed border-white/[0.14] bg-studio-card/45 px-5 py-8 text-center ${
                isVertical
                  ? 'aspect-[9/16] w-full max-w-[185px]'
                  : 'aspect-video w-full'
              }`}
            >
              <span className="absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-studio-accent/55" />
              <span className="absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-studio-accent/55" />
              <span className="absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-studio-secondary/55" />
              <span className="absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-studio-secondary/55" />

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.09] bg-[#090B10]">
                <Film className="h-5 w-5 text-studio-accent" strokeWidth={1.7} />
              </div>
              <p className="mt-3 text-xs font-medium text-studio-text">
                {project.formatLabel}
              </p>
              <p className="mt-1 text-[11px] text-studio-muted">
                No video generated yet
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2.5">
            <Button to="/projects" variant="secondary" size="md" className="w-full">
              View All Projects
            </Button>
            <Button to="/" variant="ghost" size="md" className="w-full">
              Return to Dashboard
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
