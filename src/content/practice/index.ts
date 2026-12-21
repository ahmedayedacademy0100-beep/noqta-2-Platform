import { arabicPrep1Test } from "./arabicPrep1";
import { arabicPrep2Test } from "./arabicPrep2";
import { arabicPrep3Test } from "./arabicPrep3";
import { arabicSec1Test } from "./arabicSec1";
import { arabicSec2Test } from "./arabicSec2";
import { arabicSec3Test } from "./arabicSec3";
import { englishBusinessWordsTest } from "./englishBusinessWords";
import { englishDailyWordsTest } from "./englishDailyWords";
import { englishFormalTest } from "./englishFormal";
import { englishIdiomsTest } from "./englishIdioms";
import { englishPhrasalVerbsTest } from "./englishPhrasalVerbs";
import type { PracticeTest } from "./types";

export * from "./types";

/**
 * Every public practice test, ordered by stage then level. Adding a test here
 * automatically adds it to the hub, the home-page showcase, the sitemap
 * (manually kept in public/sitemap.xml) and the quiz runner.
 */
export const PRACTICE_TESTS: PracticeTest[] = [
  arabicPrep1Test,
  arabicPrep2Test,
  arabicPrep3Test,
  arabicSec1Test,
  arabicSec2Test,
  arabicSec3Test,
  englishDailyWordsTest,
  englishBusinessWordsTest,
  englishPhrasalVerbsTest,
  englishIdiomsTest,
  englishFormalTest,
];

export function findPracticeTest(slug: string | undefined): PracticeTest | undefined {
  if (!slug) return undefined;
  return PRACTICE_TESTS.find((test) => test.slug === slug);
}

export function totalPracticeQuestions(): number {
  return PRACTICE_TESTS.reduce((sum, test) => sum + test.questions.length, 0);
}
