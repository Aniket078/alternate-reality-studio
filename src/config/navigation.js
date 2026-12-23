import {
  LayoutDashboard,
  Video,
  FolderKanban,
  Layers,
  Settings,
} from 'lucide-react';

export const NAV_ITEMS = [
  {
    label: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
    description: 'Studio overview and recent productions',
    end: true,
  },
  {
    label: 'Create Video',
    path: '/create',
    icon: Video,
    description: 'Compose a new scene draft',
  },
  {
    label: 'My Projects',
    path: '/projects',
    icon: FolderKanban,
    description: 'Manage your video projects and drafts',
  },
  {
    label: 'AI Assets',
    path: '/assets',
    icon: Layers,
    description: 'Characters, environments, and style references',
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
    description: 'Workspace preferences and integrations',
  },
];

export const ROUTE_META = {
  '/': { title: 'Dashboard', section: 'Overview' },
  '/create': { title: 'Create Video', section: 'Composer' },
  '/projects': { title: 'My Projects', section: 'Library' },
  '/assets': { title: 'AI Assets', section: 'Library' },
  '/settings': { title: 'Settings', section: 'Workspace' },
};
