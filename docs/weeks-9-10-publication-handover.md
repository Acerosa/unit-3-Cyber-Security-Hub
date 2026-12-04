# Weeks 9 and 10 Publication Handover

This replaces the unpublished Week 9-only package `0.4.0` described in `docs/week9-backend-handover.md`.

## Identity

- Hub ID: `unit-3-cyber-security`
- Course key: `ocr-level-3-it`
- Curriculum ID: `unit-3-cyber-security-curriculum`
- Package location: `content/unit-3-cyber-security/`
- Bundled snapshot: `content/unit-3-cyber-security/package.json`
- Specification: OCR Unit 3 Cyber security (Y/507/5001). The PDF at `https://www.ocr.org.uk/Images/267352-cyber-security.pdf` returned HTTP 403 during this implementation, so the stage names follow the teaching brief rather than a fresh copy of the PDF.

## Versioning

| Entity | Live production | This package |
| --- | --- | --- |
| Publication `package_version` | `0.3.5` (published 2026-12-01) | next publish must be **greater than `0.3.5`**. Use **`0.5.0`**. |
| Content package (`index.json` and bundled `package.json`) | live body reports `0.3.5` | **`0.5.0`** |
| Curriculum entity | `0.2.0` | **`0.4.0`** |
| Hub entity | | **`0.4.0`** |
| Root `hubVersion` | | **`0.5.0`** |
| `source_package_version` | `0.1.0` | keep `0.1.0` |

`0.4.0` was the unpublished Week 9-only proposal. It must not be published.

## Visibility to ship

| Object | Status |
| --- | --- |
| Weeks 1–8 and their sessions | `available` |
| `week-9`, `week-9-session-1`, `week-9-session-2` | `planned` |
| `week-10`, `week-10-session-1`, `week-10-session-2` | `planned` |

Do not activate Week 9 Session 2 or either Week 10 session as part of publication. Week 9 Session 1 also stays `planned` until a separate activation decision. Frontend navigation, week routes and direct activity routes block anything that is not `available`.

## Canonical package

Assembly is the same `load_package` plus `canonical_json` path as Week 8.

- Content package version: `0.5.0`
- Curriculum entity version: `0.4.0`
- Canonical SHA-256: `2206061e427677437a1782c008bbe6e183558e0881d42ea1d423487eb2a8faa1`
- Python `validate_package` still reports `ordering` (and legacy `fill-gap` / `drag-drop`) as unsupported interactive types. That caveat already applies to Weeks 1, 5 and 8. Platform projection and marking remain authoritative.

## Counts

| Session | Activity cards | Assessable blocks | Projected progress units |
| --- | --- | --- | --- |
| Week 9 Session 1 | 18 | 73 | 77 |
| Week 9 Session 2 | 12 | 44 | 53 |
| Week 10 Session 1 | 12 | 39 | 45 |
| Week 10 Session 2 | 12 | 42 | 45 |

Package totals: 10 weeks, 20 sessions, 206 activities. All new activities are version `1.0.0`. Existing activity IDs and versions are unchanged. The only edited existing activity body is the teaching paragraph in `week9-plaintext-ciphertext-keys`.

Projected progress units count classification items separately and count each other formative block once. Short responses and reflections use completion marking and still need tutor review for examination marks.

## Release boundary

This handover prepares publication. It does not publish, activate sessions, or deploy the frontend. After approval:

1. Confirm production is still publication `0.3.5`.
2. Publish `0.5.0` with `source_package_version` `0.1.0`.
3. Confirm Weeks 1–8 stay `available` and Weeks 9–10 stay `planned`.
4. Deploy the frontend that contains this package.
5. Activate individual sessions later with `admin_api.set_session_visibility`.
