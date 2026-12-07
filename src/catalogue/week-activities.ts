import {
  isCatalogueReactType,
  questionIdFor,
  type ActivityBlockDocument,
  type ActivityDocument,
  type ActivityResult,
  type ActivityScore
} from "@learning-platform/ui";
import type { ContentPackage, WeekPageModel } from "../curriculum/from-package";

export const CATALOGUE_WEEKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

export function isCatalogueWeek(week: number): boolean {
  return CATALOGUE_WEEKS.includes(week);
}

export const CATALOGUE_PROGRESS_SCRIPTS: Record<number, string[]> = {
  1: ["js/core/backend-progress.js"],
  2: ["js/week2-progress.js", "js/core/backend-progress.js"],
  3: ["js/week3-progress.js", "js/core/backend-progress.js"],
  4: ["js/week4-progress.js", "js/core/backend-progress.js"],
  5: ["js/week5-progress.js", "js/core/backend-progress.js"],
  6: ["js/week6-progress.js", "js/core/backend-progress.js"],
  7: ["js/week7-progress.js", "js/core/backend-progress.js"],
  8: ["js/core/backend-progress.js"],
  9: ["js/core/backend-progress.js"],
  10: ["js/core/backend-progress.js"],
  11: ["js/core/backend-progress.js"]
};

/**
 * Existing activity folders — not new routes.
 * Keys are package activity ids; values are `week-N/<slug>/` folder names.
 */
export const WEEK_ACTIVITY_SLUGS: Record<number, Record<string, string>> = {
  1: {
    "u3-w01-baseline": "baseline",
    "u3-w01-misconceptions": "misconceptions",
    "u3-w01-confidence": "confidence",
    "u3-w01-definition-choice": "definition-choice",
    "u3-w01-what-it-protects": "what-it-protects",
    "u3-w01-definition-gap": "definition-gap",
    "u3-w01-cia": "cia",
    "u3-w01-cia-confidentiality": "cia-confidentiality",
    "u3-w01-cia-integrity": "cia-integrity",
    "u3-w01-cia-availability": "cia-availability",
    "u3-w01-cia-distinguish": "cia-distinguish",
    "u3-w01-cia-combined": "cia-combined",
    "u3-w01-incident-definitions": "incident-definitions",
    "u3-w01-incident-match": "incident-match",
    "u3-w01-incidents": "incidents",
    "u3-w01-incident-recognise": "incident-recognise",
    "u3-w01-incident-distinguish": "incident-distinguish",
    "u3-w01-incident-evidence": "incident-evidence",
    "u3-w01-cia-incident-pair": "cia-incident-pair",
    "u3-w01-cia-incident-justify": "cia-incident-justify",
    "u3-w01-cia-incident-challenge": "cia-incident-challenge",
    "u3-w01-northbank-cia": "northbank-cia",
    "u3-w01-northbank-incidents": "northbank-incidents",
    "u3-w01-northbank-consequences": "northbank-consequences",
    "u3-w01-thm-prep": "thm-prep",
    "u3-w01-thm-retrieval": "thm-retrieval",
    "u3-w01-glossary": "glossary",
    "u3-w01-session1-review": "session1-review",
    "u3-w01-retrieval": "retrieval-quiz",
    "u3-w01-retrieval-cia": "retrieval-cia",
    "u3-w01-retrieval-incidents": "retrieval-incidents",
    "u3-w01-retrieval-terms": "retrieval-terms",
    "u3-w01-retrieval-tf": "retrieval-tf",
    "u3-w01-personal-data": "personal-data",
    "u3-w01-organisational-data": "organisational-data",
    "u3-w01-state-data": "state-data",
    "u3-w01-who-is-harmed": "who-is-harmed",
    "u3-w01-cia-threatened": "cia-threatened",
    "u3-w01-nb-data-holdings": "nb-data-holdings",
    "u3-w01-nb-stakeholders": "nb-stakeholders",
    "u3-w01-nb-consequences": "nb-consequences",
    "u3-w01-nb-importance": "nb-importance",
    "u3-w01-command-words": "command-words",
    "u3-w01-identify-vs-describe": "identify-vs-describe",
    "u3-w01-command-spot-weak": "command-spot-weak",
    "u3-w01-command-improve": "command-improve",
    "u3-w01-marks-depth": "marks-depth",
    "u3-w01-marks-earned": "marks-earned",
    "u3-w01-marks-missing": "marks-missing",
    "u3-w01-ocr-recognise": "ocr-recognise",
    "u3-w01-ocr-evidence": "ocr-evidence",
    "u3-w01-ocr-select-better": "ocr-select-better",
    "u3-w01-ocr-practice": "ocr-practice",
    "u3-w01-weak-answer-spot": "weak-answer-spot",
    "u3-w01-peer-improvement": "peer-improvement",
    "u3-w01-improvement-action": "improvement-action"
  },
  2: {
    "week2-session1-retrieval": "session1-retrieval",
    "week2-threat-vulnerability-learning": "threat-vulnerability-learning",
    "week2-malware-symptoms": "malware-symptoms",
    "week2-threat-vulnerability-sort": "threat-vulnerability-sort",
    "week2-vulnerabilities101-reflection": "vulnerabilities101",
    "week2-session2-retrieval": "session2-retrieval",
    "week2-northbank-vulnerability-analysis": "northbank-analysis",
    "week2-six-mark-response-guide": "six-mark-guide",
    "week2-ocr-question-practice": "ocr-practice",
    "week2-peer-marking-answer-improvement": "peer-marking",
    "week2-northbank-vulnerability-register": "vulnerability-register"
  },
  3: {
    "week3-session1-retrieval": "session1-retrieval",
    "week3-attacker-types-learning": "attacker-types-learning",
    "week3-attacker-case-matching": "attacker-case-matching",
    "week3-justified-identification": "justified-identification",
    "week3-session2-retrieval": "session2-retrieval",
    "week3-ocr-question-practice": "ocr-practice",
    "week3-peer-marking": "peer-marking"
  },
  4: {
    "week4-session1-retrieval": "session1-retrieval",
    "week4-motivations-learning": "motivations-learning",
    "week4-targets-methods": "targets-methods",
    "week4-northbank-exposure": "northbank-exposure",
    "week4-session2-retrieval": "session2-retrieval",
    "week4-mtm-mapping": "mtm-mapping",
    "week4-analyse-practice": "analyse-practice",
    "week4-ocr-question-practice": "ocr-practice",
    "week4-answer-improvement": "answer-improvement",
    "week4-ethical-review": "ethical-review"
  },
  5: {
    "week5-session1-retrieval": "session1-retrieval",
    "week5-vulnerability-patterns": "vulnerability-patterns",
    "week5-threat-vulnerability-risk": "threat-vulnerability-risk",
    "week5-impacts-learning": "impacts-learning",
    "week5-impact-classification": "impact-classification",
    "week5-ransomware-companion": "ransomware-companion",
    "week5-exercise-debrief": "exercise-debrief",
    "week5-session2-retrieval": "session2-retrieval",
    "week5-stakeholder-grid": "stakeholder-grid",
    "week5-impact-analysis": "impact-analysis",
    "week5-controls-matching": "controls-matching",
    "week5-secure-rewrite": "secure-rewrite",
    "week5-ocr-question-practice": "ocr-practice",
    "week5-answer-improvement": "answer-improvement"
  },
  6: {
    "week6-lo2-diagnostic": "lo2-diagnostic",
    "week6-ethical-learning": "ethical-learning",
    "week6-ethical-classification": "ethical-classification",
    "week6-legislation-learning": "legislation-learning",
    "week6-legislation-matching": "legislation-matching",
    "week6-operational-considerations": "operational-considerations",
    "week6-government-initiatives": "government-initiatives",
    "week6-ncsc-guidance": "ncsc-guidance",
    "week6-exercise-decision-record": "exercise-decision-record",
    "week6-session1-review": "session1-review",
    "week6-legislation-retrieval": "legislation-retrieval",
    "week6-employee-monitoring": "employee-monitoring",
    "week6-stakeholder-debate": "stakeholder-debate",
    "week6-discuss-learning": "discuss-learning",
    "week6-discuss-planner": "discuss-planner",
    "week6-ocr-question-practice": "ocr-practice",
    "week6-answer-improvement": "answer-improvement",
    "week6-revision-organiser": "revision-organiser"
  },
  7: {
    "week7-session1-retrieval": "session1-retrieval",
    "week7-risk-management-learning": "risk-management-learning",
    "week7-northbank-risk-register": "risk-register",
    "week7-testing-methods": "testing-methods",
    "week7-sandbox-observation": "sandbox-observation",
    "week7-detection-prevention": "detection-prevention",
    "week7-heightened-threat": "heightened-threat",
    "week7-session2-retrieval": "session2-retrieval",
    "week7-testing-matching": "testing-matching",
    "week7-recommendation-practice": "recommendation-practice",
    "week7-ocr-question-practice": "ocr-practice",
    "week7-answer-improvement": "answer-improvement"
  },
  8: {
    "week8-session1-retrieval": "session1-retrieval",
    "week8-control-categories": "control-categories",
    "week8-physical-controls": "physical-controls",
    "week8-hardware-controls": "hardware-controls",
    "week8-software-controls": "software-controls",
    "week8-patch-management": "patch-management",
    "week8-classifying-controls": "classifying-controls",
    "week8-selecting-controls": "selecting-controls",
    "week8-northbank-controls-scenario": "northbank-controls-scenario",
    "week8-ocr-short-answer-practice": "ocr-short-answer-practice",
    "week8-session2-retrieval": "session2-retrieval",
    "week8-layered-security": "layered-security",
    "week8-physical-effectiveness": "physical-effectiveness",
    "week8-hardware-effectiveness": "hardware-effectiveness",
    "week8-software-effectiveness": "software-effectiveness",
    "week8-limitations-tradeoffs": "limitations-tradeoffs",
    "week8-weaknesses-in-controls": "weaknesses-in-controls",
    "week8-recommending-improvements": "recommending-improvements",
    "week8-ocr-answer-improvement": "ocr-answer-improvement",
    "week8-extended-scenario-questions": "extended-scenario-questions"
  },
  9: {
    "week9-session1-retrieval": "session1-retrieval",
    "week9-why-protect-data": "why-protect-data",
    "week9-data-at-rest": "data-at-rest",
    "week9-data-in-transit": "data-in-transit",
    "week9-data-in-use": "data-in-use",
    "week9-cloud-data-protection": "cloud-data-protection",
    "week9-access-controls-least-privilege": "access-controls-least-privilege",
    "week9-mobile-removable-storage": "mobile-removable-storage",
    "week9-northbank-data-protection-scenario": "northbank-data-protection-scenario",
    "week9-ocr-data-protection-practice": "ocr-data-protection-practice",
    "week9-encryption-fundamentals": "encryption-fundamentals",
    "week9-plaintext-ciphertext-keys": "plaintext-ciphertext-keys",
    "week9-symmetric-encryption": "symmetric-encryption",
    "week9-asymmetric-encryption": "asymmetric-encryption",
    "week9-comparing-encryption-methods": "comparing-encryption-methods",
    "week9-hashing-integrity": "hashing-integrity",
    "week9-encryption-applications": "encryption-applications",
    "week9-encryption-limitations": "encryption-limitations",
    "week9-northbank-encryption-scenario": "northbank-encryption-scenario",
    "week9-ocr-encryption-exam-practice": "ocr-encryption-exam-practice",
    "week9-session2-retrieval": "session2-retrieval",
    "week9-staff-role-permissions": "staff-role-permissions",
    "week9-device-management": "device-management",
    "week9-remote-working": "remote-working",
    "week9-staff-awareness": "staff-awareness",
    "week9-backup-design": "backup-design",
    "week9-backup-sequence": "backup-sequence",
    "week9-restoration-and-ransomware": "restoration-and-ransomware",
    "week9-evaluate-procedures": "evaluate-procedures",
    "week9-ocr-procedures-practice": "ocr-procedures-practice"
  },
  10: {
    "week10-what-would-you-do-first": "what-would-you-do-first",
    "week10-why-response-plans": "why-response-plans",
    "week10-who-is-responsible": "who-is-responsible",
    "week10-reporting-and-escalation": "reporting-and-escalation",
    "week10-establishing-extent": "establishing-extent",
    "week10-confirmed-or-suspected": "confirmed-or-suspected",
    "week10-interpreting-alerts": "interpreting-alerts",
    "week10-understanding-containment": "understanding-containment",
    "week10-choosing-containment": "choosing-containment",
    "week10-containment-disruption": "containment-disruption",
    "week10-containment-or-eradication": "containment-or-eradication",
    "week10-removing-threat": "removing-threat",
    "week10-response-decision-making": "response-decision-making",
    "week10-session1-knowledge-check": "session1-knowledge-check",
    "week10-session2-retrieval": "session2-retrieval",
    "week10-reducing-impact": "reducing-impact",
    "week10-maintaining-services": "maintaining-services",
    "week10-recovering-systems": "recovering-systems",
    "week10-are-backups-safe": "are-backups-safe",
    "week10-restoring-services": "restoring-services",
    "week10-confirming-normal": "confirming-normal",
    "week10-monitoring-after-recovery": "monitoring-after-recovery",
    "week10-preserving-evidence": "preserving-evidence",
    "week10-evidence-integrity": "evidence-integrity",
    "week10-prioritising-actions": "prioritising-actions",
    "week10-evaluating-response": "evaluating-response",
    "week10-complete-incident-case": "complete-incident-case",
    "week10-applied-knowledge-challenge": "applied-knowledge-challenge"
  },
  11: {
    "week11-after-recovery": "after-recovery",
    "week11-responding-or-reporting": "responding-or-reporting",
    "week11-why-incident-reports": "why-incident-reports",
    "week11-report-structure": "report-structure",
    "week11-where-evidence-belongs": "where-evidence-belongs",
    "week11-writing-incident-title": "writing-incident-title",
    "week11-objective-description": "objective-description",
    "week11-understanding-categorisation": "understanding-categorisation",
    "week11-categorising-incidents": "categorising-incidents",
    "week11-borderline-incidents": "borderline-incidents",
    "week11-attacker-techniques": "attacker-techniques",
    "week11-attacker-capability": "attacker-capability",
    "week11-technique-motivation-capability": "technique-motivation-capability",
    "week11-session1-knowledge-check": "session1-knowledge-check",
    "week11-session2-retrieval": "session2-retrieval",
    "week11-identifying-impacts": "identifying-impacts",
    "week11-direct-indirect-costs": "direct-indirect-costs",
    "week11-calculating-cost": "calculating-cost",
    "week11-recording-response": "recording-response",
    "week11-evaluating-effectiveness": "evaluating-effectiveness",
    "week11-evidence-or-assumption": "evidence-or-assumption",
    "week11-recurring-weaknesses": "recurring-weaknesses",
    "week11-identifying-trends": "identifying-trends",
    "week11-improving-arrangements": "improving-arrangements",
    "week11-justified-recommendations": "justified-recommendations",
    "week11-completing-incident-report": "completing-incident-report",
    "week11-reviewing-incident-report": "reviewing-incident-report",
    "week11-applied-knowledge-challenge": "applied-knowledge-challenge"
  }
};

export type CatalogueSequenceItem = {
  id: string;
  title: string;
  slug: string;
};

export function slugForCatalogueActivity(week: number, activityId: string): string {
  return WEEK_ACTIVITY_SLUGS[week]?.[activityId] || activityId.replace(new RegExp(`^week${week}-`), "");
}

export function catalogueActivityIdFromSlug(week: number, slug: string | undefined): string | null {
  if (!slug) return null;
  const match = Object.entries(WEEK_ACTIVITY_SLUGS[week] || {}).find(([, value]) => value === slug);
  if (match) return match[0];
  if (week === 1 && /^u3-w01-/i.test(slug)) return slug.toLowerCase();
  return `week${week}-${slug}`;
}

/** Resolve package activity id from Week 1 Apps Script / query ids (U3-W01-*). */
export function catalogueActivityIdFromLegacyId(activityId: string | undefined): string | null {
  if (!activityId) return null;
  const normalised = activityId.trim().toLowerCase().replace(/_/g, "-");
  if (WEEK_ACTIVITY_SLUGS[1]?.[normalised]) return normalised;
  return null;
}

export function catalogueSequence(model: WeekPageModel | null, week: number): CatalogueSequenceItem[] {
  if (!model) return [];
  return model.sessions.flatMap((session) =>
    session.activities.map((item) => ({
      id: item.id,
      title: item.title,
      slug: slugForCatalogueActivity(week, item.id)
    }))
  );
}

export function neighboursInSequence(sequence: CatalogueSequenceItem[], activityId: string | null) {
  const index = sequence.findIndex((item) => item.id === activityId);
  return {
    previous: index > 0 ? sequence[index - 1] : null,
    next: index >= 0 && index < sequence.length - 1 ? sequence[index + 1] : null
  };
}

/** TryHackMe / external room: keep the practical shell and add catalogue reflection. */
export const WEEK_HYBRID_ACTIVITY_IDS: Record<number, string[]> = {
  2: ["week2-vulnerabilities101-reflection"]
};

/**
 * Practical engines the package only stubs — keep the existing activity UI.
 * Expand carefully per week; OCR shells, peer-marking, multi-field registers.
 */
export const WEEK_HOST_ACTIVITY_IDS: Record<number, string[]> = {
  2: [
    "week2-northbank-vulnerability-analysis",
    "week2-ocr-question-practice",
    "week2-peer-marking-answer-improvement",
    "week2-northbank-vulnerability-register"
  ],
  3: ["week3-ocr-question-practice", "week3-peer-marking"],
  4: [
    "week4-answer-improvement",
    "week4-mtm-mapping",
    "week4-northbank-exposure",
    "week4-analyse-practice"
  ],
  5: [
    "week5-ocr-question-practice",
    "week5-answer-improvement",
    "week5-stakeholder-grid",
    "week5-impact-analysis"
  ],
  6: [
    "week6-ocr-question-practice",
    "week6-answer-improvement",
    "week6-discuss-planner",
    "week6-stakeholder-debate",
    "week6-revision-organiser",
    "week6-exercise-decision-record",
    "week6-legislation-matching",
    "week6-government-initiatives",
    "week6-ncsc-guidance",
    "week6-discuss-learning"
  ],
  7: [
    "week7-ocr-question-practice",
    "week7-answer-improvement",
    "week7-northbank-risk-register",
    "week7-heightened-threat"
  ]
};

export type CataloguePlayerMode = "catalogue" | "hybrid" | "host";

function optionCount(block: ActivityBlockDocument): number {
  return ((block.content && block.content.options) || []).length;
}

export function isScorableReactBlock(block: ActivityBlockDocument): boolean {
  const type = String(block.type || "").toLowerCase();
  if (type === "classification") return true;
  if (type === "drag-drop" || type === "fill-gap" || type === "phrase-completion") return true;
  if (type === "single-choice" || type === "option-cards") return optionCount(block) > 0;
  return false;
}

function activityHasCatalogueReactBlock(activity: ActivityDocument | null): boolean {
  return Boolean(
    activity
    && (activity.blocks || []).some((block) => isCatalogueReactType(block.type))
  );
}

export function cataloguePlayerMode(week: number, activityId: string | null, activity: ActivityDocument | null): CataloguePlayerMode {
  if (!activityId) return "host";
  if ((WEEK_HYBRID_ACTIVITY_IDS[week] || []).includes(activityId)) return "hybrid";
  if ((WEEK_HOST_ACTIVITY_IDS[week] || []).includes(activityId)) return "host";
  // Catalogue for MCQ/classification/text — including text-only Week 1 reflections.
  if (activityHasCatalogueReactBlock(activity)) return "catalogue";
  return "host";
}

export function activityUsesCataloguePlayer(activity: ActivityDocument | null): boolean {
  return activityHasCatalogueReactBlock(activity);
}

export function catalogueReflectionActivity(activity: ActivityDocument): ActivityDocument {
  return {
    ...activity,
    blocks: (activity.blocks || []).filter((block) => {
      const type = String(block.type || "").toLowerCase();
      return type === "reflection" || type === "short-response";
    })
  };
}

export function catalogueActivity(pkg: ContentPackage, activityId: string): ActivityDocument | null {
  const activity = (pkg.activities || []).find((item) => item.id === activityId) as ActivityDocument | undefined;
  if (!activity) return null;
  const title = activity.metadata?.title;
  return {
    ...activity,
    blocks: (activity.blocks || []).flatMap((block) => {
      if (String(block.id).endsWith("source-remainder")) return [];
      const text = String((block.content as { text?: string } | undefined)?.text || "");
      if (block.type === "heading" && title && text === title) return [];
      const type = String(block.type || "").toLowerCase();
      if ((type === "single-choice" || type === "option-cards") && optionCount(block) === 0) {
        const prompt = String((block.content as { prompt?: string } | undefined)?.prompt || text);
        return [{
          ...block,
          type: "short-response",
          content: { ...(block.content || {}), prompt, text: prompt }
        }];
      }
      return [block];
    })
  };
}

export function blockScorableTotal(block: ActivityBlockDocument): number {
  if (!isScorableReactBlock(block)) return 0;
  const type = String(block.type || "").toLowerCase();
  if (type === "classification" || type === "drag-drop") {
    return ((block.content && block.content.items) || []).length;
  }
  if (type === "fill-gap" || type === "phrase-completion") {
    const gaps = (block.content && block.content.gaps) || [];
    return gaps.length || 1;
  }
  return 1;
}

export function scorableBlocks(activity: ActivityDocument | null | undefined): ActivityBlockDocument[] {
  return (activity?.blocks || []).filter((block) => isCatalogueReactType(block.type) && isScorableReactBlock(block));
}

export function sumScores(scores: Record<string, ActivityScore>): ActivityScore {
  return Object.values(scores).reduce(
    (total, score) => ({
      correct: total.correct + score.correct,
      total: total.total + score.total
    }),
    { correct: 0, total: 0 }
  );
}

export function activityScoreFromResults(
  blocks: ActivityBlockDocument[],
  results: Record<string, ActivityResult>
): ActivityScore {
  return blocks.reduce(
    (total, block) => {
      const result = results[questionIdFor(block)];
      return {
        correct: total.correct + (result?.score?.correct || 0),
        total: total.total + blockScorableTotal(block)
      };
    },
    { correct: 0, total: 0 }
  );
}
