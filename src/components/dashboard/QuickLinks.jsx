import { Link } from 'react-router-dom';
import { ArrowUpRight, Video, Layers, Settings } from 'lucide-react';
import { Card } from '../ui/Card';

const SHORTCUTS = [
  {
    title: 'Scene Composer',
    description: 'Draft prompts, frame aspect ratios, and visual direction.',
    to: '/create',
    icon: Video,
    tone: 'text-studio-accent bg-studio-accent/10',
  },
  {
    title: 'AI Asset Library',
    description: 'Keep characters, environments, and reference styles structured.',
    to: '/assets',
    icon: Layers,
    tone: 'text-studio-secondary bg-studio-secondary/10',
  },
  {
    title: 'Studio Settings',
    description: 'Review workspace defaults and future integration slots.',
    to: '/settings',
    icon: Settings,
    tone: 'text-studio-text bg-white/[0.06]',
  },
];

export function QuickLinks() {
  return (
    <section aria-labelledby="quick-links-heading" className="space-y-4">
      <h2
        id="quick-links-heading"
        className="font-display text-lg font-semibold tracking-tight text-studio-text sm:text-xl"
      >
        Explore Studio
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        {SHORTCUTS.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.to} to={item.to} className="group block focus-visible:rounded-2xl">
              <Card hoverable className="flex h-full flex-col justify-between p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.tone}`}>
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-studio-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-studio-accent" />
                </div>

                <div className="mt-5">
                  <h3 className="font-display text-[15px] font-semibold text-studio-text transition-colors group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-studio-muted">
                    {item.description}
                  </p>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
