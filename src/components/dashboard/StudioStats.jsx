import { FolderKanban, Layers, Clapperboard } from 'lucide-react';
import { Card } from '../ui/Card';

export function StudioStats({ projectCount = 0 }) {
  const metrics = [
    {
      label: 'Total Projects',
      value: String(projectCount),
      caption:
        projectCount === 0
          ? 'No productions created yet'
          : projectCount === 1
            ? '1 project saved in workspace'
            : `${projectCount} projects saved in workspace`,
      icon: FolderKanban,
      iconWrap: 'bg-studio-accent/10 text-studio-accent ring-studio-accent/20',
    },
    {
      label: 'AI Assets',
      value: '0',
      caption: 'Ready to organize references',
      icon: Layers,
      iconWrap: 'bg-studio-secondary/10 text-studio-secondary ring-studio-secondary/20',
    },
    {
      label: 'Active Drafts',
      value: String(projectCount),
      caption: 'Engine not connected',
      icon: Clapperboard,
      iconWrap: 'bg-white/[0.06] text-studio-text ring-white/[0.1]',
    },
  ];

  return (
    <section aria-label="Workspace summary" className="grid gap-4 sm:grid-cols-3">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.label} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-studio-muted">
                  {metric.label}
                </p>
                <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-studio-text">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-studio-muted/80">
                  {metric.caption}
                </p>
              </div>
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${metric.iconWrap}`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </div>
            </div>
          </Card>
        );
      })}
    </section>
  );
}
