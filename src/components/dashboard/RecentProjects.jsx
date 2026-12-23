import { Link } from 'react-router-dom';
import { ArrowRight, Clapperboard, Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';
import { StatusBadge } from '../ui/StatusBadge';
import { ProjectCard } from '../projects/ProjectCard';

export function RecentProjects({ projects = [] }) {
  return (
    <section aria-labelledby="recent-projects-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2
            id="recent-projects-heading"
            className="font-display text-lg font-semibold tracking-tight text-studio-text sm:text-xl"
          >
            Recent Projects
          </h2>
          <StatusBadge tone="neutral">
            {projects.length === 1 ? '1 project' : `${projects.length} projects`}
          </StatusBadge>
        </div>

        <Link
          to="/projects"
          className="group inline-flex items-center gap-1.5 text-xs font-medium text-studio-muted transition-colors hover:text-studio-secondary"
        >
          <span>View all</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {projects.length === 0 ? (
        <EmptyState
          icon={Clapperboard}
          title="No projects yet"
          description="Your scenes, storyboards, and rendered videos will show up here once you create your first project."
          action={
            <Button to="/create" variant="primary" size="md" icon={Plus}>
              Create New Video
            </Button>
          }
          secondaryAction={
            <Button to="/assets" variant="secondary" size="md">
              Explore AI Assets
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
