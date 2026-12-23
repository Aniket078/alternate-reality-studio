import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  VIDEO_DURATIONS,
  VIDEO_FORMATS,
} from '../config/videoOptions';

const STORAGE_KEY = 'ars_projects';

const ProjectsContext = createContext(null);

function loadStoredProjects() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function generateProjectId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `proj-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(loadStoredProjects);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage write errors (e.g. quota or private browsing)
    }
  }, [projects]);

  const createProject = useCallback((formValues) => {
    const format =
      VIDEO_FORMATS.find((item) => item.id === formValues.formatId) || VIDEO_FORMATS[1];
    const duration =
      VIDEO_DURATIONS.find((item) => item.id === formValues.durationSeconds) || VIDEO_DURATIONS[1];

    const newProject = {
      id: generateProjectId(),
      title: formValues.title.trim(),
      idea: formValues.idea.trim(),
      formatId: format.id,
      formatLabel: format.label,
      aspectRatio: format.aspectRatio,
      durationSeconds: duration.id,
      durationLabel: duration.label,
      visualStyle: formValues.visualStyle,
      language: formValues.language,
      status: 'Draft',
      createdAt: new Date().toISOString(),
    };

    setProjects((prev) => [newProject, ...prev]);
    return newProject;
  }, []);

  const getProjectById = useCallback(
    (projectId) => projects.find((project) => project.id === projectId) || null,
    [projects]
  );

  const value = useMemo(
    () => ({
      projects,
      createProject,
      getProjectById,
    }),
    [projects, createProject, getProjectById]
  );

  return (
    <ProjectsContext.Provider value={value}>
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectsContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectsProvider');
  }
  return context;
}
