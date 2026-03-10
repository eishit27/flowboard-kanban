export function loadFromStorage(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

export function generateTaskId() {
  return "task-" + Date.now();
}

export function generateColumnId(title) {
  return title.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now();
}

export function getTodayString() {
  return new Date().toLocaleDateString();
}
