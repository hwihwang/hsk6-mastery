const STORAGE_KEY = 'hsk6_mastery_state_v1';

const todayStr = () => new Date().toISOString().slice(0, 10);

export const DEFAULT_STATE = {
  srs: {}, // { [id]: { level: 0..5, nextReview: number, reps: number } }
  bookmarks: [],
  xp: 0,
  dailyXp: 0,
  dailyGoal: 120,
  streak: 1,
  lastStudyDate: todayStr(),
  mistakes: [], // { id, category, question, correctAnswer, explanation, addedAt }
  stats: {
    yubingCorrect: 0,
    yubingTotal: 0,
    synonymCorrect: 0,
    synonymTotal: 0,
    readingCorrect: 0,
    readingTotal: 0,
    listeningCorrect: 0,
    listeningTotal: 0,
    writingDone: 0,
  },
  darkMode: false,
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    const today = todayStr();

    let streak = parsed.streak || 1;
    let dailyXp = parsed.dailyXp || 0;
    if (parsed.lastStudyDate !== today) {
      const prev = new Date(parsed.lastStudyDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        streak = (parsed.streak || 0) + 1;
      } else if (diffDays > 1) {
        streak = 1;
      }
      dailyXp = 0;
    }

    return {
      ...DEFAULT_STATE,
      ...parsed,
      streak,
      dailyXp,
      lastStudyDate: today,
      stats: { ...DEFAULT_STATE.stats, ...(parsed.stats || {}) },
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, lastStudyDate: todayStr() }));
  } catch {
    // ignore quota errors
  }
}

// SM-2 simplified SRS calculation
// quality: 'again' | 'hard' | 'good' | 'easy'
export function computeNextSrs(current = { level: 0, reps: 0 }, quality) {
  const now = Date.now();
  const HOUR = 3600 * 1000;
  const DAY = 24 * HOUR;

  let level = current.level || 0;
  let reps = (current.reps || 0) + 1;
  let intervalMs = DAY;

  if (quality === 'again') {
    level = 0;
    intervalMs = 5 * 60 * 1000; // 5 mins
  } else if (quality === 'hard') {
    level = Math.max(1, level);
    intervalMs = 12 * HOUR;
  } else if (quality === 'good') {
    level = Math.min(5, level + 1);
    const days = [1, 1, 3, 7, 14, 30][level];
    intervalMs = days * DAY;
  } else if (quality === 'easy') {
    level = Math.min(5, level + 2);
    const days = [2, 3, 7, 14, 30, 60][level];
    intervalMs = days * DAY;
  }

  return {
    level,
    reps,
    lastReviewed: now,
    nextReview: now + intervalMs,
  };
}

export function countChineseChars(text) {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}
