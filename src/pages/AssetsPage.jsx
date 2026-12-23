import { useState } from 'react';
import {
  Layers,
  User,
  Image,
  Palette,
  Music,
  Upload,
  Search,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';

const CATEGORIES = [
  { id: 'All', icon: Layers },
  { id: 'Characters', icon: User },
  { id: 'Environments', icon: Image },
  { id: 'Styles', icon: Palette },
  { id: 'Audio', icon: Music },
];

export function AssetsPage() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-studio-text sm:text-3xl">
            AI Assets
          </h2>
          <p className="mt-1.5 text-sm text-studio-muted">
            Store reusable character sheets, environments, color styles, and audio cues.
          </p>
        </div>

        <Button
          variant="secondary"
          size="md"
          icon={Upload}
          disabled
          title="Connect a backend storage service to upload assets"
        >
          Upload Asset
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-studio-card p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map(({ id, icon: Icon }) => {
            const active = category === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setCategory(id)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-all duration-200 ${
                  active
                    ? 'bg-studio-secondary/15 text-studio-secondary ring-1 ring-inset ring-studio-secondary/30'
                    : 'text-studio-muted hover:bg-white/[0.04] hover:text-studio-text'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{id}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-60">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-studio-muted" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search assets..."
            aria-label="Search assets"
            className="h-8 w-full rounded-lg border border-white/[0.07] bg-[#090B10]/80 pl-8 pr-3 text-xs text-studio-text placeholder:text-studio-muted/70 focus:border-studio-secondary/50 focus:outline-none"
          />
        </div>
      </div>

      <EmptyState
        icon={Layers}
        title={category === 'All' ? 'No AI assets yet' : `No ${category.toLowerCase()} added yet`}
        description="Asset uploads and generative reference libraries require backend storage, which is not connected in this frontend build."
      />
    </div>
  );
}
