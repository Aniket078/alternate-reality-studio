import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Clapperboard,
  LayoutGrid,
  List,
  Plus,
  Search,
} from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { ProjectCard } from '../components/projects/ProjectCard';

const FILTERS = ['All', 'Drafts', 'Archived'];

export function ProjectsPage() {
  const { projects } = useProjects();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeFilter, setActiveFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesFilter =
        activeFilter === 'All' ||
        (activeFilter === 'Drafts' && project.status === 'Draft') ||
        (activeFilter === 'Archived' && project.status === 'Archived');

      if (!matchesFilter) return false;
      if (!normalizedQuery) return true;

      return (
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.idea.toLowerCase().includes(normalizedQuery) ||
        project.visualStyle.toLowerCase().includes(normalizedQuery) ||
        project.language.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [projects, query, activeFilter]);

  const handleQueryChange = (event) => {
    const nextValue = event.target.value;
    setQuery(nextValue);
    if (nextValue.trim()) {
      setSearchParams({ q: nextValue });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-studio-text sm:text-3xl">
            My Projects
          </h2>
          <p className="mt-1.5 text-sm text-studio-muted">
            Organize, filter, and revisit your studio productions.
          </p>
        </div>

        <Button to="/create" variant="primary" size="md" icon={Plus}>
          Create New Video
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-studio-card p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`h-8 rounded-lg px-3 text-xs font-medium transition-all duration-200 ${
                  active
                    ? 'bg-studio-accent/15 text-studio-accent ring-1 ring-inset ring-studio-accent/30'
                    : 'text-studio-muted hover:bg-white/[0.04] hover:text-studio-text'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="relative flex-1 sm:w-60">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-studio-muted" />
            <input
              type="search"
              value={query}
              onChange={handleQueryChange}
              placeholder="Filter projects..."
              aria-label="Filter projects"
              className="h-8 w-full rounded-lg border border-white/[0.07] bg-[#090B10]/80 pl-8 pr-3 text-xs text-studio-text placeholder:text-studio-muted/70 focus:border-studio-accent/50 focus:outline-none"
            />
          </div>

          <div className="flex items-center rounded-lg border border-white/[0.07] bg-[#090B10]/70 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                viewMode === 'grid'
                  ? 'bg-studio-card text-studio-accent'
                  : 'text-studio-muted hover:text-studio-text'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                viewMode === 'list'
                  ? 'bg-studio-card text-studio-accent'
                  : 'text-studio-muted hover:text-studio-text'
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div
          className={
            viewMode === 'grid'
              ? 'grid gap-4 md:grid-cols-2 lg:grid-cols-3'
              : 'space-y-3'
          }
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} viewMode={viewMode} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Clapperboard}
          title={
            query.trim()
              ? 'No matching projects'
              : activeFilter !== 'All'
                ? `No ${activeFilter.toLowerCase()} projects yet`
                : 'Your project library is empty'
          }
          description={
            query.trim()
              ? `No projects match "${query.trim()}" in ${activeFilter.toLowerCase()}.`
              : activeFilter !== 'All'
                ? `You have no projects in ${activeFilter.toLowerCase()} right now.`
                : 'Once you start creating productions, drafts and completed videos will be organized here.'
          }
          action={
            <Button to="/create" variant="primary" size="md" icon={Plus}>
              Create New Video
            </Button>
          }
          secondaryAction={
            query.trim() ? (
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  setQuery('');
                  setSearchParams({});
                }}
              >
                Clear Search
              </Button>
            ) : null
          }
        />
      )}
    </div>
  );
}
