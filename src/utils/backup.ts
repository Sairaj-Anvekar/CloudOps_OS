import type { Journey, ProfileSettings, SnippetEntry, StoredProject, WorkspaceBackup } from '../types';

export type BackupParseResult =
  | {
      ok: true;
      format: 'unified';
      projects: StoredProject[];
      snippets: SnippetEntry[];
      journey?: Journey;
      profile?: ProfileSettings;
    }
  | {
      ok: true;
      format: 'legacy';
      projects: StoredProject[];
    }
  | {
      ok: false;
      error: string;
    };

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

function normalizeProject(raw: Record<string, unknown>): StoredProject {
  return {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id : crypto.randomUUID(),
    title: typeof raw.title === 'string' && raw.title.trim() ? raw.title : 'Untitled Project',
    category: typeof raw.category === 'string' ? raw.category : 'Cloud',
    tags: Array.isArray(raw.tags) ? raw.tags.filter((t): t is string => typeof t === 'string') : [],
    estimatedTime: typeof raw.estimatedTime === 'string' ? raw.estimatedTime : 'Unestimated',
    environment: typeof raw.environment === 'string' ? raw.environment : 'Local Lab',
    ramDiskBudget: typeof raw.ramDiskBudget === 'string' ? raw.ramDiskBudget : 'Standard',
    scenario: typeof raw.scenario === 'string' ? raw.scenario : '',
    whatYouWillLearn: Array.isArray(raw.whatYouWillLearn)
      ? raw.whatYouWillLearn.filter((i): i is string => typeof i === 'string')
      : [],
    requirements: Array.isArray(raw.requirements)
      ? raw.requirements.filter((i): i is string => typeof i === 'string')
      : [],
    thingsToResearch: Array.isArray(raw.thingsToResearch)
      ? raw.thingsToResearch
          .filter(isPlainObject)
          .map((r) => ({
            topic: typeof r.topic === 'string' ? r.topic : '',
            required: Boolean(r.required),
          }))
          .filter((r) => r.topic.length > 0)
      : [],
    doneWhen: Array.isArray(raw.doneWhen)
      ? raw.doneWhen.filter((i): i is string => typeof i === 'string')
      : [],
    readmeAndCleanup: Array.isArray(raw.readmeAndCleanup)
      ? raw.readmeAndCleanup.filter((i): i is string => typeof i === 'string')
      : [],
    reflect: Array.isArray(raw.reflect)
      ? raw.reflect.filter((i): i is string => typeof i === 'string')
      : [],
    importedAt:
      typeof raw.importedAt === 'string' && raw.importedAt.trim()
        ? raw.importedAt
        : new Date().toISOString().split('T')[0],
    status: raw.status === 'in_progress' || raw.status === 'completed' ? raw.status : 'not_started',
    githubUrl: typeof raw.githubUrl === 'string' ? raw.githubUrl : '',
    localPath: typeof raw.localPath === 'string' ? raw.localPath : '',
    mentorFeedback: typeof raw.mentorFeedback === 'string' ? raw.mentorFeedback : '',
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : undefined,
    personalNotes: typeof raw.personalNotes === 'string' ? raw.personalNotes : '',
    checkedRequirements: Array.isArray(raw.checkedRequirements)
      ? raw.checkedRequirements.filter((i): i is number => typeof i === 'number')
      : [],
    checkedDoneWhen: Array.isArray(raw.checkedDoneWhen)
      ? raw.checkedDoneWhen.filter((i): i is number => typeof i === 'number')
      : [],
    checkedCleanup: Array.isArray(raw.checkedCleanup)
      ? raw.checkedCleanup.filter((i): i is number => typeof i === 'number')
      : [],
    reflectionAnswers: isPlainObject(raw.reflectionAnswers)
      ? Object.fromEntries(
          Object.entries(raw.reflectionAnswers).filter(
            (entry): entry is [string, string] => typeof entry[1] === 'string',
          ),
        )
      : {},
  };
}

function normalizeSnippet(raw: Record<string, unknown>): SnippetEntry | null {
  if (typeof raw.title !== 'string' || typeof raw.command !== 'string') return null;
  return {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id : crypto.randomUUID(),
    title: raw.title,
    category: typeof raw.category === 'string' ? raw.category : 'Other',
    command: raw.command,
    notes: typeof raw.notes === 'string' ? raw.notes : '',
    tags: Array.isArray(raw.tags) ? raw.tags.filter((t): t is string => typeof t === 'string') : [],
    createdAt:
      typeof raw.createdAt === 'string' && raw.createdAt.trim()
        ? raw.createdAt
        : new Date().toISOString().split('T')[0],
  };
}

function normalizeProfile(raw: unknown): ProfileSettings | undefined {
  if (!isPlainObject(raw)) return undefined;
  return {
    name: typeof raw.name === 'string' ? raw.name : 'Your Name',
    headline: typeof raw.headline === 'string' ? raw.headline : 'Aspiring Cloud & DevOps Engineer',
    bio: typeof raw.bio === 'string' ? raw.bio : '',
    location: typeof raw.location === 'string' ? raw.location : '',
    githubUrl: typeof raw.githubUrl === 'string' ? raw.githubUrl : '',
    linkedinUrl: typeof raw.linkedinUrl === 'string' ? raw.linkedinUrl : '',
  };
}

export function makeBackup(
  projects: StoredProject[],
  snippets: SnippetEntry[],
  profile: ProfileSettings,
  journey: Journey,
) {
  const payload: WorkspaceBackup = {
    schemaVersion: 3,
    journey,
    app: 'CloudOps OS',
    exportedAt: new Date().toISOString(),
    projects,
    snippets,
    profile,
  };

  return payload;
}

export function exportWorkspaceBackup(...args: Parameters<typeof makeBackup>) {
  const payload = makeBackup(...args);
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `cloudops-os-full-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseWorkspaceBackup(rawJson: string): BackupParseResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return {
      ok: false,
      error: 'Could not parse JSON file. Check that it is valid JSON.',
    };
  }

  // Backward compatibility: older projects-only backup array
  if (Array.isArray(parsed)) {
    const validObjects = parsed.filter(
      (item): item is Record<string, unknown> => isPlainObject(item) && typeof item.title === 'string',
    );
    if (parsed.length !== validObjects.length) {
      return {
        ok: false,
        error: 'Array backup does not contain valid project entries.',
      };
    }
    return {
      ok: true,
      format: 'legacy',
      projects: validObjects.map(normalizeProject),
    };
  }

  // Unified backups include learning records from version 3.
  if (isPlainObject(parsed) && Array.isArray(parsed.projects)) {
    if (parsed.schemaVersion !== 2 && parsed.schemaVersion !== 3) {
      return { ok: false, error: 'Unsupported workspace backup version.' };
    }
    const validProjectObjects = parsed.projects.filter(
      (item): item is Record<string, unknown> => isPlainObject(item) && typeof item.title === 'string',
    );
    if (parsed.projects.length !== validProjectObjects.length) {
      return {
        ok: false,
        error: 'Backup contains invalid projects.',
      };
    }

    if (
      !Array.isArray(parsed.snippets) ||
      parsed.app !== 'CloudOps OS' ||
      (parsed.schemaVersion === 3 && (!parsed.journey || !isPlainObject(parsed.profile))) ||
      (parsed.journey !== undefined && !validJourney(parsed.journey))
    ) {
      return { ok: false, error: 'Incomplete or invalid workspace backup. No data changed.' };
    }
    const snippets = parsed.snippets
      .filter(isPlainObject)
      .map(normalizeSnippet)
      .filter((s): s is SnippetEntry => s !== null);

    if (snippets.length !== parsed.snippets.length)
      return { ok: false, error: 'Invalid snippets in backup.' };
    return {
      ok: true,
      journey: parsed.journey,
      format: 'unified',
      projects: validProjectObjects.map(normalizeProject),
      snippets,
      profile: normalizeProfile(parsed.profile),
    };
  }

  return {
    ok: false,
    error: 'Unrecognized backup format. Expected a CloudOps OS backup JSON.',
  };
}

function validJourney(data: unknown): data is Journey {
  return (
    isPlainObject(data) &&
    typeof data.weeklyGoal === 'number' &&
    data.weeklyGoal > 0 &&
    (data.topicNotes === undefined ||
      (isPlainObject(data.topicNotes) && Object.values(data.topicNotes).every(note => typeof note === 'string'))) &&
    (data.coveredTopics === undefined ||
      (Array.isArray(data.coveredTopics) && data.coveredTopics.every((key) => typeof key === 'string'))) &&
    typeof data.progressNote === 'string' &&
    Array.isArray(data.sessions) &&
    data.sessions.every(
      (s) =>
        isPlainObject(s) &&
        typeof s.id === 'string' &&
        typeof s.note === 'string' &&
        typeof s.projectId === 'string' &&
        typeof s.date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(s.date) &&
        typeof s.minutes === 'number' &&
        Number.isInteger(s.minutes) &&
        s.minutes > 0 &&
        s.minutes <= 1440,
    ) &&
    isPlainObject(data.skills) &&
    Object.values(data.skills).every(
      (s) =>
        isPlainObject(s) &&
        ['Not yet', 'Partial', 'Solid'].some((r) => r === s.rating) &&
        typeof s.revisit === 'boolean' &&
        typeof s.evidence === 'string',
    )
  );
}
