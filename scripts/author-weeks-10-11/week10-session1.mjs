import {
  activity,
  paragraph,
  callout,
  choice,
  classify,
  order,
  written,
  ANSWER_GUIDANCE
} from "./helpers.mjs";
import { NORTHBANK, INCIDENT, SECONDARY_ORGS } from "./northbank-incident.mjs";

export const week10Session1 = [
  activity({
    id: "week10-what-would-you-do-first",
    title: "What Would You Do First?",
    summary: "Prioritise immediate actions when a staff member reports suspicious account activity.",
    activityType: "Starter",
    blocks: [
      paragraph(
        "week10-what-would-you-do-first",
        "intro",
        `${INCIDENT.stages.stage1.summary} You are helping ${NORTHBANK.name} decide what to do in the first few minutes. You do not yet know how far the problem goes.`
      ),
      choice(
        "week10-what-would-you-do-first",
        "first",
        "Which action should come first?",
        [
          ["a", "Disable Jordan's account and revoke active sessions, then gather facts about what was accessed"],
          ["b", "Publish a public statement naming the patients whose records might have been viewed"],
          ["c", "Wipe Jordan's PC immediately so nobody can investigate the login page"],
          ["d", "Ignore the report until a full forensic laboratory report arrives next week"]
        ],
        "a",
        "Stopping continued use of the compromised account limits further access while the team establishes what happened. Public statements and wiping evidence are premature when the extent is still unknown."
      ),
      choice(
        "week10-what-would-you-do-first",
        "why",
        "Why is paying for an external press release a poor first step here?",
        [
          ["a", "The organisation still lacks confirmed facts about what was accessed or whether data was copied"],
          ["b", "Press releases always eradicate malware automatically"],
          ["c", "Reception staff must approve every technical containment action first"],
          ["d", "External communications replace the need for authentication logs"]
        ],
        "a",
        "Early response should limit harm and gather reliable information. Communicating unconfirmed claims can mislead patients and staff."
      ),
      written(
        "week10-what-would-you-do-first",
        "justify",
        "Justify one immediate action Northbank should take before deciding whether any patients need to be contacted.",
        100,
        ANSWER_GUIDANCE
      )
    ]
  }),

  activity({
    id: "week10-why-response-plans",
    title: "Why Organisations Need Incident Response Plans",
    summary: "Explore what goes wrong when people improvise under pressure.",
    activityType: "Learning",
    blocks: [
      paragraph(
        "week10-why-response-plans",
        "intro",
        "An incident response plan sets out roles, contacts, escalation routes and agreed actions before an incident happens. Without one, staff can waste time, destroy evidence or disconnect the wrong systems."
      ),
      choice(
        "week10-why-response-plans",
        "w1",
        `${SECONDARY_ORGS.harbourline.name} has no written response plan. A warehouse supervisor notices ransomware on a dispatch PC and posts in the all-staff chat asking what to do. What is the main risk of responding this way?`,
        [
          ["a", "Advice may be inconsistent, slow or unsafe, and evidence can be lost while people argue"],
          ["b", "All-staff chat always preserves forensic evidence better than IT support"],
          ["c", "Ransomware cannot spread until a written plan exists"],
          ["d", "Warehouse staff are not allowed to notice security problems"]
        ],
        "a",
        "Improvised discussion delays containment and can prompt unsafe actions. A plan gives people a clear first route to the right team."
      ),
      choice(
        "week10-why-response-plans",
        "w2",
        "Which statement best explains why plans should exist before an incident?",
        [
          ["a", "People under pressure need agreed responsibilities, contacts and priorities they can follow quickly"],
          ["b", "Plans remove the need for technical controls such as backups or multi-factor authentication (MFA)"],
          ["c", "Plans guarantee that no incident will ever occur"],
          ["d", "Plans are only useful after every system has already been rebuilt"]
        ],
        "a",
        "Preparation means the organisation is not inventing roles and phone numbers while an attacker may still have access."
      ),
      written(
        "week10-why-response-plans",
        "explain",
        `Explain why ${NORTHBANK.name} should keep emergency IT and management contact details up to date even when no incident has happened recently.`,
        90,
        ANSWER_GUIDANCE
      )
    ]
  }),

  activity({
    id: "week10-who-is-responsible",
    title: "Who Is Responsible?",
    summary: "Match organisational roles to incident response responsibilities.",
    activityType: "Classification",
    blocks: [
      paragraph(
        "week10-who-is-responsible",
        "intro",
        "Different people lead different parts of a response. Technical work, service priorities, legal advice and data protection advice are related, but they are not the same job."
      ),
      classify(
        "week10-who-is-responsible",
        "roles",
        "Match each responsibility to the role that should lead it.",
        [
          ["irt", "Incident response lead"],
          ["it", "IT support"],
          ["senior", "Senior management"],
          ["dpo", "Data protection adviser"],
          ["legal", "Legal advisers"],
          ["staff", "All staff"]
        ],
        [
          [
            "r1",
            "Coordinate the response stages and keep a decision log",
            "irt",
            "Coordination and record-keeping sit with the incident response lead."
          ],
          [
            "r2",
            "Disable a compromised account and review authentication logs",
            "it",
            "Technical containment and investigation are IT support tasks."
          ],
          [
            "r3",
            "Decide whether a clinic should switch to a downtime process this afternoon",
            "senior",
            "Service priorities are a management decision, informed by the incident team."
          ],
          [
            "r4",
            "Advise whether personal data facts may later require regulatory notification",
            "dpo",
            "Data protection advisers interpret personal data risk. They do not reset accounts."
          ],
          [
            "r5",
            "Advise on supplier contract wording before an external statement is issued",
            "legal",
            "Legal advisers support communications and contractual duties."
          ],
          [
            "r6",
            "Report suspicious emails or unusual account behaviour promptly",
            "staff",
            "Every staff member is responsible for timely reporting through the agreed route."
          ]
        ],
        "Match the action to the role with the right authority or skill. Not every incident needs every specialist role."
      )
    ]
  }),

  activity({
    id: "week10-reporting-and-escalation",
    title: "Reporting and Escalation",
    summary: "Decide who should be contacted in different incident situations.",
    activityType: "Learning",
    blocks: [
      paragraph(
        "week10-reporting-and-escalation",
        "intro",
        "Escalation means moving an issue to the person or team with the authority or skill to act. Reporting too late, or to the wrong place, can leave an attacker with continued access."
      ),
      choice(
        "week10-reporting-and-escalation",
        "e1",
        `A teacher at ${SECONDARY_ORGS.oakridge.name} receives a fake payroll email and almost enters their password. Who should they contact first according to a typical school response plan?`,
        [
          ["a", "The organisation's agreed IT or security reporting route"],
          ["b", "A public social media account so parents can debate the email"],
          ["c", "A random student in the next classroom"],
          ["d", "Only the exam board, before telling anyone inside the college"]
        ],
        "a",
        "Suspicious messages should go through the internal reporting route so IT can contain risk and look for related attempts."
      ),
      choice(
        "week10-reporting-and-escalation",
        "e2",
        "Riverside reception cannot process bookings because the compromised account was disabled. Who should be escalated to about service impact?",
        [
          ["a", "Senior management or the practice manager, so operational decisions can be made"],
          ["b", "Every patient on today's list by personal email from IT support"],
          ["c", "A journalist, before managers know the facts"],
          ["d", "Nobody, because technical containment never affects services"]
        ],
        "a",
        "Operational disruption needs management attention. IT contains the technical risk; managers decide how clinics keep working."
      ),
      choice(
        "week10-reporting-and-escalation",
        "e3",
        "When is it appropriate to involve an external cyber security specialist?",
        [
          ["a", "When the organisation lacks the skills or capacity to investigate or contain the incident safely"],
          ["b", "For every spam email, before staff report internally"],
          ["c", "Only after all logs have been deleted"],
          ["d", "Never, because internal teams must always work alone"]
        ],
        "a",
        "Specialists fill capability gaps. Routine reporting still starts internally."
      )
    ]
  }),

  activity({
    id: "week10-establishing-extent",
    title: "Establishing the Extent of an Incident",
    summary: "Identify the information an organisation needs when an incident is first reported.",
    activityType: "Learning",
    blocks: [
      paragraph(
        "week10-establishing-extent",
        "intro",
        "Establishing the extent means finding out which systems, users, data and business operations are affected, and whether the incident is still ongoing. Early information is often incomplete."
      ),
      classify(
        "week10-establishing-extent",
        "needs",
        "Classify each question as something the response team needs early, or as something that can wait.",
        [
          ["need", "Needed early"],
          ["later", "Can wait"]
        ],
        [
          [
            "n1",
            "Which accounts show unusual sign-ins?",
            "need",
            "Affected accounts drive containment."
          ],
          [
            "n2",
            "Which systems or records were opened during the suspicious session?",
            "need",
            "This shows the possible confidentiality impact."
          ],
          [
            "n3",
            "Is the unauthorised access still active?",
            "need",
            "An ongoing incident needs different urgency from a finished session."
          ],
          [
            "n4",
            "What colour should the final printed report cover be?",
            "later",
            "Formatting choices do not affect immediate safety or containment."
          ],
          [
            "n5",
            "Have other sites reported similar symptoms?",
            "need",
            "Spread to other sites changes the extent."
          ],
          [
            "n6",
            "Which long-term training supplier should win next year's tender?",
            "later",
            "Procurement decisions belong to later improvement work."
          ]
        ],
        "Early questions focus on systems, users, data, ongoing access and business operations."
      ),
      choice(
        "week10-establishing-extent",
        "incomplete",
        "Why must Northbank treat early information as incomplete?",
        [
          ["a", "Logs, user reports and alerts arrive at different times, so the first picture is rarely the full picture"],
          ["b", "Incomplete information means no containment should ever begin"],
          ["c", "Organisations always know every affected record within one minute"],
          ["d", "Extent only matters after recovery is finished"]
        ],
        "a",
        "Teams often start with partial facts. They contain what they know while continuing to check."
      )
    ]
  }),

  activity({
    id: "week10-confirmed-or-suspected",
    title: "Confirmed or Suspected?",
    summary: "Distinguish established facts from assumptions during an investigation.",
    activityType: "Classification",
    blocks: [
      paragraph(
        "week10-confirmed-or-suspected",
        "intro",
        `${INCIDENT.stages.stage2.summary} Some statements below are confirmed by evidence. Others are assumptions.`
      ),
      classify(
        "week10-confirmed-or-suspected",
        "facts",
        "Classify each statement.",
        [
          ["confirmed", "Confirmed by evidence"],
          ["suspected", "Suspected or unknown"]
        ],
        [
          [
            "f1",
            "Jordan's account signed in from an address outside the United Kingdom at 18:42.",
            "confirmed",
            "Authentication logs establish this sign-in."
          ],
          [
            "f2",
            "Twelve electronic patient record (EPR) entries were opened during that session.",
            "confirmed",
            "Access logs show the viewing events."
          ],
          [
            "f3",
            "The attacker copied those twelve records onto a personal laptop.",
            "suspected",
            "Viewing is confirmed. Copying off-system is not yet evidenced."
          ],
          [
            "f4",
            "The hosted appointments service is still responding normally.",
            "confirmed",
            "Availability of that service has been checked."
          ],
          [
            "f5",
            "Every Northbank clinic has already been compromised.",
            "suspected",
            "Only Riverside evidence is described. Other sites have not reported issues."
          ],
          [
            "f6",
            "Harbour View clinic has reported no unusual activity so far.",
            "confirmed",
            "That is a confirmed report status, not proof that nothing will appear later."
          ]
        ],
        "Treat log-backed events as confirmed. Treat copying, wider compromise and motives as unknown until evidenced."
      )
    ]
  }),

  activity({
    id: "week10-interpreting-alerts",
    title: "Interpreting Security Alerts",
    summary: "Review simplified logs, alerts and user reports together.",
    activityType: "Scenario",
    blocks: [
      paragraph(
        "week10-interpreting-alerts",
        "intro",
        "Alerts and logs are evidence, not a finished story. Compare them with what users report."
      ),
      callout(
        "week10-interpreting-alerts",
        "evidence",
        "User report: Jordan did not recognise a foreign sign-in email notice.\nAlert: Impossible travel warning for account j.hale at 18:42.\nLog extract: 18:44-19:02 EPR view events for twelve Riverside patients.\nLog extract: 18:50 mailbox rule created forwarding new mail to externalsupport247.example.\nAppointments health check: HTTP 200 for the hosted service."
      ),
      choice(
        "week10-interpreting-alerts",
        "a1",
        "Which conclusion is best supported by this evidence?",
        [
          ["a", "Jordan's account was likely used without authorisation and patient records were viewed"],
          ["b", "The appointments service has been encrypted by ransomware"],
          ["c", "Harbour View clinic systems are offline"],
          ["d", "No patient data was involved because appointments still respond"]
        ],
        "a",
        "The sign-in alert, user report and EPR view events align. Appointments availability does not disprove record viewing."
      ),
      choice(
        "week10-interpreting-alerts",
        "a2",
        "What does the mailbox forwarding rule suggest?",
        [
          ["a", "The attacker may have tried to keep collecting messages after the initial sign-in"],
          ["b", "Forwarding rules always prove ransomware is present"],
          ["c", "The appointments service created the rule automatically"],
          ["d", "Jordan must have approved the rule in writing"]
        ],
        "a",
        "An unexpected forwarding rule is a persistence technique. It should be removed during eradication after evidence is preserved."
      ),
      written(
        "week10-interpreting-alerts",
        "gap",
        "Identify one important question these alerts still do not answer, and explain why it matters for Northbank.",
        90,
        ANSWER_GUIDANCE
      )
    ]
  }),

  activity({
    id: "week10-understanding-containment",
    title: "Understanding Containment",
    summary: "Identify actions that stop an incident spreading or continuing.",
    activityType: "Learning",
    blocks: [
      paragraph(
        "week10-understanding-containment",
        "intro",
        "Containment limits the spread or continuation of an incident. It is not the same as removing the underlying cause, and it is not the same as restoring services."
      ),
      classify(
        "week10-understanding-containment",
        "map",
        "Classify each action.",
        [
          ["contain", "Containment"],
          ["not", "Not containment"]
        ],
        [
          [
            "c1",
            "Disable the compromised account and revoke its sessions",
            "contain",
            "This stops further use of stolen credentials."
          ],
          [
            "c2",
            "Block the phishing domain on the web filter",
            "contain",
            "This reduces further credential theft attempts via that site."
          ],
          [
            "c3",
            "Rebuild staff awareness training for next term",
            "not",
            "Training is a later improvement, not immediate containment."
          ],
          [
            "c4",
            "Isolate a malware-infected laptop from the network",
            "contain",
            "Isolation limits spread to other devices."
          ],
          [
            "c5",
            "Write the final incident report for senior management",
            "not",
            "Reporting documents what happened; it does not contain the live incident."
          ],
          [
            "c6",
            "Temporarily suspend a compromised remote access path",
            "contain",
            "Restricting the access path limits continued unauthorised entry."
          ]
        ],
        "Containment actions limit ongoing access or spread. Reports and long-term training come later."
      )
    ]
  }),

  activity({
    id: "week10-choosing-containment",
    title: "Choosing Appropriate Containment Measures",
    summary: "Select suitable containment actions for different incident types.",
    activityType: "Scenario",
    blocks: [
      paragraph(
        "week10-choosing-containment",
        "intro",
        "The right containment action depends on the evidence. Disconnecting everything is not always proportionate."
      ),
      choice(
        "week10-choosing-containment",
        "phish",
        "For the Northbank phishing credential theft, which containment set is most appropriate first?",
        [
          ["a", "Disable the account, revoke sessions and block the phishing site"],
          ["b", "Shut down the hosted appointments service for every clinic nationwide"],
          ["c", "Destroy all offline backups so nobody can restore data"],
          ["d", "Publish patient names while the account is still active"]
        ],
        "a",
        "Contain the compromised identity and the lure site. Closing unrelated services increases harm without evidence those services are compromised."
      ),
      choice(
        "week10-choosing-containment",
        "ransom",
        `${SECONDARY_ORGS.calder.name} sees ransomware encrypting files on one design workstation. Which containment action fits?`,
        [
          ["a", "Isolate the workstation from the network to reduce spread"],
          ["b", "Connect the workstation to the backup server so encryption can finish faster"],
          ["c", "Email the ransom note to every supplier immediately"],
          ["d", "Disable logging so the ransom note is the only record"]
        ],
        "a",
        "Isolation is a classic containment step for malware that may spread across shares."
      ),
      choice(
        "week10-choosing-containment",
        "dos",
        `${SECONDARY_ORGS.meridian.name}'s public website is overwhelmed by a denial-of-service (DoS) flood. Which containment-oriented action is appropriate?`,
        [
          ["a", "Work with the provider to filter malicious traffic while keeping legitimate customers where possible"],
          ["b", "Delete the organisation's finance database as a precaution"],
          ["c", "Disable all staff email accounts worldwide"],
          ["d", "Ignore the flood because websites cannot be attacked"]
        ],
        "a",
        "For DoS, containment focuses on limiting malicious traffic and protecting availability."
      )
    ]
  }),

  activity({
    id: "week10-containment-disruption",
    title: "Containment and Operational Disruption",
    summary: "Evaluate the consequences of isolating essential systems.",
    activityType: "Decision-making",
    blocks: [
      paragraph(
        "week10-containment-disruption",
        "intro",
        "Containment can protect confidentiality or stop malware spreading, but it can also interrupt care, sales or manufacturing. Decision-makers must weigh both sides."
      ),
      choice(
        "week10-containment-disruption",
        "d1",
        "Northbank disables Jordan's reception account. What operational consequence should managers plan for?",
        [
          ["a", "Reception may need a supervised temporary way to look up urgent appointments"],
          ["b", "Disabling one account automatically restores every backup"],
          ["c", "All clinical notes become publicly readable"],
          ["d", "Harbour View clinic must close permanently"]
        ],
        "a",
        "Containment protects against further unauthorised access. Managers still need a safe workaround for legitimate work."
      ),
      choice(
        "week10-containment-disruption",
        "d2",
        `${SECONDARY_ORGS.brookdale.name} considers disconnecting its shared prescribing system after suspected malware. What is the main trade-off?`,
        [
          ["a", "Disconnecting may stop spread but could delay prescriptions unless a downtime process is ready"],
          ["b", "Disconnecting always improves availability of the prescribing system"],
          ["c", "There is never any clinical impact from disconnecting clinical systems"],
          ["d", "Malware cannot affect systems that clinicians rely on"]
        ],
        "a",
        "Containment decisions need an impact-reduction plan so essential services continue safely."
      ),
      written(
        "week10-containment-disruption",
        "tradeoff",
        "Discuss one reason Northbank might still disable a compromised account even though reception work will be slower for a short time.",
        100,
        ANSWER_GUIDANCE
      )
    ]
  }),

  activity({
    id: "week10-containment-or-eradication",
    title: "Containment or Eradication?",
    summary: "Classify response actions by their purpose.",
    activityType: "Classification",
    blocks: [
      paragraph(
        "week10-containment-or-eradication",
        "intro",
        "Containment stops the incident continuing or spreading. Eradication removes the underlying cause so it cannot simply restart."
      ),
      classify(
        "week10-containment-or-eradication",
        "sort",
        "Classify each action.",
        [
          ["contain", "Containment"],
          ["eradicate", "Eradication"],
          ["neither", "Neither"]
        ],
        [
          [
            "s1",
            "Revoke the attacker's active sessions",
            "contain",
            "Session revocation stops ongoing access."
          ],
          [
            "s2",
            "Remove the malicious mailbox forwarding rule",
            "eradicate",
            "Removing the persistence mechanism addresses the cause."
          ],
          [
            "s3",
            "Reset compromised credentials and enforce multi-factor authentication (MFA)",
            "eradicate",
            "Credential reset and stronger authentication remove the attacker's reusable access method."
          ],
          [
            "s4",
            "Block the phishing domain temporarily on the web filter",
            "contain",
            "Blocking limits further use of that lure while wider fixes continue."
          ],
          [
            "s5",
            "Apply a security patch to a vulnerability that was exploited",
            "eradicate",
            "Patching removes the weakness that allowed the incident."
          ],
          [
            "s6",
            "Calculate the financial cost of staff overtime for the final report",
            "neither",
            "Cost analysis belongs to reporting, not containment or eradication."
          ]
        ],
        "Ask whether the action limits ongoing harm now, or removes the cause so the incident cannot resume."
      )
    ]
  }),

  activity({
    id: "week10-removing-threat",
    title: "Removing the Underlying Threat",
    summary: "Identify appropriate eradication measures after containment.",
    activityType: "Learning",
    blocks: [
      paragraph(
        "week10-removing-threat",
        "intro",
        "If an organisation restores access without removing the cause, the incident can happen again. Eradication deals with malware, unauthorised accounts, stolen credentials and exploited weaknesses."
      ),
      choice(
        "week10-removing-threat",
        "t1",
        "Which eradication step is essential in the Northbank phishing case?",
        [
          ["a", "Remove the forwarding rule and reset the compromised credentials with MFA enabled"],
          ["b", "Reconnect the attacker session so IT can watch it live without controls"],
          ["c", "Leave the phishing site unblocked as a reminder for staff"],
          ["d", "Restore the old password so Jordan does not need to learn a new one"]
        ],
        "a",
        "Persistence and reusable stolen passwords must be removed. Watching an attacker without containment increases risk."
      ),
      choice(
        "week10-removing-threat",
        "t2",
        `${SECONDARY_ORGS.westferry.name} finds a former contractor account still active after a fraud attempt. What should eradication include?`,
        [
          ["a", "Disable or delete the unauthorised account and review where else those credentials worked"],
          ["b", "Give the former contractor higher privileges to monitor them"],
          ["c", "Ignore the account because the fraud amount was small"],
          ["d", "Publish the contractor's password on the intranet"]
        ],
        "a",
        "Unauthorised accounts are an access mechanism. They must be removed and related access checked."
      ),
      choice(
        "week10-removing-threat",
        "t3",
        "Why is restoring a system from backup not enough on its own if the exploited vulnerability remains?",
        [
          ["a", "An attacker can use the same weakness to compromise the restored system again"],
          ["b", "Backups always include the attacker as a legitimate user"],
          ["c", "Vulnerabilities repair themselves when data is copied"],
          ["d", "Eradication is only required for paper records"]
        ],
        "a",
        "Recovery without eradication invites repeat compromise."
      )
    ]
  }),

  activity({
    id: "week10-response-decision-making",
    title: "Incident Response Decision-Making",
    summary: "Respond to new Northbank evidence as the incident unfolds.",
    activityType: "Decision-making",
    blocks: [
      paragraph(
        "week10-response-decision-making",
        "intro",
        "Work through the Northbank incident in stages. Use only the facts available at each stage."
      ),
      choice(
        "week10-response-decision-making",
        "st1",
        `Stage 1 (${INCIDENT.stages.stage1.time}): ${INCIDENT.stages.stage1.summary} What should Northbank prioritise?`,
        [
          ["a", "Treat the account as potentially compromised and start containment while gathering logs"],
          ["b", "Assume nothing happened because Jordan reported the email themselves"],
          ["c", "Delete authentication logs to reduce paperwork"],
          ["d", "Close every Northbank site immediately without checking other clinics"]
        ],
        "a",
        "A password entered on a fake login page is enough to start containment and investigation."
      ),
      choice(
        "week10-response-decision-making",
        "st2",
        `Stage 2 (${INCIDENT.stages.stage2.time}): ${INCIDENT.stages.stage2.summary} What has changed in the extent picture?`,
        [
          ["a", "There is now evidence of unauthorised sign-in and EPR record viewing at Riverside"],
          ["b", "The appointments service has been confirmed as encrypted"],
          ["c", "Harbour View is confirmed fully compromised"],
          ["d", "No patient records were involved"]
        ],
        "a",
        "Logs confirm unauthorised use and viewing. Appointments remain available and other sites are not implicated yet."
      ),
      choice(
        "week10-response-decision-making",
        "st3",
        `Stage 3 (${INCIDENT.stages.stage3.time}): ${INCIDENT.stages.stage3.summary} Which statement best describes these actions?`,
        [
          ["a", "They contain the compromised access while reducing operational disruption with a temporary process"],
          ["b", "They complete eradication and prove no data was viewed"],
          ["c", "They restore from backup before removing the forwarding rule"],
          ["d", "They replace the need to preserve authentication logs"]
        ],
        "a",
        "Account controls contain access. The temporary reception process reduces impact while investigation continues."
      ),
      choice(
        "week10-response-decision-making",
        "st4",
        `Stage 4 (${INCIDENT.stages.stage4.time}): ${INCIDENT.stages.stage4.summary} Which eradication focus is now clearest?`,
        [
          ["a", "Remove the forwarding rule, reset credentials and address the lack of MFA on reception accounts"],
          ["b", "Rebuild every server in the organisation because malware was confirmed on the PC"],
          ["c", "Pay a ransom to delete the viewing logs"],
          ["d", "Re-enable the attacker session to confirm their identity"]
        ],
        "a",
        "The cause was credential theft and a persistence rule, not malware on the PC. Fix those access mechanisms."
      ),
      written(
        "week10-response-decision-making",
        "reflect",
        "Explain how the decisions at Stage 3 would have been weaker if Northbank had skipped Stage 2.",
        100,
        ANSWER_GUIDANCE
      )
    ]
  }),

  activity({
    id: "week10-session1-knowledge-check",
    title: "Session Knowledge Check",
    summary: "Mixed scenario-based check on preparation, extent, containment and eradication.",
    activityType: "Knowledge check",
    blocks: [
      paragraph(
        "week10-session1-knowledge-check",
        "intro",
        "Use this check to confirm the ideas from Session 1 before moving on to recovery and evaluation."
      ),
      callout(
        "week10-session1-knowledge-check",
        "directed",
        "Directed study (optional): After this session, explore the National Cyber Security Centre (NCSC) incident management guidance or an Exercise in a Box scenario that matches a workplace you know. Note two response actions you would add to an organisation's plan and why. Opening an external site does not mark this hub activity complete."
      ),
      choice(
        "week10-session1-knowledge-check",
        "k1",
        "Which item belongs in preparation, before any specific incident?",
        [
          ["a", "Named escalation contacts and a tested reporting route"],
          ["b", "Deleting logs from the current incident"],
          ["c", "Restoring the final backup after eradication"],
          ["d", "Writing the patient notification letters during active containment"]
        ],
        "a",
        "Preparation creates the arrangements people will need under pressure."
      ),
      choice(
        "week10-session1-knowledge-check",
        "k2",
        "Containment differs from eradication because containment:",
        [
          ["a", "Limits ongoing harm or spread, while eradication removes the underlying cause"],
          ["b", "Always restores services from backup"],
          ["c", "Is only used after the final incident report is published"],
          ["d", "Means assuming every suspicion is already proven"]
        ],
        "a",
        "Keep the live problem from getting worse, then remove what allowed it."
      ),
      choice(
        "week10-session1-knowledge-check",
        "k3",
        `${SECONDARY_ORGS.meridian.name} isolates an infected till. Staff still need to take payment. Which pair is best?`,
        [
          ["a", "Keep the till isolated and use an agreed alternative payment process"],
          ["b", "Reconnect the infected till and skip monitoring"],
          ["c", "Destroy all customer receipts from the last year immediately"],
          ["d", "Wait a month before telling store managers"]
        ],
        "a",
        "Containment plus an operational workaround protects both security and essential service."
      ),
      written(
        "week10-session1-knowledge-check",
        "k4",
        "Describe the difference between a confirmed finding and a suspicion when establishing the extent of an incident.",
        90,
        ANSWER_GUIDANCE
      )
    ]
  })
];
