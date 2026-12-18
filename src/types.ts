export type SectionId = 'F' | 'C' | 'D' | 'P';

export type CoreStatus = 'not yet' | 'partial' | 'solid';
export type LaterDepthStatus = 'not started' | 'aware' | 'assigned';

export interface TopicArea {
  id: string; // e.g., "F1", "C3", "D2"
  section: SectionId;
  title: string;
  coreItems: string[];
  laterDepthItems: string[];
  coreStatus: CoreStatus | null; // null if the area is later-depth only (e.g., P3-P9)
  laterDepthStatus: LaterDepthStatus | null; // null if the area is core only (e.g., F1-F10)
  notes?: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  date: string;
  timeTaken: string;
  environment: string; // e.g., "Ubuntu VMware", "WSL2", "Floci", "AWS"
  areaIds: string[]; // e.g., ["F2", "F4", "F10"]
  githubUrl: string;
  scenario: string;
  whatIBuilt: string;
  troubleshootingLog: string;
  keyTakeaway: string;
}

export interface ProgressNote {
  date: string;
  projectsDone: number;
  skillsIndependent: string;
  skillsWithHelp: string;
  gaps: string;
  dueForRetention: string;
  nextFocus: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  tagline: string;
  location: string;
  cloudWeight: number;
  devopsWeight: number;
  targetRoles: string[];
  github: string;
  linkedin: string;
  email: string;
}

export interface AppData {
  profile: ProfileData;
  topics: TopicArea[];
  projects: ProjectEntry[];
  progressNote: ProgressNote;
}
