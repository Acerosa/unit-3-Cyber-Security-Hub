/**
 * Shared activity block builders for Weeks 10 and 11.
 * Mirrors the patterns in scripts/author-weeks-9-10.mjs.
 */

export const ANSWER_GUIDANCE =
  "Use point, then how or why, then a consequence, then a link to the organisation in the question. A completed response is saved for review; it is not an automatic mark.";

export const blockBase = (id, type, content) => ({
  schema: "lp.content.block",
  schemaVersion: "0.1.0",
  id,
  version: "0.1.0",
  metadata: {},
  relationships: {},
  type,
  content
});

export const heading = (activityId, text) =>
  blockBase(`${activityId}-title`, "heading", { text, level: 2 });

export const paragraph = (activityId, key, text) =>
  blockBase(`${activityId}-${key}`, "paragraph", { text });

export const callout = (activityId, key, text) =>
  blockBase(`${activityId}-${key}`, "callout", { text });

export const choice = (activityId, key, prompt, options, correctOptionId, feedback) =>
  blockBase(`${activityId}-q-${key}`, "single-choice", {
    formative: true,
    retry: true,
    questionId: `${activityId}:${key}`,
    sourceQuestionId: key,
    prompt,
    options: options.map(([id, label]) => ({ id, label })),
    correctOptionId,
    feedback: { correct: feedback, incorrect: feedback },
    sourceType: "single"
  });

export const classify = (activityId, key, prompt, categories, items, feedback) =>
  blockBase(`${activityId}-${key}`, "classification", {
    formative: true,
    retry: true,
    questionId: `${activityId}:${key}`,
    sourceQuestionId: key,
    prompt,
    categories: categories.map(([id, label]) => ({ id, label })),
    items: items.map(([id, text, correctCategoryId, explanation]) => ({
      id,
      text,
      correctCategoryId,
      explanation
    })),
    feedback: { correct: feedback, incorrect: feedback }
  });

export const order = (activityId, key, prompt, items, feedback) =>
  blockBase(`${activityId}-${key}`, "ordering", {
    formative: true,
    retry: true,
    questionId: `${activityId}:${key}`,
    sourceQuestionId: key,
    prompt,
    items: items.map(([id, label]) => ({ id, label })),
    correctOrder: items.map(([id]) => id),
    feedback: { correct: feedback, incorrect: feedback }
  });

export const written = (activityId, key, prompt, minChars, guidance = ANSWER_GUIDANCE) =>
  blockBase(`${activityId}-${key}`, "short-response", {
    formative: true,
    questionId: `${activityId}:${key}`,
    sourceQuestionId: key,
    prompt,
    minChars,
    guidance
  });

export const reflect = (activityId, key, prompt) =>
  blockBase(`${activityId}-${key}`, "reflection", {
    formative: true,
    questionId: `${activityId}:${key}`,
    sourceQuestionId: key,
    prompt
  });

export function activity({ id, title, summary, activityType, outcome = "LO4", blocks }) {
  return {
    schema: "lp.content.activity",
    schemaVersion: "0.1.0",
    id,
    version: "1.0.0",
    metadata: {
      title,
      status: "available",
      summary,
      href: null,
      activityType,
      runtimeGlobal: null
    },
    relationships: {
      learningOutcomes: [outcome],
      assignment: "formative-practice",
      questions: [],
      assets: []
    },
    blocks: [heading(id, title), ...blocks]
  };
}

export function shell({ week, title, description, page, activitySlug, view }) {
  const depth = view === "week" ? ".." : "../..";
  const moduleSrc = view === "week" ? "../src/main.tsx" : "../../src/main.tsx";
  const bootstrap = view === "week" ? "../js/core/theme-bootstrap.js?v=2" : "../../js/core/theme-bootstrap.js?v=2";
  const attrs = [
    `data-page="${page}"`,
    `data-section="week-${week}"`,
    `data-root="${depth}"`,
    `data-view="${view}"`,
    `data-week="${week}"`
  ];
  if (activitySlug) attrs.push(`data-activity="${activitySlug}"`);
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#0b1f33">
  <link rel="icon" href="data:,">
  <title>${title}</title>
  <script src="${bootstrap}"></script>
</head>
<body ${attrs.join(" ")}>
  <noscript><p>JavaScript is required for the Unit 3 Cyber Security Hub.</p></noscript>
  <div id="root"></div>
  <template id="unit3-page-body"></template>
  <script type="module" src="${moduleSrc}"></script>
</body>
</html>
`;
}

export function slugOf(id, week) {
  return id.replace(new RegExp(`^week${week}-`), "");
}
