import { useState } from 'react';
import {
  Cpu,
  Monitor,
  SlidersHorizontal,
  User,
  Info,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/StatusBadge';

export function SettingsPage() {
  const [workspaceName, setWorkspaceName] = useState('Alternate Reality Studio');
  const [defaultRatio, setDefaultRatio] = useState('16:9');
  const [defaultFps, setDefaultFps] = useState('24');

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-studio-text sm:text-3xl">
          Settings
        </h2>
        <p className="mt-1.5 text-sm text-studio-muted">
          Manage your studio preferences and inspect integration readiness.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-studio-card px-4 py-3.5 text-xs leading-relaxed text-studio-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-studio-accent" />
        <p>
          Preferences on this page are stored locally in UI state only. Backend persistence and external AI provider connections are deferred to a future phase.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-studio-accent/10 text-studio-accent">
              <User className="h-[18px] w-[18px]" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-studio-text">
                Workspace Profile
              </h3>
              <p className="text-xs text-studio-muted">
                Display details for your local studio shell.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="workspace-name"
                className="mb-1.5 block text-xs font-medium text-studio-muted"
              >
                Studio Name
              </label>
              <input
                id="workspace-name"
                type="text"
                value={workspaceName}
                onChange={(event) => setWorkspaceName(event.target.value)}
                className="h-10 w-full rounded-xl border border-white/[0.08] bg-[#090B10]/80 px-3.5 text-sm text-studio-text focus:border-studio-accent/60 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="workspace-mode"
                className="mb-1.5 block text-xs font-medium text-studio-muted"
              >
                Environment Mode
              </label>
              <input
                id="workspace-mode"
                type="text"
                readOnly
                value="Frontend Preview (No Backend)"
                className="h-10 w-full cursor-default rounded-xl border border-white/[0.06] bg-[#090B10]/50 px-3.5 text-sm text-studio-muted"
              />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-studio-secondary/10 text-studio-secondary">
              <SlidersHorizontal className="h-[18px] w-[18px]" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-studio-text">
                Default Stage Format
              </h3>
              <p className="text-xs text-studio-muted">
                Baseline framing preferences for future scenes.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="default-ratio"
                className="mb-1.5 block text-xs font-medium text-studio-muted"
              >
                Aspect Ratio
              </label>
              <select
                id="default-ratio"
                value={defaultRatio}
                onChange={(event) => setDefaultRatio(event.target.value)}
                className="h-10 w-full rounded-xl border border-white/[0.08] bg-[#090B10]/80 px-3 text-sm text-studio-text focus:border-studio-secondary/60 focus:outline-none"
              >
                <option value="16:9">16:9 Widescreen</option>
                <option value="21:9">21:9 Anamorphic</option>
                <option value="9:16">9:16 Vertical</option>
                <option value="1:1">1:1 Square</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="default-fps"
                className="mb-1.5 block text-xs font-medium text-studio-muted"
              >
                Frame Rate
              </label>
              <select
                id="default-fps"
                value={defaultFps}
                onChange={(event) => setDefaultFps(event.target.value)}
                className="h-10 w-full rounded-xl border border-white/[0.08] bg-[#090B10]/80 px-3 text-sm text-studio-text focus:border-studio-secondary/60 focus:outline-none"
              >
                <option value="24">24 FPS (Cinema)</option>
                <option value="30">30 FPS (Standard)</option>
                <option value="60">60 FPS (Smooth)</option>
              </select>
            </div>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-studio-text">
                <Cpu className="h-[18px] w-[18px]" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-studio-text">
                  AI Video Engine Integration
                </h3>
                <p className="text-xs text-studio-muted">
                  No provider endpoints or API keys are configured in this phase.
                </p>
              </div>
            </div>
            <StatusBadge tone="neutral" dot>
              Not Connected
            </StatusBadge>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#090B10]/60 px-4 py-3">
              <div className="flex items-center gap-2.5 text-xs text-studio-text">
                <Monitor className="h-4 w-4 text-studio-accent" />
                <span>Backend API Server</span>
              </div>
              <span className="font-mono text-[11px] text-studio-muted">Unconfigured</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#090B10]/60 px-4 py-3">
              <div className="flex items-center gap-2.5 text-xs text-studio-text">
                <Cpu className="h-4 w-4 text-studio-secondary" />
                <span>Video Model Provider</span>
              </div>
              <span className="font-mono text-[11px] text-studio-muted">Unconfigured</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
