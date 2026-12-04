/**
 * Unit 3 Cyber Security Hub — public Supabase browser configuration.
 *
 * Only browser-safe values may live in this file:
 *   - project URL
 *   - publishable (anon) browser key
 *   - schema name
 *   - non-secret runtime toggles
 *
 * Never commit a service-role key, database password, CLI credential
 * or any secret. All privileged access happens server-side via Supabase RLS.
 *
 * `backendMode` controls which submission transport is used:
 *   - "SUPABASE"     -> api.submit_attempt on the shared Supabase project
 *   - "APPS_SCRIPT"  -> existing Google Apps Script /exec endpoints (rollback)
 *
 * Default is SUPABASE for Weeks 1–7 after hosted backend activation. There is
 * NO silent fallback: a Supabase failure remains visible to the learner and
 * the tutor. Query string (`?backend=`) and localStorage
 * (`unit3.backendMode`) overrides are ignored by Unit3BackendMode.
 * Support rollback is an explicit `backendMode` change in this file, not a
 * learner-controlled switch. There is no backend-selection UI.
 *
 * Week 1 split (deterministic, not an error fallback):
 *   Content/formative (getActivity, markSection) remain on Apps Script
 *   because there is no safe Supabase equivalent. Final submission for
 *   U3-W01-* uses authenticated api.submit_attempt via the shared adapter.
 *   GAS submitAttempt is ROLLBACK_ONLY and is not called after a Supabase
 *   failure.
 */
(function () {
  "use strict";

  var VERSION_ALIASES = Object.freeze({
    /*
     * Fallback only when no activity key is available. Outbound Unit 3
     * submits use Unit3ActivityKeyMap.catalogueVersionFor(activityKey)
     * so Weeks 2–7 target Batch B (1.1.0 / 1.2.0 / kept 1.0.0) rather
     * than historical 1.0.0. Never scatter conversion across week scripts.
     */
    "1.0": "1.0.0"
  });

  window.SUPABASE_CONFIG = Object.freeze({
    backend: "supabase",
    module: "unit-3-cyber-security",
    course: "ocr-level-3-it",
    projectUrl: "https://hubwpkrqndorznwzvaer.supabase.co",
    publishableKey: "sb_publishable_SlcVwn-vjm-hTUZlC_UH7g_V3GedixM",
    backendMode: "SUPABASE",
    supportedBackendModes: Object.freeze(["APPS_SCRIPT", "SUPABASE"]),
    activityVersionAliases: VERSION_ALIASES,
    /*
     * Activities that have been catalogued into the Unit 3 Supabase import.
     * Week 1 keys are stored lower-case in Supabase even though the
     * legacy Activity API engine references them upper-case. The submission
     * adapter normalises the outgoing key.
     */
    enabledActivities: Object.freeze([
      "u3-w01-baseline",
      "u3-w01-misconceptions",
      "u3-w01-confidence",
      "u3-w01-definition-choice",
      "u3-w01-what-it-protects",
      "u3-w01-definition-gap",
      "u3-w01-cia",
      "u3-w01-cia-confidentiality",
      "u3-w01-cia-integrity",
      "u3-w01-cia-availability",
      "u3-w01-cia-distinguish",
      "u3-w01-cia-combined",
      "u3-w01-incident-definitions",
      "u3-w01-incident-match",
      "u3-w01-incidents",
      "u3-w01-incident-recognise",
      "u3-w01-incident-distinguish",
      "u3-w01-incident-evidence",
      "u3-w01-cia-incident-pair",
      "u3-w01-cia-incident-justify",
      "u3-w01-cia-incident-challenge",
      "u3-w01-northbank-cia",
      "u3-w01-northbank-incidents",
      "u3-w01-northbank-consequences",
      "u3-w01-thm-prep",
      "u3-w01-thm-retrieval",
      "u3-w01-glossary",
      "u3-w01-session1-review",
      "u3-w01-retrieval",
      "u3-w01-retrieval-cia",
      "u3-w01-retrieval-incidents",
      "u3-w01-retrieval-terms",
      "u3-w01-retrieval-tf",
      "u3-w01-personal-data",
      "u3-w01-organisational-data",
      "u3-w01-state-data",
      "u3-w01-who-is-harmed",
      "u3-w01-cia-threatened",
      "u3-w01-nb-data-holdings",
      "u3-w01-nb-stakeholders",
      "u3-w01-nb-consequences",
      "u3-w01-nb-importance",
      "u3-w01-command-words",
      "u3-w01-identify-vs-describe",
      "u3-w01-command-spot-weak",
      "u3-w01-command-improve",
      "u3-w01-marks-depth",
      "u3-w01-marks-earned",
      "u3-w01-marks-missing",
      "u3-w01-ocr-recognise",
      "u3-w01-ocr-evidence",
      "u3-w01-ocr-select-better",
      "u3-w01-ocr-practice",
      "u3-w01-weak-answer-spot",
      "u3-w01-peer-improvement",
      "u3-w01-improvement-action",
      "week2-session1-retrieval",
      "week2-threat-vulnerability-learning",
      "week2-malware-symptoms",
      "week2-threat-vulnerability-sort",
      "week2-vulnerabilities101-reflection",
      "week2-session2-retrieval",
      "week2-northbank-vulnerability-analysis",
      "week2-six-mark-response-guide",
      "week2-ocr-question-practice",
      "week2-peer-marking-answer-improvement",
      "week2-northbank-vulnerability-register",
      "week3-session1-retrieval",
      "week3-attacker-types-learning",
      "week3-attacker-case-matching",
      "week3-justified-identification",
      "week3-session2-retrieval",
      "week3-ocr-question-practice",
      "week3-peer-marking",
      "week4-session1-retrieval",
      "week4-motivations-learning",
      "week4-targets-methods",
      "week4-northbank-exposure",
      "week4-session2-retrieval",
      "week4-mtm-mapping",
      "week4-analyse-practice",
      "week4-ocr-question-practice",
      "week4-answer-improvement",
      "week4-ethical-review",
      "week5-session1-retrieval",
      "week5-vulnerability-patterns",
      "week5-threat-vulnerability-risk",
      "week5-impacts-learning",
      "week5-impact-classification",
      "week5-ransomware-companion",
      "week5-exercise-debrief",
      "week5-session2-retrieval",
      "week5-stakeholder-grid",
      "week5-impact-analysis",
      "week5-controls-matching",
      "week5-secure-rewrite",
      "week5-ocr-question-practice",
      "week5-answer-improvement",
      "week6-lo2-diagnostic",
      "week6-ethical-learning",
      "week6-ethical-classification",
      "week6-legislation-learning",
      "week6-legislation-matching",
      "week6-operational-considerations",
      "week6-government-initiatives",
      "week6-ncsc-guidance",
      "week6-exercise-decision-record",
      "week6-session1-review",
      "week6-legislation-retrieval",
      "week6-employee-monitoring",
      "week6-stakeholder-debate",
      "week6-discuss-learning",
      "week6-discuss-planner",
      "week6-ocr-question-practice",
      "week6-answer-improvement",
      "week6-revision-organiser",
      "week7-session1-retrieval",
      "week7-risk-management-learning",
      "week7-northbank-risk-register",
      "week7-testing-methods",
      "week7-sandbox-observation",
      "week7-detection-prevention",
      "week7-heightened-threat",
      "week7-session2-retrieval",
      "week7-testing-matching",
      "week7-recommendation-practice",
      "week7-ocr-question-practice",
      "week7-answer-improvement",
      "week8-session1-retrieval",
      "week8-control-categories",
      "week8-physical-controls",
      "week8-hardware-controls",
      "week8-software-controls",
      "week8-patch-management",
      "week8-classifying-controls",
      "week8-selecting-controls",
      "week8-northbank-controls-scenario",
      "week8-ocr-short-answer-practice",
      "week8-session2-retrieval",
      "week8-layered-security",
      "week8-physical-effectiveness",
      "week8-hardware-effectiveness",
      "week8-software-effectiveness",
      "week8-limitations-tradeoffs",
      "week8-weaknesses-in-controls",
      "week8-recommending-improvements",
      "week8-ocr-answer-improvement",
      "week8-extended-scenario-questions",
      "week9-session1-retrieval",
      "week9-why-protect-data",
      "week9-data-at-rest",
      "week9-data-in-transit",
      "week9-data-in-use",
      "week9-cloud-data-protection",
      "week9-access-controls-least-privilege",
      "week9-mobile-removable-storage",
      "week9-northbank-data-protection-scenario",
      "week9-ocr-data-protection-practice",
      "week9-encryption-fundamentals",
      "week9-plaintext-ciphertext-keys",
      "week9-symmetric-encryption",
      "week9-asymmetric-encryption",
      "week9-comparing-encryption-methods",
      "week9-hashing-integrity",
      "week9-encryption-applications",
      "week9-encryption-limitations",
      "week9-northbank-encryption-scenario",
      "week9-ocr-encryption-exam-practice",
      "week9-session2-retrieval",
      "week9-staff-role-permissions",
      "week9-device-management",
      "week9-remote-working",
      "week9-staff-awareness",
      "week9-backup-design",
      "week9-backup-sequence",
      "week9-restoration-and-ransomware",
      "week9-evaluate-procedures",
      "week9-ocr-procedures-practice",
      "week10-session1-retrieval",
      "week10-prevention-and-response",
      "week10-response-stage-sequence",
      "week10-prepare-in-advance",
      "week10-establish-extent",
      "week10-containment",
      "week10-eradication",
      "week10-reduce-impact",
      "week10-recovery",
      "week10-confirm-normal",
      "week10-response-responsibilities",
      "week10-ocr-stage-practice",
      "week10-session2-retrieval",
      "week10-phish-reported",
      "week10-affected-systems",
      "week10-isolate-and-preserve",
      "week10-escalate-and-communicate",
      "week10-remove-the-cause",
      "week10-reduce-disruption",
      "week10-check-backups",
      "week10-restore-and-test",
      "week10-confirm-service",
      "week10-evaluate-response",
      "week10-ocr-incident-practice"
    ])
  });
})();
