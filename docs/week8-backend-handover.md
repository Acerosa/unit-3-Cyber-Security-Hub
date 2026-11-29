# Week 8 Backend Publication Handover

## Identity

- Hub ID: `unit-3-cyber-security`
- Course key: `ocr-level-3-it`
- Curriculum ID: `unit-3-cyber-security-curriculum`
- Package location: `content/unit-3-cyber-security/package.json`

## Versioning

- Previous package version: `0.2.0`
- Proposed package version: `0.3.0`
- Previous curriculum entity version: `0.1.0`
- Proposed curriculum entity version: `0.2.0`

## Week 8 scope

- Week added: `week-8`
- Sessions added: `week-8-session-1`, `week-8-session-2`
- New activities added: `20`
- Existing Week 1 to Week 7 activity IDs and versions: unchanged
- Existing standalone examination activity IDs: unchanged

## New activity identifiers

- `week8-session1-retrieval`
- `week8-control-categories`
- `week8-physical-controls`
- `week8-hardware-controls`
- `week8-software-controls`
- `week8-patch-management`
- `week8-classifying-controls`
- `week8-selecting-controls`
- `week8-northbank-controls-scenario`
- `week8-ocr-short-answer-practice`
- `week8-session2-retrieval`
- `week8-layered-security`
- `week8-physical-effectiveness`
- `week8-hardware-effectiveness`
- `week8-software-effectiveness`
- `week8-limitations-tradeoffs`
- `week8-weaknesses-in-controls`
- `week8-recommending-improvements`
- `week8-ocr-answer-improvement`
- `week8-extended-scenario-questions`

## Activity and marking profile

- Activity versions: all new Week 8 activities set to `1.0.0`
- Marking modes used in Week 8:
  - `single-choice`
  - `classification`
  - `ordering`
  - `short-response` (review-style responses)
  - `reflection` (review-style responses)

## Package integrity

- Learner package answer-key separation uses the existing platform sanitisation contract (`lp.strip.v2` expected server-side)
- Local learner-bundle checks: pass
- SHA-256 checksum (`package.json`): `9d695619a1aa9bb8307df362bb398c581b2094aab4f83861245adbdb5a4fa0bb`

## Projection and assignment expectations

- Expected publication flow:
  - `admin_api.publish_curriculum`
  - `platform.publish_curriculum`
  - `platform.project_curriculum_package`
  - `platform.assert_package_marking_coverage`
- Expected projection impact:
  - +1 week
  - +2 sessions
  - +20 activities
  - New question and marking rows inferred from the package blocks
- Assignment expectation:
  - Follows existing hub-group assignment rules (`open_auto`/`open_explicit` behaviour remains backend-governed)
  - Validate target cohorts before learner-facing release

## Required backend validation checks

1. `platform.assert_package_marking_coverage` returns pass for all Week 8 assessable items.
2. Week 8 activities project into `learning.activities` and `learning.activity_versions`.
3. Week 8 questions project into `learning.questions` and `learning.question_marking`.
4. Target groups receive valid assignment rows and learners do not hit `ACTIVITY_NOT_ASSIGNED`.
5. Existing Week 1 to Week 7 attempts and progress remain unchanged after publication.

## Rollback considerations

- If post-publication validation fails, roll back by reselecting the previous published curriculum package version (`0.2.0`) in backend publication controls.
- Do not delete historical attempts or mutate existing Week 1 to Week 7 identifiers.
