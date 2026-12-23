import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Languages,
  Palette,
  Ratio,
  Sparkles,
} from 'lucide-react';
import {
  DEFAULT_VIDEO_FORM,
  VIDEO_DURATIONS,
  VIDEO_FORMATS,
  VIDEO_LANGUAGES,
  VISUAL_STYLES,
} from '../config/videoOptions';
import { useProjects } from '../context/ProjectsContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/StatusBadge';
import { FormField } from '../components/create/FormField';
import { OptionCardGroup } from '../components/create/OptionCardGroup';
import { StorySummaryPanel } from '../components/create/StorySummaryPanel';

export function CreateVideoPage() {
  const navigate = useNavigate();
  const { createProject } = useProjects();

  const [form, setForm] = useState(DEFAULT_VIDEO_FORM);
  const [errors, setErrors] = useState({});

  const ideaInputRef = useRef(null);
  const titleInputRef = useRef(null);

  const selectedFormat =
    VIDEO_FORMATS.find((item) => item.id === form.formatId) || VIDEO_FORMATS[1];
  const selectedDuration =
    VIDEO_DURATIONS.find((item) => item.id === form.durationSeconds) || VIDEO_DURATIONS[1];

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.idea.trim()) {
      nextErrors.idea = 'Please describe what your video is about before creating the project.';
    }

    if (!form.title.trim()) {
      nextErrors.title = 'Please enter a project title.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.idea && ideaInputRef.current) {
        ideaInputRef.current.focus();
      } else if (validationErrors.title && titleInputRef.current) {
        titleInputRef.current.focus();
      }
      return;
    }

    const newProject = createProject(form);
    navigate(`/projects/${newProject.id}`, {
      state: { justCreated: true },
    });
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-3">
          <Button
            to="/"
            variant="ghost"
            size="sm"
            icon={ArrowLeft}
            className="-ml-2 text-studio-muted hover:text-studio-text"
          >
            Back to Dashboard
          </Button>

          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-studio-text sm:text-3xl">
              Create Your Next Story
            </h2>
            <p className="mt-1.5 text-sm text-studio-muted">
              Outline your concept, choose your format and visual direction, and save your project brief to the studio.
            </p>
          </div>
        </div>

        <StatusBadge tone="accent" dot>
          Video Creation Workspace
        </StatusBadge>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]"
      >
        <div className="space-y-6">
          <Card className="p-5 sm:p-6">
            <div className="space-y-6">
              <FormField
                id="video-idea"
                label="What is your video about?"
                required
                hint={`${form.idea.trim().length} characters`}
                error={errors.idea}
              >
                <textarea
                  ref={ideaInputRef}
                  id="video-idea"
                  name="idea"
                  rows={6}
                  value={form.idea}
                  onChange={(event) => updateField('idea', event.target.value)}
                  placeholder="Describe your story idea..."
                  aria-invalid={Boolean(errors.idea)}
                  aria-describedby={errors.idea ? 'video-idea-error' : undefined}
                  className={`w-full resize-y rounded-xl border bg-[#090B10]/80 p-4 text-sm leading-relaxed text-studio-text placeholder:text-studio-muted/65 transition-colors focus:outline-none ${
                    errors.idea
                      ? 'border-rose-400/70 focus:border-rose-400'
                      : 'border-white/[0.08] hover:border-white/[0.16] focus:border-studio-accent/60'
                  }`}
                />
              </FormField>

              <FormField
                id="project-title"
                label="Project Title"
                required
                hint="Shown in your dashboard and library"
                error={errors.title}
              >
                <input
                  ref={titleInputRef}
                  id="project-title"
                  name="title"
                  type="text"
                  value={form.title}
                  onChange={(event) => updateField('title', event.target.value)}
                  placeholder="e.g. Echoes of Tomorrow"
                  aria-invalid={Boolean(errors.title)}
                  aria-describedby={errors.title ? 'project-title-error' : undefined}
                  className={`h-11 w-full rounded-xl border bg-[#090B10]/80 px-4 text-sm text-studio-text placeholder:text-studio-muted/65 transition-colors focus:outline-none ${
                    errors.title
                      ? 'border-rose-400/70 focus:border-rose-400'
                      : 'border-white/[0.08] hover:border-white/[0.16] focus:border-studio-accent/60'
                  }`}
                />
              </FormField>
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <div className="space-y-7">
              <OptionCardGroup
                label="Video Format"
                icon={Ratio}
                options={VIDEO_FORMATS}
                value={form.formatId}
                onChange={(value) => updateField('formatId', value)}
                columnsClass="grid-cols-1 sm:grid-cols-2"
                tone="accent"
              />

              <OptionCardGroup
                label="Duration"
                icon={Clock}
                options={VIDEO_DURATIONS}
                value={form.durationSeconds}
                onChange={(value) => updateField('durationSeconds', value)}
                columnsClass="grid-cols-1 sm:grid-cols-3"
                tone="secondary"
                compact
              />

              <OptionCardGroup
                label="Visual Style"
                icon={Palette}
                options={VISUAL_STYLES}
                value={form.visualStyle}
                onChange={(value) => updateField('visualStyle', value)}
                columnsClass="grid-cols-1 sm:grid-cols-2"
                tone="accent"
                compact
              />

              <OptionCardGroup
                label="Language"
                icon={Languages}
                options={VIDEO_LANGUAGES}
                value={form.language}
                onChange={(value) => updateField('language', value)}
                columnsClass="grid-cols-1 sm:grid-cols-2"
                tone="secondary"
                compact
              />
            </div>
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-studio-card p-5">
            <Button to="/" variant="secondary" size="md" icon={ArrowLeft}>
              Back to Dashboard
            </Button>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              icon={Sparkles}
              className="w-full sm:w-auto sm:min-w-[210px]"
            >
              Create Project
            </Button>
          </div>
        </div>

        <StorySummaryPanel
          title={form.title}
          idea={form.idea}
          format={selectedFormat}
          duration={selectedDuration}
          visualStyle={form.visualStyle}
          language={form.language}
        />
      </form>
    </div>
  );
}
