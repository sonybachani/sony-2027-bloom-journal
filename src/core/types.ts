export type NavTab =
  | 'today'
  | 'goals'
  | 'study'
  | 'instagram'
  | 'calendar'
  | 'health'
  | 'finances'
  | 'vision'
  | 'journal'
  | 'wrapped'
  | 'settings';

export type ThemeId = 'bloom-dusk' | 'matcha-mist' | 'lavender-cloud' | 'peach-sunrise' | 'midnight-aurora';
export type TimeScene = 'auto' | 'dawn' | 'day' | 'dusk' | 'night';
export type MoodLevel = 'radiant' | 'calm' | 'focused' | 'tired' | 'overwhelmed';

export interface HabitItem {
  id: string;
  title: string;
  icon: string;
  color: 'peach' | 'butter' | 'mint' | 'sky' | 'lavender' | 'blush';
  targetLabel?: string;
  completedDates: string[]; // YYYY-MM-DD
}

export interface SubTask {
  id: string;
  title: string;
  done: boolean;
  pinnedToToday?: boolean;
}

export interface TaskResource {
  id: string;
  label: string;
  url: string;
}

export interface GoalTask {
  id: string;
  title: string;
  status: 'todo' | 'in_progress' | 'done';
  revisionStatus?: 'learning' | 'needs_revision' | 'mastered';
  dueDate?: string;
  notes: string;
  subtasks: SubTask[];
  resources: TaskResource[];
  studyMinutesLogged: number;
  pinnedToToday?: boolean;
}

export type WidgetStyle = 'progress' | 'checklist' | 'counter' | 'streak' | 'jar';

export interface GoalItem {
  id: string;
  title: string;
  description: string;
  category:
    | 'career'
    | 'communication'
    | 'fitness'
    | 'nutrition'
    | 'instagram'
    | 'travel'
    | 'discipline'
    | 'finance'
    | 'study'
    | 'health'
    | 'personal';
  isTopPriority?: boolean;
  benchmarkNote?: string;
  icon: string;
  color: HabitItem['color'];
  widgetStyle: WidgetStyle;
  targetNumber?: number;
  currentNumber?: number;
  unit?: string;
  targetDate?: string;
  pinnedToToday: boolean;
  tasks: GoalTask[];
  createdAt: string;
}

export interface StudyTopic {
  id: string;
  title: string;
  status: 'not_started' | 'learning' | 'needs_revision' | 'mastered';
  notes?: string;
}

export interface StudyTrack {
  id: string;
  name: string;
  icon: string;
  color: HabitItem['color'];
  targetHours: number;
  loggedMinutes: number;
  topics: StudyTopic[];
}

export interface StudySessionLog {
  id: string;
  date: string; // YYYY-MM-DD
  minutes: number;
  trackId?: string;
  goalId?: string;
  taskId?: string;
  label: string;
}

export type IgFormat = 'Reel' | 'Carousel' | 'Story' | 'Single Post' | 'Trial Reel';
export type IgStatus = 'Idea' | 'Scripting' | 'Filming' | 'Editing' | 'Ready' | 'Posted';

export interface InstagramIdea {
  id: string;
  title: string;
  format: IgFormat;
  status: IgStatus;
  hook: string;
  script: string;
  shotList: string;
  audioLink?: string;
  caption?: string;
  scheduledDate?: string; // YYYY-MM-DD
  postedDate?: string;
}

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  category: 'personal' | 'study' | 'instagram' | 'goal';
  time?: string;
}

export interface HealthDayLog {
  date: string; // YYYY-MM-DD
  waterGlasses: number; // goal 8
  sleepHours: number;
  steps: number;
  workouts: { id: string; type: string; minutes: number }[];
}

export interface SavingsJar {
  id: string;
  title: string;
  icon: string;
  targetInr: number;
  savedInr: number;
  color: HabitItem['color'];
}

export interface FinanceEntry {
  id: string;
  date: string;
  title: string;
  amountInr: number;
  type: 'income' | 'expense' | 'saving';
  category: string;
}

export interface VisionCard {
  id: string;
  type: 'image' | 'quote';
  title: string;
  subtitle?: string;
  imageDataUrl?: string;
  accent: HabitItem['color'];
}

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  mood?: MoodLevel;
  text: string;
  tags: string[];
  isMonthlyReset?: boolean;
  monthKey?: string; // YYYY-MM
}

export interface QuickCaptureItem {
  id: string;
  text: string;
  tag: 'idea' | 'task' | 'study' | 'instagram' | 'note';
  createdAt: string;
  done?: boolean;
}

export interface UserProfile {
  name: string;
  year: number;
  wordForYear: string;
  roleTitle: string;
  theme: ThemeId;
  scene: TimeScene;
  flowBgId: string;
  customFlowBgDataUrl?: string;
  geminiApiKey?: string;
  soundEnabled: boolean;
}

export interface JournalState {
  version: number;
  profile: UserProfile;
  points: number;
  habits: HabitItem[];
  goals: GoalItem[];
  studyTracks: StudyTrack[];
  studyLogs: StudySessionLog[];
  instagramIdeas: InstagramIdea[];
  calendarEvents: CalendarEvent[];
  healthLogs: Record<string, HealthDayLog>; // keyed by YYYY-MM-DD
  savingsJars: SavingsJar[];
  financeEntries: FinanceEntry[];
  visionCards: VisionCard[];
  journalEntries: JournalEntry[];
  moodByDate: Record<string, MoodLevel>; // YYYY-MM-DD -> mood
  quickCaptures: QuickCaptureItem[];
}
