/**
 * Focused unit tests for the public practice tests:
 *  - content integrity (unique slugs, unique question ids, valid answer keys),
 *  - grading helpers (percentage, missed-question retry list),
 *  - draft save / read / clear on a stubbed localStorage.
 */
import assert from "node:assert/strict";
import test from "node:test";

import {
  PRACTICE_SKILL_LABELS,
  PRACTICE_TESTS,
  choiceQuestions,
  findPracticeTest,
  totalPracticeQuestions,
  writtenQuestions,
} from "@/content/practice";
import {
  gradeChoice,
  isQuestionAnswered,
  wrongChoiceIds,
} from "@/lib/practice-grade";

class MemoryStorage {
  private map = new Map<string, string>();
  getItem(key: string) {
    return this.map.has(key) ? (this.map.get(key) as string) : null;
  }
  setItem(key: string, value: string) {
    this.map.set(key, String(value));
  }
  removeItem(key: string) {
    this.map.delete(key);
  }
}

const storage = new MemoryStorage();
(globalThis as unknown as { window: unknown }).window = { localStorage: storage };

test("practice library has unique slugs and valid questions", () => {
  assert.ok(PRACTICE_TESTS.length >= 11);
  const slugs = new Set<string>();
  for (const practiceTest of PRACTICE_TESTS) {
    assert.ok(!slugs.has(practiceTest.slug), `duplicate slug ${practiceTest.slug}`);
    slugs.add(practiceTest.slug);
    assert.ok(practiceTest.titleAr.trim().length > 0);
    assert.ok(practiceTest.titleEn.trim().length > 0);
    assert.ok(practiceTest.summaryAr.trim().length > 0);
    assert.ok(practiceTest.summaryEn.trim().length > 0);
    assert.ok(practiceTest.questions.length > 0, `${practiceTest.slug} has no questions`);
    assert.ok(
      choiceQuestions(practiceTest).length > 0,
      `${practiceTest.slug} has no auto-marked questions`,
    );
    const ids = new Set<string>();
    for (const question of practiceTest.questions) {
      assert.ok(!ids.has(question.id), `duplicate question id ${question.id}`);
      ids.add(question.id);
      assert.ok(question.prompt.trim().length > 0);
      assert.ok(PRACTICE_SKILL_LABELS[question.skill], `unknown skill ${question.skill}`);
      if (question.kind === "choice") {
        assert.ok(question.options.length >= 2);
        assert.ok(
          Number.isInteger(question.correct) &&
            question.correct >= 0 &&
            question.correct < question.options.length,
          `bad correct index in ${question.id}`,
        );
        assert.ok(question.explanation && question.explanation.trim().length > 0);
      } else {
        assert.ok(question.modelAnswer && question.modelAnswer.trim().length > 0);
      }
    }
    for (const written of writtenQuestions(practiceTest)) {
      assert.equal(written.kind, "written");
    }
  }
  assert.equal(slugs.size, PRACTICE_TESTS.length);
  assert.ok(totalPracticeQuestions() >= 150);
  assert.equal(findPracticeTest("does-not-exist"), undefined);
  assert.ok(findPracticeTest(PRACTICE_TESTS[0].slug));
});

test("gradeChoice marks correctly and computes percentage", () => {
  const practiceTest = PRACTICE_TESTS[0];
  const choices = choiceQuestions(practiceTest);
  const questions = practiceTest.questions;

  // All correct -> 100%.
  const allCorrect: Record<string, number> = {};
  for (const question of choices) allCorrect[question.id] = question.correct;
  assert.deepEqual(gradeChoice(questions, allCorrect), {
    correct: choices.length,
    total: choices.length,
    percent: 100,
  });

  // All wrong -> 0% and every choice question is returned for retry.
  const allWrong: Record<string, number> = {};
  for (const question of choices) {
    allWrong[question.id] = (question.correct + 1) % question.options.length;
  }
  assert.deepEqual(gradeChoice(questions, allWrong), {
    correct: 0,
    total: choices.length,
    percent: 0,
  });
  assert.deepEqual(
    wrongChoiceIds(questions, allWrong),
    choices.map((question) => question.id),
  );

  // One correct, rest unanswered -> unanswered count as missed too.
  const first = choices[0];
  const partial = { [first.id]: first.correct };
  const graded = gradeChoice(questions, partial);
  assert.equal(graded.correct, 1);
  assert.equal(graded.percent, Math.round((1 / choices.length) * 100));
  const missed = wrongChoiceIds(questions, partial);
  assert.equal(missed.length, choices.length - 1);
  assert.ok(!missed.includes(first.id));
});

test("isQuestionAnswered treats blanks as unanswered", () => {
  const practiceTest = PRACTICE_TESTS[0];
  const choice = choiceQuestions(practiceTest)[0];
  const written = writtenQuestions(practiceTest)[0];
  assert.equal(isQuestionAnswered(choice, undefined), false);
  assert.equal(isQuestionAnswered(choice, 0), true);
  assert.equal(isQuestionAnswered(choice, "A"), false);
  assert.equal(isQuestionAnswered(written, "   "), false);
  assert.equal(isQuestionAnswered(written, "إجابة"), true);
});

test("practice draft saves, reads back and clears on the device", async () => {
  const progress = await import("@/lib/practice-progress");
  const slug = "unit-test-slug";
  assert.equal(progress.readPracticeDraft(slug), null);

  progress.savePracticeDraft(slug, {
    answers: { q1: 2, q2: "نص الإجابة" },
    index: 3,
    startedAt: Date.now(),
    questionIds: ["q1", "q2"],
  });
  const draft = progress.readPracticeDraft(slug);
  assert.ok(draft);
  assert.deepEqual(draft.answers, { q1: 2, q2: "نص الإجابة" });
  assert.equal(draft.index, 3);
  assert.deepEqual(draft.questionIds, ["q1", "q2"]);

  progress.clearPracticeDraft(slug);
  assert.equal(progress.readPracticeDraft(slug), null);

  // A draft older than seven days is ignored and removed.
  progress.savePracticeDraft(slug, {
    answers: { q1: 1 },
    index: 0,
    startedAt: Date.now() - 8 * 24 * 60 * 60 * 1000,
  });
  assert.equal(progress.readPracticeDraft(slug), null);
});
