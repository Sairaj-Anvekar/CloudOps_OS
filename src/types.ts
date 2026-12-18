export type ProjectStatus = 'not_started' | 'in_progress' | 'completed';

export interface ResearchItem {
  topic: string;
  required: boolean;
}

export interface ImportedProjectJSON {
  title: string;
  category?: string;
  tags?: string[];
  estimatedTime?: string;
  environment?: string;
  ramDiskBudget?: string;
  scenario: string;
  whatYouWillLearn?: string[];
  requirements?: string[];
  thingsToResearch?: ResearchItem[];
  doneWhen?: string[];
  readmeAndCleanup?: string[];
  reflect?: string[];
}

export interface StoredProject extends ImportedProjectJSON {
  id: string;
  importedAt: string;
  status: ProjectStatus;
  githubUrl: string;
  localPath?: string;
  mentorFeedback?: string;
  updatedAt?: string;
  personalNotes: string;
  checkedRequirements: number[];
  checkedDoneWhen: number[];
  checkedCleanup: number[];
  reflectionAnswers: Record<number, string>;
}

export interface ProfileSettings {
  name: string;
  headline: string;
  bio: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface SnippetEntry {
  id: string;
  title: string;
  category: string;
  command: string;
  notes: string;
  tags: string[];
  createdAt: string;
}

export interface WorkspaceBackup {
  journey?: Journey;
  schemaVersion: number;
  app: 'CloudOps OS';
  exportedAt: string;
  projects: StoredProject[];
  snippets: SnippetEntry[];
  profile: ProfileSettings;
}

export interface Session {
  id: string;
  date: string;
  minutes: number;
  projectId: string;
  note: string;
}

export interface Skill {
  rating: 'Not yet' | 'Partial' | 'Solid';
  evidence: string;
  revisit: boolean;
}

export interface Journey {
  topicNotes?: Record<string, string>;
  coveredTopics?: string[];
  weeklyGoal: number;
  sessions: Session[];
  skills: Record<string, Skill>;
  progressNote: string;
}
