/**
 * Complete Week 9 procedural coverage and add Week 10 incident response.
 * Preserves existing activity and question IDs. Safe to re-run.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = join(root, "content/unit-3-cyber-security");

const blockBase = (id, type, content) => ({
  schema: "lp.content.block",
  schemaVersion: "0.1.0",
  id,
  version: "0.1.0",
  metadata: {},
  relationships: {},
  type,
  content
});

const heading = (activityId, text) =>
  blockBase(`${activityId}-title`, "heading", { text, level: 2 });

const paragraph = (activityId, key, text) =>
  blockBase(`${activityId}-${key}`, "paragraph", { text });

const callout = (activityId, key, text) =>
  blockBase(`${activityId}-${key}`, "callout", { text });

const choice = (activityId, key, prompt, options, correctOptionId, feedback) =>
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

const classify = (activityId, key, prompt, categories, items, feedback) =>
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

const order = (activityId, key, prompt, items, feedback) =>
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

const written = (activityId, key, prompt, minChars, guidance) =>
  blockBase(`${activityId}-${key}`, "short-response", {
    formative: true,
    questionId: `${activityId}:${key}`,
    sourceQuestionId: key,
    prompt,
    minChars,
    guidance
  });

const reflect = (activityId, key, prompt) =>
  blockBase(`${activityId}-${key}`, "reflection", {
    formative: true,
    questionId: `${activityId}:${key}`,
    sourceQuestionId: key,
    prompt
  });

function activity({ id, title, summary, activityType, outcome, blocks }) {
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

const ANSWER = "Use point, then how or why, then a consequence, then a link to the organisation in the question. These are original practice questions, not official OCR examination questions. A completed response is saved for review; it is not an official mark.";

const week9Session2 = [
  activity({
    id: "week9-session2-retrieval",
    title: "Session 2 Retrieval: From Technical Controls to Procedures",
    summary: "Recall data states, encryption keys and why procedures are still required.",
    activityType: "Retrieval",
    outcome: "LO3",
    blocks: [
      paragraph(
        "week9-session2-retrieval",
        "intro",
        "Northbank Community Health Partnership still needs rules for people, not only technology. A procedure is an agreed way of working: who may access which records, how devices are managed, how staff report suspicious messages, and how backups are created, protected and tested. Technical controls fail when people work around them."
      ),
      choice(
        "week9-session2-retrieval",
        "s2r1",
        "A district nurse opens a patient record on a laptop during a home visit. Which data state is the main concern at that moment?",
        [
          ["a", "Data at rest on an encrypted tape in a locked clinic cupboard"],
          ["b", "Data in use, because the record is open and being viewed or edited"],
          ["c", "Data in the cloud only if the laptop is switched off"],
          ["d", "Data in transit only after the record has been deleted"]
        ],
        "b",
        "Data in use is information being viewed or processed. Encryption of a switched-off disk does not protect an open session."
      ),
      choice(
        "week9-session2-retrieval",
        "s2r2",
        "Northbank must send a confidential referral so that only the receiving clinic can read it. Which key should be used to encrypt it?",
        [
          ["a", "The receiving clinic's public key"],
          ["b", "The receiving clinic's private key"],
          ["c", "A hash of the referral, because a hash can be decrypted later"],
          ["d", "No key, if the algorithm name is kept secret"]
        ],
        "a",
        "For confidentiality, encrypt with the recipient's public key. Only the matching private key, which the recipient must protect, can decrypt it."
      ),
      choice(
        "week9-session2-retrieval",
        "s2r3",
        "Why can a checked hash show that a backup file has changed, without being encryption?",
        [
          ["a", "A hash is a one-way digest, so it can reveal change but cannot be decrypted back into the file"],
          ["b", "A hash always restores the original file when the password is typed"],
          ["c", "Hashing replaces the need to store any backup copy"],
          ["d", "A matching hash proves the backup is stored in a different building"]
        ],
        "a",
        "Hashing supports integrity checking. It does not provide confidentiality and it is not a reversible encryption process."
      ),
      choice(
        "week9-session2-retrieval",
        "s2r4",
        "Full-disk encryption is enabled on every Northbank laptop. Which statement is the best reason to add procedures as well?",
        [
          ["a", "Encryption already guarantees confidentiality, integrity and availability, so procedures are optional"],
          ["b", "Procedures are only needed when the organisation has no technical controls"],
          ["c", "Staff can still leave devices unlocked, share passwords or skip backups, so encryption alone does not protect the service"],
          ["d", "Procedures remove the need to protect private keys"]
        ],
        "c",
        "Encryption is one control. Availability, correct access and recovery still depend on how people work."
      )
    ]
  }),
  activity({
    id: "week9-staff-role-permissions",
    title: "Permissions by Job Role",
    summary: "Decide access for Northbank roles from the work they do, not from seniority.",
    activityType: "Classification",
    outcome: "LO3",
    blocks: [
      paragraph(
        "week9-staff-role-permissions",
        "intro",
        "Least privilege and role-based access give people the permissions their job requires. Seniority is not a reason to open every record. At Northbank, a practice manager leads the site but does not automatically need every safeguarding note. An external contractor may need temporary technical access and still must not browse clinical records."
      ),
      classify(
        "week9-staff-role-permissions",
        "map",
        "Match each Northbank role to the access that fits the job.",
        [
          ["reception", "Appointments and contact details only"],
          ["nurse", "Clinical records for patients they treat at the practice"],
          ["district", "Records for their visiting caseload, with remote-working controls"],
          ["finance", "Finance records, not clinical notes"],
          ["manager", "Manage staff access and procedures, without a standing right to every clinical record"],
          ["contractor", "Time-limited technical access, no routine clinical content"]
        ],
        [
          ["role1", "Reception staff booking and checking in patients", "reception", "Reception work needs the appointment book, not full clinical histories."],
          ["role2", "Practice nurses recording treatment during clinic appointments", "nurse", "They need the records of patients they are treating, not every folder in the organisation."],
          ["role3", "Visiting district nurses updating notes in patients' homes", "district", "Their caseload must be available away from the building, with controls for devices and connections."],
          ["role4", "Finance officers processing invoices and payroll", "finance", "Financial duties do not require clinical notes."],
          ["role5", "Practice managers approving access requests and checking procedures are followed", "manager", "Management responsibility is not the same as a permanent right to read every patient record."],
          ["role6", "External IT contractors repairing a server during an agreed maintenance window", "contractor", "Technical work should be time-limited and separated from clinical content."]
        ],
        "Permissions should follow the work each role does. A more senior job title does not justify wider clinical access."
      ),
      choice(
        "week9-staff-role-permissions",
        "sr1",
        "A practice manager asks for permanent access to every safeguarding record because they are the most senior person on site. What should Northbank do?",
        [
          ["a", "Grant the access, because seniority outranks least privilege"],
          ["b", "Refuse a standing right to every record, and grant a specific record only when the manager's task requires it"],
          ["c", "Give the same full access to reception so the manager is not treated differently"],
          ["d", "Share the manager's password with the contractor so the work can be delegated"]
        ],
        "b",
        "Access follows the task. A senior role can be given a particular record for a defined reason, but not every record by default."
      ),
      written(
        "week9-staff-role-permissions",
        "justify",
        "Explain why a visiting district nurse and a practice nurse should not automatically have the same access to every Northbank record.",
        100,
        "Point: name the difference in their jobs. How or why: say what each person needs to see. Consequence: what extra data would be exposed if both had every record. Link: use home visits or clinic treatment at Northbank."
      )
    ]
  }),
  activity({
    id: "week9-device-management",
    title: "Device Management Procedures",
    summary: "Apply procedures for managed devices, removable media and lost equipment.",
    activityType: "Learning",
    outcome: "LO3",
    blocks: [
      paragraph(
        "week9-device-management",
        "intro",
        "Device management is the procedure for which equipment may hold organisational data, how it is enrolled, locked, updated and recovered, and what happens when it is lost. Encryption on a device is weaker if nobody knows who holds it or how to disable it. Removable media such as USB sticks need the same attention as laptops and phones."
      ),
      choice(
        "week9-device-management",
        "dm1",
        "Northbank wants community tablets to be locked or wiped if they are lost. Which procedure makes that possible?",
        [
          ["a", "Enrol the tablets in remote device management before they are issued"],
          ["b", "Ask staff to remember the tablet serial number and take no other action"],
          ["c", "Store the only copy of patient records on the tablet so the clinic server stays empty"],
          ["d", "Leave tablets signed in overnight so district nurses can start work faster"]
        ],
        "a",
        "Remote management has to be set up before a loss. A lost device that was never enrolled cannot be locked or wiped by the organisation."
      ),
      choice(
        "week9-device-management",
        "dm2",
        "A nurse photographs a wound on a personal phone because the work tablet is charging. Why does Northbank's procedure forbid this?",
        [
          ["a", "Personal phones are always more secure than managed tablets"],
          ["b", "The photograph is patient data and may not be encrypted, removable or covered by Northbank's device controls"],
          ["c", "Photographs are not data, so no procedure applies"],
          ["d", "The procedure only applies to USB sticks, not to phones"]
        ],
        "b",
        "Clinical images are organisational data. Unmanaged personal devices can keep copies that Northbank cannot lock, wipe or account for."
      ),
      choice(
        "week9-device-management",
        "dm3",
        "Unknown USB sticks are regularly left at reception and plugged into clinical PCs. Which procedural control should come first?",
        [
          ["a", "Allow any USB stick if the person who found it is a senior clinician"],
          ["b", "Ban all storage, including the approved encrypted drives used for off-site backups"],
          ["c", "Block unapproved removable media and give staff an approved, recorded alternative"],
          ["d", "Rename the USB sticks so anti-malware will ignore them"]
        ],
        "c",
        "Unknown media can carry malware. Blocking it only works if staff have a legitimate approved route for the files they genuinely need to move."
      ),
      choice(
        "week9-device-management",
        "dm4",
        "A managed, encrypted tablet is reported lost, and remote wipe succeeds. What must staff still not assume?",
        [
          ["a", "That the wipe proves nobody viewed data before the device was locked"],
          ["b", "That the tablet was ever issued to a person"],
          ["c", "That encryption and remote management were configured"],
          ["d", "That the loss should be recorded"]
        ],
        "a",
        "Wipe limits further access. It does not undo viewing, photographing or copying that happened before the wipe."
      )
    ]
  }),
  activity({
    id: "week9-remote-working",
    title: "Remote Working Procedures",
    summary: "Judge how Northbank staff should handle records away from clinic buildings.",
    activityType: "Learning",
    outcome: "LO3",
    blocks: [
      paragraph(
        "week9-remote-working",
        "intro",
        "Remote working at Northbank includes home working and visits in patients' homes. The procedure should cover the connection used, what may be taken off site, who can see the screen, and how equipment is stored between visits. A virtual private network (VPN) encrypts the path between the device and Northbank. It does not make an unlocked screen or a personal email account safe."
      ),
      choice(
        "week9-remote-working",
        "rw1",
        "A district nurse needs the clinical system from a patient's home. Which arrangement best matches a remote-working procedure?",
        [
          ["a", "Use the managed tablet over Northbank's approved VPN, with the screen locked whenever it is unattended"],
          ["b", "Email the record to a personal account so it can be opened without a VPN"],
          ["c", "Use the household's open Wi-Fi and leave the record on screen during the visit"],
          ["d", "Write the full record in a paper notebook that is kept in the car overnight"]
        ],
        "a",
        "The approved connection protects data in transit. Screen locking and a managed device reduce exposure while the record is in use."
      ),
      choice(
        "week9-remote-working",
        "rw2",
        "Why is a VPN on its own an incomplete remote-working procedure?",
        [
          ["a", "A VPN stops colleagues from ever seeing a shared calendar"],
          ["b", "A VPN replaces user accounts, so permissions no longer matter"],
          ["c", "A VPN protects the connection, but a lost, unlocked or unmanaged device can still expose data"],
          ["d", "A VPN decrypts the clinic database for every network nearby"]
        ],
        "c",
        "The tunnel protects traffic on the path. The device, the account and the data on screen still need their own controls."
      ),
      choice(
        "week9-remote-working",
        "rw3",
        "Finance officers sometimes finish payroll at home. Which permission decision fits both remote working and least privilege?",
        [
          ["a", "Give home users administrator rights so the VPN is simpler to support"],
          ["b", "Allow the finance system from managed devices, and keep clinical records off those accounts"],
          ["c", "Put payroll spreadsheets in a public link so home broadband does not need a password"],
          ["d", "Let finance officers use the practice manager's account from any home PC"]
        ],
        "b",
        "Remote access should allow the finance job and no more. Shared accounts and public links remove accountability."
      ),
      written(
        "week9-remote-working",
        "justify",
        "Justify one remote-working rule for visiting district nurses. Link the rule to a risk at a patient's home.",
        100,
        "Name the rule, explain how it reduces a home-visit risk, and state a consequence for the patient or Northbank if the rule is skipped."
      )
    ]
  }),
  activity({
    id: "week9-staff-awareness",
    title: "Staff Security Awareness",
    summary: "Judge awareness and reporting procedures without treating training as a complete control.",
    activityType: "Learning",
    outcome: "LO3",
    blocks: [
      paragraph(
        "week9-staff-awareness",
        "intro",
        "Security awareness is a procedure for helping staff recognise suspicious messages, handle data correctly and report problems quickly. Training does not replace access control, encryption or backups. A useful procedure tells every role, including reception and contractors, how to report a mistake without waiting to see whether anyone notices."
      ),
      choice(
        "week9-staff-awareness",
        "aw1",
        "Twelve Northbank staff click a simulated phishing link. Which follow-up is the stronger procedural response?",
        [
          ["a", "Publish the names of the staff who clicked, and take no other action"],
          ["b", "Remove email from the organisation so the mistake cannot happen again"],
          ["c", "Give further practice to the people who need it, and keep a simple route for reporting real messages"],
          ["d", "Disable multi-factor authentication because staff found the simulation stressful"]
        ],
        "c",
        "Awareness should change behaviour and make reporting normal. Public blame and removing a whole service do not teach staff what to do next time."
      ),
      choice(
        "week9-staff-awareness",
        "aw2",
        "A receptionist is unsure about an invoice email and deletes it without telling anyone. Why is that a weak procedure?",
        [
          ["a", "Northbank cannot investigate, warn other sites or reset a targeted account if the report never arrives"],
          ["b", "Deleting email always removes malware from every server"],
          ["c", "Reception staff are not allowed to receive email"],
          ["d", "Suspicious email should be forwarded to all patients for a second opinion"]
        ],
        "a",
        "Reporting lets the organisation see the scale of an attempt. Silent deletion hides a pattern that may affect other clinics."
      ),
      choice(
        "week9-staff-awareness",
        "aw3",
        "Which statement best places awareness among Northbank's other controls?",
        [
          ["a", "Annual training guarantees that encryption keys cannot be lost"],
          ["b", "Awareness reduces risky actions, and technical and procedural controls are still required when someone is tricked or careless"],
          ["c", "Awareness is only relevant to the IT contractor"],
          ["d", "Once staff have attended training, least privilege can be removed"]
        ],
        "b",
        "People are less likely to be the weak point when they know what to do. They can still be deceived, so other controls have to limit the damage."
      ),
      written(
        "week9-staff-awareness",
        "recommend",
        "Recommend one awareness action for external IT contractors at Northbank and justify it.",
        100,
        "Contractors may see systems without knowing clinic routines. State the action, why it fits their job, and what could go wrong if they are left out of the procedure."
      )
    ]
  }),
  activity({
    id: "week9-backup-design",
    title: "Designing Backup Procedures",
    summary: "Decide what Northbank should copy, how often, where copies are kept and how they are protected.",
    activityType: "Learning",
    outcome: "LO3",
    blocks: [
      paragraph(
        "week9-backup-design",
        "intro",
        "A backup procedure answers four questions. What must be copied, including records, appointments, finance data and the configuration needed to rebuild a system. How often copies are taken, based on how much recent work the service can afford to lose. Where copies are stored, away from the live system. How copies are protected, because a backup contains the same sensitive data as the original."
      ),
      choice(
        "week9-backup-design",
        "bd1",
        "Which set is the best description of what Northbank should include in backups of its clinical service?",
        [
          ["a", "Only the reception wallpaper and printer drivers"],
          ["b", "Patient records, appointments, finance data and enough system configuration to restore the service"],
          ["c", "Every personal photo on staff phones, and nothing from the clinic servers"],
          ["d", "A list of staff names, with the records left uncopied because they are confidential"]
        ],
        "b",
        "Backups have to cover the information and the setup the organisation needs in order to work again. Leaving out the records defeats the purpose."
      ),
      choice(
        "week9-backup-design",
        "bd2",
        "Appointments are changed throughout the day. The only backup is taken on the first Monday of each month. What is the main weakness?",
        [
          ["a", "Up to a month of bookings and changes could be lost, which is more than a clinic can usually rebuild from memory"],
          ["b", "Monthly backups are always more reliable than daily backups"],
          ["c", "Frequency does not matter if the backup is encrypted"],
          ["d", "Appointments are not organisational data"]
        ],
        "a",
        "Backup frequency should match how much recent work can be lost. Encryption does not bring back appointments that were never copied."
      ),
      choice(
        "week9-backup-design",
        "bd3",
        "Why should Northbank keep at least one backup where ransomware on the live server cannot rewrite it?",
        [
          ["a", "A copy on the same server is protected automatically by the live files"],
          ["b", "Ransomware often encrypts connected storage as well as live files, so a separate or offline copy may be the copy that can still be restored"],
          ["c", "Offline copies are impossible to encrypt, so they need no access control"],
          ["d", "A second copy in the same folder counts as an independent backup"]
        ],
        "b",
        "Location is part of the procedure. A backup that the attack can reach may be encrypted together with the original data."
      ),
      choice(
        "week9-backup-design",
        "bd4",
        "Backup disks hold patient records and are left on a shelf in reception. Which protection is missing?",
        [
          ["a", "Nothing, because a backup is no longer confidential once it is a copy"],
          ["b", "Controlled access and encryption, plus a storage place that visitors cannot remove"],
          ["c", "A label that says the disk does not need a password"],
          ["d", "Publication of the backup password so any site can restore without IT support"]
        ],
        "b",
        "Backups need confidentiality and physical protection. They are a full copy of the sensitive data, not a harmless spare."
      )
    ]
  }),
  activity({
    id: "week9-backup-sequence",
    title: "Putting a Backup Procedure in Order",
    summary: "Sequence the decisions in a usable backup and recovery procedure.",
    activityType: "Learning",
    outcome: "LO3",
    blocks: [
      paragraph(
        "week9-backup-sequence",
        "intro",
        "A written backup instruction is incomplete if it never reaches a tested restore. Northbank should decide what matters, copy it often enough, store and protect that copy away from the live system, and prove that a restore works before the day it is needed."
      ),
      order(
        "week9-backup-sequence",
        "flow",
        "Arrange a sensible backup procedure for Northbank's clinical systems.",
        [
          ["scope", "Identify the records, bookings and configuration that must be recoverable"],
          ["frequency", "Schedule copies often enough for the amount of work the clinics can afford to lose"],
          ["protect", "Store the copies away from the live systems and protect them from theft and tampering"],
          ["test", "Restore a sample and check that staff can use the recovered data"]
        ],
        "Scope comes before the schedule. A copy that stays beside the live system, or that has never been restored, is not yet a dependable procedure."
      ),
      choice(
        "week9-backup-sequence",
        "bs1",
        "Northbank documents a daily backup but has never restored it. Which conclusion is fair?",
        [
          ["a", "The procedure is finished because the backup software reports success"],
          ["b", "The organisation does not yet know whether the copy can be restored into a working service"],
          ["c", "A successful backup log proves every patient record is present and readable"],
          ["d", "Testing a restore would delete the only copy, so it should be avoided permanently"]
        ],
        "b",
        "A backup log shows that a job ran. A restore test shows whether the service can actually be recovered."
      )
    ]
  }),
  activity({
    id: "week9-restoration-and-ransomware",
    title: "Restoration Testing and Ransomware Recovery",
    summary: "Decide how backups support recovery after ransomware, including what to test first.",
    activityType: "Scenario",
    outcome: "LO3",
    blocks: [
      paragraph(
        "week9-restoration-and-ransomware",
        "intro",
        "Ransomware at a clinic encrypts live files and may also encrypt backups that are still connected. Recovery depends on a copy the attackers could not change, a restore that has been tested, and a check that the cause has been removed before clean data is put back. Restoring onto a system that is still infected can encrypt the recovered files again. This activity is about backup and recovery procedure. The later incident-response stages are studied in Week 10."
      ),
      choice(
        "week9-restoration-and-ransomware",
        "rr1",
        "Northbank has a connected backup that was encrypted overnight and an offline copy from yesterday that passed a restore test last month. Which copy should be investigated first for recovery?",
        [
          ["a", "The offline copy, because it was separated from the live systems and has evidence it can be restored"],
          ["b", "The encrypted connected copy, because it is the most recent and can be opened with enough retries"],
          ["c", "Neither copy, because ransomware deletes the need for backups"],
          ["d", "A USB stick found in reception, because its age is unknown"]
        ],
        "a",
        "The separated copy is the one ransomware is less likely to have changed. A recent connected copy may already be ciphertext."
      ),
      choice(
        "week9-restoration-and-ransomware",
        "rr2",
        "Why should Northbank test the recovered appointments system before clinics rely on it?",
        [
          ["a", "A copied database can be incomplete, corrupted or still inaccessible to staff even when the restore job says it finished"],
          ["b", "Testing is only required for paper records"],
          ["c", "A restore test replaces the need to find out how the ransomware entered"],
          ["d", "If the backup is encrypted, testing would make the data public"]
        ],
        "a",
        "Recovery is not complete when files have been copied back. Staff need to confirm that the service behaves as it should."
      ),
      choice(
        "week9-restoration-and-ransomware",
        "rr3",
        "IT staff propose restoring yesterday's clean backup onto the infected file server immediately, before the ransomware is removed. Why is that the wrong order?",
        [
          ["a", "The malware can encrypt the restored files again if it is still active"],
          ["b", "Clean backups must never be used after ransomware"],
          ["c", "Restoration testing makes containment unnecessary"],
          ["d", "A backup can only be restored onto a server that is still showing the ransom note"]
        ],
        "a",
        "The cause has to be removed before clean data is returned. Otherwise the organisation can lose the restored copy as well."
      ),
      written(
        "week9-restoration-and-ransomware",
        "recommend",
        "Recommend two improvements to Northbank's backup procedure so that it would help recovery after ransomware. Justify each one.",
        140,
        "Choose from what is copied, how often, where it is stored, how it is protected, and how a restore is tested. For each improvement, give the consequence if it is left unchanged."
      )
    ]
  }),
  activity({
    id: "week9-evaluate-procedures",
    title: "Evaluate an Inadequate Procedure",
    summary: "Find the weaknesses in a Northbank access and backup instruction and recommend replacements.",
    activityType: "Scenario",
    outcome: "LO3",
    blocks: [
      paragraph(
        "week9-evaluate-procedures",
        "intro",
        "Northbank's draft instruction says: 'Senior staff may open any record. Contractors can use the practice manager's password. Back up the appointments file to the live server once a month. Keep the only backup password in one person's notebook. Test a restore if there is spare time. If ransomware appears, pay at once and do not tell IT support.'"
      ),
      choice(
        "week9-evaluate-procedures",
        "ev1",
        "Which weakness in the draft does the most to undermine least privilege?",
        [
          ["a", "Senior staff and anyone with the shared manager password can reach records their job may not require"],
          ["b", "The instruction mentions appointments, so some data has been identified"],
          ["c", "A password exists for the backup, so confidentiality is already solved"],
          ["d", "Monthly timing is mentioned, so frequency has been fully justified"]
        ],
        "a",
        "Shared passwords and access by seniority hide who did what and give people records they do not need."
      ),
      choice(
        "week9-evaluate-procedures",
        "ev2",
        "Which statement best evaluates the backup section of the draft?",
        [
          ["a", "A monthly copy on the live server, with an untested restore and a single notebook password, is unlikely to survive ransomware or a lost password"],
          ["b", "The draft is strong because it tells staff to pay quickly"],
          ["c", "Storing the backup on the live server protects it from the same attack"],
          ["d", "One person holding the only password is a reliable recovery plan"]
        ],
        "a",
        "The copy is too infrequent, too close to the live system, untested, and dependent on one unprotected note of the password."
      ),
      choice(
        "week9-evaluate-procedures",
        "ev3",
        "Why is 'pay at once and do not tell IT support' a poor recovery procedure?",
        [
          ["a", "Payment does not remove the cause, prove a backup is clean, or let the organisation contain and recover the systems"],
          ["b", "IT support should be excluded so that fewer people know a procedure exists"],
          ["c", "Ransomware is solved as soon as money is sent"],
          ["d", "Telling IT support would make the backups impossible to encrypt"]
        ],
        "a",
        "Recovery needs a clean copy, removal of the cause and people who can carry out the technical work. Secret payment skips those steps."
      ),
      written(
        "week9-evaluate-procedures",
        "recommend",
        "Recommend three replacements for the draft. Cover access, backup storage and what staff should do if ransomware is suspected.",
        160,
        "For each replacement, say what should happen, why it is better than the draft, and a consequence for patients or the service if the draft were followed."
      )
    ]
  }),
  activity({
    id: "week9-ocr-procedures-practice",
    title: "OCR-Style Practice: Procedural Controls",
    summary: "Practise explain and justify questions on access, remote working and backups.",
    activityType: "OCR practice",
    outcome: "LO3",
    blocks: [
      paragraph(
        "week9-ocr-procedures-practice",
        "intro",
        "These are original practice questions for Northbank Community Health Partnership, not official OCR examination questions. Developed answers use a point, then how or why, then a consequence, then a link to the organisation. Match the depth to the marks."
      ),
      callout(
        "week9-ocr-procedures-practice",
        "marks",
        "Q1 Identify (2 marks): two procedural controls that limit access to patient records.\nQ2 Explain (4 marks): why a finance officer should not have routine access to clinical notes.\nQ3 Justify (4 marks): storing one backup of patient records away from the live server.\nQ4 Recommend (6 marks): two improvements to a monthly, untested backup kept on the live server."
      ),
      choice(
        "week9-ocr-procedures-practice",
        "weak1",
        "Which answer is more developed for 'Explain why finance officers should not have routine access to clinical notes'?",
        [
          ["a", "They should not have access."],
          ["b", "Finance officers need invoices rather than clinical notes. Limiting their accounts to finance systems means a stolen finance password cannot be used to read patient histories. At Northbank that reduces disclosure if a payroll account is compromised."],
          ["c", "Finance officers are less senior than nurses, so nurses should have every record instead."],
          ["d", "Give finance officers full access and rely on them not to look."]
        ],
        "b",
        "The stronger answer names the job, explains the limit, gives a consequence of a compromised account, and links it to Northbank."
      ),
      written(
        "week9-ocr-procedures-practice",
        "ocr1",
        "Q1 Identify (2 marks): Identify two procedural controls Northbank could use to limit which staff open patient records.",
        70,
        "State two controls, such as role-based permissions and account reviews. Two clear identifications are enough at 2 marks."
      ),
      written(
        "week9-ocr-procedures-practice",
        "ocr2",
        "Q2 Explain (4 marks): Explain why a finance officer at Northbank should not have routine access to clinical notes.",
        140,
        "Point: the job does not need clinical notes. How: limit the account to finance duties. Consequence: a mistake or stolen password exposes fewer patient records. Link: payroll or invoices at Northbank."
      ),
      written(
        "week9-ocr-procedures-practice",
        "ocr3",
        "Q3 Justify (4 marks): Justify keeping a backup of Northbank patient records somewhere other than the live server.",
        140,
        "Point: a separate copy. How or why: an attack or fault on the live server need not destroy the only copy. Consequence: clinics are more likely to recover. Link: appointments or patient records."
      ),
      written(
        "week9-ocr-procedures-practice",
        "ocr4",
        "Q4 Recommend (6 marks): Northbank backs up once a month to the live server and has never tested a restore. Recommend two improvements and justify each.",
        180,
        "Two recommendations. For each, say how it changes the procedure and what patient or service consequence it avoids. Frequency, location, protection and restore testing are all valid areas."
      ),
      reflect(
        "week9-ocr-procedures-practice",
        "ocr-review",
        "Read one of your answers. Add a missing consequence for Northbank, or a missing link to the staff role or system in the question."
      )
    ]
  })
];

const week10Session1 = [
  activity({
    id: "week10-session1-retrieval",
    title: "Session 1 Retrieval: Controls Before the Incident",
    summary: "Recall risk, controls, monitoring, access, encryption and backup before studying response.",
    activityType: "Retrieval",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-session1-retrieval",
        "intro",
        "Incident response is what an organisation does once a cyber security incident is suspected or underway. It depends on earlier measures. Use this retrieval to bring back risk management, controls, monitoring, access, encryption and backup from Northbank's previous weeks."
      ),
      choice(
        "week10-session1-retrieval",
        "r1",
        "Two Northbank risks are scored. One could stop clinics seeing patients. The other could briefly delay an internal newsletter. Which risk-management judgement is sound?",
        [
          ["a", "Treat the newsletter first because it is easier"],
          ["b", "Treat the risk to patient care first because the impact on the service is higher"],
          ["c", "Ignore both risks if anti-malware is installed"],
          ["d", "Give both risks the same priority because all risks are identical"]
        ],
        "b",
        "Risk management compares likelihood and impact so that the more serious harm is handled first. It does not mean every risk needs the same action."
      ),
      choice(
        "week10-session1-retrieval",
        "r2",
        "Which example is monitoring rather than a barrier that stops an action in advance?",
        [
          ["a", "Alerts that show a staff account signing in from two distant sites at the same time"],
          ["b", "A door lock that prevents entry without a card"],
          ["c", "A firewall rule that blocks an unneeded service"],
          ["d", "Least privilege that stops a receptionist opening clinical notes"]
        ],
        "a",
        "Monitoring detects what is happening so people can respond. Locks, firewall rules and least privilege are preventive controls."
      ),
      choice(
        "week10-session1-retrieval",
        "r3",
        "Which control most directly supports recovery of availability after files are encrypted by ransomware?",
        [
          ["a", "A tested backup stored where the ransomware could not rewrite it"],
          ["b", "A longer password on the staff room Wi-Fi"],
          ["c", "A poster about phishing with no reporting route"],
          ["d", "Publishing the encryption keys so any site can experiment"]
        ],
        "a",
        "Encryption can protect confidentiality, but a separated and tested backup is what lets the service be restored after data is made unusable."
      ),
      choice(
        "week10-session1-retrieval",
        "r4",
        "Why does an access-management procedure still matter during incident response?",
        [
          ["a", "Stolen or over-privileged accounts are often how an incident spreads, and resetting them is part of removing the cause"],
          ["b", "Access management is only used when buying new hardware"],
          ["c", "Shared passwords make incidents easier to investigate"],
          ["d", "Least privilege means every account should be an administrator during an incident"]
        ],
        "a",
        "Response uses the same account controls taught earlier: disable what was misused, and avoid giving extra people broad access while the incident is open."
      )
    ]
  }),
  activity({
    id: "week10-prevention-and-response",
    title: "Prevention and Response",
    summary: "Separate controls that reduce the chance of an incident from actions taken once one is happening.",
    activityType: "Learning",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-prevention-and-response",
        "intro",
        "Prevention reduces the likelihood or impact of an incident before it happens. Response is the managed action after something has gone wrong or is suspected. Northbank can do both. A firewall is not a substitute for an incident procedure, and an incident procedure does not make prevention unnecessary. In real events the work overlaps. The next activity puts the specification's response points into a teaching sequence so you can explain what each one is for."
      ),
      choice(
        "week10-prevention-and-response",
        "pr1",
        "Which pair correctly separates prevention from response?",
        [
          ["a", "Prevention: patching a known flaw before it is exploited. Response: isolating a PC that is already showing a ransom note"],
          ["b", "Prevention: wiping an infected PC. Response: writing the password policy last year"],
          ["c", "Both are response, because every control is used after an attack"],
          ["d", "Both are prevention, because isolation stops a future organisation from existing"]
        ],
        "a",
        "Patching ahead of abuse is prevention. Isolation after a ransom note is response. The same technology can appear in either, depending on when it is used."
      ),
      choice(
        "week10-prevention-and-response",
        "pr2",
        "Northbank already encrypts laptops and trains staff. Why does it still need an incident-response procedure?",
        [
          ["a", "Preventive controls can fail or be bypassed, and staff need to know what to do in the first minutes"],
          ["b", "Encryption means an incident cannot occur"],
          ["c", "Training removes the need to contain anything"],
          ["d", "A procedure is only required if the organisation has no backups"]
        ],
        "a",
        "Prevention lowers risk. Response is the planned action for the incident that still happens."
      ),
      choice(
        "week10-prevention-and-response",
        "pr3",
        "A clinician reports a suspicious email and has not opened it. Which description is most accurate?",
        [
          ["a", "Reporting may stop an incident, and it is also the start of a response if the message is part of a wider attack"],
          ["b", "The report is irrelevant until a ransom note appears"],
          ["c", "The only correct action is to ignore the message so the attacker loses interest"],
          ["d", "Prevention has failed, so all Northbank sites must close immediately"]
        ],
        "a",
        "Early reporting can keep an attempt from becoming a wider incident. It is still handled through the response procedure so the report is not lost."
      )
    ]
  }),
  activity({
    id: "week10-response-stage-sequence",
    title: "The Incident Response Stages",
    summary: "Sequence the OCR incident-response stages and notice where real work can overlap.",
    activityType: "Learning",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-response-stage-sequence",
        "intro",
        "The specification expects learners to know responsibilities, who to contact, the procedures, the extent of the incident, containment, eradication, reducing the impact, recovery, and confirmation that the system is functioning normally. This activity groups responsibilities, contacts and procedures as preparation, then keeps the other points in that order. A live incident can overlap, for example reducing impact while containment is still underway. An answer should still show what each part is for, and what can go wrong if a later action is taken before an earlier one."
      ),
      order(
        "week10-response-stage-sequence",
        "flow",
        "Arrange these response actions into the teaching sequence for this session.",
        [
          ["prepare", "Know responsibilities, contacts and procedures in advance"],
          ["extent", "Establish the extent of the incident"],
          ["contain", "Contain the incident"],
          ["eradicate", "Eradicate the incident"],
          ["impact", "Reduce the impact of the incident"],
          ["recover", "Recover from the incident"],
          ["confirm", "Confirm that systems are functioning normally"]
        ],
        "Preparation comes before the event. Extent and containment come before eradication and recovery. Confirmation is the check that the recovered service is actually working."
      ),
      choice(
        "week10-response-stage-sequence",
        "sq1",
        "Why keep a teaching sequence even though a live incident can overlap?",
        [
          ["a", "The order shows that preparation, understanding, containment, removal, impact reduction, recovery and confirmation each have a purpose"],
          ["b", "Overlapping work means the order is random and any stage can be skipped"],
          ["c", "The order is used only by external specialists, not by the organisation"],
          ["d", "Confirmation must happen before anyone knows an incident exists"]
        ],
        "a",
        "You can acknowledge overlap and still show the logical order. Skipping a stage should be justified by what would go wrong, not by saying the list is optional."
      )
    ]
  }),
  activity({
    id: "week10-prepare-in-advance",
    title: "Know Responsibilities Before an Incident",
    summary: "Explain why contacts, roles and procedures have to exist before something goes wrong.",
    activityType: "Learning",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-prepare-in-advance",
        "intro",
        "The first stage happens before a specific incident. Northbank needs named responsibilities, contact routes and a procedure people can follow under pressure. That includes who may isolate a system, who speaks to staff, who can call external cyber security specialists, and how data protection personnel are brought in. Deciding these jobs during the incident wastes time and leads to contradictory actions."
      ),
      choice(
        "week10-prepare-in-advance",
        "pv1",
        "What does this stage involve?",
        [
          ["a", "Agreeing roles, contacts and steps before an incident, and making sure the right people can use them"],
          ["b", "Waiting for a ransom note before writing any names or phone numbers"],
          ["c", "Deleting logs in advance so there is less to read later"],
          ["d", "Giving every member of staff administrator rights so anyone can respond"]
        ],
        "a",
        "Preparation is the agreed responsibility and the usable procedure. It is not a blank sheet completed after the damage is done."
      ),
      choice(
        "week10-prepare-in-advance",
        "pv2",
        "What is a likely consequence if Northbank has not named an incident lead?",
        [
          ["a", "People take conflicting actions, delays grow, and nobody is sure who may isolate a clinic system"],
          ["b", "The incident cannot spread, because there is no lead to authorise access"],
          ["c", "Regulators are notified automatically by the absence of a procedure"],
          ["d", "Backups restore themselves because a lead was not appointed"]
        ],
        "a",
        "Without a named responsibility, containment and communication stall or contradict each other."
      ),
      choice(
        "week10-prepare-in-advance",
        "pv3",
        "Which contact should the procedure include without saying that every incident must be reported to a regulator?",
        [
          ["a", "Data protection personnel who can advise, once the facts are known, whether any external reporting duty might apply"],
          ["b", "A rule that the regulator is emailed before anyone checks what happened"],
          ["c", "Only the attacker's payment address"],
          ["d", "A public social media account as the sole contact route"]
        ],
        "a",
        "The procedure should know who gives data-protection advice. That is not the same as reporting every incident to a regulator."
      )
    ]
  }),
  activity({
    id: "week10-establish-extent",
    title: "Establish the Extent of the Incident",
    summary: "Decide what is affected before taking actions that assume the whole organisation is down.",
    activityType: "Learning",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-establish-extent",
        "intro",
        "Establishing the extent means finding out what has happened, which systems and data are affected, and which sites are not. Northbank should not treat a single suspicious email as proof that every clinic is compromised, and should not assume a ransom note on one PC has left the appointments service untouched without checking. This stage guides containment. It is not the same as fully removing the cause."
      ),
      choice(
        "week10-establish-extent",
        "ex1",
        "A ransom note is visible on one Riverside reception PC. The shared drive for that site is locked. The hosted appointments service still responds, and other sites have reported nothing. What has been established?",
        [
          ["a", "The incident currently appears limited to Riverside systems that have been checked, and other services still need a deliberate check rather than a guess"],
          ["b", "Every Northbank site is certainly encrypted"],
          ["c", "The appointments service is proven safe for the rest of the year"],
          ["d", "Extent cannot be discussed until the systems have already been rebuilt"]
        ],
        "a",
        "Extent is a checked picture, not a guess that everything or nothing is affected. Unaffected services should still be confirmed."
      ),
      choice(
        "week10-establish-extent",
        "ex2",
        "Why is this stage necessary before a full restore?",
        [
          ["a", "Restoring the wrong systems, or restoring before you know what is still infected, can miss the incident or repeat the damage"],
          ["b", "Extent is optional if a manager is worried"],
          ["c", "Knowing the extent replaces containment"],
          ["d", "A restore is impossible once anyone lists the affected PCs"]
        ],
        "a",
        "Recovery targets the systems that were actually affected and comes after the cause is understood well enough to avoid restoring into a live infection."
      ),
      choice(
        "week10-establish-extent",
        "ex3",
        "Who is best placed to lead the technical check of which Riverside systems are affected?",
        [
          ["a", "IT support, reporting what they find to the incident response lead"],
          ["b", "Reception staff, working alone with no technical support"],
          ["c", "Patients, because they can see the waiting-room screen"],
          ["d", "A regulator, as the first person to log in to the file server"]
        ],
        "a",
        "IT support can identify affected systems. The incident lead coordinates that information rather than leaving reception to decide the technical extent alone."
      )
    ]
  }),
  activity({
    id: "week10-containment",
    title: "Contain the Incident",
    summary: "Separate containment from eradication and choose actions that stop the incident spreading.",
    activityType: "Learning",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-containment",
        "intro",
        "Containment limits the incident so it stops spreading. Typical actions are isolating affected devices from the network, disabling a compromised account and stopping people from plugging unknown media into other PCs. Containment is not the same as eradication. Isolation stops further spread. It does not, by itself, remove the ransomware from a disk or make the service ready for patients."
      ),
      choice(
        "week10-containment",
        "cn1",
        "Which action is containment rather than eradication?",
        [
          ["a", "Disconnect the affected reception PC from the network so the ransomware cannot reach further shares"],
          ["b", "Rebuild the PC from a clean image after the malware has been removed"],
          ["c", "Restore yesterday's appointments database and reopen the clinic"],
          ["d", "Sign a statement that all systems are back to normal"]
        ],
        "a",
        "Isolation contains the spread. Rebuilding and restoring are later recovery actions, and they depend on the cause being removed."
      ),
      choice(
        "week10-containment",
        "cn2",
        "Staff want to copy the ransom note onto a USB stick and take it to another site. Why should the procedure stop that?",
        [
          ["a", "Moving unchecked media can spread the incident and can also mishandle evidence"],
          ["b", "USB sticks always decrypt ransomware"],
          ["c", "Another site cannot be affected by files"],
          ["d", "Containment requires the note to be emailed to every patient"]
        ],
        "a",
        "Containment includes stopping improvised copying. Evidence can be preserved by a controlled method, not by touring other clinics with an unknown stick."
      ),
      choice(
        "week10-containment",
        "cn3",
        "What can happen if containment is skipped?",
        [
          ["a", "The incident can reach more systems while people debate a full rebuild"],
          ["b", "Skipping containment automatically eradicates the malware"],
          ["c", "The extent becomes unnecessary"],
          ["d", "Backups are created by leaving the infected PC online"]
        ],
        "a",
        "Without containment, later recovery may have to cover a wider incident than the one first reported."
      )
    ]
  }),
  activity({
    id: "week10-eradication",
    title: "Eradicate the Incident",
    summary: "Remove the cause and distinguish eradication from both containment and recovery.",
    activityType: "Learning",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-eradication",
        "intro",
        "Eradication removes the cause so the incident cannot continue. That can include removing malware, resetting compromised passwords, and closing the route used to get in, such as a mailbox that accepted a phishing link or an unpatched device. Containment may already have isolated the PC. Eradication makes it safe to recover. Recovery puts the service back. Doing recovery first can restore files onto a system that is still able to encrypt them."
      ),
      choice(
        "week10-eradication",
        "er1",
        "Which action is eradication rather than containment or recovery?",
        [
          ["a", "Remove the ransomware and reset the phished account before clean data is restored"],
          ["b", "Unplug the PC and leave the malware and the stolen password unchanged"],
          ["c", "Ask clinics to use paper lists for the afternoon"],
          ["d", "Tell patients the IT team is busy"]
        ],
        "a",
        "Removing malware and closing the compromised account addresses the cause. Unplugging alone is containment. Paper lists reduce operational impact."
      ),
      choice(
        "week10-eradication",
        "er2",
        "Why is eradication necessary before recovery?",
        [
          ["a", "If the cause remains, restored systems and files can be compromised again"],
          ["b", "Eradication deletes the need for any backup"],
          ["c", "A reset password proves that every clinic is functioning normally"],
          ["d", "Malware becomes harmless once a backup exists somewhere"]
        ],
        "a",
        "Recovery onto a still-compromised system repeats the incident. Eradication is the reason a later restore can be trusted."
      ),
      choice(
        "week10-eradication",
        "er3",
        "Who should carry out the technical removal on Northbank's servers?",
        [
          ["a", "IT support, or external cyber security specialists if the internal team does not have the capability"],
          ["b", "The finance officer, because invoices were mentioned in the phishing email"],
          ["c", "Any patient who is waiting"],
          ["d", "The regulator, by logging directly into the server"]
        ],
        "a",
        "Technical eradication belongs to people who can do it safely. External specialists are for a gap in capability, not an automatic requirement for every incident."
      )
    ]
  }),
  activity({
    id: "week10-reduce-impact",
    title: "Reduce the Impact",
    summary: "Choose actions that keep patient care going while technical response continues.",
    activityType: "Learning",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-reduce-impact",
        "intro",
        "Reducing the impact means limiting harm to people and to the service while the incident is being handled. At Northbank that can include a paper or downtime process for appointments, prioritising urgent care, and telling staff what to do. It is not the same as claiming the systems are clean, and it is not the same as restoring every database. Senior management usually decides service priorities. IT support keeps the technical containment in place while those workarounds run."
      ),
      choice(
        "week10-reduce-impact",
        "im1",
        "Riverside cannot use its shared drive, but clinicians still have patients booked this afternoon. Which action reduces impact?",
        [
          ["a", "Use the agreed downtime process for appointments and make sure urgent care is prioritised"],
          ["b", "Reconnect the infected PC so staff can read the ransom note more easily"],
          ["c", "Close every Northbank site, including those confirmed to be unaffected, with no clinical reason"],
          ["d", "Post patient records on the waiting-room noticeboard so care can continue"]
        ],
        "a",
        "A downtime process keeps care safer than either ignoring the outage or exposing records. Closing unaffected sites would increase harm rather than reduce it."
      ),
      choice(
        "week10-reduce-impact",
        "im2",
        "Why is this stage not the same as recovery?",
        [
          ["a", "Impact reduction keeps the organisation working with workarounds. Recovery returns the affected systems themselves"],
          ["b", "They are identical, so a paper list means the servers are restored"],
          ["c", "Recovery must be avoided if any workaround exists"],
          ["d", "Impact reduction is only a press announcement"]
        ],
        "a",
        "Workarounds limit harm now. Recovery is the later return of the systems that failed."
      ),
      choice(
        "week10-reduce-impact",
        "im3",
        "What can happen if nobody reduces the impact while IT isolates systems?",
        [
          ["a", "Clinics may be unable to see patients safely even where a workaround was possible"],
          ["b", "The malware is eradicated by the delay"],
          ["c", "Containment becomes illegal"],
          ["d", "Backups are tested automatically"]
        ],
        "a",
        "Technical containment without an operational workaround can harm patients and staff even after the spread has been limited."
      )
    ]
  }),
  activity({
    id: "week10-recovery",
    title: "Recover from the Incident",
    summary: "Restore affected systems from trustworthy copies after the cause has been addressed.",
    activityType: "Learning",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-recovery",
        "intro",
        "Recovery returns affected systems and data to a usable state. For ransomware, that usually means restoring from a backup that has been checked, onto systems where the cause has been removed. Recovery is not finished when a copy command ends. The next stage confirms that the service behaves normally. Legal advisers may be involved if contracts or external statements are affected. They do not replace IT support for the restore itself."
      ),
      choice(
        "week10-recovery",
        "rc1",
        "Which action belongs to recovery?",
        [
          ["a", "Restore the locked Riverside share from a checked backup onto a cleaned server"],
          ["b", "Decide the incident-response contacts six months before any incident"],
          ["c", "Disconnect the PC and take no further action"],
          ["d", "Leave the ransom note in place so staff remember the event"]
        ],
        "a",
        "Restoring clean data onto a cleaned system is recovery. Contacts belong to preparation, and disconnection belongs to containment."
      ),
      choice(
        "week10-recovery",
        "rc2",
        "How is recovery different from eradication?",
        [
          ["a", "Eradication removes the cause. Recovery puts the service and data back afterwards"],
          ["b", "Recovery removes malware, and eradication is only a staff email"],
          ["c", "They must be done in either order with the same result"],
          ["d", "Eradication is a type of backup test"]
        ],
        "a",
        "A system can be free of malware and still be missing its files. Recovery is that return of the service, after the cause has been dealt with."
      ),
      choice(
        "week10-recovery",
        "rc3",
        "What is the risk of recovering from a backup that was stored on the infected server?",
        [
          ["a", "The copy may already have been encrypted or altered, so the restore would not return usable, trustworthy data"],
          ["b", "Connected backups are always the safest copy"],
          ["c", "A backup on the infected server cannot contain patient data"],
          ["d", "Using any backup makes confirmation of normal functioning unnecessary"]
        ],
        "a",
        "Recovery is only as good as the copy. A backup the incident could reach may not be a clean source."
      )
    ]
  }),
  activity({
    id: "week10-confirm-normal",
    title: "Confirm Systems Are Functioning Normally",
    summary: "Separate a finished restore from evidence that the service is actually working.",
    activityType: "Learning",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-confirm-normal",
        "intro",
        "Confirmation checks that restored systems do what clinics need and that the incident is not continuing. Staff may need to open a real record, book an appointment and watch for files being encrypted again. Monitoring supports that check. Confirmation is not a second copy of the restore, and it is not a full incident report. Detailed reporting requirements belong to later study. This stage catches a restore that completed technically but left clinicians unable to work."
      ),
      choice(
        "week10-confirm-normal",
        "cf1",
        "Which evidence best supports confirmation of normal functioning?",
        [
          ["a", "Clinicians can carry out agreed tasks on the restored system, and monitoring shows the encryption behaviour has not returned"],
          ["b", "The backup software previously displayed a success message, and nobody has looked since"],
          ["c", "The ransom note has been photographed"],
          ["d", "A manager has said the incident feels over"]
        ],
        "a",
        "Normal functioning is observed use plus assurance that the incident behaviour has stopped. A restore log on its own is not that assurance."
      ),
      choice(
        "week10-confirm-normal",
        "cf2",
        "How is this stage different from recovery?",
        [
          ["a", "Recovery returns the system. Confirmation checks that the returned system works and stays stable in use"],
          ["b", "Confirmation must happen before the extent is known"],
          ["c", "Recovery includes a legal judgement, and confirmation is the ransom payment"],
          ["d", "There is no difference, so either name can be used for a paper workaround"]
        ],
        "a",
        "A restored system can still be incomplete or unstable. Confirmation is the check that follow-on use is normal."
      ),
      choice(
        "week10-confirm-normal",
        "cf3",
        "What can happen if this stage is skipped?",
        [
          ["a", "Clinics may rely on a system that is missing records, still faulty, or quietly being encrypted again"],
          ["b", "Skipping it eradicates malware more quickly"],
          ["c", "The regulator is satisfied automatically"],
          ["d", "Containment is repeated, so the gap does not matter"]
        ],
        "a",
        "Without confirmation, Northbank can declare recovery while patient care is still failing or the incident is still active."
      )
    ]
  }),
  activity({
    id: "week10-response-responsibilities",
    title: "Who Does What in a Response",
    summary: "Match response actions to responsibilities without assuming every incident is reported externally.",
    activityType: "Classification",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-response-responsibilities",
        "intro",
        "Several roles can be involved. The incident response team coordinates. IT support does the technical work. Senior management decides service priorities and significant external statements. Legal advisers advise on duties, contracts and communications. Data protection personnel advise on personal data and on whether a report to a regulator might be required once the facts are known. External cyber security specialists help when Northbank lacks the capability. Not every incident needs every role, and not every incident is reported to a regulator."
      ),
      classify(
        "week10-response-responsibilities",
        "map",
        "Match each action to the responsibility that should lead it.",
        [
          ["lead", "Incident response team"],
          ["it", "IT support"],
          ["senior", "Senior management"],
          ["legal", "Legal advisers"],
          ["dpo", "Data protection personnel"],
          ["specialist", "External cyber security specialists"],
          ["notyet", "Not an automatic first step"]
        ],
        [
          ["rsp1", "Coordinate the stages and keep a record of decisions", "lead", "Coordination is the incident response team's role."],
          ["rsp2", "Isolate the affected server and reset a compromised account", "it", "Technical containment and eradication are IT support tasks, unless specialists are brought in."],
          ["rsp3", "Decide whether Riverside clinics should move to the downtime process this afternoon", "senior", "Service priorities are a management decision, informed by the incident team."],
          ["rsp4", "Advise on what may be said to suppliers and on contract duties", "legal", "Legal advisers support communications and legal duties. They do not restore servers."],
          ["rsp5", "Advise whether the facts may later require a report about personal data", "dpo", "Data protection personnel advise on personal data risk. Advice is not the same as an automatic report."],
          ["rsp6", "Investigate malware that the internal team cannot safely analyse", "specialist", "External specialists are used for a capability gap, not for every alert."],
          ["rsp7", "Email a regulator before anyone has established what systems or data are affected", "notyet", "Reporting is not automatic, and it should not come before the extent is known."]
        ],
        "Match the action to the role that has the authority or skill. External reporting is a later judgement, not the first step in every incident."
      ),
      written(
        "week10-response-responsibilities",
        "justify",
        "Explain why Northbank should not treat every cyber security incident as an automatic report to a regulator.",
        100,
        "Point: reporting depends on what happened. How: the facts, including whether personal data was affected, have to be established. Consequence: an immediate report may be wrong or incomplete. Link: a single suspicious email is not the same as a known disclosure of patient records."
      )
    ]
  }),
  activity({
    id: "week10-ocr-stage-practice",
    title: "OCR-Style Practice: Response Stages",
    summary: "Practise identify, describe, explain, compare and discuss questions on the response stages.",
    activityType: "OCR practice",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-ocr-stage-practice",
        "intro",
        "These are original practice questions, not official OCR examination questions. Use point, how or why, consequence, and a link to Northbank where the question gives an organisation. Say if real incidents can overlap, and still use the required stage order."
      ),
      callout(
        "week10-ocr-stage-practice",
        "marks",
        "Q1 Identify (2 marks).\nQ2 Describe (3 marks).\nQ3 Explain (4 marks).\nQ4 Compare (6 marks).\nQ5 Discuss (6 marks)."
      ),
      choice(
        "week10-ocr-stage-practice",
        "weak1",
        "Which compare answer better distinguishes containment from eradication?",
        [
          ["a", "They are both incident response."],
          ["b", "Containment stops the incident spreading, for example by isolating Northbank's infected PC. Eradication removes the cause, for example by deleting the ransomware and resetting the stolen password. If Northbank restores data before eradication, the files can be encrypted again."],
          ["c", "Containment means paying the ransom. Eradication means ignoring the backups."],
          ["d", "Eradication is done only by a regulator."]
        ],
        "b",
        "A compare answer needs both sides, a real difference, and a consequence. A shared label such as 'incident response' does not compare them."
      ),
      written("week10-ocr-stage-practice", "ocr1", "Q1 Identify (2 marks): Identify two actions that would help contain a ransomware incident on one clinic PC.", 70, "Two containments are enough, such as network isolation and stopping the use of unchecked USB sticks. Do not list a full restore as containment."),
      written("week10-ocr-stage-practice", "ocr2", "Q2 Describe (3 marks): Describe what Northbank should do to establish the extent of an incident that started with one ransom note.", 120, "Describe checking which devices, shares and sites are affected, and why that picture is needed. Three marks need more than the name of the stage."),
      written("week10-ocr-stage-practice", "ocr3", "Q3 Explain (4 marks): Explain why eradication should happen before Northbank recovers files from backup.", 140, "Point: remove the cause first. How: otherwise restored files can be encrypted again. Consequence: a longer outage or a second loss of data. Link: the clinic backup."),
      written("week10-ocr-stage-practice", "ocr4", "Q4 Compare (6 marks): Compare containment with eradication, using a clinic ransomware example.", 180, "Both sides, the difference, and a consequence of mixing them up. You may say the work can overlap in time while the purposes stay different."),
      written("week10-ocr-stage-practice", "ocr5", "Q5 Discuss (6 marks): Discuss what could happen if Northbank restores its systems but does not confirm they are functioning normally.", 180, "Give more than one consequence, such as missing records, a return of the malware, or clinics relying on a broken service. Link each point to patient care or operations."),
      reflect("week10-ocr-stage-practice", "ocr-review", "Pick one answer and add the stage that should come before it, or a consequence you missed for Northbank.")
    ]
  })
];

const week10Session2 = [
  activity({
    id: "week10-session2-retrieval",
    title: "Session 2 Retrieval: Stages Ready to Apply",
    summary: "Check the response sequence before the Northbank ransomware scenario.",
    activityType: "Retrieval",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-session2-retrieval",
        "intro",
        "The next activities follow one Northbank incident from a reported email through to confirmation that systems work. New facts appear as you move forward. Answer from the information given in the activity you are on."
      ),
      choice(
        "week10-session2-retrieval",
        "t1",
        "Which action should normally be completed before clean files are restored?",
        [
          ["a", "Eradicate the cause on the affected systems"],
          ["b", "Announce that every site is functioning normally"],
          ["c", "Publish the private encryption keys"],
          ["d", "Delete the only offline backup to save space"]
        ],
        "a",
        "Restoration is recovery. It comes after the cause has been removed, or the restored data may be lost again."
      ),
      choice(
        "week10-session2-retrieval",
        "t2",
        "Isolating an infected PC is best described as which stage?",
        [
          ["a", "Containing the incident"],
          ["b", "Confirming normal functioning"],
          ["c", "Knowing the responsibilities six months earlier"],
          ["d", "Reducing impact by reopening every service"]
        ],
        "a",
        "Isolation limits spread. It does not by itself prove the service is clean or restored."
      ),
      choice(
        "week10-session2-retrieval",
        "t3",
        "A paper appointment list keeps clinics seeing patients while servers are isolated. Which stage is that?",
        [
          ["a", "Reducing the impact of the incident"],
          ["b", "Eradicating malware from the server"],
          ["c", "Replacing the need to establish the extent"],
          ["d", "A preventive firewall change"]
        ],
        "a",
        "The workaround limits harm to care. The malware is still a separate eradication task."
      ),
      choice(
        "week10-session2-retrieval",
        "t4",
        "Which earlier control is most useful when the scenario asks you to restore encrypted files?",
        [
          ["a", "A protected backup that can be checked and restored"],
          ["b", "A door alarm in the server room, with no copy of the data"],
          ["c", "A hash of a password that staff have forgotten"],
          ["d", "An unlocked shared account"]
        ],
        "a",
        "Week 9 backup procedure is what makes Week 10 recovery possible. A physical alarm does not return the files."
      )
    ]
  }),
  activity({
    id: "week10-phish-reported",
    title: "A Suspicious Email Is Reported",
    summary: "Decide the first response to a reported phishing email before any ransom note is known.",
    activityType: "Scenario",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-phish-reported",
        "intro",
        "09:40 at Northbank's Riverside clinic. Reception forwards an email with the subject 'Urgent invoice for clinical supplies'. The sender address is slightly wrong. The link was not opened. No ransom note has been seen. Other sites have not called."
      ),
      choice(
        "week10-phish-reported",
        "ph1",
        "What should happen first?",
        [
          ["a", "Follow the reporting route, preserve the message, and let IT support check whether it is part of a wider incident"],
          ["b", "Click the link on a clinical PC to see whether the invoice is genuine"],
          ["c", "Email the message to every patient in case they can identify the supplier"],
          ["d", "Pay the invoice from petty cash so the sender stops writing"]
        ],
        "a",
        "The report starts the response. Opening the link could begin the incident the procedure is meant to limit."
      ),
      choice(
        "week10-phish-reported",
        "ph2",
        "Which stage is mainly in use at 09:40?",
        [
          ["a", "Establishing whether there is an incident and how far it reaches, using the preparation that told reception how to report"],
          ["b", "Confirming that all systems have been functioning normally for the year"],
          ["c", "Recovering the file server from backup"],
          ["d", "Eradicating ransomware that has not been seen"]
        ],
        "a",
        "Preparation made the report possible. The live task is to find out what, if anything, has been affected. Recovery would be guesswork."
      ),
      choice(
        "week10-phish-reported",
        "ph3",
        "Why would resetting every Northbank password at 09:40 be a poor first action?",
        [
          ["a", "The extent is not yet known, and a global reset would disrupt care without evidence that every account is involved"],
          ["b", "Passwords are unrelated to phishing"],
          ["c", "Reception should click the link before any account is discussed"],
          ["d", "A global reset is required by every regulator for every suspicious email"]
        ],
        "a",
        "Some later eradication may include a reset of an account that was actually compromised. Doing it to everyone before the extent is known creates harm without a reason."
      )
    ]
  }),
  activity({
    id: "week10-affected-systems",
    title: "What Is Affected?",
    summary: "Use new facts to establish the extent before widening the response.",
    activityType: "Scenario",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-affected-systems",
        "intro",
        "10:05. IT support checks the Riverside reception PC. A ransom note is on the screen and local files have been renamed. The shared clinical drive for Riverside is locked. The hosted appointments service, which is separate, is still responding. No other Northbank site has reported a problem. The phishing email from 09:40 is still the suspected starting point."
      ),
      choice(
        "week10-affected-systems",
        "af1",
        "Which systems should be treated as affected so far?",
        [
          ["a", "The Riverside reception PC and the Riverside shared drive, with the appointments service and other sites still to be confirmed rather than assumed"],
          ["b", "Every server in every site, because one ransom note proves that"],
          ["c", "Only the appointments service, because it is the most important system"],
          ["d", "No systems, because reception can still see a screen"]
        ],
        "a",
        "Extent follows the evidence. Confirmed systems are listed, and systems that still respond are checked rather than ignored or declared safe forever."
      ),
      choice(
        "week10-affected-systems",
        "af2",
        "Why should IT support tell the incident lead about the appointments service as well as the locked drive?",
        [
          ["a", "Knowing what is still working stops the response from closing services that patients still need"],
          ["b", "A working system proves the ransom note is a joke"],
          ["c", "The appointments service must be wiped because it was not encrypted"],
          ["d", "Other sites can be forgotten once one site is named"]
        ],
        "a",
        "Extent includes both damaged and still-functioning services. That picture drives containment and impact reduction."
      ),
      written(
        "week10-affected-systems",
        "state",
        "State three things Northbank now knows about the extent of this incident, and one thing it does not yet know.",
        100,
        "Use the ransom note, the locked Riverside drive, the working appointments service, and the lack of reports from other sites. Separate a check that is still needed from a fact already found."
      )
    ]
  }),
  activity({
    id: "week10-isolate-and-preserve",
    title: "Isolate and Preserve Evidence",
    summary: "Contain the Riverside systems without destroying evidence or spreading the incident.",
    activityType: "Scenario",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-isolate-and-preserve",
        "intro",
        "10:20. The Riverside reception PC is still switched on and connected. A colleague wants to copy the ransom note onto a USB stick and use it on a PC at another site. Someone else wants to wipe the PC immediately so the waiting room looks normal. The shared drive remains locked."
      ),
      choice(
        "week10-isolate-and-preserve",
        "is1",
        "Which action should come first?",
        [
          ["a", "Isolate the reception PC and the affected share from the rest of the network"],
          ["b", "Carry the USB stick to every site so managers can see the note"],
          ["c", "Wipe the PC before anyone has recorded what is on the screen"],
          ["d", "Reconnect the drive to a second server to see if the files open"]
        ],
        "a",
        "Containment is the priority that stops spread. Evidence can be recorded in a controlled way. Wiping first can remove both the malware and the information needed to understand it."
      ),
      choice(
        "week10-isolate-and-preserve",
        "is2",
        "Why is a photograph or a controlled copy of the ransom note better than walking a USB stick to other clinics?",
        [
          ["a", "It preserves what staff saw without risking the transfer of malware onto more PCs"],
          ["b", "A USB stick is the only legally valid evidence"],
          ["c", "Other clinics need the malware so they can study it on clinical systems"],
          ["d", "Photographs always decrypt the shared drive"]
        ],
        "a",
        "Evidence matters, and so does containment. An uncontrolled stick can become the next infected device."
      ),
      choice(
        "week10-isolate-and-preserve",
        "is3",
        "Who should perform the isolation?",
        [
          ["a", "IT support, under the incident response procedure"],
          ["b", "The finance officer, because the email mentioned an invoice"],
          ["c", "The first patient in the queue"],
          ["d", "A regulator, before the PC is identified"]
        ],
        "a",
        "Technical containment is an IT support responsibility coordinated by the incident response team."
      )
    ]
  }),
  activity({
    id: "week10-escalate-and-communicate",
    title: "Escalate and Communicate",
    summary: "Choose who needs to know, and who should not be contacted automatically.",
    activityType: "Scenario",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-escalate-and-communicate",
        "intro",
        "10:40. Riverside's shared drive is contained and unavailable. The appointments service is still up. It is not yet known whether patient data has been stolen, only that Riverside files are encrypted. The incident lead needs to involve other people. Senior management must decide how clinics will cope this afternoon. No decision has been made about external statements."
      ),
      choice(
        "week10-escalate-and-communicate",
        "es1",
        "Who should be involved now, and for what?",
        [
          ["a", "The incident team to coordinate, IT support to continue technical work, senior management to set service priorities, and data protection personnel to advise on personal data"],
          ["b", "Only the attacker, so the payment can be negotiated in private"],
          ["c", "Every patient, with a list of the encrypted records attached"],
          ["d", "No one, because containment means the incident is finished"]
        ],
        "a",
        "Escalation follows the responsibilities agreed in advance. Each role has a different decision to make."
      ),
      choice(
        "week10-escalate-and-communicate",
        "es2",
        "Why should Northbank not automatically report this incident to a regulator at 10:40?",
        [
          ["a", "It is not yet known whether personal data was disclosed. Data protection personnel should advise after the facts are clearer. Detailed reporting rules are a later topic."],
          ["b", "Regulators must be emailed before containment in every incident"],
          ["c", "Ransomware never involves personal data, so advice is pointless"],
          ["d", "Senior management is forbidden from hearing about incidents"]
        ],
        "a",
        "Some incidents later need external reporting. This one does not meet a known reporting trigger yet, and the extent of any disclosure is still unknown."
      ),
      choice(
        "week10-escalate-and-communicate",
        "es3",
        "When should external cyber security specialists be brought in?",
        [
          ["a", "If Northbank's own team cannot safely contain or investigate the ransomware"],
          ["b", "For every suspicious email, before reception is allowed to report it"],
          ["c", "Only after the systems have already been confirmed normal"],
          ["d", "Never, because specialists replace the need for a procedure"]
        ],
        "a",
        "Specialists fill a capability gap. They are not mandatory for every report, and they do not remove Northbank's own responsibilities."
      ),
      written(
        "week10-escalate-and-communicate",
        "justify",
        "Justify telling senior management about the Riverside outage before the technical investigation has finished.",
        110,
        "Point: service decisions cannot wait for a complete technical report. How: managers need the known extent and the appointments position. Consequence: delay can disrupt patient care. Link: this afternoon's Riverside clinics."
      )
    ]
  }),
  activity({
    id: "week10-remove-the-cause",
    title: "Remove the Cause",
    summary: "Choose eradication actions before anyone restores data onto the affected systems.",
    activityType: "Scenario",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-remove-the-cause",
        "intro",
        "11:30. Investigation shows the reception account's password was stolen in a similar email last week and is still valid. The ransomware is still on the reception PC. A colleague suggests restoring last night's backup onto that PC immediately so the morning clinic notes reappear."
      ),
      choice(
        "week10-remove-the-cause",
        "rm1",
        "What should be completed before that restore?",
        [
          ["a", "Remove the ransomware and reset the stolen account so the restored files are not encrypted again"],
          ["b", "Pay the ransom from the backup disk"],
          ["c", "Put the infected PC back on the network to speed the copy up"],
          ["d", "Give the compromised password to all senior staff"]
        ],
        "a",
        "Those actions eradicate the cause. A restore before them is recovery done too early."
      ),
      choice(
        "week10-remove-the-cause",
        "rm2",
        "Which stage is 'reset the stolen password and remove the ransomware'?",
        [
          ["a", "Eradicating the incident"],
          ["b", "Confirming normal functioning"],
          ["c", "Reducing impact with a paper list only"],
          ["d", "Preparation completed last year"]
        ],
        "a",
        "Removing malware and closing the account that was misused deals with the cause. Confirmation comes after the service is back in use."
      ),
      choice(
        "week10-remove-the-cause",
        "rm3",
        "Why is the stolen password part of the cause, not only the ransomware file?",
        [
          ["a", "The attacker can return or reach other systems if the account still works"],
          ["b", "A password reset encrypts the backup"],
          ["c", "Passwords are a form of ransomware payment"],
          ["d", "Resetting the password replaces the need to isolate anything"]
        ],
        "a",
        "Eradication includes the route in, not only the visible malware. A live stolen account can repeat or widen the incident."
      )
    ]
  }),
  activity({
    id: "week10-reduce-disruption",
    title: "Keep Clinics Working",
    summary: "Reduce operational impact while Riverside systems stay unavailable.",
    activityType: "Scenario",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-reduce-disruption",
        "intro",
        "12:10. Riverside's shared drive is still unavailable. The appointments service is up. Infected equipment stays isolated. Patients are due this afternoon. Other Northbank sites are still reporting normal systems. Senior management asks what should change for today's care."
      ),
      choice(
        "week10-reduce-disruption",
        "rd1",
        "Which decision reduces impact without undoing containment?",
        [
          ["a", "Use the downtime process at Riverside for anything that depended on the locked drive, and leave confirmed-healthy sites working"],
          ["b", "Reconnect the infected PC so clinicians can read encrypted filenames"],
          ["c", "Close every site because one site has a ransom note"],
          ["d", "Ask patients to bring their own copies of the clinical record on USB sticks"]
        ],
        "a",
        "Impact reduction should follow the known extent. Unaffected sites do not need to stop, and the isolated PC should stay isolated."
      ),
      choice(
        "week10-reduce-disruption",
        "rd2",
        "Who should decide that Riverside will use the downtime process this afternoon?",
        [
          ["a", "Senior management, advised by the incident response team"],
          ["b", "The external attacker"],
          ["c", "Whoever is first in the waiting room"],
          ["d", "A regulator, as a required first call"]
        ],
        "a",
        "Service priorities are a senior management decision. The incident team supplies the technical position."
      ),
      written(
        "week10-reduce-disruption",
        "explain",
        "Explain one consequence for patients if Northbank reduces technical spread but makes no operational arrangements for this afternoon's Riverside clinic.",
        110,
        "Point: containment is not a care plan. How: staff may be unable to see records they need. Consequence: delayed or unsafe care. Link: the locked Riverside drive and today's bookings."
      )
    ]
  }),
  activity({
    id: "week10-check-backups",
    title: "Check the Backups",
    summary: "Judge which Northbank backup can support recovery after ransomware.",
    activityType: "Scenario",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-check-backups",
        "intro",
        "13:00. The ransomware and the stolen account are being removed. Two backups of the Riverside share exist. The nightly copy is on a disk that stayed connected to the file server and now contains renamed files. An offline copy from yesterday is in a locked cabinet. That offline copy was successfully restore-tested six weeks ago. Nobody has yet checked today's offline disks for signs of encryption."
      ),
      choice(
        "week10-check-backups",
        "bk1",
        "Which backup is the better candidate to verify for recovery?",
        [
          ["a", "The offline copy, after a fresh check that it is intact and readable"],
          ["b", "The connected copy, because renamed files show it is the newest and therefore the best"],
          ["c", "Neither, because a restore test six weeks ago means no further check is allowed"],
          ["d", "A backup found on the infected reception PC"]
        ],
        "a",
        "The separated copy is more likely to have escaped the ransomware. It still needs a current integrity check before anyone trusts it."
      ),
      choice(
        "week10-check-backups",
        "bk2",
        "Why is the old restore test not enough on its own today?",
        [
          ["a", "A past test shows the method can work, but this copy still has to be checked for encryption, damage or missing data"],
          ["b", "Any tested backup can be restored onto an infected PC without risk"],
          ["c", "Restore tests replace eradication"],
          ["d", "A six-week-old test proves today's connected disk is clean"]
        ],
        "a",
        "Testing builds confidence in the procedure. The actual copy used for this incident still has to be verified."
      ),
      choice(
        "week10-check-backups",
        "bk3",
        "A hash of the offline backup does not match the value recorded when it was made. What should Northbank conclude?",
        [
          ["a", "The copy may have changed and should not be restored until the mismatch is understood"],
          ["b", "A hash mismatch proves the file is safe to restore immediately"],
          ["c", "Hashing decrypts the ransom note"],
          ["d", "The mismatch means the live server is already clean"]
        ],
        "a",
        "A hash is an integrity check, not encryption. A mismatch is a reason to stop and investigate, not a reason to trust the copy."
      )
    ]
  }),
  activity({
    id: "week10-restore-and-test",
    title: "Restore and Test",
    summary: "Recover Riverside systems from the checked backup and test them before clinics rely on them.",
    activityType: "Scenario",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-restore-and-test",
        "intro",
        "15:10. The offline backup has been checked and opened in a controlled environment. The ransomware has been removed from the rebuilt reception PC, and the stolen account has been reset. The shared drive is ready to receive a restore. Clinics have been using the downtime process. IT support wants to copy the backup back and hand the drive straight to reception."
      ),
      choice(
        "week10-restore-and-test",
        "rt1",
        "Which sequence fits recovery?",
        [
          ["a", "Restore onto the cleaned system, then test that staff can open records and that files are not renamed again"],
          ["b", "Hand the drive over first and test only if a patient complains"],
          ["c", "Restore onto the original infected image so the ransom note is preserved in daily use"],
          ["d", "Skip the restore and declare the downtime process to be the permanent system"]
        ],
        "a",
        "Recovery includes the restore and a test that the recovered system is usable. Confirmation of a full return to normal is the following stage, but the test starts here."
      ),
      choice(
        "week10-restore-and-test",
        "rt2",
        "Why must the rebuilt PC, rather than the old infected image, receive the files?",
        [
          ["a", "The cause has been removed on the rebuilt PC. The old image could encrypt the restored files again"],
          ["b", "Infected images restore data faster"],
          ["c", "A rebuilt PC cannot be monitored"],
          ["d", "The backup will only open on a PC that still shows a ransom note"]
        ],
        "a",
        "Recovery depends on eradication having happened. The destination system matters as much as the backup."
      ),
      written(
        "week10-restore-and-test",
        "describe",
        "Describe two tests Northbank should run on the restored Riverside share before clinicians depend on it.",
        110,
        "Examples include opening a known patient record, checking that new files are not renamed, and confirming a clinician account can reach what the job needs and nothing more. Say what each test is looking for."
      )
    ]
  }),
  activity({
    id: "week10-confirm-service",
    title: "Confirm the Service Is Working",
    summary: "Decide what evidence shows Riverside is functioning normally after recovery.",
    activityType: "Scenario",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-confirm-service",
        "intro",
        "16:40. The restore tests succeeded. Monitoring has been running for an hour with no new renamed files. A practice nurse has booked a test appointment and opened a record. One PC that was isolated has not been rejoined. The downtime process is still on the desk. Senior management asks whether Riverside can be described as functioning normally."
      ),
      choice(
        "week10-confirm-service",
        "ok1",
        "Which statement is the fairest confirmation?",
        [
          ["a", "The restored tasks work and the incident behaviour has not returned, so normal use can resume with monitoring still in place. The isolated PC stays out until it is cleared."],
          ["b", "Normal functioning was proved at 09:40 when the email was reported"],
          ["c", "The downtime paper list can be destroyed because a backup once existed"],
          ["d", "Every Northbank incident is now impossible"]
        ],
        "a",
        "Confirmation uses observed work and the absence of the incident behaviour. It does not require a claim that no future incident can happen, and it does not reconnect an uncleared PC."
      ),
      choice(
        "week10-confirm-service",
        "ok2",
        "Why is this not the moment for a detailed regulatory incident report as an automatic step?",
        [
          ["a", "Whether any report is needed depends on facts about personal data, which data protection personnel assess. Not every incident is reported, and the detailed rules are studied later."],
          ["b", "Confirmation replaces all legal and data protection advice"],
          ["c", "A successful restore must be reported to a regulator in every case"],
          ["d", "Legal advisers restore the last PC"]
        ],
        "a",
        "Confirmation is about the systems. Reporting is a separate judgement and is not triggered by recovery alone."
      ),
      written(
        "week10-confirm-service",
        "explain",
        "Explain the difference between recovering the Riverside share and confirming that it is functioning normally.",
        120,
        "Point: recovery puts the data back. How: confirmation watches real tasks and new malicious behaviour. Consequence: without confirmation, clinics could trust a system that is incomplete or being encrypted again. Link: the nurse's test booking or the monitoring hour."
      )
    ]
  }),
  activity({
    id: "week10-evaluate-response",
    title: "Evaluate a Weak Response Procedure",
    summary: "Recommend improvements to an incident procedure that misses stages and reports too early.",
    activityType: "Scenario",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-evaluate-response",
        "intro",
        "A draft Northbank procedure says: 'Whoever sees a virus should post it on the all-staff chat, pay any ransom from petty cash, delete the logs, and email the regulator immediately. Do not call IT support until the next monthly meeting. Backups should be restored onto the affected PC before anyone isolates it.'"
      ),
      choice(
        "week10-evaluate-response",
        "we1",
        "Which required stage does this draft most clearly reverse?",
        [
          ["a", "It restores data before containment and eradication, so the restore can be attacked immediately"],
          ["b", "It prepares contacts too carefully"],
          ["c", "It confirms normal functioning before anyone has noticed an incident"],
          ["d", "It establishes the extent in too much detail"]
        ],
        "a",
        "Recovery is late in the order. Restoring onto a live infection, and delaying IT support, reverses containment and eradication."
      ),
      classify(
        "week10-evaluate-response",
        "map",
        "Match each instruction in the draft to the problem it creates.",
        [
          ["evidence", "Destroys evidence"],
          ["spread", "Can spread the incident"],
          ["report", "Treats regulatory reporting as automatic"],
          ["order", "Puts recovery before containment"]
        ],
        [
          ["bad1", "Delete the logs as soon as a ransom note appears", "evidence", "Logs help establish the extent and the route in. Deleting them hides what happened."],
          ["bad2", "Post the suspicious file on the all-staff chat", "spread", "An uncontrolled copy can move malware onto more devices."],
          ["bad3", "Email a regulator before anyone has checked which data is affected", "report", "Reporting is a later judgement. It is not the first action in every incident."],
          ["bad4", "Restore a backup onto the affected PC before isolating it", "order", "Recovery before containment can encrypt the restored files and widen the incident."]
        ],
        "A usable procedure protects evidence, limits spread, gets the stage order right, and does not assume an external report."
      ),
      choice(
        "week10-evaluate-response",
        "we2",
        "Why is an immediate email to a regulator a weakness in this draft?",
        [
          ["a", "The draft reports before the extent or any personal-data facts are known, and it treats reporting as automatic"],
          ["b", "Regulators should receive the ransom payment"],
          ["c", "Deleting logs is the correct way to prepare a report"],
          ["d", "Chat posts are a secure evidence store"]
        ],
        "a",
        "Reporting may be appropriate later, on advice, for some incidents. This draft skips the facts and assumes every incident qualifies."
      ),
      written(
        "week10-evaluate-response",
        "recommend",
        "Recommend three changes to the draft. Include containment, evidence, and who should be contacted first.",
        160,
        "For each change, say what staff should do instead, why the order matters, and a consequence for Northbank if the draft were followed. Do not include payment instructions."
      )
    ]
  }),
  activity({
    id: "week10-ocr-incident-practice",
    title: "OCR-Style Practice: Applying the Response",
    summary: "Practise state, explain, justify and recommend questions on the Riverside ransomware scenario.",
    activityType: "OCR practice",
    outcome: "LO4",
    blocks: [
      paragraph(
        "week10-ocr-incident-practice",
        "intro",
        "Use the Riverside scenario you have just worked through. These are original practice questions, not official OCR examination questions. Apply point, how or why, consequence, and a link to Northbank or Riverside."
      ),
      callout(
        "week10-ocr-incident-practice",
        "marks",
        "Q1 State (2 marks).\nQ2 Explain (4 marks).\nQ3 Justify (4 marks).\nQ4 Recommend (6 marks)."
      ),
      choice(
        "week10-ocr-incident-practice",
        "weak1",
        "A learner answering 'Recommend how Northbank should recover the Riverside share' writes only 'Use a backup'. What is missing?",
        [
          ["a", "Which backup, why it can be trusted, the need to remove the cause first, and a check that the restored system works"],
          ["b", "Nothing. The command word Recommend is satisfied by naming any control"],
          ["c", "A promise to pay the ransom"],
          ["d", "A statement that regulators must be copied into the backup"]
        ],
        "a",
        "Recommend needs a specific action, a justification and a consequence. 'Use a backup' does not say which copy, when, or how Northbank would know it worked."
      ),
      written("week10-ocr-incident-practice", "ocr1", "Q1 State (2 marks): State two facts that helped establish the extent of the Riverside incident.", 70, "Two facts from the scenario, such as the ransom note on one PC and the locked shared drive, or the appointments service still responding."),
      written("week10-ocr-incident-practice", "ocr2", "Q2 Explain (4 marks): Explain why the infected reception PC should be isolated before a backup is restored onto it.", 140, "Point: contain and eradicate first. How: otherwise the restore can be encrypted again or the incident can spread. Consequence: longer loss of the Riverside share. Link: the connected PC and the backup."),
      written("week10-ocr-incident-practice", "ocr3", "Q3 Justify (4 marks): Justify checking the offline backup's integrity before using it to recover Riverside's files.", 140, "Point: a backup can itself be damaged or encrypted. How: a hash or a controlled open shows whether this copy is intact. Consequence: restoring a bad copy wastes time or returns ciphertext. Link: the connected copy that was already renamed."),
      written("week10-ocr-incident-practice", "ocr4", "Q4 Recommend (6 marks): Recommend two improvements to a procedure that says 'pay the ransom, delete the logs and email a regulator immediately'. Justify each improvement for Northbank.", 180, "Choose two of containment, preserving evidence, involving IT support, checking backups, or taking data-protection advice before any external report. Link each one to a consequence in the Riverside scenario."),
      reflect("week10-ocr-incident-practice", "ocr-review", "Rewrite the weakest sentence in one answer so it includes a consequence for Riverside patients or clinics.")
    ]
  })
];

const NEW_IDS = new Set([
  ...week9Session2.map((item) => item.id),
  ...week10Session1.map((item) => item.id),
  ...week10Session2.map((item) => item.id)
]);

const session1Ids = [
  "week9-session1-retrieval",
  "week9-why-protect-data",
  "week9-data-at-rest",
  "week9-data-in-transit",
  "week9-data-in-use",
  "week9-cloud-data-protection",
  "week9-mobile-removable-storage",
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
  "week9-ocr-encryption-exam-practice"
];

const session2Ids = [
  "week9-session2-retrieval",
  "week9-access-controls-least-privilege",
  "week9-staff-role-permissions",
  "week9-device-management",
  "week9-remote-working",
  "week9-staff-awareness",
  "week9-northbank-data-protection-scenario",
  "week9-backup-design",
  "week9-backup-sequence",
  "week9-restoration-and-ransomware",
  "week9-evaluate-procedures",
  "week9-ocr-procedures-practice"
];

const session10a = week10Session1.map((item) => item.id);
const session10b = week10Session2.map((item) => item.id);

const activities = JSON.parse(readFileSync(join(contentDir, "activities.json"), "utf8"));
const kept = activities.filter((item) => !NEW_IDS.has(item.id));
const keys = kept.find((item) => item.id === "week9-plaintext-ciphertext-keys");
const intro = keys?.blocks?.find((block) => block.id === "week9-plaintext-ciphertext-keys-intro");
if (!intro) throw new Error("missing encryption key introduction");
intro.content.text = "Plaintext is readable information. An encryption algorithm uses a key to turn plaintext into ciphertext, and decryption uses the appropriate key to restore plaintext for someone who is authorised to read it. A key is required because the method is often public: without a secret value, anyone who knows the algorithm could reverse the transformation. Symmetric encryption uses one shared secret key for both encryption and decryption, so that key must be shared and stored safely. Asymmetric encryption uses a related pair. The public key can be shared. The private key must stay protected. To keep information confidential for a recipient, encrypt it with that recipient's public key, so only their private key can decrypt it. Encoding, such as Base64, only changes how data is represented. Anyone who knows the method can reverse it, so encoding is not encryption. Hashing is not encryption either. A hash is a one-way digest used to check whether data has changed, and it cannot be decrypted back into the original information. Encryption reduces the chance that stored or transmitted data is read by the wrong person. On its own it does not guarantee confidentiality, integrity and availability. Keys can be lost or stolen, an unlocked device can expose data in use, and encryption does not replace access control, backups or staff procedures.";

const nextActivities = [...kept, ...week9Session2, ...week10Session1, ...week10Session2];
writeFileSync(join(contentDir, "activities.json"), JSON.stringify(nextActivities, null, 2) + "\n");

const sessions = JSON.parse(readFileSync(join(contentDir, "sessions.json"), "utf8"));
const byId = Object.fromEntries(sessions.map((session) => [session.id, session]));
byId["week-9-session-1"].metadata.title = "Session 1: Data protection and encryption";
byId["week-9-session-1"].relationships.activities = session1Ids;
byId["week-9-session-2"].metadata.title = "Session 2: Procedural controls";
byId["week-9-session-2"].metadata.status = "planned";
byId["week-9-session-2"].relationships.activities = session2Ids;

const week10Sessions = [
  {
    schema: "lp.content.session",
    schemaVersion: "0.1.0",
    id: "week-10-session-1",
    version: "0.1.0",
    metadata: {
      title: "Session 1: Understanding incident response",
      kind: "session",
      sortOrder: 1,
      status: "planned"
    },
    relationships: { week: "week-10", activities: session10a }
  },
  {
    schema: "lp.content.session",
    schemaVersion: "0.1.0",
    id: "week-10-session-2",
    version: "0.1.0",
    metadata: {
      title: "Session 2: Applying incident response procedures",
      kind: "session",
      sortOrder: 2,
      status: "planned"
    },
    relationships: { week: "week-10", activities: session10b }
  }
];
const sessionsNext = sessions.filter((session) => !String(session.id).startsWith("week-10-")).concat(week10Sessions);
writeFileSync(join(contentDir, "sessions.json"), JSON.stringify(sessionsNext, null, 2) + "\n");

const weeks = JSON.parse(readFileSync(join(contentDir, "weeks.json"), "utf8"));
const week9 = weeks.find((week) => week.id === "week-9");
week9.metadata.title = "Data Protection, Encryption and Procedures";
week9.metadata.status = "planned";
week9.metadata.professionalPractice = "LO3 / 3.3 data protection, encryption and procedural controls";
const weeksNext = weeks.filter((week) => week.id !== "week-10");
weeksNext.push({
  schema: "lp.content.week",
  schemaVersion: "0.1.0",
  id: "week-10",
  version: "0.1.0",
  metadata: {
    teachingWeek: 10,
    title: "Responding to a Cyber Security Incident",
    status: "planned",
    professionalPractice: "LO4 / 4.1 incident response stages and application"
  },
  relationships: {
    curriculum: "unit-3-cyber-security-curriculum",
    learningOutcomes: ["LO4"],
    assignment: "formative-practice",
    sessions: ["week-10-session-1", "week-10-session-2"]
  }
});
writeFileSync(join(contentDir, "weeks.json"), JSON.stringify(weeksNext, null, 2) + "\n");

const outcomes = JSON.parse(readFileSync(join(contentDir, "learning-outcomes.json"), "utf8"));
const lo3 = outcomes.find((item) => item.id === "LO3");
lo3.metadata.coverageNote = "Week 7 covers 3.1 cyber security risk management and 3.2 testing and monitoring. Week 8 covers 3.3 physical, hardware and software controls. Week 9 Session 1 covers 3.3 data in use, at rest, in transit and in the cloud, together with cryptography and encryption of disks, databases, files, removable media and mobile devices. Week 9 Session 2 covers 3.3 procedural controls: access management, device management, remote working, staff awareness, backup and recovery. Emerging control technologies remain later coverage.";
const outcomesNext = outcomes.filter((item) => item.id !== "LO4");
outcomesNext.push({
  schema: "lp.content.learning-outcome",
  schemaVersion: "0.1.0",
  id: "LO4",
  version: "0.1.0",
  metadata: {
    title: "Understand how to manage cyber security incidents",
    coverageNote: "Week 10 covers specification point 4.1, the incident response stages and their application to a ransomware scenario. Detailed incident reporting requirements are reserved for later 4.x coverage and are not treated as automatic in every incident."
  },
  relationships: {}
});
writeFileSync(join(contentDir, "learning-outcomes.json"), JSON.stringify(outcomesNext, null, 2) + "\n");

const curriculum = JSON.parse(readFileSync(join(contentDir, "curriculum.json"), "utf8"));
curriculum.version = "0.4.0";
curriculum.relationships.learningOutcomes = ["LO1", "LO3", "LO4"];
curriculum.relationships.weeks = ["week-1", "week-2", "week-3", "week-4", "week-5", "week-6", "week-7", "week-8", "week-9", "week-10"];
writeFileSync(join(contentDir, "curriculum.json"), JSON.stringify(curriculum, null, 2) + "\n");

const hub = JSON.parse(readFileSync(join(contentDir, "hub.json"), "utf8"));
hub.version = "0.4.0";
writeFileSync(join(contentDir, "hub.json"), JSON.stringify(hub, null, 2) + "\n");

const index = JSON.parse(readFileSync(join(contentDir, "index.json"), "utf8"));
index.version = "0.5.0";
writeFileSync(join(contentDir, "index.json"), JSON.stringify(index, null, 2) + "\n");

const pkg = {
  schema: "lp.content.package",
  schemaVersion: "0.1.0",
  id: "unit-3-cyber-security-content",
  version: "0.5.0",
  hub,
  curriculum,
  learningOutcomes: outcomesNext,
  assignments: JSON.parse(readFileSync(join(contentDir, "assignments.json"), "utf8")),
  weeks: weeksNext,
  sessions: sessionsNext,
  activities: nextActivities
};
writeFileSync(join(contentDir, "package.json"), JSON.stringify(pkg, null, 2) + "\n");

function shell({ week, slug, title, description, page, activity, view }) {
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
  if (activity) attrs.push(`data-activity="${activity}"`);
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

const week9Index = shell({
  week: 9,
  slug: "",
  title: "Week 9: Data Protection, Encryption and Procedures",
  description: "Week 9 overview for OCR Level 3 IT Unit 3 Cyber Security: data protection, encryption and procedural controls.",
  page: "week-9",
  activity: "",
  view: "week"
});
writeFileSync(join(root, "week-9/index.html"), week9Index);

const week10Index = shell({
  week: 10,
  slug: "",
  title: "Week 10: Responding to a Cyber Security Incident",
  description: "Week 10 overview for OCR Level 3 IT Unit 3 Cyber Security: incident response stages and a ransomware scenario.",
  page: "week-10",
  activity: "",
  view: "week"
});
mkdirSync(join(root, "week-10"), { recursive: true });
writeFileSync(join(root, "week-10/index.html"), week10Index);

const slugOf = (id) => id.replace(/^week\d+-/, "");
const routesToAdd = [];
function addActivityRoute(week, id) {
  const slug = slugOf(id);
  const directory = join(root, `week-${week}`, slug);
  mkdirSync(directory, { recursive: true });
  const description = `Week ${week} activity: ${slug.replaceAll("-", " ")}.`;
  const title = `${slug} | Week ${week}`;
  writeFileSync(join(directory, "index.html"), shell({
    week,
    slug,
    title,
    description,
    page: `week-${week}-${slug}`,
    activity: slug,
    view: "activity"
  }));
  routesToAdd.push({
    route: `week-${week}/${slug}/index.html`,
    view: "activity",
    page: `week-${week}-${slug}`,
    section: `week-${week}`,
    week,
    activity: slug,
    activityId: "",
    title,
    description,
    heading: slug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" "),
    subtitle: "",
    scripts: ["js/core/backend-progress.js"],
    redirectTo: ""
  });
}

for (const id of [...session2Ids.filter((id) => NEW_IDS.has(id))]) addActivityRoute(9, id);
for (const id of [...session10a, ...session10b]) addActivityRoute(10, id);

const inventoryPath = join(root, "test/fixtures/route-inventory.json");
const inventory = JSON.parse(readFileSync(inventoryPath, "utf8"));
const week9Route = inventory.routes.find((route) => route.route === "week-9/index.html");
if (week9Route) {
  week9Route.title = "Week 9: Data Protection, Encryption and Procedures";
  week9Route.description = "Week 9 overview for OCR Level 3 IT Unit 3 Cyber Security: data protection, encryption and procedural controls.";
  week9Route.heading = week9Route.title;
}
const seen = new Set(inventory.routes.map((route) => route.route));
const week10Overview = {
  route: "week-10/index.html",
  view: "week",
  page: "week-10",
  section: "week-10",
  week: 10,
  activity: "",
  activityId: "",
  title: "Week 10: Responding to a Cyber Security Incident",
  description: "Week 10 overview for OCR Level 3 IT Unit 3 Cyber Security: incident response stages and a ransomware scenario.",
  heading: "Week 10: Responding to a Cyber Security Incident",
  subtitle: "",
  scripts: [],
  redirectTo: ""
};
const additions = [week10Overview, ...routesToAdd].filter((route) => !seen.has(route.route));
const week9End = inventory.routes.findIndex((route) => route.route === "week-9/index.html");
const insertAt = inventory.routes.findIndex((route, index) => index > week9End && !route.route.startsWith("week-9/"));
const at = insertAt === -1 ? inventory.routes.length : insertAt;
inventory.routes.splice(at, 0, ...additions);
writeFileSync(inventoryPath, JSON.stringify(inventory, null, 2) + "\n");

const counts = {};
for (const item of [...week9Session2, ...week10Session1, ...week10Session2]) {
  for (const block of item.blocks) {
    if (["heading", "paragraph", "callout"].includes(block.type)) continue;
    counts[item.id] = counts[item.id] || {};
    counts[item.id][block.type] = (counts[item.id][block.type] || 0) + 1;
  }
}
console.log(JSON.stringify({
  activities: nextActivities.length,
  session1: session1Ids.length,
  session2: session2Ids.length,
  week10session1: session10a.length,
  week10session2: session10b.length,
  newActivities: NEW_IDS.size,
  routesAdded: additions.length
}, null, 2));
