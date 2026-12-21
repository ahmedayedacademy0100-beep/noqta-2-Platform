/**
 * Pure grading helpers shared by the public practice-test runner and the unit
 * tests. No React, no storage, no DOM — so they can be verified in Node.
 */
import type { PracticeQuestion } from "@/content/practice";

export type PracticeAnswerMap = Record<string, number | string>;

export function isQuestionAnswered(
  question: PracticeQuestion,
  value: number | string | undefined,
): boolean {
  if (value === undefined) return false;
  if (question.kind === "choice") return typeof value === "number";
  return typeof value === "string" && value.trim().length > 0;
}

/** Marks multiple-choice questions and returns the percentage (0–100). */
export function gradeChoice(
  questions: PracticeQuestion[],
  answers: PracticeAnswerMap,
): { correct: number; total: number; percent: number } {
  const choices = questions.filter(
    (question) => question.kind === "choice",
  );
  const correct = choices.filter(
    (question) =>
      question.kind === "choice" && answers[question.id] === question.correct,
  ).length;
  const total = choices.length;
  return {
    correct,
    total,
    percent: total ? Math.round((correct / total) * 100) : 100,
  };
}

/** IDs of multiple-choice questions that were answered incorrectly or skipped. */
export function wrongChoiceIds(
  questions: PracticeQuestion[],
  answers: PracticeAnswerMap,
): string[] {
  return questions
    .filter(
      (question) =>
        question.kind === "choice" && answers[question.id] !== question.correct,
    )
    .map((question) => question.id);
}
