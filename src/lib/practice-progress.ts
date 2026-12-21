/**
 * Best score per public practice test, kept only in this browser.
 *
 * The public tests need no account, so nothing is sent to the server: a
 * visitor's progress is device-local and easy to clear. All storage access is
 * wrapped because private modes can throw.
 */
export type PracticeBest = {
  percent: number;
  correct: number;
  total: number;
  at: number;
};

const KEY_PREFIX = "nq.practice.best.";

function keyFor(slug: string): string {
  return `${KEY_PREFIX}${slug}`;
}

export function readPracticeBest(slug: string): PracticeBest | null {
  try {
    const raw = window.localStorage.getItem(keyFor(slug));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PracticeBest>;
    if (
      typeof parsed.percent !== "number" ||
      typeof parsed.correct !== "number" ||
      typeof parsed.total !== "number"
    ) {
      return null;
    }
    return {
      percent: Math.max(0, Math.min(100, Math.round(parsed.percent))),
      correct: parsed.correct,
      total: parsed.total,
      at: typeof parsed.at === "number" ? parsed.at : 0,
    };
  } catch {
    return null;
  }
}

/** Saves the attempt only when it beats (or matches nothing yet) the old best. */
export function savePracticeBest(slug: string, attempt: PracticeBest): PracticeBest {
  const previous = readPracticeBest(slug);
  const best =
    previous && previous.percent >= attempt.percent ? previous : attempt;
  if (!previous || attempt.percent > previous.percent) {
    try {
      window.localStorage.setItem(keyFor(slug), JSON.stringify(best));
    } catch {
      // Storage blocked: the attempt still shows on screen, just not next time.
    }
  }
  return best;
}

/** An unfinished attempt, saved on this device only. */
export type PracticeDraft = {
  answers: Record<string, number | string>;
  index: number;
  startedAt: number;
  /** Present when the draft belongs to a wrong-answers-only retry. */
  questionIds?: string[];
};

const DRAFT_PREFIX = "nq.practice.draft.";
const DRAFT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function draftKeyFor(slug: string): string {
  return `${DRAFT_PREFIX}${slug}`;
}

export function readPracticeDraft(slug: string): PracticeDraft | null {
  try {
    const raw = window.localStorage.getItem(draftKeyFor(slug));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PracticeDraft> | null;
    if (
      !parsed ||
      typeof parsed !== "object" ||
      typeof parsed.answers !== "object" ||
      parsed.answers === null ||
      typeof parsed.index !== "number" ||
      typeof parsed.startedAt !== "number"
    ) {
      return null;
    }
    if (Date.now() - parsed.startedAt > DRAFT_MAX_AGE_MS) {
      window.localStorage.removeItem(draftKeyFor(slug));
      return null;
    }
    const answers: Record<string, number | string> = {};
    for (const [key, value] of Object.entries(parsed.answers)) {
      if (typeof value === "number" || typeof value === "string") {
        answers[key] = value;
      }
    }
    return {
      answers,
      index: Math.max(0, Math.floor(parsed.index)),
      startedAt: parsed.startedAt,
      questionIds: Array.isArray(parsed.questionIds)
        ? parsed.questionIds.filter((id): id is string => typeof id === "string")
        : undefined,
    };
  } catch {
    return null;
  }
}

export function savePracticeDraft(slug: string, draft: PracticeDraft): void {
  try {
    window.localStorage.setItem(draftKeyFor(slug), JSON.stringify(draft));
  } catch {
    // Storage full or unavailable: the attempt still works in memory.
  }
}

export function clearPracticeDraft(slug: string): void {
  try {
    window.localStorage.removeItem(draftKeyFor(slug));
  } catch {
    // Ignore storage failures.
  }
}
