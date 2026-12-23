import { WelcomeSection } from '../components/dashboard/WelcomeSection';
import { StudioStats } from '../components/dashboard/StudioStats';
import { RecentProjects } from '../components/dashboard/RecentProjects';
import { QuickLinks } from '../components/dashboard/QuickLinks';
import { useProjects } from '../context/ProjectsContext';

export function DashboardPage() {
  const { projects } = useProjects();

  return (
    <div className="space-y-8 animate-fade-up">
      <WelcomeSection />
      <StudioStats projectCount={projects.length} />
      <RecentProjects projects={projects} />
      <QuickLinks />
    </div>
  );
}
