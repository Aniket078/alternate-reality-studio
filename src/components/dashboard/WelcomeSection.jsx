import { Sparkles, Plus, ArrowRight, Film } from 'lucide-react';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';

export function WelcomeSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-studio-card px-6 py-8 shadow-card-subtle sm:px-9 sm:py-11 lg:px-12 lg:py-12">
      {/* Ambient cinematic glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-studio-accent/20 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-studio-secondary/10 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-grid-pattern opacity-45 [mask-image:radial-gradient(ellipse_at_80%_40%,black_0%,transparent_72%)]"
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="max-w-2xl">
          <StatusBadge tone="accent" className="mb-5">
            <Sparkles className="h-3 w-3" />
            <span>Alternate Reality Studio</span>
          </StatusBadge>

          <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-studio-text sm:text-4xl lg:text-[42px]">
            Welcome back,{' '}
            <span className="bg-gradient-to-r from-studio-accent via-[#C4B5FD] to-studio-secondary bg-clip-text text-transparent">
              Creator
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-studio-muted sm:text-[15.5px]">
            Your cinematic command center for AI-assisted filmmaking. Organize scenes, prepare assets, and stage your next production in a distraction-free dark studio.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button
              to="/create"
              variant="primary"
              size="lg"
              icon={Plus}
            >
              Create New Video
            </Button>

            <Button
              to="/projects"
              variant="secondary"
              size="lg"
              iconRight={ArrowRight}
            >
              View Projects
            </Button>
          </div>
        </div>

        {/* Purely decorative cinematic frame motif (not fake video output) */}
        <div className="hidden lg:block" aria-hidden="true">
          <div className="relative mx-auto aspect-video w-full max-w-[400px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#090B10]/85 p-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.95)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(167,139,250,0.16),rgba(56,189,248,0.06)_45%,transparent_72%)]" />

            {/* Viewfinder corner ticks */}
            <span className="absolute left-3.5 top-3.5 h-3.5 w-3.5 border-l-2 border-t-2 border-studio-accent/70" />
            <span className="absolute right-3.5 top-3.5 h-3.5 w-3.5 border-r-2 border-t-2 border-studio-accent/70" />
            <span className="absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b-2 border-l-2 border-studio-secondary/60" />
            <span className="absolute bottom-3.5 right-3.5 h-3.5 w-3.5 border-b-2 border-r-2 border-studio-secondary/60" />

            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-studio-muted/80">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-studio-secondary" />
                  16:9 STAGE
                </span>
                <span>00:00:00:00</span>
              </div>

              <div className="flex flex-col items-center justify-center gap-2.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.1] bg-studio-card/80">
                  <Film className="h-5 w-5 text-studio-accent/90" strokeWidth={1.65} />
                </div>
                <span className="text-[11px] font-medium tracking-wide text-studio-muted">
                  Ready for your first scene
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="h-[2px] flex-1 rounded-full bg-white/[0.08]" />
                <span className="font-mono text-[9.5px] uppercase tracking-widest text-studio-muted/65">
                  24 FPS
                </span>
                <div className="h-[2px] flex-1 rounded-full bg-white/[0.08]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
