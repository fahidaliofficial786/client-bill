export type Section =
  | 'home'
  | 'listen'
  | 'works'
  | 'conducting'
  | 'writing'
  | 'schedule'
  | 'about'
  | 'contact';

export interface Track {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  duration: string;
  credits: string;
  audioUrl?: string;
  notes?: string;
  type: 'glacier' | 'icicle' | 'hare';
}

export interface Composition {
  id: string;
  title: string;
  year: string;
  orchestration: string;
  description: string;
  performances: string[];
  featured?: boolean;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  role: string;
  venue: string;
  date: string;
  description: string;
  location: string;
}

export interface WritingProject {
  id: string;
  title: string;
  publication?: string;
  year: string;
  description: string;
  contentSnippet?: string;
  linkText?: string;
}
