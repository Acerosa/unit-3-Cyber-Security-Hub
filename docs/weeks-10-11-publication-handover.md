# Weeks 9–11 Publication Handover

This package publishes Week 9 (data protection, encryption and procedures), replaces the unpublished Week 10 draft from content package `0.5.0`, and adds Week 11 (incident reports). Weeks 9–11 ship as `planned`. Weeks 1–8 remain `available`.

## Implementation commit

- Branch: `feat/lo4-incident-response-and-reporting`
- Authoring entry point (Weeks 10–11): `scripts/author-weeks-10-11/author.mjs`
- Week 9 student-facing language refined in package `0.6.0` without changing activity IDs

## Identity

- Hub ID: `unit-3-cyber-security`
- Course key: `ocr-level-3-it`
- Curriculum ID: `unit-3-cyber-security-curriculum`
- Package location: `content/unit-3-cyber-security/`
- Bundled snapshot: `content/unit-3-cyber-security/package.json`

## Versioning

| Entity | Value |
| --- | --- |
| Publication `package_version` | **`0.6.0`** (must be greater than live production; confirm live before publish) |
| Content package | **`0.6.0`** |
| Curriculum entity | **`0.5.0`** |
| Hub entity | **`0.5.0`** |
| Root `hubVersion` / npm package | **`0.6.0`** |
| `source_package_version` | `0.1.0` |

Confirm live production `package_version` immediately before publish. Do not publish an older candidate over a newer live package.

## Visibility to ship

| Object | Status |
| --- | --- |
| Weeks 1–8 and their sessions | `available` |
| `week-9` and both Week 9 sessions | `planned` |
| `week-10`, `week-10-session-1`, `week-10-session-2` | `planned` |
| `week-11`, `week-11-session-1`, `week-11-session-2` | `planned` |

Do not activate Weeks 9–11 as part of this release. Frontend navigation and direct activity routes block anything that is not `available`.

## Student-facing week titles

| Teaching week | Title |
| --- | --- |
| 9 | Data Protection, Encryption and Procedures |
| 10 | Responding to a Cyber Security Incident |
| 11 | Cyber Security Incident Reports |

Internal metadata retains LO3 / LO4 mapping. Student-facing teaching text does not expose OCR, LO identifiers or specification section numbers. Applied practice activities use titles such as "Applied Knowledge Challenge".

## Counts

| Session | Activity cards | Projected progress units (hub proxy) |
| --- | --- | --- |
| Week 9 Session 1 | 18 | 77 |
| Week 9 Session 2 | 12 | 53 |
| Week 10 Session 1 | 14 | 61 |
| Week 10 Session 2 | 14 | 67 |
| Week 11 Session 1 | 14 | 71 |
| Week 11 Session 2 | 14 | 71 |

Package totals: **11 weeks**, **22 sessions**, **238 activities**.

Week 10–11 interactive blocks (approximate after workload trim):

| Type | Count |
| --- | --- |
| single-choice | 63 |
| classification | 41 |
| ordering | 7 |
| short-response | 47 |

Platform projection remains authoritative after publish. Optional directed-study callouts do not inflate mandatory progress denominators.

## Canonical Northbank incident

Shared record: `scripts/author-weeks-10-11/northbank-incident.mjs` (`NB-2026-0417-RIV`).

- Week 10 teaches response through progressive disclosure and a complete multi-stage case.
- Week 11 reuses the same facts for reporting and is self-contained (does not require Week 10 completion).
- Confirmed costs: 14 × £45 = £630 IT time + £180 cover = **£810**; potential notification **£1,200**.

## Backend dependencies

Same `load_package` plus `canonical_json` publication path as Weeks 8–9.

1. Confirm production publication version.
2. Run `validate-curriculum-publication-preflight.mjs` against package `0.6.0`.
3. Publish content package `0.6.0` with curriculum entity `0.5.0` and hub entity `0.5.0`.
4. Confirm Weeks 1–8 stay `available` and Weeks 9–11 stay `planned`.
5. Deploy the frontend that contains this package (merge to `unit-3-Cyber-Security-Hub` / `main` for Pages).
6. Activate individual sessions later with `admin_api.set_session_visibility`.

No API contract change is required. Python `validate_package` may still report `ordering` as an unsupported interactive type; that caveat already applies to earlier weeks. Platform projection and marking remain authoritative.

## Expected learner impact on publish (planned)

Publishing planned Weeks 9–11 may increase catalogue and progress denominators for enrolled learners even before activation, depending on how the platform projects planned content into progress totals. Confirm denominator deltas from the preflight / platform projection before teaching activation. Existing Week 1–8 attempts remain tied to existing activity versions. Replacing unpublished Week 10 draft IDs does not affect production learner records because that draft was never published.

## Release boundary for this document

Controlled production release of package `0.6.0` with Weeks 9–11 `planned` is in scope when approved. Activation of Weeks 9–11 remains a separate approval.
