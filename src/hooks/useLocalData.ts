import { useRef, useState, type SetStateAction } from 'react';

// Avoid writing defaults on startup, even when existing data is unreadable.
export function useLocalData<T>(key: string, fallback: T) {
  const [initial] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return { data: saved ? (JSON.parse(saved) as T) : fallback, error: false };
    } catch {
      return { data: fallback, error: true };
    }
  });
  const [data, render] = useState(initial.data);
  const latest = useRef(data);
  const [error, setError] = useState(initial.error);
  function setData(action: SetStateAction<T>) {
    // A create followed by an update can occur before React renders again.
    const next = typeof action === 'function' ? (action as (value: T) => T)(latest.current) : action;
    latest.current = next;
    render(next);
    if (initial.error) return;
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setError(false);
    } catch {
      setError(true);
    }
  }
  return [data, setData, error] as const;
}
