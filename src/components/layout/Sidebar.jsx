import { Link, NavLink } from 'react-router-dom';
import {
  PanelLeftClose,
  PanelLeftOpen,
  X,
  Plus,
  Radio,
} from 'lucide-react';
import { NAV_ITEMS } from '../../config/navigation';
import { BrandLogo } from '../ui/BrandLogo';

function SidebarContent({ collapsed, onToggleCollapse, onCloseMobile, isMobile = false }) {
  return (
    <div className="flex h-full flex-col bg-studio-sidebar">
      <div
        className={`flex h-[68px] shrink-0 items-center border-b border-white/[0.06] ${
          collapsed && !isMobile ? 'justify-center px-3' : 'justify-between px-5'
        }`}
      >
        <Link
          to="/"
          onClick={isMobile ? onCloseMobile : undefined}
          className="group min-w-0 focus-visible:rounded-xl"
          title="Alternate Reality Studio"
        >
          <BrandLogo collapsed={collapsed && !isMobile} />
        </Link>

        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-studio-muted transition-colors hover:bg-white/[0.06] hover:text-studio-text"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className={`px-3 pt-4 ${collapsed && !isMobile ? 'flex justify-center' : ''}`}>
        <Link
          to="/create"
          onClick={isMobile ? onCloseMobile : undefined}
          title={collapsed && !isMobile ? 'Create New Video' : undefined}
          className={`group flex items-center justify-center gap-2 rounded-xl border border-studio-accent/30 bg-studio-accent/10 text-sm font-medium text-studio-accent transition-all duration-200 hover:border-studio-accent/55 hover:bg-studio-accent/[0.18] hover:shadow-[0_0_24px_-8px_rgba(167,139,250,0.55)] ${
            collapsed && !isMobile ? 'h-10 w-10 p-0' : 'h-10 w-full px-3.5'
          }`}
        >
          <Plus className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:rotate-90" />
          {(!collapsed || isMobile) && <span className="truncate">New Video</span>}
        </Link>
      </div>

      <nav
        aria-label="Primary navigation"
        className="studio-scrollbar mt-5 flex-1 space-y-1 overflow-y-auto px-3"
      >
        {(!collapsed || isMobile) && (
          <p className="mb-2 px-3 text-[11px] font-medium uppercase tracking-[0.16em] text-studio-muted/70">
            Workspace
          </p>
        )}

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const iconOnly = collapsed && !isMobile;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={isMobile ? onCloseMobile : undefined}
              title={iconOnly ? item.label : undefined}
              className={({ isActive }) =>
                `group relative flex items-center rounded-xl transition-all duration-200 ${
                  iconOnly ? 'mx-auto h-10 w-10 justify-center' : 'gap-3 px-3 py-2.5'
                } ${
                  isActive
                    ? 'bg-studio-accent/[0.12] text-studio-text ring-1 ring-inset ring-studio-accent/25'
                    : 'text-studio-muted hover:bg-white/[0.04] hover:text-studio-text'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={`absolute top-1/2 w-[3px] -translate-y-1/2 rounded-full bg-studio-accent shadow-[0_0_12px_rgba(167,139,250,0.9)] ${
                        iconOnly ? '-left-3 h-5' : 'left-0 h-5'
                      }`}
                    />
                  )}
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                      isActive ? 'text-studio-accent' : 'text-studio-muted group-hover:text-studio-text'
                    }`}
                    strokeWidth={isActive ? 2 : 1.75}
                  />
                  {!iconOnly && (
                    <span className="truncate text-[13.5px] font-medium tracking-[-0.01em]">
                      {item.label}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="shrink-0 space-y-2.5 border-t border-white/[0.06] p-3">
        {(!collapsed || isMobile) && (
          <div className="rounded-xl border border-white/[0.06] bg-[#090B10]/70 p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-studio-text">
              <Radio className="h-3.5 w-3.5 text-studio-secondary" />
              <span>Frontend Workspace</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-studio-muted">
              UI preview mode. Backend and AI rendering APIs are not connected yet.
            </p>
          </div>
        )}

        {!isMobile && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`flex w-full items-center rounded-xl border border-transparent py-2 text-xs font-medium text-studio-muted transition-all duration-200 hover:border-white/[0.07] hover:bg-white/[0.04] hover:text-studio-text ${
              collapsed ? 'justify-center px-0' : 'gap-2.5 px-3'
            }`}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4 shrink-0" />
            ) : (
              <>
                <PanelLeftClose className="h-4 w-4 shrink-0" />
                <span>Collapse sidebar</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {/* Desktop collapsible sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-white/[0.06] transition-[width] duration-300 ease-out lg:sticky lg:top-0 lg:block lg:h-screen ${
          collapsed ? 'lg:w-[76px]' : 'lg:w-[256px]'
        }`}
      >
        <SidebarContent
          collapsed={collapsed}
          onToggleCollapse={onToggleCollapse}
        />
      </aside>

      {/* Mobile slide-over drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={onCloseMobile}
          className={`fixed inset-0 bg-[#050609]/75 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          className={`fixed inset-y-0 left-0 w-[264px] max-w-[85vw] border-r border-white/[0.08] shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <SidebarContent
            collapsed={false}
            isMobile
            onCloseMobile={onCloseMobile}
          />
        </aside>
      </div>
    </>
  );
}
