export interface PresentationThemeSummary {
  id: string;
  name: string;
  tagline?: string;
  bestFor?: string;
  fonts?: string;
  isDark?: boolean;
  swatches?: string[];
}

export interface PresentationSlide {
  index: number;
  html: string;
}

export interface PresentationRender {
  themeId: string;
  themeName: string;
  theme: PresentationThemeSummary | null;
  themes: PresentationThemeSummary[];
  title: string;
  author: string;
  isDeck: boolean;
  slideCount: number;
  slides: PresentationSlide[];
  css: string;
  notes: string[][];
}

const emptyRender: PresentationRender = {
  themeId: 'nordic',
  themeName: 'Nordic Minimal',
  theme: null,
  themes: [],
  title: 'Presentation',
  author: '',
  isDeck: false,
  slideCount: 0,
  slides: [],
  css: '',
  notes: [],
};

export function renderPresentation(): PresentationRender {
  return emptyRender;
}

export function renderDeck(): PresentationRender {
  return emptyRender;
}

export function isPresentationDocument(): boolean {
  return false;
}

export function buildStandaloneHtml(): string {
  return '';
}

export async function exportPresentation(): Promise<string> {
  throw new Error('Presentation export is not available in the web extension host.');
}

export const THEMES: PresentationThemeSummary[] = [];
export const THEME_MAP = new Map<string, PresentationThemeSummary>();
export const THEME_ALIASES: Record<string, string> = {};
