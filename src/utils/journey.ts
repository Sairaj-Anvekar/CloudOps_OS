import type { Journey, Session, StoredProject } from '../types';

export const emptyJourney: Journey = { weeklyGoal: 25, sessions: [], skills: {}, progressNote: '' };

export function dayKey(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

export function currentWeek(today = new Date()) {
  const monday = today.getDate() - ((today.getDay() + 6) % 7);
  return Array.from({ length: 7 }, (_, i) =>
    dayKey(new Date(today.getFullYear(), today.getMonth(), monday + i)),
  );
}

export function duration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h && h + 'h', (m || !h) && m + 'm'].filter(Boolean).join(' ');
}

export function total(sessions: Session[]) {
  return sessions.reduce((sum, s) => sum + s.minutes, 0);
}

export const labels = { not_started: 'Not started', in_progress: 'In progress', completed: 'Completed' };
export function progress(p: StoredProject) {
  const all =
    (p.requirements?.length || 0) + (p.doneWhen?.length || 0) + (p.readmeAndCleanup?.length || 0);
  const count = p.checkedRequirements.length + p.checkedDoneWhen.length + p.checkedCleanup.length;
  return all ? Math.round((count / all) * 100) : null;
}
