import {
  Smartphone,
  Monitor,
  PenTool,
  Camera,
  Sparkles,
  Box,
  Film,
  Languages,
} from 'lucide-react';

export const VIDEO_FORMATS = [
  {
    id: 'youtube-shorts',
    label: 'YouTube Shorts (9:16)',
    shortLabel: 'Shorts · 9:16',
    aspectRatio: '9:16',
    description: 'Vertical framing for Shorts and mobile feeds',
    icon: Smartphone,
  },
  {
    id: 'youtube-landscape',
    label: 'YouTube Landscape (16:9)',
    shortLabel: 'Landscape · 16:9',
    aspectRatio: '16:9',
    description: 'Widescreen cinema framing for desktop and TV',
    icon: Monitor,
  },
];

export const VIDEO_DURATIONS = [
  {
    id: 30,
    label: '30 seconds',
    shortLabel: '30s',
    description: 'Punchy hook or teaser',
  },
  {
    id: 60,
    label: '60 seconds',
    shortLabel: '60s',
    description: 'Focused narrative arc',
  },
  {
    id: 90,
    label: '90 seconds',
    shortLabel: '90s',
    description: 'Extended story pacing',
  },
];

export const VISUAL_STYLES = [
  {
    id: 'Cinematic 2D Animation',
    label: 'Cinematic 2D Animation',
    description: 'Expressive hand-crafted look with dramatic lighting',
    icon: PenTool,
  },
  {
    id: 'Realistic',
    label: 'Realistic',
    description: 'Photoreal textures, natural optics, and grounded tones',
    icon: Camera,
  },
  {
    id: 'Anime',
    label: 'Anime',
    description: 'Dynamic linework, stylized emotion, and bold color',
    icon: Sparkles,
  },
  {
    id: '3D Animation',
    label: '3D Animation',
    description: 'Depth-rich sculpted characters and volumetric worlds',
    icon: Box,
  },
  {
    id: 'Documentary',
    label: 'Documentary',
    description: 'Authentic framing, measured pacing, and factual tone',
    icon: Film,
  },
];

export const VIDEO_LANGUAGES = [
  {
    id: 'English',
    label: 'English',
    description: 'Default English narration and script direction',
    icon: Languages,
  },
  {
    id: 'Hindi',
    label: 'Hindi',
    description: 'हिन्दी narration and script direction',
    icon: Languages,
  },
];

export const DEFAULT_VIDEO_FORM = {
  idea: '',
  title: '',
  formatId: 'youtube-landscape',
  durationSeconds: 60,
  visualStyle: 'Cinematic 2D Animation',
  language: 'English',
};
