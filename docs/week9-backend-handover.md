# Week 9 Backend Publication Handover

> Superseded for publication by `docs/weeks-9-10-publication-handover.md`.
> Content package `0.4.0` was never published. The publication candidate is content package `0.5.0`.
> Do not publish the checksum or session split recorded below.



> Superseded for publication by `docs/weeks-9-10-publication-handover.md`.
> Content package `0.4.0` was never published. The publication candidate is content package `0.5.0`.
> Do not publish the checksum or session split recorded below.



## Identity

- Hub ID: `unit-3-cyber-security`
- Course key: `ocr-level-3-it`
- Curriculum ID: `unit-3-cyber-security-curriculum`
- Package location: `content/unit-3-cyber-security/`
- Bundled package snapshot: `content/unit-3-cyber-security/package.json`
- Official specification: [OCR Unit 3 Cyber security (Y/507/5001)](https://www.ocr.org.uk/Images/267352-cyber-security.pdf)

## Implementation

- Feature branch: `feat/unit3-week-9-data-protection-encryption`
- Implementation commit: `34c7f7ccc34c37f700bb115bd63a0783f8568de2`
- Latest branch tip (synced to production hotfix baseline): `93310bcaf1903262297c84f1ef15927377c805d5`
- Formative question-key hotfix cherry-pick: `d15971e` (from approved `48444d4`); typing follow-up via production merge `ab02643` / `4b454a1`
- Base production frontend merge SHA: `4b454a1361c6f2f856c118cd6237d9581cc7627b`
- Active production publication after Week 8 hotfix restore: `0.3.5`
- Do **not** confuse with T Level package versioning

## Versioning

| Entity | Previous (Week 8 content package) | Week 9 proposal |
| --- | --- | --- |
| Content package (`index.json` / `package.json`) | `0.3.0` | **`0.4.0`** |
| Curriculum entity | `0.2.0` | **`0.3.0`** |
| Hub entity | `0.2.0` | **`0.3.0`** |
| Root hub `hubVersion` | `0.3.0` | **`0.4.0`** |
| Production active publication | `0.3.5` | next publish must be **`> 0.3.5`** (recommend `0.4.0`) |
| `source_package_version` | `0.1.0` | keep `0.1.0` unless platform contract changes |

## Week 9 visibility configuration

| Object | Status |
| --- | --- |
| `week-9` | `planned` |
| `week-9-session-1` | `planned` |
| `week-9-session-2` | `planned` |
| `week-8` / `week-8-session-*` | `available` (preserved; do not regress) |
| Weeks 1–7 | `available` (unchanged) |

Activation after production publish: use `admin_api.set_session_visibility` / `platform.set_session_visibility` with `p_status` to set Week 9 sessions to `available` when teaching is ready. Ship the payload with Week 9 already `planned`.

### Visibility limitations (unchanged contract)

- Frontend runtime blocks navigation, week routes, and direct activity routes when week/session status is not `available`.
- Projection still bootstraps `learning.activity_assignments` for active course groups with existing module assignments **regardless of planned/available**.
- Progress denominators can therefore increase when Week 9 is published as `planned`.
- Backend formative marking, draft, and submission endpoints enforce assignment and version checks; they do **not** independently enforce planned week/session visibility.

## Final publication payload

| Field | Value |
| --- | --- |
| Assembly | `load_package(content/unit-3-cyber-security)` + assemble dict + `canonical_json` via `learning-platform-backend/scripts/import` |
| Format | `lp.content.package` JSON |
| Content package version | `0.4.0` |
| Curriculum entity version | `0.3.0` |
| Complete canonical SHA-256 | `5c60302c61252f3b01cb0de2bc1b6435f3919c4c84dd2bded8a38b48610bd1a8` |
| Bundled `package.json` SHA-256 | `58a0dc8be0bdbf4e10c333bac9aab140811fccb282d6fe20d776adaa93c3eb64` |
| Artifact location (gitignored) | `learning-platform-backend/supabase/data/generated/unit3-week9-publication-payload.json` |

### Canonical package assembly instructions

```bash
cd learning-platform-backend/scripts/import
python3 - <<'PY'
from pathlib import Path
from hashlib import sha256
from content_package import load_package, canonical_json
pkg_dir = Path('/absolute/path/to/unit-3-Cyber-Security-Hub/content/unit-3-cyber-security')
raw = load_package(pkg_dir)
package = {
  "schema": "lp.content.package",
  "schemaVersion": raw.index["schemaVersion"],
  "id": raw.index["id"],
  "version": raw.index["version"],
  "hub": raw.hub,
  "curriculum": raw.curriculum,
  "learningOutcomes": raw.learning_outcomes,
  "assignments": raw.assignments,
  "weeks": raw.weeks,
  "sessions": raw.sessions,
  "activities": raw.activities,
  "questions": [],
  "assets": [],
}
body = canonical_json(package)
print(sha256(body.encode()).hexdigest())
Path('.../unit3-week9-publication-payload.json').write_text(body)
PY
```

Note: the Python `validate_package` / `extract_questions` helpers still reject legacy `fill-gap` and omit `ordering` from `INTERACTIVE_TYPES`. **Platform** projection and marking are authoritative for publication (same caveat as Week 8).

## Activity and progress inventory

| Metric | Before | After |
| --- | --- | --- |
| Weeks | 8 | 9 |
| Sessions | 16 | 18 |
| Total package activities | 152 | 172 |
| Week 9 activity cards | — | 20 |
| Week 9 assessable UI blocks | — | 78 |
| Week 9 projected progress / marking units | — | **86** |

Assessable UI block breakdown: single-choice 61, classification 2, ordering 1, short-response 12, reflection 2.

Projected DB modes (platform-style expansion):

| Mode | Count |
| --- | --- |
| `single-choice` | 61 |
| `classification` | 10 (per item) |
| `ordering-exact` | 1 |
| `completion` | 14 (short-response + reflection) |
| **Total** | **86** |

Guidance target was approximately 60–75 progress units; actual projected units are 86. Treat as acceptable density for two examination-focused sessions unless backend coverage policy requires trimming.

### New activity identifiers (all version `1.0.0`)

Session 1 — Protecting Data:

- `week9-session1-retrieval`
- `week9-why-protect-data`
- `week9-data-at-rest`
- `week9-data-in-transit`
- `week9-data-in-use`
- `week9-cloud-data-protection`
- `week9-access-controls-least-privilege`
- `week9-mobile-removable-storage`
- `week9-northbank-data-protection-scenario`
- `week9-ocr-data-protection-practice`

Session 2 — Encryption and Cryptography:

- `week9-encryption-fundamentals`
- `week9-plaintext-ciphertext-keys`
- `week9-symmetric-encryption`
- `week9-asymmetric-encryption`
- `week9-comparing-encryption-methods`
- `week9-hashing-integrity`
- `week9-encryption-applications`
- `week9-encryption-limitations`
- `week9-northbank-encryption-scenario`
- `week9-ocr-encryption-exam-practice`

Standalone examination activities unchanged: `u3-lo12-timed-mini-mock`, `u3-lo12-answer-writing`, `u3-lo12-reflection` (version `0.1.0`).

## Question identity inventory (Week 9)

All new assessable questions use stable `activityId:localKey` identities and activity version `1.0.0`.

### Session 1

| Activity | Question ID | UI type | Expected marking mode |
| --- | --- | --- | --- |
| week9-session1-retrieval | week9-session1-retrieval:s1r1..s1r4 | single-choice | single-choice |
| week9-why-protect-data | week9-why-protect-data:wpd1..wpd4 | single-choice | single-choice |
| week9-data-at-rest | week9-data-at-rest:dar1..dar4 | single-choice | single-choice |
| week9-data-in-transit | week9-data-in-transit:dit1..dit4 | single-choice | single-choice |
| week9-data-in-use | week9-data-in-use:diu1..diu4 | single-choice | single-choice |
| week9-cloud-data-protection | week9-cloud-data-protection:cld1..cld4 | single-choice | single-choice |
| week9-access-controls-least-privilege | week9-access-controls-least-privilege:map | classification | classification × items ac1–ac5 |
| week9-access-controls-least-privilege | week9-access-controls-least-privilege:justify | short-response | completion |
| week9-mobile-removable-storage | week9-mobile-removable-storage:mob1..mob4 | single-choice | single-choice |
| week9-northbank-data-protection-scenario | …:nb1, nb2 | single-choice | single-choice |
| week9-northbank-data-protection-scenario | …:recommend | short-response | completion |
| week9-ocr-data-protection-practice | …:ocr1..ocr4 | short-response | completion |
| week9-ocr-data-protection-practice | …:ocr-review | reflection | completion |

### Session 2

| Activity | Question ID | UI type | Expected marking mode |
| --- | --- | --- | --- |
| week9-encryption-fundamentals | …:ef1..ef4 | single-choice | single-choice |
| week9-plaintext-ciphertext-keys | …:flow | ordering | ordering-exact |
| week9-plaintext-ciphertext-keys | …:pck1..pck3 | single-choice | single-choice |
| week9-symmetric-encryption | …:sym1..sym4 | single-choice | single-choice |
| week9-asymmetric-encryption | …:asy1..asy4 | single-choice | single-choice |
| week9-comparing-encryption-methods | …:cmp1..cmp4 | single-choice | single-choice |
| week9-hashing-integrity | …:hsh1..hsh4 | single-choice | single-choice |
| week9-encryption-applications | …:map | classification | classification × items ea1–ea5 |
| week9-encryption-applications | …:justify | short-response | completion |
| week9-encryption-limitations | …:lim1..lim4 | single-choice | single-choice |
| week9-northbank-encryption-scenario | …:nes1, nes2 | single-choice | single-choice |
| week9-northbank-encryption-scenario | …:recommend | short-response | completion |
| week9-ocr-encryption-exam-practice | …:weak1, weak2 | single-choice | single-choice |
| week9-ocr-encryption-exam-practice | …:ocr1..ocr4 | short-response | completion |
| week9-ocr-encryption-exam-practice | …:ocr-review | reflection | completion |

Classification item IDs: `ac1`–`ac5`, `ea1`–`ea5`. Ordering item IDs: `plain`, `algo`, `cipher`, `decrypt` with `correctOrder` authored.

## Required marking specifications

For every new assessable question verify before publish:

1. Stable question identity (`questionId` / classification per-item keys)
2. Supported marking mode
3. Complete marking specification (`correctOptionId`, `correctCategoryId`, or `correctOrder` where applicable)
4. Correct option and category identities
5. Consistent activity version `1.0.0`
6. Compatibility with server-side formative marking
7. Compatibility with learner package sanitisation (`lp.strip.v2`)

Do **not** rely solely on frontend validation as evidence that the package can be published.

## OCR specification mapping (Y/507/5001, Version 3)

Week 9 scope is **LO3 3.3** data controls, encryption, cryptography, devices/media, and related access-management procedures. Week 8 already covered physical/hardware/software controls.

| OCR specification reference | Required knowledge | Week 9 activity | Coverage status | Classification |
| --- | --- | --- | --- | --- |
| LO3 3.3 data — in use | Know data in use as a control concern | `week9-data-in-use` | Covered | Explicit requirement |
| LO3 3.3 data — at rest | Know data at rest | `week9-data-at-rest` | Covered | Explicit requirement |
| LO3 3.3 data — in-transit | Know data in transit | `week9-data-in-transit` | Covered | Explicit requirement |
| LO3 3.3 data — in the cloud | Know cloud data controls | `week9-cloud-data-protection` | Covered | Explicit requirement |
| LO3 3.3 encryption — disks | Disk/device encryption | `week9-encryption-applications`, fundamentals/limitations | Covered | Explicit requirement |
| LO3 3.3 encryption — databases | Database encryption | `week9-encryption-applications` | Covered | Explicit requirement |
| LO3 3.3 encryption — files | File encryption | `week9-encryption-applications` | Covered | Explicit requirement |
| LO3 3.3 encryption — removable media | Removable media encryption | `week9-mobile-removable-storage`, applications | Covered | Explicit requirement |
| LO3 3.3 encryption — mobile devices | Mobile device encryption | `week9-mobile-removable-storage`, Northbank scenarios | Covered | Explicit requirement |
| LO3 3.3 cryptography | Cryptography concepts | Session 2 activities (symmetric/asymmetric/hashing) | Covered | Explicit requirement |
| LO3 3.3 devices — HDDs / external / USBs | Device/media controls | `week9-data-at-rest`, `week9-mobile-removable-storage` | Covered | Explicit requirement |
| LO3 3.3 procedures — access management / user accounts and permissions | Access management, least privilege, RBAC, MFA | `week9-access-controls-least-privilege` | Covered | Explicit requirement |
| LO3 3.3 procedures — remote working / device management | Remote and portable device practice | Northbank scenarios, mobile activity | Covered (supporting) | Explicit / supporting |
| LO3 3.3 — justify effectiveness in context | Justify controls in scenarios | Northbank + OCR practice | Covered | Exemplification |
| Contemporary industry scenario (Northbank) | Apply controls in organisational context | both Northbank activities | Covered | Contemporary industry example |
| LO3 3.3 procedures — data backup | Data backup procedures | Supporting mentions only | Partial / later reinforcement | Explicit requirement (not full Week 9 focus) |
| LO3 3.3 procedures — awareness and training | Awareness and training | Supporting context only | Partial | Explicit requirement (not full Week 9 focus) |
| LO3 3.3 emerging technologies | Emerging control technologies | — | Deferred | Explicit requirement (later week) |
| LO3 3.3 physical/hardware/software | Prior Week 8 scope | Retrieval only | Prior week | Out of Week 9 primary scope |

AES, RSA, TLS, VPN, SHA-256 and salts are teaching exemplars (`e.g.`-style depth) to support cryptography understanding. They are **not** presented as mandatory named OCR checklist items beyond the specification’s encryption/cryptography headings.

## Assignment projection and progress denominators

- Expected: **+20** required Week 9 assignments for active Unit 3 groups that already have module assignments.
- Denominator change: +20 required activities; **+86** question-level progress units for assigned learners.
- Planned status does **not** prevent assignment bootstrap.

## Historical curriculum preservation

- Do **not** modify Weeks 1–8 activity IDs, question IDs, or activity versions as part of Week 9.
- Week 8 week/session visibility in this payload is set to `available` so publishing Week 9 does not regress the already-activated Week 8 teaching surface.
- Historical multi-version assignment duplication observed in production (**approximately 82 activity pairs**) remains **unrepaired** by design. Highlight for ops awareness; do not attempt repair in this publish.

## Required backend validation (production-equivalent)

Run against checksum `5c60302c61252f3b01cb0de2bc1b6435f3919c4c84dd2bded8a38b48610bd1a8`:

1. `platform.validate` / curriculum schema validation
2. `platform.assert_package_marking_coverage` (expect **86** Week 9 specs; full-package coverage must remain complete)
3. `platform.assert_package_marking_alignment` with legacy identity cover (remediation already live)
4. Isolated `publish_curriculum` dry-run + projection counts (+20 activities / +86 units)
5. Confirm published package week/session statuses: Weeks 1–8 available, Week 9 planned
6. Learner package strip check (`lp.strip.v2`)
7. Assignment bootstrap count (+20) without live cohort mutation in production
8. Confirm Weeks 1–8 identities/versions unchanged after projection
9. Formative smoke for at least one Week 9 single-choice, one classification item, the ordering question, and one completion short-response

## Production release sequence (later; not part of this task)

1. Confirm production Unit 3 still on publication `0.3.5` (or current live) and remediations remain present.
2. Verify payload SHA `5c60302c…`.
3. Complete isolated backend revalidation of the planned Week 9 payload.
4. Publish publication `package_version` **`> 0.3.5`** (recommend `0.4.0`) with `source_package_version=0.1.0`.
5. Verify projection, marking coverage/alignment, planned Week 9 visibility, Week 8 still available, assignment bootstrap.
6. Deploy frontend containing the Week 9 feature commit.
7. Activate Week 9 via `set_session_visibility` when teaching is ready.
8. End-to-end learner smoke test.

**This implementation task stops before publish, activate, merge-to-production deploy, and Week 10.**

## Rollback procedure

- Publications are immutable except `published` → `superseded`.
- Rollback = restore previous package as draft → review → publish a new superseding version.
- Do not delete learner attempts.
- Keep Week 9 `planned` or force planned via `set_session_visibility` if premature exposure occurs.
- Frontend rollback is a separate Pages deploy.
- Historical Week 1–8 attempts remain tied to existing activity versions.

## Package integrity notes

- Learner answer-key separation uses `lp.strip.v2` server-side.
- Python interactive-type validator may flag legacy fill-gap / omit ordering; **platform** validation is authoritative for publication.
