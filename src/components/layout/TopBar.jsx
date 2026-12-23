import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  Plus,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { ROUTE_META } from '../../config/navigation';

export function TopBar({ onOpenMobileMenu }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const popoverRef = useRef(null);

  const meta =
    ROUTE_META[location.pathname] ||
    (location.pathname.startsWith('/projects/')
      ? { title: 'Project Details', section: 'Library' }
      : { title: 'Dashboard', section: 'Overview' });
  const isDashboard = location.pathname === '/';

  useEffect(() => {
    if (location.pathname === '/projects') {
      const params = new URLSearchParams(location.search);
      setSearchValue(params.get('q') || '');
    } else {
      setSearchValue('');
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchValue.trim();
    if (trimmed) {
      navigate(`/projects?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/projects');
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-[68px] shrink-0 items-center justify-between gap-4 border-b border-white/[0.06] bg-studio-bg/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-studio-muted transition-colors hover:border-white/[0.15] hover:text-studio-text lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden truncate text-studio-muted sm:inline">
            {meta.section}
          </span>
          <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-studio-muted/50 sm:inline" />
          <h1 className="truncate font-display text-[15px] font-semibold tracking-tight text-studio-text sm:text-base">
            {meta.title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-studio-muted" />
          <input
            type="search"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="h-9 w-52 rounded-xl border border-white/[0.07] bg-studio-sidebar/90 pl-9 pr-3 text-xs text-studio-text placeholder:text-studio-muted/75 transition-all duration-200 hover:border-white/[0.14] focus:w-64 focus:border-studio-accent/50 focus:bg-studio-card focus:outline-none lg:w-60 lg:focus:w-72"
          />
        </form>

        {!isDashboard && (
          <Link
            to="/create"
            className="hidden h-9 items-center gap-1.5 rounded-xl bg-studio-accent px-3.5 text-xs font-semibold text-[#090B10] shadow-accent-glow transition-all duration-200 hover:bg-[#B7A1FC] sm:inline-flex"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.4} />
            <span>Create Video</span>
          </Link>
        )}

        <div className="relative" ref={popoverRef}>
          <button
            type="button"
            onClick={() => setNotificationsOpen((prev) => !prev)}
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-studio-sidebar/80 text-studio-muted transition-all duration-200 hover:border-white/[0.15] hover:bg-white/[0.05] hover:text-studio-text"
          >
            <Bell className="h-4 w-4" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2.5 w-72 rounded-2xl border border-white/[0.09] bg-studio-card p-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-studio-text">
                  Notifications
                </span>
                <span className="rounded-full bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-studio-muted">
                  0 new
                </span>
              </div>
              <div className="mt-4 flex flex-col items-center rounded-xl border border-dashed border-white/[0.09] bg-[#090B10]/50 px-4 py-6 text-center">
                <Sparkles className="h-5 w-5 text-studio-secondary/80" />
                <p className="mt-2 text-xs font-medium text-studio-text">
                  You&apos;re all caught up
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-studio-muted">
                  Render and project alerts will appear here once a backend is connected.
                </p>
              </div>
            </div>
          )}
        </div>

        <Link
          to="/settings"
          title="Workspace settings"
          className="group flex h-9 items-center gap-2.5 rounded-xl border border-white/[0.07] bg-studio-sidebar/80 pl-1.5 pr-3 transition-all duration-200 hover:border-studio-accent/40 hover:bg-studio-card"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-studio-accent to-studio-secondary text-[10px] font-bold text-[#090B10]">
            AR
          </span>
          <span className="hidden text-xs font-medium text-studio-text/90 sm:inline">
            Creator
          </span>
        </Link>
      </div>
    </header>
  );
}
