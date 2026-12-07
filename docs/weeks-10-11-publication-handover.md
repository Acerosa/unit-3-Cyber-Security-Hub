# Weeks 10 and 11 Publication Handover

This package replaces the unpublished Week 10 draft that shipped inside content package `0.5.0` on the Week 9 branch. Week 9 content is unchanged. Week 10 is expanded to the curriculum planner's 28-activity structure. Week 11 (incident reports) is new.

## Implementation commit

- Branch: `feat/lo4-incident-response-and-reporting`
- Commit: `8afacb3140518c915d55aa55d7c8ebddd69182b1`

## Identity

- Hub ID: `unit-3-cyber-security`
- Course key: `ocr-level-3-it`
- Curriculum ID: `unit-3-cyber-security-curriculum`
- Package location: `content/unit-3-cyber-security/`
- Bundled snapshot: `content/unit-3-cyber-security/package.json`
- Authoring entry point: `scripts/author-weeks-10-11/author.mjs`

## Versioning

| Entity | Previous unpublished candidate | This package |
| --- | --- | --- |
| Publication `package_version` | `0.5.0` (never treat as live until published) | next publish must be **greater than live production**. Use **`0.6.0`** if production is still `0.3.5` or if `0.5.0` was never published. |
| Content package | `0.5.0` | **`0.6.0`** |
| Curriculum entity | `0.4.0` (in `0.5.0` candidate) | **`0.5.0`** |
| Hub entity | `0.4.0` | **`0.5.0`** |
| Root `hubVersion` / npm package | `0.5.0` | **`0.6.0`** |
| `source_package_version` | `0.1.0` | keep `0.1.0` |

Confirm live production `package_version` immediately before publish. Do not publish an older candidate over a newer live package.

## Visibility to ship

| Object | Status |
| --- | --- |
| Weeks 1–8 and their sessions | `available` |
| `week-9` and both Week 9 sessions | `planned` |
| `week-10`, `week-10-session-1`, `week-10-session-2` | `planned` |
| `week-11`, `week-11-session-1`, `week-11-session-2` | `planned` |

Do not activate Weeks 9–11 as part of this preparation. Frontend navigation and direct activity routes block anything that is not `available`.

## Student-facing week titles

| Teaching week | Title |
| --- | --- |
| 10 | Responding to a Cyber Security Incident |
| 11 | Cyber Security Incident Reports |

Internal metadata retains LO4 / 4.1 and LO4 / 4.2 mapping. Student-facing teaching text does not expose OCR, LO identifiers or specification section numbers.

## Counts

| Session | Activity cards |
| --- | --- |
| Week 10 Session 1 | 14 |
| Week 10 Session 2 | 14 |
| Week 11 Session 1 | 14 |
| Week 11 Session 2 | 14 |

Package totals: **11 weeks**, **22 sessions**, **238 activities**.

New interactive blocks (Weeks 10–11 only):

| Type | Count |
| --- | --- |
| single-choice | 94 |
| classification | 43 |
| ordering | 13 |
| short-response | 52 |

Projected progress units for the new weeks (classification items counted separately; other formative and completion blocks once): about **433**. Platform projection remains authoritative after publish.

## Canonical Northbank incident

Shared record: `scripts/author-weeks-10-11/northbank-incident.mjs` (`NB-2026-0417-RIV`).

- Week 10 teaches response through progressive disclosure and a complete multi-stage case.
- Week 11 reuses the same facts for reporting and is self-contained (does not require Week 10 completion).

## Backend dependencies

Same `load_package` plus `canonical_json` publication path as Weeks 8–9.

1. Confirm production publication version.
2. Publish content package `0.6.0` with curriculum entity `0.5.0` and hub entity `0.5.0`.
3. Confirm Weeks 1–8 stay `available` and Weeks 9–11 stay `planned`.
4. Deploy the frontend that contains this package.
5. Activate individual sessions later with `admin_api.set_session_visibility`.

No API contract change is required. Marking continues through existing formative block types. Python `validate_package` may still report `ordering` as an unsupported interactive type; that caveat already applies to earlier weeks. Platform projection and marking remain authoritative.

## Release boundary

This handover prepares review. It does not publish, activate sessions, or deploy production.
