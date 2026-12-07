import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { activityFromPackage, weekPageFromPackage } from "./from-package";
import { applyUnit3Curriculum } from "./apply-runtime";
import { configureBundledPackage, runtimeContentPackage } from "./runtime-weeks";
import {
  CATALOGUE_WEEKS,
  catalogueActivity,
  cataloguePlayerMode,
  catalogueSequence,
  isCatalogueWeek,
  neighboursInSequence,
  WEEK_ACTIVITY_SLUGS
} from "../catalogue/week-activities";
import pkg from "../../content/unit-3-cyber-security/package.json";

beforeAll(() => {
  configureBundledPackage(pkg as import("./from-package").ContentPackage);
});

declare global {
  interface Window {
    Week2ThreatVulnerabilitySort?: { title?: string; cards?: Array<{ id: string }> };
  }
}

afterEach(() => {
  delete window.__lpPackage;
  delete window.__lpLivePackage;
  delete window.__lpPublishedCurriculum;
  delete window.Week2ThreatVulnerabilitySort;
  document.body.removeAttribute("data-curriculum-source");
});

describe("Unit 3 package hydration", () => {
  it("enables catalogue weeks 1–7 with slug maps for every week", () => {
    expect(CATALOGUE_WEEKS).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    CATALOGUE_WEEKS.forEach((week) => {
      expect(isCatalogueWeek(week)).toBe(true);
      expect(Object.keys(WEEK_ACTIVITY_SLUGS[week] || {}).length).toBeGreaterThan(0);
    });
  });

  it("restores sort cards from published blocks rather than Git banks", () => {
    const restored = activityFromPackage(pkg, "week2-threat-vulnerability-sort");
    expect(restored?.title).toBe("Threat or Vulnerability Sort");
    const cards = restored?.cards as Array<{ id: string }> | undefined;
    expect(Array.isArray(cards)).toBe(true);
    expect(cards?.[0]?.id).toBe("sort-01");
  });

  it("restores Week 2 retrieval options with Week 1 text and optionId fields", () => {
    const restored = activityFromPackage(pkg, "week2-session1-retrieval");
    const questions = restored?.questions as Array<{
      prompt?: string;
      options?: Array<{ optionId?: string; text?: string; id?: string; label?: string }>;
      correctIndex?: number;
      correctOptionId?: string;
    }>;
    expect(questions?.[0]?.prompt).toBe("Which statement best describes cyber security?");
    const options = questions?.[0]?.options || [];
    expect(options.length).toBe(4);
    expect(options[0]?.text).toBeTruthy();
    expect(options[0]?.optionId).toBeTruthy();
    expect(options[0]?.text).not.toBe("[object Object]");
    expect(options[0]?.text).not.toMatch(/\[object Object\]/);
    expect(typeof questions?.[0]?.correctIndex).toBe("number");
    expect(questions?.[0]?.correctIndex).toBeGreaterThanOrEqual(0);
    const correct = options[questions?.[0]?.correctIndex || 0];
    expect(correct?.optionId).toBe(questions?.[0]?.correctOptionId);
    expect(correct?.text).toMatch(/Protecting systems/);
  });

  it("applies a mutated published title without reading week data files", () => {
    const edited = structuredClone(pkg);
    const activity = edited.activities.find((item) => item.id === "week2-threat-vulnerability-sort");
    if (!activity) throw new Error("missing activity");
    activity.metadata.title = "Admin edited sort title";
    applyUnit3Curriculum({
      source: "published",
      package: edited,
      state: { state: "PUBLISHED" }
    }, window);
    expect(window.__lpPublishedCurriculum).toBe(true);
    expect(document.body.dataset.curriculumSource).toBe("published");
    expect(window.Week2ThreatVulnerabilitySort?.title).toBe("Admin edited sort title");
  });

  it("builds Week 2 sessions from the packaged curriculum", () => {
    const page = weekPageFromPackage(pkg, "week-2");
    expect(page?.week.title).toBe("Threats and Vulnerabilities");
    expect(page?.sessions.map((session) => session.id)).toEqual([
      "week-2-session-1",
      "week-2-session-2"
    ]);
    const ids = page?.sessions.flatMap((session) => session.activities.map((item) => item.id)) || [];
    expect(ids).toContain("week2-session1-retrieval");
    expect(ids).toContain("week2-threat-vulnerability-sort");
    expect(ids).toContain("week2-vulnerabilities101-reflection");
    const sequence = catalogueSequence(page, 2);
    expect(sequence[0]?.slug).toBe("session1-retrieval");
    expect(neighboursInSequence(sequence, "week2-session1-retrieval").next?.slug).toBe("threat-vulnerability-learning");
    expect(neighboursInSequence(sequence, "week2-northbank-vulnerability-register").next).toBeNull();
    expect(cataloguePlayerMode(2, "week2-session1-retrieval", catalogueActivity(pkg, "week2-session1-retrieval"))).toBe("catalogue");
    expect(cataloguePlayerMode(2, "week2-threat-vulnerability-sort", catalogueActivity(pkg, "week2-threat-vulnerability-sort"))).toBe("catalogue");
    expect(cataloguePlayerMode(2, "week2-vulnerabilities101-reflection", catalogueActivity(pkg, "week2-vulnerabilities101-reflection"))).toBe("hybrid");
    expect(cataloguePlayerMode(2, "week2-northbank-vulnerability-register", catalogueActivity(pkg, "week2-northbank-vulnerability-register"))).toBe("host");
    expect(cataloguePlayerMode(2, "week2-ocr-question-practice", catalogueActivity(pkg, "week2-ocr-question-practice"))).toBe("host");
    expect(cataloguePlayerMode(2, "week2-six-mark-response-guide", catalogueActivity(pkg, "week2-six-mark-response-guide"))).toBe("catalogue");
    expect(cataloguePlayerMode(1, "u3-w01-baseline", catalogueActivity(pkg, "u3-w01-baseline"))).toBe("catalogue");
    expect(cataloguePlayerMode(3, "week3-session1-retrieval", catalogueActivity(pkg, "week3-session1-retrieval"))).toBe("catalogue");
    expect(cataloguePlayerMode(3, "week3-attacker-case-matching", catalogueActivity(pkg, "week3-attacker-case-matching"))).toBe("catalogue");
    expect(cataloguePlayerMode(3, "week3-justified-identification", catalogueActivity(pkg, "week3-justified-identification"))).toBe("catalogue");
    expect(cataloguePlayerMode(3, "week3-ocr-question-practice", catalogueActivity(pkg, "week3-ocr-question-practice"))).toBe("host");
    expect(cataloguePlayerMode(3, "week3-peer-marking", catalogueActivity(pkg, "week3-peer-marking"))).toBe("host");
  });

  it("expands Week 1 sessions to 28 activities each while keeping existing IDs", () => {
    const page = weekPageFromPackage(pkg, "week-1");
    const session1 = page?.sessions[0].activities.map((item) => item.id) || [];
    const session2 = page?.sessions[1].activities.map((item) => item.id) || [];
    expect(session1).toHaveLength(28);
    expect(session2).toHaveLength(28);
    expect(new Set([...session1, ...session2]).size).toBe(56);
    for (const id of [
      "u3-w01-baseline",
      "u3-w01-cia",
      "u3-w01-incidents",
      "u3-w01-glossary",
      "u3-w01-retrieval",
      "u3-w01-command-words",
      "u3-w01-ocr-practice",
      "u3-w01-peer-improvement"
    ]) {
      expect([...session1, ...session2]).toContain(id);
    }
    expect(session1[0]).toBe("u3-w01-baseline");
    expect(session1[session1.length - 1]).toBe("u3-w01-session1-review");
    expect(session2[0]).toBe("u3-w01-retrieval");
    expect(session2[session2.length - 1]).toBe("u3-w01-improvement-action");
    expect(catalogueSequence(page, 1)).toHaveLength(56);
    expect(WEEK_ACTIVITY_SLUGS[1]?.["u3-w01-incident-match"]).toBe("incident-match");
    expect(cataloguePlayerMode(1, "u3-w01-misconceptions", catalogueActivity(pkg, "u3-w01-misconceptions"))).toBe("catalogue");
    expect(cataloguePlayerMode(1, "u3-w01-ocr-practice", catalogueActivity(pkg, "u3-w01-ocr-practice"))).toBe("catalogue");
  });

  it("fills live-missing Week 1 activities from the bundled package", () => {
    const live = structuredClone(pkg);
    live.activities = (live.activities || []).filter((item) => {
      if (!String(item.id).startsWith("u3-w01-")) return true;
      return [
        "u3-w01-baseline",
        "u3-w01-cia",
        "u3-w01-incidents",
        "u3-w01-glossary",
        "u3-w01-retrieval",
        "u3-w01-command-words",
        "u3-w01-ocr-practice",
        "u3-w01-peer-improvement"
      ].includes(item.id);
    });
    const merged = runtimeContentPackage(live);
    expect(merged.activities?.find((item) => item.id === "u3-w01-misconceptions")?.metadata?.title)
      .toBe("Spotting Week 1 misconceptions");
    expect(merged.activities?.find((item) => item.id === "u3-w01-baseline")?.metadata?.title)
      .toBe("Baseline Knowledge Check");
    const page = weekPageFromPackage(merged, "week-1");
    expect(page?.sessions[0].activities).toHaveLength(28);
    expect(page?.sessions[1].activities).toHaveLength(28);
    expect(page?.sessions[0].activities[1].title).toBe("Spotting Week 1 misconceptions");
  });

  it("uses a mix of Week 1 catalogue interaction types rather than only multiple choice", () => {
    const ids = Object.keys(WEEK_ACTIVITY_SLUGS[1] || {});
    const types = new Map<string, number>();
    for (const id of ids) {
      const activity = catalogueActivity(pkg, id);
      const seen = new Set<string>();
      for (const block of activity?.blocks || []) {
        const type = String(block.type || "").toLowerCase();
        if (!type || type === "heading" || type === "paragraph" || type === "callout" || type === "markdown") continue;
        seen.add(type);
      }
      for (const type of seen) types.set(type, (types.get(type) || 0) + 1);
    }
    expect(types.get("single-choice") || 0).toBeGreaterThan(0);
    expect(types.get("classification") || 0).toBeGreaterThan(0);
    expect(types.get("drag-drop") || 0).toBeGreaterThan(0);
    expect(types.get("fill-gap") || 0).toBeGreaterThan(0);
    expect(types.get("ordering") || 0).toBeGreaterThan(0);
    expect(types.get("short-response") || 0).toBeGreaterThan(0);
    expect(types.get("reflection") || 0).toBeGreaterThan(0);
    const interactiveActivities = ids.length;
    expect((types.get("single-choice") || 0) / interactiveActivities).toBeLessThan(0.85);
  });

  it("keeps Week 1 drag-drop catalogue IDs projectable", () => {
    const catalogueId = /^[A-Za-z0-9._:-]+$/;
    const ids = Object.keys(WEEK_ACTIVITY_SLUGS[1] || {});
    for (const id of ids) {
      const activity = catalogueActivity(pkg, id);
      for (const block of activity?.blocks || []) {
        if (String(block.type || "").toLowerCase() !== "drag-drop") continue;
        const content = (block.content || {}) as {
          questionId?: string;
          items?: Array<{ id?: string }>;
          targets?: Array<{ id?: string }>;
          correct?: Record<string, string>;
        };
        expect(content.questionId, `${id} questionId`).toMatch(catalogueId);
        for (const item of content.items || []) {
          expect(item.id, `${id} item ${item.id}`).toMatch(catalogueId);
        }
        for (const target of content.targets || []) {
          expect(target.id, `${id} target ${target.id}`).toMatch(catalogueId);
        }
        for (const [itemId, targetId] of Object.entries(content.correct || {})) {
          expect(itemId, `${id} correct key ${itemId}`).toMatch(catalogueId);
          expect(targetId, `${id} correct value ${targetId}`).toMatch(catalogueId);
        }
      }
    }
  });

  it("filters planned session activities before rendering", () => {
    const edited = structuredClone(pkg);
    const session = edited.sessions.find((item) => item.id === "week-2-session-2");
    if (!session?.metadata) throw new Error("missing week-2-session-2");
    session.metadata.status = "planned";
    const page = weekPageFromPackage(edited, "week-2");
    expect(page?.sessions[0].accessible).toBe(true);
    expect(page?.sessions[1].accessible).toBe(false);
    expect(page?.sessions[1].activities).toEqual([]);
    expect(page?.sessions[1].summary).toBe("Not released yet");
    const sequence = catalogueSequence(page, 2);
    expect(sequence.some((item) => item.id === "week2-session2-retrieval")).toBe(false);
    expect(sequence.some((item) => item.id === "week2-session1-retrieval")).toBe(true);
  });

  it("live planned week-2-session-1 overlays bundled available and hides those activities", () => {
    const live = structuredClone(pkg);
    const session = live.sessions.find((item) => item.id === "week-2-session-1");
    if (!session?.metadata) throw new Error("missing week-2-session-1");
    session.metadata.status = "planned";
    const page = weekPageFromPackage(runtimeContentPackage(live), "week-2");
    expect(page?.sessions[0].id).toBe("week-2-session-1");
    expect(page?.sessions[0].accessible).toBe(false);
    expect(page?.sessions[0].summary).toBe("Not released yet");
    expect(page?.sessions[0].activities).toEqual([]);
    const sequence = catalogueSequence(page, 2);
    expect(sequence.some((item) => item.id === "week2-malware-symptoms")).toBe(false);
    expect(sequence.some((item) => item.id === "week2-threat-vulnerability-sort")).toBe(false);
  });

  it("live available week-2-session-1 keeps malware and sort activities accessible", () => {
    const live = structuredClone(pkg);
    const session = live.sessions.find((item) => item.id === "week-2-session-1");
    if (!session?.metadata) throw new Error("missing week-2-session-1");
    session.metadata.status = "available";
    const page = weekPageFromPackage(runtimeContentPackage(live), "week-2");
    expect(page?.sessions[0].accessible).toBe(true);
    const ids = page?.sessions[0].activities.map((item) => item.id) || [];
    expect(ids).toContain("week2-malware-symptoms");
    expect(ids).toContain("week2-threat-vulnerability-sort");
    expect(ids).toContain("week2-session1-retrieval");
    expect(ids).toContain("week2-threat-vulnerability-learning");
    const sequence = catalogueSequence(page, 2);
    expect(sequence.some((item) => item.id === "week2-malware-symptoms")).toBe(true);
    expect(sequence.some((item) => item.id === "week2-threat-vulnerability-sort")).toBe(true);
  });

  it("keeps later planned weeks closed when only week 2 session 1 is posted", () => {
    const live = structuredClone(pkg);
    for (const week of live.weeks || []) {
      if (week.id === "week-1" || week.id === "week-2") {
        if (week.metadata) week.metadata.status = "available";
      } else if (week.metadata) {
        week.metadata.status = "planned";
      }
    }
    const week3 = weekPageFromPackage(runtimeContentPackage(live), "week-3");
    expect(week3?.week.status).toBe("planned");
    expect(week3?.sessions.every((session) => session.accessible === false)).toBe(true);
    expect(week3?.sessions.flatMap((session) => session.activities)).toEqual([]);
  });

  it("keeps bundled available sessions when live publication omits session status", () => {
    const live = structuredClone(pkg);
    for (const session of live.sessions || []) {
      if (session.metadata && "status" in session.metadata) {
        const metadata = session.metadata as { status?: string };
        delete metadata.status;
      }
    }
    const page = weekPageFromPackage(runtimeContentPackage(live), "week-2");
    expect(page?.sessions.length).toBeGreaterThan(1);
    expect(page?.sessions.every((session) => session.accessible)).toBe(true);
    expect(page?.sessions[1].activities.length).toBeGreaterThan(0);
  });

  it("keeps a planned week closed even when a session is available", () => {
    const edited = structuredClone(pkg);
    const week = edited.weeks.find((item) => item.id === "week-2");
    if (!week?.metadata) throw new Error("missing week-2");
    week.metadata.status = "planned";
    const page = weekPageFromPackage(edited, "week-2");
    expect(page?.sessions.every((session) => session.accessible === false)).toBe(true);
    expect(page?.sessions.flatMap((session) => session.activities)).toEqual([]);
  });

  it("restores Week 3 case matching as classification with case registry fields", () => {
    const activity = catalogueActivity(pkg, "week3-attacker-case-matching");
    const blocks = activity?.blocks || [];
    expect(blocks.some((block) => block.type === "classification")).toBe(true);
    expect(blocks.some((block) => block.type === "short-response")).toBe(true);
    expect(blocks.some((block) => block.type === "reflection")).toBe(false);
    const restored = activityFromPackage(pkg, "week3-attacker-case-matching");
    expect((restored?.cases as unknown[] | undefined)?.length).toBe(8);
    expect((restored?.attackerOptions as unknown[] | undefined)?.length).toBe(8);
    expect((restored?.cards as Array<{ correctType?: string }> | undefined)?.[0]?.correctType).toBeTruthy();
  });

  it("restores Week 3 justified identification as short-response blocks", () => {
    const activity = catalogueActivity(pkg, "week3-justified-identification");
    const blocks = activity?.blocks || [];
    const shorts = blocks.filter((block) => block.type === "short-response");
    expect(shorts.length).toBe(4);
    expect(shorts.every((block) => Number((block.content as { minChars?: number }).minChars || 0) >= 150)).toBe(true);
    expect(blocks.some((block) => block.type === "reflection")).toBe(false);
  });

  it("restores Week 4 targets-methods as classification and ethical-review as short-response", () => {
    expect(cataloguePlayerMode(4, "week4-targets-methods", catalogueActivity(pkg, "week4-targets-methods"))).toBe("catalogue");
    expect(cataloguePlayerMode(4, "week4-ethical-review", catalogueActivity(pkg, "week4-ethical-review"))).toBe("catalogue");
    expect(cataloguePlayerMode(4, "week4-mtm-mapping", catalogueActivity(pkg, "week4-mtm-mapping"))).toBe("host");
    expect(cataloguePlayerMode(4, "week4-northbank-exposure", catalogueActivity(pkg, "week4-northbank-exposure"))).toBe("host");
    expect(cataloguePlayerMode(4, "week4-analyse-practice", catalogueActivity(pkg, "week4-analyse-practice"))).toBe("host");
    expect(cataloguePlayerMode(4, "week4-ocr-question-practice", catalogueActivity(pkg, "week4-ocr-question-practice"))).toBe("catalogue");

    const targets = catalogueActivity(pkg, "week4-targets-methods");
    expect((targets?.blocks || []).some((block) => block.type === "classification")).toBe(true);
    expect((targets?.blocks || []).some((block) => block.type === "short-response")).toBe(true);
    expect((targets?.blocks || []).some((block) => block.type === "reflection")).toBe(false);
    const restoredTargets = activityFromPackage(pkg, "week4-targets-methods");
    expect((restoredTargets?.classificationItems as unknown[] | undefined)?.length).toBe(8);
    expect((restoredTargets?.targetCategories as unknown[] | undefined)?.length).toBe(4);
    expect(restoredTargets?.attackerOptions).toBeUndefined();

    const ethical = catalogueActivity(pkg, "week4-ethical-review");
    const shorts = (ethical?.blocks || []).filter((block) => block.type === "short-response");
    expect(shorts.length).toBe(3);
    expect((ethical?.blocks || []).some((block) => block.type === "reflection")).toBe(false);
  });

  it("restores Week 5 impact-classification and exercise-debrief catalogue shapes", () => {
    expect(cataloguePlayerMode(5, "week5-impact-classification", catalogueActivity(pkg, "week5-impact-classification"))).toBe("catalogue");
    expect(cataloguePlayerMode(5, "week5-exercise-debrief", catalogueActivity(pkg, "week5-exercise-debrief"))).toBe("catalogue");
    expect(cataloguePlayerMode(5, "week5-ransomware-companion", catalogueActivity(pkg, "week5-ransomware-companion"))).toBe("catalogue");
    expect(cataloguePlayerMode(5, "week5-stakeholder-grid", catalogueActivity(pkg, "week5-stakeholder-grid"))).toBe("host");
    expect(cataloguePlayerMode(5, "week5-impact-analysis", catalogueActivity(pkg, "week5-impact-analysis"))).toBe("host");

    const classify = catalogueActivity(pkg, "week5-impact-classification");
    const classifyBlock = (classify?.blocks || []).find((block) => block.type === "classification");
    expect(classifyBlock).toBeTruthy();
    const items = ((classifyBlock?.content as { items?: Array<{ id: string; correctCategoryId?: string }> }).items) || [];
    expect(items).toHaveLength(8);
    // Primary teaching answers for ambiguous multi-accept items (see D2c port script).
    expect(items.find((item) => item.id === "c6")?.correctCategoryId).toBe("More than one category");
    expect(items.find((item) => item.id === "c7")?.correctCategoryId).toBe("More than one category");
    expect(items.find((item) => item.id === "c2")?.correctCategoryId).toBe("Disruption");
    expect((classify?.blocks || []).some((block) => block.type === "short-response")).toBe(true);
    expect((classify?.blocks || []).some((block) => block.type === "reflection")).toBe(false);

    const debrief = catalogueActivity(pkg, "week5-exercise-debrief");
    expect((debrief?.blocks || []).filter((block) => block.type === "classification")).toHaveLength(1);
    expect((debrief?.blocks || []).filter((block) => block.type === "ordering")).toHaveLength(1);
    expect((debrief?.blocks || []).filter((block) => block.type === "short-response")).toHaveLength(1);
    expect((debrief?.blocks || []).some((block) => block.type === "reflection")).toBe(false);

    const companion = catalogueActivity(pkg, "week5-ransomware-companion");
    expect((companion?.blocks || []).some((block) => block.type === "classification")).toBe(true);
    expect((companion?.blocks || []).some((block) => block.type === "ordering")).toBe(true);
    expect(JSON.stringify(companion).includes("ncsc.gov.uk")).toBe(false);

    expect(cataloguePlayerMode(5, "week5-vulnerability-patterns", catalogueActivity(pkg, "week5-vulnerability-patterns"))).toBe("catalogue");
    expect(cataloguePlayerMode(5, "week5-threat-vulnerability-risk", catalogueActivity(pkg, "week5-threat-vulnerability-risk"))).toBe("catalogue");
    expect(cataloguePlayerMode(5, "week5-controls-matching", catalogueActivity(pkg, "week5-controls-matching"))).toBe("catalogue");
    expect(cataloguePlayerMode(5, "week5-secure-rewrite", catalogueActivity(pkg, "week5-secure-rewrite"))).toBe("catalogue");

    const patterns = catalogueActivity(pkg, "week5-vulnerability-patterns");
    expect((patterns?.blocks || []).filter((block) => block.type === "single-choice")).toHaveLength(8);
    expect((patterns?.blocks || []).some((block) => block.type === "short-response")).toBe(true);
    expect((patterns?.blocks || []).some((block) => block.type === "reflection")).toBe(false);

    const terms = catalogueActivity(pkg, "week5-threat-vulnerability-risk");
    const termsBlock = (terms?.blocks || []).find((block) => block.type === "classification");
    const termItems = ((termsBlock?.content as { items?: Array<{ id: string; correctCategoryId?: string }> }).items) || [];
    expect(termItems).toHaveLength(8);
    expect(termItems.find((item) => item.id === "t1")?.correctCategoryId).toBe("Vulnerability");
    expect(termItems.find((item) => item.id === "t2")?.correctCategoryId).toBe("Threat");
    expect(termItems.find((item) => item.id === "t3")?.correctCategoryId).toBe("Risk");
    expect((terms?.blocks || []).some((block) => block.type === "short-response")).toBe(true);

    const controls = catalogueActivity(pkg, "week5-controls-matching");
    const controlBlock = (controls?.blocks || []).find((block) => block.type === "classification");
    const controlItems = ((controlBlock?.content as { items?: Array<{ id: string; correctCategoryId?: string }> }).items) || [];
    expect(controlItems).toHaveLength(8);
    expect(controlItems.find((item) => item.id === "c1")?.correctCategoryId).toBe("Patching and updates");
    expect(controlItems.find((item) => item.id === "c3")?.correctCategoryId).toBe("Input validation");
    expect((controls?.blocks || []).some((block) => block.type === "short-response")).toBe(true);

    const rewrite = catalogueActivity(pkg, "week5-secure-rewrite");
    expect((rewrite?.blocks || []).filter((block) => block.type === "single-choice")).toHaveLength(6);
    expect((rewrite?.blocks || []).some((block) => block.type === "short-response")).toBe(true);

    const page = weekPageFromPackage(pkg, "week-5");
    const ids = page?.sessions.flatMap((session) => session.activities.map((item) => item.id)) || [];
    expect(ids).toContain("week5-vulnerability-patterns");
    expect(ids).toContain("week5-threat-vulnerability-risk");
    expect(ids).toContain("week5-controls-matching");
    expect(ids).toContain("week5-secure-rewrite");
    const sequence = catalogueSequence(page, 5);
    expect(neighboursInSequence(sequence, "week5-session1-retrieval").next?.slug).toBe("vulnerability-patterns");
    expect(neighboursInSequence(sequence, "week5-impact-analysis").next?.slug).toBe("controls-matching");
  });

  it("restores Week 6 ethical-classification and written catalogue shapes", () => {
    expect(cataloguePlayerMode(6, "week6-ethical-classification", catalogueActivity(pkg, "week6-ethical-classification"))).toBe("catalogue");
    expect(cataloguePlayerMode(6, "week6-operational-considerations", catalogueActivity(pkg, "week6-operational-considerations"))).toBe("catalogue");
    expect(cataloguePlayerMode(6, "week6-employee-monitoring", catalogueActivity(pkg, "week6-employee-monitoring"))).toBe("catalogue");
    expect(cataloguePlayerMode(6, "week6-legislation-matching", catalogueActivity(pkg, "week6-legislation-matching"))).toBe("host");
    expect(cataloguePlayerMode(6, "week6-government-initiatives", catalogueActivity(pkg, "week6-government-initiatives"))).toBe("host");
    expect(cataloguePlayerMode(6, "week6-ncsc-guidance", catalogueActivity(pkg, "week6-ncsc-guidance"))).toBe("host");
    expect(cataloguePlayerMode(6, "week6-discuss-learning", catalogueActivity(pkg, "week6-discuss-learning"))).toBe("host");

    const classify = catalogueActivity(pkg, "week6-ethical-classification");
    const classifyBlock = (classify?.blocks || []).find((block) => block.type === "classification");
    expect(classifyBlock).toBeTruthy();
    const items = ((classifyBlock?.content as { items?: Array<{ id: string; correctCategoryId?: string }> }).items) || [];
    expect(items).toHaveLength(8);
    // Primary teaching answers for multi-accept items (D3a): prefer Unethical when law needs more facts.
    expect(items.find((item) => item.id === "e1")?.correctCategoryId).toBe("Unethical");
    expect(items.find((item) => item.id === "e5")?.correctCategoryId).toBe("Unethical");
    expect(items.find((item) => item.id === "e3")?.correctCategoryId).toBe("Both unethical and unlawful");
    expect((classify?.blocks || []).some((block) => block.type === "short-response")).toBe(true);
    expect((classify?.blocks || []).some((block) => block.type === "reflection")).toBe(false);

    const operational = catalogueActivity(pkg, "week6-operational-considerations");
    expect((operational?.blocks || []).filter((block) => block.type === "short-response")).toHaveLength(8);
    expect((operational?.blocks || []).some((block) => block.type === "reflection")).toBe(false);

    const monitoring = catalogueActivity(pkg, "week6-employee-monitoring");
    expect((monitoring?.blocks || []).filter((block) => block.type === "short-response")).toHaveLength(6);
    expect((monitoring?.blocks || []).some((block) => block.type === "reflection")).toBe(false);
  });

  it("restores Week 7 testing-matching and written catalogue shapes", () => {
    expect(cataloguePlayerMode(7, "week7-testing-matching", catalogueActivity(pkg, "week7-testing-matching"))).toBe("catalogue");
    expect(cataloguePlayerMode(7, "week7-recommendation-practice", catalogueActivity(pkg, "week7-recommendation-practice"))).toBe("catalogue");
    expect(cataloguePlayerMode(7, "week7-sandbox-observation", catalogueActivity(pkg, "week7-sandbox-observation"))).toBe("catalogue");
    expect(cataloguePlayerMode(7, "week7-northbank-risk-register", catalogueActivity(pkg, "week7-northbank-risk-register"))).toBe("host");
    expect(cataloguePlayerMode(7, "week7-heightened-threat", catalogueActivity(pkg, "week7-heightened-threat"))).toBe("host");

    const classify = catalogueActivity(pkg, "week7-testing-matching");
    const classifyBlock = (classify?.blocks || []).find((block) => block.type === "classification");
    expect(classifyBlock).toBeTruthy();
    const items = ((classifyBlock?.content as { items?: Array<{ id: string; correctCategoryId?: string }> }).items) || [];
    expect(items).toHaveLength(8);
    // Preferred teaching answers; alternatives remain in remainder only (no multi-correct UI).
    expect(items.find((item) => item.id === "m3")?.correctCategoryId).toBe("Security functionality testing");
    expect(items.find((item) => item.id === "m5")?.correctCategoryId).toBe("NIDS");
    expect(items.find((item) => item.id === "m7")?.correctCategoryId).toBe("Anomaly-based detection");
    expect(items.find((item) => item.id === "m8")?.correctCategoryId).toBe("Signature-based detection");
    expect((classify?.blocks || []).some((block) => block.type === "short-response")).toBe(true);
    expect((classify?.blocks || []).some((block) => block.type === "reflection")).toBe(false);

    const recommendation = catalogueActivity(pkg, "week7-recommendation-practice");
    expect((recommendation?.blocks || []).filter((block) => block.type === "short-response")).toHaveLength(7);
    expect((recommendation?.blocks || []).some((block) => block.type === "reflection")).toBe(false);

    const sandbox = catalogueActivity(pkg, "week7-sandbox-observation");
    expect((sandbox?.blocks || []).filter((block) => block.type === "short-response")).toHaveLength(6);
    expect((sandbox?.blocks || []).some((block) => block.type === "reflection")).toBe(false);
  });

  it("meets D3c catalogue coverage and writing inserts for Weeks 1–7", () => {
    const week1Baseline = catalogueActivity(pkg, "u3-w01-baseline");
    expect((week1Baseline?.blocks || []).some((block) => block.type === "single-choice")).toBe(true);
    expect((week1Baseline?.blocks || []).some((block) => block.type === "short-response")).toBe(true);

    const week1Incidents = catalogueActivity(pkg, "u3-w01-incidents");
    expect((week1Incidents?.blocks || []).some((block) => block.type === "classification")).toBe(true);
    expect((week1Incidents?.blocks || []).some((block) => block.type === "short-response")).toBe(true);

    const week1Retrieval = catalogueActivity(pkg, "u3-w01-retrieval");
    expect((week1Retrieval?.blocks || []).filter((block) => block.type === "single-choice").length).toBeGreaterThanOrEqual(4);

    const insertIds = [
      "week2-threat-vulnerability-learning",
      "week2-threat-vulnerability-sort",
      "week2-six-mark-response-guide",
      "week3-attacker-types-learning",
      "week4-motivations-learning",
      "week4-targets-methods",
      "week5-impacts-learning",
      "week5-vulnerability-patterns",
      "week5-threat-vulnerability-risk",
      "week5-controls-matching",
      "week5-secure-rewrite",
      "week6-ethical-learning",
      "week6-legislation-retrieval",
      "week7-risk-management-learning",
      "week7-session2-retrieval"
    ];
    for (const id of insertIds) {
      const activity = catalogueActivity(pkg, id);
      expect(
        (activity?.blocks || []).some((block) => block.type === "short-response"),
        `${id} should include a writing checkpoint`
      ).toBe(true);
    }

    for (const week of [1, 2, 3, 4, 5, 6, 7, 8] as const) {
      const ids = Object.keys(WEEK_ACTIVITY_SLUGS[week] || {});
      const catalogueActs = ids
        .map((id) => ({ id, activity: catalogueActivity(pkg, id), mode: cataloguePlayerMode(week, id, catalogueActivity(pkg, id)) }))
        .filter((row) => row.mode === "catalogue" || row.mode === "hybrid");
      const types = new Set<string>();
      for (const row of catalogueActs) {
        for (const block of row.activity?.blocks || []) {
          const type = String(block.type || "").toLowerCase();
          if (type === "single-choice" || type === "option-cards") types.add("sc");
          if (type === "classification") types.add("cl");
          if (type === "short-response" || type === "reflection") types.add("wr");
        }
      }
      expect(types.has("sc"), `week ${week} single-choice`).toBe(true);
      expect(types.has("cl"), `week ${week} classification`).toBe(true);
      expect(types.has("wr"), `week ${week} writing`).toBe(true);
    }
  });
});
