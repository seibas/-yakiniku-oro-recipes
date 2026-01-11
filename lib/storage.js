export function loadState(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('Failed to load state for key', key, e);
    }
    return fallback;
  }
}

export function saveState(key, value) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('Failed to save state for key', key, e);
    }
    // ignore
  }
}
