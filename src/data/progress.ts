const STORAGE_KEY = 'ai-infra-mini-wiki:read-terms:v1';

export function getReadTerms(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

export function markTermRead(slug: string): Set<string> {
  const next = getReadTerms();
  next.add(slug);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next)));
  } catch {
    // Ignore storage quota errors in private browsing
  }
  return next;
}
