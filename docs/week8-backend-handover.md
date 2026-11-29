# Week 8 Backend Publication Handover

## Identity

- Hub ID: `unit-3-cyber-security`
- Course key: `ocr-level-3-it`
- Curriculum ID: `unit-3-cyber-security-curriculum`
- Package location: `content/unit-3-cyber-security/`
- Bundled package snapshot: `content/unit-3-cyber-security/package.json`

## Implementation

- Feature branch: `feat/unit3-week-8-security-controls`
- Content implementation baseline: `e65013783640cdb23b42ae137a631cc2f8eb84ee`
- Final release-preparation commit: tip of this branch (visibility `planned`, OCR mapping, payload checksum `25136e09…`, handover + visibility tests)
- Base production frontend deploy SHA (pre–Week 8): `26d5afdbfccd69870d9e0b079a64acc3f55b2879`
- Do **not** confuse with T Level package `0.4.48`

## Versioning

- Previous content package version (production body): `0.2.0`
- Proposed content package version: `0.3.0` (unpublished; retained)
- Previous curriculum entity version: `0.1.0`
- Proposed curriculum entity version: `0.2.0`
- Production active publication version: `0.2.45` (publication semver; independent of content `0.2.0`)
- Proposed publication package_version: `0.3.0` (must be `> 0.2.45`; `source_package_version` remains `0.1.0`)

## Week 8 visibility configuration

| Object | Status |
| --- | --- |
| `week-8` | `planned` |
| `week-8-session-1` | `planned` |
| `week-8-session-2` | `planned` |

Weeks 1–7 remain `available`.

Activation after production publish: use `admin_api.set_session_visibility` / `platform.set_session_visibility` to set sessions (and resulting week status) to `available`. Do **not** rely on a post-publish flip that creates an exposure window; ship the payload already `planned`.

### Visibility limitations (verified)

- Frontend runtime blocks navigation, week routes, and direct activity routes when week/session status is not `available`.
- Projection still bootstraps `learning.activity_assignments` for active course groups with existing module assignments **regardless of planned/available**.
- Progress denominators can therefore increase when Week 8 is published as `planned`.
- Backend formative marking, draft, and submission endpoints enforce assignment (`ACTIVITY_NOT_ASSIGNED`) and version checks; they do **not** independently enforce planned week/session visibility. Planned visibility is **not** complete backend access protection.

## Final publication payload

| Field | Value |
| --- | --- |
| Assembly | `load_package(content/unit-3-cyber-security)` + `canonical_json` via `learning-platform-backend/scripts/import` |
| Command | `python3` using `content_package.load_package` / `canonical_json` (same contract as `generate-curriculum-publication-seed.py`) |
| Format | `lp.content.package` JSON |
| Content package version | `0.3.0` |
| Curriculum entity version | `0.2.0` |
| Complete canonical SHA-256 | `25136e09b9cf6a933901499a12f4907d295e096e0778c10580f97dbf1a86f6de` |
| Previous (pre-planned) checksum | `83463d9944a3622b61a20610a1b1e0e8824175df6e01ccaa5922045977cef529` (superseded by visibility change) |
| Bundled `package.json` SHA-256 | `c1cc72d4631019dca65554967a88372fd25d8ad6572b96f53f1d88057dea0414` |
| Artifact location (gitignored) | `learning-platform-backend/supabase/data/generated/unit3-week8-publication-payload.json` |

## Final activity and question inventory

| Metric | Count |
| --- | --- |
| Weeks | 8 |
| Sessions | 16 |
| Total package activities (incl. standalone) | 152 |
| Week 8 activities | 20 |
| Week 8 assessable UI blocks | 65 |
| Week 8 progress units / projected questions | 71 |
| Week 8 marking specs (expected) | 71 |

Assessable UI block breakdown: single-choice 51, classification 2, ordering 1, short-response 9, reflection 2.

Projected DB modes (from prior isolated validation): `single-choice` 51, `classification` 8, `ordering-exact` 1, `completion` 11. Classification/ordering expand beyond UI block count.

### New activity identifiers (all version `1.0.0`)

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

Standalone examination activities unchanged: `u3-lo12-timed-mini-mock`, `u3-lo12-answer-writing`, `u3-lo12-reflection` (version `0.1.0`).

## OCR specification mapping (Y/507/5001, Version 3)

Authoritative source: [OCR Unit 3 Cyber security PDF](https://www.ocr.org.uk/Images/267352-cyber-security.pdf).

Week 8 scope is **LO3 3.3 Cyber security controls** — physical, hardware and software access controls, plus justification of effectiveness in context. Week 7 already covers 3.1 risk management and 3.2 testing/monitoring (see LO3 `coverageNote`).

| OCR specification reference | Required knowledge | Week 8 activity | Coverage status | Classification |
| --- | --- | --- | --- | --- |
| LO3 3.3 physical — biometric access | Know biometric access as a physical control | `week8-physical-controls`, `week8-classifying-controls`, effectiveness activities | Covered | Explicit requirement |
| LO3 3.3 physical — swipe cards | Know swipe cards as a physical control | `week8-physical-controls`, classifying/selecting | Covered | Explicit requirement |
| LO3 3.3 physical — alarms | Know alarms as a physical control | `week8-physical-controls`, `week8-physical-effectiveness` | Covered | Explicit requirement |
| LO3 3.3 hardware — cable locks | Know cable locks as a hardware control | `week8-hardware-controls`, `week8-hardware-effectiveness` | Covered | Explicit requirement |
| LO3 3.3 hardware — safes | Know safes as a hardware control | `week8-hardware-controls`, classifying/scenario | Covered | Explicit requirement |
| LO3 3.3 software — firewalls | Know firewalls as a software control | `week8-software-controls`, `week8-software-effectiveness` | Covered | Explicit requirement |
| LO3 3.3 software — anti-malware | Know anti-malware as a software control | `week8-software-controls`, effectiveness/weaknesses | Covered | Explicit requirement |
| LO3 3.3 software — OS updates | Know operating system updates as a software control | `week8-software-controls`, `week8-patch-management` | Covered | Explicit requirement |
| LO3 3.3 software — patch management | Know patch management | `week8-patch-management`, session retrievals | Covered | Explicit requirement |
| LO3 3.3 — justify effectiveness in context | Understanding and justification of control effectiveness | `week8-*-effectiveness`, `week8-northbank-controls-scenario`, OCR practice/extended scenarios | Covered | Explicit requirement (exemplification) |
| LO3 3.3 — control characteristics / selection | Characteristics and selection of controls | `week8-control-categories`, `week8-selecting-controls`, layered security, trade-offs | Covered | Explicit / supporting |
| LO3 3.3 data — in use / at rest / in-transit / cloud | Data control states | — | **Deferred** (not Week 8 scope) | Explicit requirement (later week) |
| LO3 3.3 encryption — disks/databases/files/removable/mobile | Encryption controls | Brief supporting mentions only | **Deferred** for full teaching | Explicit requirement (later week) |
| LO3 3.3 cryptography | Cryptography | — | **Deferred** | Explicit requirement (later week) |
| LO3 3.3 devices — HDDs/external/USBs | Device controls | — | **Deferred** | Explicit requirement (later week) |
| LO3 3.3 procedures — access mgmt, backup, remote working, device mgmt, accounts, training | Procedural controls | Backup appears only as supporting contrast | **Deferred** | Explicit requirement (later week) |
| LO3 3.3 emerging technologies | Emerging control technologies | — | **Deferred** | Explicit requirement (later week) |
| LO3 3.1 / 3.2 | Risk management; testing and monitoring | Covered in Week 7 | Out of Week 8 scope | Prior week |
| Contemporary industry scenario (Northbank) | Apply controls in organisational context | `week8-northbank-controls-scenario` | Covered | Contemporary industry example |
| Exam-style writing | Short-answer / improvement practice | `week8-ocr-short-answer-practice`, `week8-ocr-answer-improvement`, `week8-extended-scenario-questions` | Covered | Supporting / extension |

No technical inaccuracies requiring content edits were found in the Week 8 physical/hardware/software teaching set. Deferred 3.3 topics are intentional sequencing, not Week 8 defects. LO metadata was not modified.

## Marking specification coverage

Prior isolated backend validation (payload before planned visibility; marking content unchanged):

- Assessable blocks: 65
- Resolved marking specs: 71 / 71 (100%)
- Modes: `single-choice`, `classification`, `ordering-exact`, `completion` (short-response/reflection → review)
- Exhaustive formative: 71/71
- Draft/submit persistence: pass
- Learner sanitisation: `lp.strip.v2`

Visibility-only metadata change does **not** alter marking structures. Re-run publish-time assert and a smoke formative check against the **new checksum** before production publish.

## Assignment projection and progress denominators

- Expected: +20 required Week 8 assignments for active Unit 3 groups that already have module assignments (`open_explicit` / `closed` cohorts observed in production).
- No `open_auto` Unit 3 groups observed.
- Denominator change: +20 required activities; +71 question-level progress units for assigned learners.
- Planned status does **not** prevent assignment bootstrap.

## Required backend revalidation (modified payload)

**Still applicable (content/marking unchanged):** exhaustive formative behavioural conclusions; identity preservation conclusions; sanitisation contract; assignment policy shape.

**Must repeat against checksum `25136e09…`:**

1. `platform.validate` / curriculum schema validation
2. `platform.assert_package_marking_coverage`
3. Isolated `publish_curriculum` + projection counts (+20 / 71 / 71)
4. Confirm published package week/session statuses are `planned`
5. Learner package strip check (`lp.strip.v2`)
6. Assignment bootstrap count (+20) without live cohort mutation in production
7. Confirm Weeks 1–7 identities/versions unchanged after projection

## Production release sequence

1. Confirm production Unit 3 still `0.2.45` and functions `publish_curriculum` / `project_curriculum_package` / `assert_package_marking_coverage` / `set_session_visibility` / `strip_learner_answer_keys` remain present.
2. Verify payload SHA `25136e09b9cf6a933901499a12f4907d295e096e0778c10580f97dbf1a86f6de`.
3. Complete isolated backend revalidation of the planned payload.
4. Publish publication `package_version=0.3.0` (or next semver `> 0.2.45`) with `source_package_version=0.1.0`.
5. Verify projection, marking coverage, planned visibility in stored learner/staff packages, assignment bootstrap.
6. Deploy frontend containing this feature commit.
7. Activate Week 8 via `set_session_visibility` when teaching is ready.
8. End-to-end learner smoke test.

Unit 3 Week 8 (~152 activities) is **not** dependent on the undeployed T Level publish-timeout assert optimisation unless production evidence shows otherwise.

## Rollback procedure

- Publications are immutable except `published` → `superseded`.
- Rollback = restore previous package as draft → review → publish a new superseding version (reactivate prior content shape).
- Do not delete learner attempts.
- Keep Week 8 `planned` or force planned via `set_session_visibility` if premature exposure occurs.
- Frontend rollback is a separate Pages deploy.
- Historical Week 1–7 attempts remain tied to existing activity versions.

## Package integrity notes

- Learner answer-key separation uses `lp.strip.v2` server-side.
- Python interactive-type validator may flag legacy fill-gap/ordering evidence; **platform** validation is authoritative for publication.
