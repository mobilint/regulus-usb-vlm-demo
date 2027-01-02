import enQuestions from "./locales/en.json";
import koQuestions from "./locales/ko.json";
import jaQuestions from "./locales/ja.json";
import zhQuestions from "./locales/zh.json";
import { ExampleQuestion } from "../settings";

type QuestionKey = keyof typeof enQuestions;
type LocaleQuestionMap = Record<QuestionKey, string>;

const QUESTIONS_BY_LANGUAGE: Record<string, LocaleQuestionMap> = {
  en: enQuestions,
  ko: koQuestions,
  ja: jaQuestions,
  zh: zhQuestions,
};

const QUESTION_KEYS_BY_IMAGE: Record<string, QuestionKey[]> = {
  "people.jpg": ["people_overview", "people_count"],
  "crossroad.jpg": ["crossroad_overview", "crossroad_traffic"],
  "ai_suspicious.png": ["suspicious_overview", "suspicious_reason"],
  "ai_fire.png": ["fire_overview", "fire_risk"],
};

function flatten(byImage: LocaleQuestionMap): ExampleQuestion[] {
  return Object.entries(QUESTION_KEYS_BY_IMAGE).flatMap(([image, keys]) =>
    keys.map((key) => ({ image, question: byImage[key] })),
  );
}

export const exampleQuestionsByLanguage: Record<string, ExampleQuestion[]> =
  Object.fromEntries(
    Object.entries(QUESTIONS_BY_LANGUAGE).map(([lang, byImage]) => [lang, flatten(byImage)]),
  );
