/**
 * Week 11 Session 2: impact, costs, responses, evaluation, trends,
 * recommendations, completing and reviewing an incident report, and an
 * unseen applied challenge.
 * 14 activities. Self-contained: every activity that uses the Northbank
 * incident carries the facts it needs. Student-facing text uses British
 * English and avoids exam-board references.
 */

import {
  activity,
  paragraph,
  callout,
  choice,
  classify,
  order,
  written
} from "./helpers.mjs";
import { NORTHBANK, INCIDENT, SECONDARY_ORGS, fullIncidentRecordText } from "./northbank-incident.mjs";

const bind = (id) => ({
  p: (key, text) => paragraph(id, key, text),
  note: (key, text) => callout(id, key, text),
  choose: (key, prompt, options, correct, feedback) => choice(id, key, prompt, options, correct, feedback),
  sort: (key, prompt, categories, items, feedback) => classify(id, key, prompt, categories, items, feedback),
  rank: (key, prompt, items, feedback) => order(id, key, prompt, items, feedback),
  write: (key, prompt, minChars) => written(id, key, prompt, minChars)
});

/** Spaced dashes in canonical text become colons so student text stays plain. */
const tidy = (text) => text.replace(/ [\u2013\u2014] /g, ": ");

const gbp = (n) => `£${n.toLocaleString("en-GB")}`;

const staffCost = INCIDENT.costs.itStaffHours.hours * INCIDENT.costs.itStaffHours.rate;
const coverCost = INCIDENT.costs.temporaryCover.amount;
const confirmedCost = staffCost + coverCost;
const potentialCost = INCIDENT.costs.estimatedNotification.amount;
const worstCaseCost = confirmedCost + potentialCost;

const org = SECONDARY_ORGS;

/** Short, self-contained summary so no activity depends on earlier weeks. */
const INCIDENT_SUMMARY = `${NORTHBANK.note} On ${INCIDENT.date}, Jordan Hale, a receptionist at ${NORTHBANK.sites.riverside}, reported odd activity in their staff email. The afternoon before, Jordan had clicked a link in an email that looked like a password reset from Northbank IT and had typed their password into a page that imitated the staff login screen. Logs showed that the stolen password was used from outside the United Kingdom at 18:42 that evening, and twelve patient records in the electronic patient record (EPR) system were viewed. The account was disabled, access was restored safely, and normal reception work resumed by 16:00. This is the incident you will report on.`;

const FACT_FILE = [
  "Confirmed: Jordan entered their password on a phishing page the afternoon before the report.",
  "Confirmed: an external sign-in used Jordan's credentials at 18:42 and ended at 19:05.",
  "Confirmed: twelve EPR patient records were viewed during that session and no clinical notes were edited.",
  "Confirmed: a mailbox forwarding rule that would copy new messages to an external address was created, then removed by IT support.",
  "Confirmed: no malware was found on the reception PC, and multi-factor authentication (MFA) was not enabled on reception accounts.",
  "Confirmed: Harbour View clinic and the hosted appointments service were not affected.",
  "Not confirmed: whether any patient data was copied off the system.",
  "Not confirmed: whether other Northbank staff received the same phishing email."
].join(" ");

/* ------------------------------------------------------------------ 1 */
const A1 = "week11-session2-retrieval";
const a1 = bind(A1);
const retrieval = activity({
  id: A1,
  title: "Incident Reporting Retrieval",
  summary: "Recall the essential fields of an incident report, the severity categories and what objective wording looks like.",
  activityType: "Retrieval",
  blocks: [
    a1.p(
      "intro",
      "Last session you looked at why organisations write incident reports, how a report is structured, how incidents are categorised and how to analyse an attacker. Before you move on to impact, costs, responses and recommendations, check what you remember."
    ),
    a1.rank(
      "fields",
      "Put these five essential incident report fields into the order used in this unit.",
      [
        ["title", "Title and date"],
        ["description", "Description"],
        ["analysis", "Categorisation, techniques and capability"],
        ["effects", "Impact and costs"],
        ["action", "Responses and future management"]
      ],
      "The report moves from identifying the incident, to describing it, to analysing the attack, to measuring the effects, to recording action and learning. This session focuses on the last two groups."
    ),
    a1.choose(
      "severity",
      "Which list shows the severity categories from the most serious to the least serious?",
      [
        ["a", "Critical, Significant, Minor, Negligible"],
        ["b", "Negligible, Minor, Significant, Critical"],
        ["c", "Significant, Critical, Negligible, Minor"],
        ["d", "Minor, Critical, Significant, Negligible"]
      ],
      "a",
      "The scale runs from Critical down to Negligible. A category is only useful when the report gives the reason for choosing it."
    ),
    a1.sort(
      "objective",
      "Is each sentence suitable for an objective incident report, or does it need rewriting?",
      [
        ["ok", "Suitable as written"],
        ["rewrite", "Needs rewriting"]
      ],
      [
        ["o1", "Logs show a sign-in at 18:42 from outside the United Kingdom.", "ok", "This states what the logs show and does not claim more."],
        ["o2", "Jordan was careless and caused the breach.", "rewrite", "This blames a person. A report should state what happened, not judge attitude."],
        ["o3", "The incident was a complete disaster.", "rewrite", "This is opinion. Say what was affected and for how long instead."]
      ],
      "Objective wording sticks to evidence and says clearly when something is not confirmed."
    ),
    a1.note(
      "directed",
      "Directed study (optional): review National Cyber Security Centre (NCSC) guidance on incident management, and from memory write a short paragraph explaining the difference between a technique and a capability in an attacker analysis, using the Northbank phishing incident for one example of each. This optional practice does not mark this hub activity complete and does not count towards your progress."
    )
  ]
});

/* ------------------------------------------------------------------ 2 */
const A2 = "week11-identifying-impacts";
const a2 = bind(A2);
const identifyingImpacts = activity({
  id: A2,
  title: "Identifying Incident Impacts",
  summary: "Separate the effects of an incident on confidentiality, integrity, availability and people, using only confirmed evidence.",
  activityType: "Classification",
  blocks: [
    a2.p("context", INCIDENT_SUMMARY),
    a2.p(
      "intro",
      "The impact field answers the question: what difference did this incident make? Ask three questions about the data and systems involved. Was information seen by people who should not have seen it (confidentiality)? Was anything changed that should not have been (integrity)? Could people reach the systems they needed (availability)? A fourth question looks at people: did the incident cause harm, delay or worry for staff, patients or the public?"
    ),
    a2.note(
      "key-idea",
      "Key idea: an impact statement should say what was affected, how, for whom and for how long. It should also say when an impact was checked and not found, because 'no evidence of change' is useful information."
    ),
    a2.sort(
      "sort",
      "Decide which type of impact each piece of Northbank evidence describes.",
      [
        ["conf", "Confidentiality"],
        ["integ", "Integrity"],
        ["avail", "Availability and disruption"],
        ["people", "People and safety"]
      ],
      [
        ["i1", "Twelve patient records were viewed during the unauthorised session", "conf", "Information was seen by someone with no right to see it."],
        ["i2", "No clinical notes were edited during the session", "integ", "This records that integrity was checked and no change was found."],
        ["i3", "Riverside reception access was restricted for about three hours", "avail", "Staff could not use their normal access for that period."]
      ],
      "Using the three data questions and one people question helps make sure no impact is missed and no impact is overstated."
    ),
    a2.choose(
      "accurate",
      "Which impact sentence is the most accurate for the Northbank report?",
      [
        ["a", "Patient data was stolen and sold"],
        ["b", "Twelve patient records were viewed without a clinical need, and copying off the system has not been confirmed"],
        ["c", "The EPR system was destroyed"],
        ["d", "There was no impact because service returned to normal"]
      ],
      "b",
      "Option b states the confirmed fact and the limit of what is known. Option a claims theft and sale with no evidence. Option c is false. Option d ignores the confidentiality impact: a record being viewed by an unauthorised person is an impact even when service recovers."
    ),
    a2.write(
      "statement",
      `Write the impact field for the ${NORTHBANK.sites.riverside} incident. Cover confidentiality, integrity, availability and people. Include one thing that was checked and not found, and one thing that is not yet confirmed.`,
      280
    )
  ]
});

/* ------------------------------------------------------------------ 3 */
const A3 = "week11-direct-indirect-costs";
const a3 = bind(A3);
const directIndirectCosts = activity({
  id: A3,
  title: "Direct and Indirect Costs",
  summary: "Distinguish direct costs, indirect costs and spending that is not a cost of the incident.",
  activityType: "Classification",
  blocks: [
    a3.p(
      "intro",
      "The costs field puts figures on the effects of an incident. Direct costs are money or resources spent because of the incident and traceable to it, such as staff time spent on the response, an external specialist's fee or replacement equipment. Indirect costs are wider effects that cost the organisation money or value, but are harder to measure and often arrive later, such as lost sales, slower work, damaged trust or planned work that was delayed."
    ),
    a3.p(
      "careful",
      `Be careful about what counts. A cost belongs in the report only if the incident caused it. An annual licence renewal that would have been paid anyway is not a cost of the incident. At ${NORTHBANK.name}, the confirmed costs were IT support and incident lead time (${INCIDENT.costs.itStaffHours.hours} hours at £${INCIDENT.costs.itStaffHours.rate} per hour) and extra reception supervision (${gbp(coverCost)}). No external specialist and no system rebuild were needed.`
    ),
    a3.sort(
      "sort",
      "Sort each item into direct cost, indirect cost or not a cost of the incident.",
      [
        ["direct", "Direct cost"],
        ["indirect", "Indirect cost"],
        ["not", "Not a cost of the incident"]
      ],
      [
        ["c1", "IT support hours spent investigating and restoring the Northbank account", "direct", "Staff time spent on the response is traceable to the incident."],
        ["c2", "A fall in public trust after patient records were viewed by an unauthorised person", "indirect", "Reputational harm is a wider effect that may only show over time."],
        ["c3", "The annual antivirus licence renewal that falls due in the same month", "not", "This would have been paid anyway, so the incident did not cause it."]
      ],
      "Direct costs are traceable and measurable. Indirect costs are real but wider and harder to measure. Spending that would have happened anyway is not an incident cost."
    ),
    a3.choose(
      "invent",
      "A colleague writes 'Loss of reputation cost Northbank £50,000' with no evidence. What is the best response?",
      [
        ["a", "Keep it because a large number shows the incident was serious"],
        ["b", "Remove or reword it: describe the possible reputational effect without a figure unless there is evidence to support the amount"],
        ["c", "Halve the figure to be safe"],
        ["d", "Move it into the confirmed costs"]
      ],
      "b",
      "Figures in a report must be traceable to evidence. An unsupported number damages the credibility of the whole report."
    ),
    a3.write(
      "northbank",
      "For the Northbank incident, name two direct costs and two possible indirect costs. For each one, say whether the record gives a figure for it, and explain why that matters when the report is read by senior management.",
      260
    )
  ]
});

/* ------------------------------------------------------------------ 4 */
const A4 = "week11-calculating-cost";
const a4 = bind(A4);
const calculatingCost = activity({
  id: A4,
  title: "Calculating the Cost of an Incident",
  summary: "Calculate confirmed costs from evidence and keep potential costs separate.",
  activityType: "Scenario",
  blocks: [
    a4.p(
      "intro",
      "A cost entry in a report should show its working so that a reader can check it. The report should also separate three kinds of figure: confirmed costs that have been incurred, potential costs that might arise later, and items where the cost was checked and found to be nothing."
    ),
    a4.note(
      "evidence",
      `Northbank cost evidence. ${INCIDENT.costs.itStaffHours.label}: ${INCIDENT.costs.itStaffHours.hours} hours at £${INCIDENT.costs.itStaffHours.rate} per hour. ${INCIDENT.costs.temporaryCover.label}: ${gbp(coverCost)}. External specialist advice: £0 because it was not required. System rebuild: £0 because it was not required. ${INCIDENT.costs.estimatedNotification.label}: ${gbp(potentialCost)}. This last figure is potential. It would only be spent if patient notification letters are later required.`
    ),
    a4.choose(
      "total",
      "What is the confirmed total cost of the Northbank incident?",
      [
        ["a", gbp(staffCost)],
        ["b", gbp(confirmedCost)],
        ["c", gbp(worstCaseCost)],
        ["d", gbp(potentialCost)]
      ],
      "b",
      `${INCIDENT.costs.itStaffHours.hours} × £${INCIDENT.costs.itStaffHours.rate} is ${gbp(staffCost)} for staff time, plus ${gbp(coverCost)} for supervision, which is ${gbp(confirmedCost)}. Option a leaves out the supervision. Option c wrongly adds the potential notification cost of ${gbp(potentialCost)}, which would only apply if patient notification letters are later required. Option d is only the potential figure.`
    ),
    a4.sort(
      "status",
      "Decide the status of each Northbank cost line.",
      [
        ["confirmed", "Confirmed cost"],
        ["potential", "Potential cost"],
        ["none", "Checked: no cost incurred"]
      ],
      [
        ["l1", `IT support and incident lead time: ${gbp(staffCost)}`, "confirmed", "The hours were worked and can be checked."],
        ["l2", `Patient notification letters: ${gbp(potentialCost)}`, "potential", "This is an estimate for something that may not happen."],
        ["l3", "External specialist advice and system rebuild: £0", "none", "Neither was needed, so no cost was incurred."]
      ],
      "A good costs entry shows all three groups. Showing the checked zero lines tells the reader that these costs were considered and not simply forgotten."
    ),
    a4.write(
      "entry",
      `Write the costs field for the Northbank incident report. Show your working, give the confirmed total, record the potential cost separately, mention the zero-cost items, and explain in one sentence why the potential cost has not been added to the confirmed total.`,
      250
    ),
    a4.note(
      "directed",
      `Directed study (optional): practise another calculation. At ${org.brookdale.name}, nine hours of IT time at £36 per hour and £90 of overtime were spent on a different incident; a further £600 would be spent only if a regulator asked for an external review. Work out the confirmed cost and the potential cost, and write one sentence of commentary. This optional practice does not mark this hub activity complete and does not count towards your progress.`
    )
  ]
});

/* ------------------------------------------------------------------ 5 */
const A5 = "week11-recording-response";
const a5 = bind(A5);
const recordingResponse = activity({
  id: A5,
  title: "Recording the Organisational Response",
  summary: "Record responses with what was done, who did it, when, why and with what result.",
  activityType: "Scenario",
  blocks: [
    a5.p(
      "intro",
      "The responses field records what the organisation did about the incident. A weak entry such as 'IT fixed it' tells a reader almost nothing. A strong entry says what was done, who did it, when it happened, why that action was chosen and what the result was. Where a detail was not recorded at the time, the report should say so and not guess."
    ),
    a5.p(
      "record",
      `From the Northbank record. At 10:10, Priya Desai (incident response lead) agreed containment actions with IT support: disable Jordan's account, revoke active sessions, reset the password after a clean device check and block the phishing domain. Reception moved to a supervised shared account with a temporary password for urgent booking checks only. At 11:30, IT support found and removed a mailbox forwarding rule. By 13:20, Jordan's account was recreated with a new password and MFA, the temporary account was retired and normal EPR permissions were restored. At 16:00, Helen Marsh (Riverside practice manager) confirmed reception could book and look up appointments normally, and Priya Desai recorded the timeline, the logs retained and who handled evidence.`
    ),
    a5.sort(
      "purpose",
      "What was the main purpose of each Northbank response action?",
      [
        ["contain", "Contain the incident"],
        ["eradicate", "Remove the cause"],
        ["recover", "Recover normal service"],
        ["evidence", "Preserve evidence and records"]
      ],
      [
        ["r1", "Disabled the compromised account and revoked active sessions", "contain", "This stopped the external user continuing."],
        ["r2", "Removed the unauthorised mailbox forwarding rule", "eradicate", "The rule was left behind by the attacker, so removing it removes part of the cause."],
        ["r3", "Kept authentication logs, rule change records and the timeline", "evidence", "Records support investigation and the report."]
      ],
      "Grouping responses by purpose helps a reader see whether the organisation covered containment, removal, recovery and evidence."
    ),
    a5.choose(
      "gap",
      "The record does not say who recreated Jordan's account or at what time the containment actions were completed. What should the report do?",
      [
        ["a", "Write that Samira Khan did it, as she led IT support"],
        ["b", "Leave the detail out and say nothing"],
        ["c", "State the time and action recorded, say that the person and completion time were not recorded, and recommend that the response log captures them in future"],
        ["d", "Invent a time so the table looks complete"]
      ],
      "c",
      "Guessing who did something, or when, puts an assumption into the record. Recording the gap honestly is more useful, and it also points to a documentation improvement."
    ),
    a5.write(
      "entries",
      "Write two entries for the responses field about Northbank. For each entry give what was done, who was involved, when, why it was chosen and the result. Then name one detail that the record does not give.",
      300
    )
  ]
});

/* ------------------------------------------------------------------ 6 */
const A6 = "week11-evaluating-effectiveness";
const a6 = bind(A6);
const evaluatingEffectiveness = activity({
  id: A6,
  title: "Evaluating the Effectiveness of the Response",
  summary: "Judge a response against clear criteria using evidence for strengths, weaknesses and unknowns.",
  activityType: "Scenario",
  blocks: [
    a6.p(
      "intro",
      "Recording what was done is not the same as judging how well it worked. An evaluation uses criteria and evidence. Useful criteria include: how quickly the incident was detected, how quickly it was contained, whether the harm was limited, whether essential work continued, whether evidence was preserved and whether the cause was removed."
    ),
    a6.p(
      "timing",
      "Timing facts from the record. The external session began at 18:42 and ended at 19:05 on the evening before the report. Jordan reported odd email activity at 09:15 the next morning, about fourteen hours after the session ended. Containment actions were agreed at 10:10, 55 minutes after the report. Normal reception function was confirmed at 16:00. The record mentions no alert about the external sign-in."
    ),
    a6.sort(
      "judge",
      "Decide whether each piece of evidence shows a strength of the response, a weakness, or something the record does not let you judge.",
      [
        ["strength", "Strength"],
        ["weakness", "Weakness"],
        ["unknown", "Cannot judge from the record"]
      ],
      [
        ["j1", "Containment actions were agreed 55 minutes after the first report", "strength", "A fairly prompt decision limited further exposure, although the record does not say how long the actions took to carry out."],
        ["j2", "The incident came to light because Jordan reported odd email behaviour, about fourteen hours after the session ended, and the record mentions no alert about the sign-in", "weakness", "Detection depended on a person noticing. Earlier detection could have limited the exposure."],
        ["j3", "Whether other staff received the same phishing email", "unknown", "The record says this is not confirmed, so no judgement can be made yet."]
      ],
      "A fair evaluation names real strengths, real weaknesses and what is still unknown, and each point is tied to evidence."
    ),
    a6.choose(
      "overall",
      "Which overall judgement is best supported by the evidence?",
      [
        ["a", "The response was perfect because service returned to normal"],
        ["b", "The response was a failure because an outsider got in"],
        ["c", "Containment, continuity and evidence handling were effective once the incident was reported, but detection relied on a person noticing and a key preventative control was missing"],
        ["d", "The response cannot be judged until every unknown has been resolved"]
      ],
      "c",
      "Option c is balanced and uses evidence on both sides. Options a and b ignore half of the evidence. Option d is too cautious: much can be judged now, and the unknowns can be listed as limits. Recovery alone is not enough; a fair evaluation also considers detection, cause handling, evidence and remaining weaknesses."
    ),
    a6.write(
      "evaluate",
      "Write an evaluation of the Northbank response. Name at least two strengths and two weaknesses with evidence, give one thing the record cannot tell you, and finish with an overall judgement.",
      320
    )
  ]
});

/* ------------------------------------------------------------------ 7 */
const A7 = "week11-evidence-or-assumption";
const a7 = bind(A7);
const evidenceOrAssumption = activity({
  id: A7,
  title: "Evidence or Assumption?",
  summary: "Separate what the evidence supports from assumptions and unknowns, and rewrite weak claims.",
  activityType: "Classification",
  blocks: [
    a7.p("facts", FACT_FILE),
    a7.p(
      "intro",
      "A report is only as good as the evidence behind it. Evidence is something that was observed, recorded or measured and can be checked, such as a log entry. An assumption is something that is taken to be true without proof. Something unknown is a question that the evidence cannot yet answer. Reports should say which is which, because decisions about money, staff and notifying others depend on them."
    ),
    a7.sort(
      "sort",
      "Decide whether each statement is supported by evidence, is an assumption, or is not yet known.",
      [
        ["evidence", "Supported by evidence"],
        ["assumption", "Assumption"],
        ["unknown", "Not yet known"]
      ],
      [
        ["s1", "Twelve patient records were viewed during the external session", "evidence", "The logs record this directly."],
        ["s2", "The attacker copied patient data and will sell it", "assumption", "The record states copying is not confirmed, and nothing shows any sale."],
        ["s3", "Other Northbank staff received the same email", "unknown", "The record says this is not yet confirmed."]
      ],
      "Evidence can be checked. Assumptions go beyond it. Unknowns are honest gaps. A strong report keeps all three apart."
    ),
    a7.choose(
      "rewrite",
      "Which sentence is the best way to write about the possible copying of patient data?",
      [
        ["a", "Patient data was stolen."],
        ["b", "No data was taken, so there is nothing to worry about."],
        ["c", "Twelve records were viewed. Whether any data was copied off the system has not been confirmed, and this is being checked."],
        ["d", "The hackers probably took everything they could."]
      ],
      "c",
      "Option c states the confirmed fact, states the limit and says what happens next. Options a and d claim more than the evidence. Option b claims too little: absence of confirmation is not proof that nothing was copied."
    ),
    a7.write(
      "rewrite-three",
      "Rewrite each of these sentences so that it matches the evidence. (1) 'The hackers stole patient data.' (2) 'Jordan's carelessness caused the breach.' (3) 'Nothing else happened.' Add one sentence saying what evidence would be needed to support a stronger claim for one of them.",
      300
    )
  ]
});

/* ------------------------------------------------------------------ 8 */
const A8 = "week11-recurring-weaknesses";
const a8 = bind(A8);
const recurringWeaknesses = activity({
  id: A8,
  title: "Identifying Recurring Weaknesses",
  summary: "Compare incidents to find weaknesses that appear more than once.",
  activityType: "Scenario",
  blocks: [
    a8.p(
      "intro",
      "One incident shows a weakness. Several incidents can show that the same weakness keeps appearing. A recurring weakness is a gap in people, process or technology that contributes to more than one incident. Finding these helps an organisation put its time and money where it will matter most."
    ),
    a8.note(
      "log",
      "Extract from Northbank's incident log for 2026. 14 January, Harbour View clinic: a receptionist entered a password on a look-alike parcel delivery page and reported it the same day. The password was reset and no outside sign-in was found. Reception accounts had no MFA. 9 February, Riverside clinic: a clinical member of staff found a suspicious email in a shared inbox and was unsure who to tell. It was left for two days before a colleague forwarded it to IT support. No one entered any details. 3 March, Harbour View clinic: a leaver's account stayed active for six weeks after they left. No sign-in was recorded after their leaving date. 17 April, Riverside clinic: the incident in this activity. Reception accounts had no MFA and the look-alike email was not reported before or after the password was entered."
    ),
    a8.sort(
      "sort",
      "Using the log extract, decide how each weakness should be described.",
      [
        ["recurring", "Recurring: appears in two or more incidents"],
        ["once", "Appears once so far"],
        ["not", "Not a weakness shown by the evidence"]
      ],
      [
        ["w1", "Reception accounts have no MFA", "recurring", "This is recorded in both the January and April incidents."],
        ["w2", "Suspicious emails are not reported promptly", "recurring", "The February and April incidents both show this. The reason differs or is unrecorded, so the report should say how confident it is."],
        ["w3", "Attackers used look-alike emails or pages in both January and April", "not", "This is the attackers' technique and not a gap at Northbank. The weakness is what allowed the technique to succeed, such as the missing MFA."]
      ],
      "Recurring weaknesses are found by comparing incidents. Avoid absolute words such as 'never' or 'always' that the log does not support."
    ),
    a8.choose(
      "first",
      "Which recurring weakness is best supported by the log as the first one to act on?",
      [
        ["a", "No MFA on reception accounts, because it was present in both incidents where a password was entered"],
        ["b", "The leaver's account, because it was the most unusual"],
        ["c", "Jordan's behaviour, because Jordan was involved in the most recent incident"],
        ["d", "All weaknesses equally, because ranking them is unfair"]
      ],
      "a",
      "The January and April incidents both involved a stolen password, and MFA was missing in both. Focusing on a person (option c) is blame, not analysis. Treating everything equally (option d) wastes effort."
    ),
    a8.write(
      "analysis",
      "Identify two recurring weaknesses from the log. For each, name the incidents that show it, explain how it contributed to what happened, and say how confident you are in the evidence.",
      300
    )
  ]
});

/* ------------------------------------------------------------------ 9 */
const A9 = "week11-identifying-trends";
const a9 = bind(A9);
const identifyingTrends = activity({
  id: A9,
  title: "Identifying Trends",
  summary: "Read a short set of figures, describe a trend and avoid claiming more than the data supports.",
  activityType: "Scenario",
  blocks: [
    a9.p(
      "intro",
      `A trend is a pattern across several incidents or time periods. Trends help an organisation decide what is getting worse, what is improving and where to focus. A rise can have more than one cause, so the figures need careful reading. Here is an extract from ${NORTHBANK.name}'s quarterly summary (practice data).`
    ),
    a9.note(
      "figures",
      "Suspicious email reports, by quarter. April to June 2025: 2 reports, 0 passwords entered, 0 unauthorised sign-ins. July to September 2025: 4 reports, 1 password entered, 0 unauthorised sign-ins. October to December 2025: 6 reports, 2 passwords entered, 1 unauthorised sign-in. January to March 2026: 9 reports, 3 passwords entered, 1 unauthorised sign-in. The 17 April 2026 incident falls in the next quarter and is not included."
    ),
    a9.sort(
      "judge",
      "Decide whether each statement is supported by the figures, not supported, or cannot be judged from them.",
      [
        ["supported", "Supported by the figures"],
        ["not", "Not supported"],
        ["cannot", "Cannot be judged from these figures"]
      ],
      [
        ["t1", "The number of suspicious email reports rose in every quarter", "supported", "The figures go 2, 4, 6, 9."],
        ["t2", "An unauthorised sign-in happened in every quarter", "not", "There were none in the first two quarters."],
        ["t3", "Attackers targeted Northbank more often over the year", "cannot", "More reports could mean more attacks, or it could mean staff are reporting more. The figures cannot tell these apart."]
      ],
      "Describe what the figures show, then be clear about the questions they cannot answer."
    ),
    a9.write(
      "describe",
      "Write a short trend statement for the report. Describe what the figures show, say which part of the trend is most concerning for Northbank and why, link it to the 17 April incident, and give one caution about what the figures cannot tell you.",
      260
    )
  ]
});

/* ------------------------------------------------------------------ 10 */
const A10 = "week11-improving-arrangements";
const a10 = bind(A10);
const improvingArrangements = activity({
  id: A10,
  title: "Improving Documentation, Procedures and Controls",
  summary: "Link weaknesses to improvements in documentation, procedures, controls and training.",
  activityType: "Classification",
  blocks: [
    a10.p(
      "intro",
      "Future management means changing the organisation's arrangements so that a similar incident is less likely or less harmful. There are four main places to make change. Documentation is the written records and plans. Procedures are the agreed steps that people follow. Controls are the technical or physical measures that prevent, detect or limit incidents. People measures are training and awareness, so that staff know what to look for and what to do."
    ),
    a10.sort(
      "sort",
      "Decide which type of improvement each action is.",
      [
        ["doc", "Documentation"],
        ["proc", "Procedure"],
        ["ctrl", "Control"],
        ["people", "Training and awareness"]
      ],
      [
        ["a1", "Agree that every suspicious email report is acknowledged by IT support on the same working day", "proc", "This is an agreed step that people follow."],
        ["a2", "Enable MFA on all staff accounts, beginning with reception and EPR access", "ctrl", "This is a technical measure that prevents a stolen password being enough on its own."],
        ["a3", "Run a short practical session on spotting look-alike sender domains, using real examples", "people", "This builds staff skill and confidence in recognising and reporting phishing."]
      ],
      "Strong future management often combines several types, because a control without a procedure or training can fail in practice. Documentation changes (such as expanding the incident log) are a fourth place to improve."
    ),
    a10.choose(
      "link",
      "Northbank's weakness is that a single stolen password gave access to patient records. Which improvement addresses this weakness most directly?",
      [
        ["a", "Write a longer incident report template"],
        ["b", "Enable MFA on reception and EPR accounts"],
        ["c", "Buy a larger monitor for IT support"],
        ["d", "Ask staff to be more careful"]
      ],
      "b",
      "MFA directly addresses the weakness, because a password alone would no longer be enough. A longer template helps documentation but does not stop access. Asking staff to be careful is not a specific, checkable action."
    ),
    a10.write(
      "improve",
      "Choose three weaknesses from the Northbank incident. For each one, name a specific improvement, say whether it is documentation, a procedure, a control or training, and explain how it would have changed what happened on 17 April.",
      320
    )
  ]
});

/* ------------------------------------------------------------------ 11 */
const A11 = "week11-justified-recommendations";
const a11 = bind(A11);
const justifiedRecommendations = activity({
  id: A11,
  title: "Making Justified Recommendations",
  summary: "Write recommendations that are specific, linked to evidence and checkable, and reject vague ones.",
  activityType: "Classification",
  blocks: [
    a11.p(
      "intro",
      "A recommendation is advice to change something, backed by evidence. A weak recommendation such as 'improve cyber security' cannot be acted on. Nobody knows what to do, who should do it or how anyone would know it had worked. A justified recommendation names a specific action, links it to evidence from the incident, says who should own it and by when, and says how success will be checked."
    ),
    a11.note(
      "checklist",
      "A justified recommendation answers six questions. What exactly should change? What evidence shows the need? Who owns it? By when? How will we know it has worked? Is the effort proportionate to the risk and cost?"
    ),
    a11.sort(
      "strength",
      "Decide whether each recommendation is strong or weak.",
      [
        ["strong", "Strong: specific, evidenced and checkable"],
        ["weak", "Weak: vague, unevidenced or not checkable"]
      ],
      [
        ["r1", "Improve cyber security.", "weak", "This names no action, owner or evidence, so nobody could act on it or check it."],
        ["r2", "Enable MFA on all Riverside and Harbour View reception and EPR accounts within 30 days, owned by the IT support lead, because the April incident and a January incident both involved a stolen password and no MFA. Check by reporting the number of accounts enrolled.", "strong", "It names the action, scope, owner, time limit, evidence and check."],
        ["r3", "Add a one-click 'report suspicious email' option and a same-day acknowledgement step, owned by IT support, in place by the end of next month, because a suspicious email was left for two days in February and was not reported in April. Review the time taken to acknowledge reports each quarter.", "strong", "It is specific, tied to log evidence, has an owner and a deadline, and says how it will be reviewed."]
      ],
      "Strong recommendations can be acted on and checked. Weak ones feel safe to write but change nothing."
    ),
    a11.write(
      "recommend",
      `Write two recommendations for Northbank. For each one include the action, the evidence from the incident that supports it, an owner, a deadline and how success will be checked. Use the confirmed cost of ${gbp(confirmedCost)} and potential ${gbp(potentialCost)} to justify the effort for at least one recommendation. Then explain in one or two sentences why 'improve cyber security' would not be an acceptable alternative.`,
      400
    )
  ]
});

/* ------------------------------------------------------------------ 12 */
const A12 = "week11-completing-incident-report";
const a12 = bind(A12);

const recordSections = tidy(fullIncidentRecordText())
  .split("\n\n")
  .map((section) => {
    const lines = section.split("\n");
    if (lines.length > 1 && !lines[0].includes(":")) lines[0] = `${lines[0]}.`;
    return lines.join(" ");
  });

const completingIncidentReport = activity({
  id: A12,
  title: "Completing an Incident Report",
  summary: "Extract the facts from a full incident record and write each field of the report in your own words.",
  activityType: "Scenario",
  blocks: [
    a12.p(
      "intro",
      "You are now writing the report. Read the full Northbank incident record below. It is the only evidence you have. Work through the questions field by field, finding the facts yourself. The record does not tell you which field each fact belongs in, and it does not contain a title or any recommendations. You need to build those from the evidence."
    ),
    ...recordSections.map((text, index) => a12.note(`record-${index + 1}`, text)),
    a12.choose(
      "title",
      "Which is the best title for the report?",
      [
        ["a", "Cyber attack"],
        ["b", "Unauthorised access following a phishing email at Riverside clinic"],
        ["c", "Jordan Hale gives away password"],
        ["d", "Massive patient data breach at Northbank"]
      ],
      "b",
      "The best title says what happened, how it started and where, and does not blame a person or claim more than the evidence. Option a is vague, option c blames, and option d claims a breach of patient data that is not confirmed."
    ),
    a12.choose(
      "date",
      "Which statement about the date is the most accurate?",
      [
        ["a", "The incident happened on 17 April 2026, at 09:15"],
        ["b", "The incident was reported on 17 April 2026, and the unauthorised sign-in took place the previous evening at 18:42"],
        ["c", "The incident happened on 16 April 2026 and was never reported"],
        ["d", "The date cannot be stated"]
      ],
      "b",
      "The record shows two dates: when the sign-in happened and when it was reported. A good date entry gives both, so readers can see the delay. The phishing page was used the afternoon before the report as well."
    ),
    a12.choose(
      "target",
      "Which statement best describes the target of the incident?",
      [
        ["a", "Every Northbank system"],
        ["b", "Jordan Hale"],
        ["c", "A Riverside clinic reception staff account, and through it the electronic patient record (EPR) system"],
        ["d", "The hosted appointments service"]
      ],
      "c",
      "The target is the account that was misused and the system it reached. The record says the hosted appointments service and Harbour View clinic were not affected, and a person is not a target in the sense of a system or service."
    ),
    a12.rank(
      "events",
      "Put these events in the order they happened, using the record.",
      [
        ["v1", "Jordan enters their password on the look-alike login page"],
        ["v2", "The external sign-in takes place at 18:42"],
        ["v3", "Jordan reports odd email behaviour at 09:15"],
        ["v4", "Containment actions are agreed at 10:10"],
        ["v5", "The forwarding rule is removed and malware checks are completed at 11:30"],
        ["v6", "Normal reception function is confirmed at 16:00"]
      ],
      "The description should follow the order of events so a reader can see how long each stage took."
    ),
    a12.choose(
      "severity",
      "Using the severity scale from last session, which category is best supported by the record?",
      [
        ["a", "Critical, because patient data was involved"],
        ["b", "Significant, because sensitive records were viewed without authorisation, but the scope was limited, no alteration was found and recovery was within a day"],
        ["c", "Minor, because no records were viewed"],
        ["d", "Negligible, because the incident was reported"]
      ],
      "b",
      "Sensitive patient records were viewed, which is serious, but only one account was involved, the scope was limited and normal service returned the same day. Critical would claim more than the evidence shows. Minor and Negligible ignore the viewed records."
    ),
    a12.write(
      "identify",
      "Write the Title, Date, Target and Description fields. Use only the record. Give both the date of the event and the date it was reported, give an objective description in the order events happened, and separate what is confirmed from what is not yet confirmed. Do not blame a person or make claims the record does not support.",
      380
    ),
    a12.write(
      "analysis",
      "Write the Categorisation, Techniques and Capability fields. Give a severity category with a reason, describe the techniques used with the evidence for each, and give a capability judgement with one piece of supporting evidence and one limit on your confidence.",
      350
    ),
    a12.write(
      "consequences",
      "Write the Impact and Costs fields. Cover confidentiality, integrity, availability and people. In the costs field, show your working, give the confirmed total and keep any potential cost separate.",
      350
    ),
    a12.write(
      "action",
      "Write the Responses and Future management fields. Record at least three responses with who, when, why and result where the record allows, and say what is not recorded. Then write two specific recommendations that each name an action, an owner and a deadline, and link each to evidence from the record.",
      420
    )
  ]
});

/* ------------------------------------------------------------------ 13 */
const A13 = "week11-reviewing-incident-report";
const a13 = bind(A13);
const reviewingIncidentReport = activity({
  id: A13,
  title: "Reviewing an Incident Report",
  summary: "Critique a poor, incomplete draft report against the evidence and give feedback that would improve it.",
  activityType: "Scenario",
  blocks: [
    a13.p("facts", FACT_FILE),
    a13.p(
      "cost-evidence",
      `Confirmed cost evidence: staff and lead time ${gbp(staffCost)} plus supervision ${gbp(coverCost)} gives ${gbp(confirmedCost)}; patient notification is a potential ${gbp(potentialCost)}. Reception access was restricted for about three hours and normal function was confirmed at 16:00.`
    ),
    a13.p(
      "intro",
      "A colleague has written a first draft of the Northbank report and has asked you to review it before it goes to senior management. Good feedback is specific: it says what is wrong, why it matters and how to fix it."
    ),
    a13.note(
      "draft",
      "Draft report. Title: Hack at the clinic. Date: April. Target: The computers. Description: Jordan was careless and gave their password to hackers. They stole all the patient data and the clinic was a disaster for a whole day. Categorisation: Bad. Techniques: Hacking. Capability: (left blank). Impact: Lots of damage to patients and the clinic. Costs: About £2,000 probably. Responses: IT fixed it. Future management: Improve cyber security."
    ),
    a13.sort(
      "defects",
      "Decide what is mainly wrong with each part of the draft.",
      [
        ["vague", "Vague or too general"],
        ["blame", "Blame or opinion"],
        ["unsupported", "Claim the record does not support"],
        ["missing", "Missing or incomplete"]
      ],
      [
        ["d1", "'Jordan was careless'", "blame", "This is a judgement about a person that the evidence does not establish."],
        ["d2", "'They stole all the patient data'", "unsupported", "Twelve records were viewed, and copying is not confirmed."],
        ["d3", "Capability: left blank", "missing", "A capability judgement is required, supported by evidence."]
      ],
      "Most weaknesses in a draft report fall into a few types. Naming the type helps you give feedback that the author can act on. A fourth type is vague wording such as 'Hack at the clinic' or 'Improve cyber security', where the author needs to name the action, scope, evidence and check."
    ),
    a13.write(
      "critique",
      "Review the draft. Identify at least four problems, including one that is blame, one that is unsupported by the record, one that is missing and one that is too vague to act on. Give the evidence for each from the Northbank record and explain why each would matter to senior management. Then rewrite the Description and Future management fields so they are objective, supported by the record and specific, including two recommendations that each name an action, an owner and a deadline.",
      460
    )
  ]
});

/* ------------------------------------------------------------------ 14 */
const A14 = "week11-applied-knowledge-challenge";
const a14 = bind(A14);
const calder = org.calder.name;
const calderPaid = 8400;
const calderRecovered = 5100;
const calderLost = calderPaid - calderRecovered;
const calderHours = 16;
const calderRate = 32;
const calderStaff = calderHours * calderRate;
const calderConfirmed = calderLost + calderStaff;

const appliedKnowledgeChallenge = activity({
  id: A14,
  title: "Applied Knowledge Challenge",
  summary: "Apply the full reporting process to an unseen incident at a different organisation.",
  activityType: "Challenge",
  blocks: [
    a14.p(
      "intro",
      `You have worked on one incident in detail. Now apply the same skills to a new one. ${calder} is a ${org.calder.sector} company. Read the scenario carefully. The facts you need are all here. Support every answer with evidence from the scenario.`
    ),
    a14.note(
      "scenario",
      `Scenario. On 3 June 2026, a finance clerk at ${calder} received an email that appeared to come from a regular steel supplier, asking to change the bank account for future payments. The sender address differed from the supplier's real address by one letter. The clerk replied to the email, accepted the new details and updated the payment system. The company's procedure says bank detail changes must be checked by phone using a known number, but this was not done and the clerk had not been given the procedure, which was last updated three years ago. On 5 June, an invoice of ${gbp(calderPaid)} was paid to the new account. On 8 June, the real supplier chased the unpaid invoice. The finance manager reported the incident that day and contacted the bank, which recovered ${gbp(calderRecovered)} of the payment. The remaining ${gbp(calderLost)} was not recovered. Finance staff spent ${calderHours} hours at £${calderRate} per hour investigating and dealing with the bank. No malware was found and the company's own systems were not accessed. Production continued normally. The supplier has asked for evidence of the company's checks before agreeing new payment terms, which has not yet been settled. It is not confirmed whether the supplier's own email account was compromised.`
    ),
    a14.sort(
      "evidence",
      "Decide whether each statement is supported by evidence, is an assumption, or is not yet known.",
      [
        ["evidence", "Supported by evidence"],
        ["assumption", "Assumption"],
        ["unknown", "Not yet known"]
      ],
      [
        ["y1", `${gbp(calderRecovered)} of the payment was recovered by the bank`, "evidence", "This is stated as a result of the bank's action."],
        ["y2", "The supplier's own email account was compromised", "unknown", "The scenario says this is not confirmed."],
        ["y3", "The clerk was lazy", "assumption", "The scenario shows the procedure was not followed and not given to the clerk. It does not support a judgement about attitude."]
      ],
      "Evidence, assumption and unknown must be kept apart in every report, in every sector."
    ),
    a14.write(
      "report",
      `Write the Title, Description, Categorisation, Capability, Impact and Costs fields for ${calder}. Be objective, separate confirmed facts from what is not confirmed, give a category with a reason, and give a capability judgement with the evidence for it and a note on your confidence. In the Costs field, show your working: the unrecovered loss is ${gbp(calderPaid)} minus ${gbp(calderRecovered)}, which is ${gbp(calderLost)}; staff time is ${calderHours} hours at £${calderRate} per hour (${gbp(calderStaff)}); the confirmed total is ${gbp(calderConfirmed)}. Name one indirect or potential cost that is not included in that confirmed total.`,
      500
    ),
    a14.write(
      "evaluate-recommend",
      `Evaluate the response and write two recommendations. For the evaluation give at least one strength and two weaknesses with evidence from the scenario, and say what the scenario does not tell you. For the recommendations, one should improve a procedure or documentation and one should be a control. Each must include the action, the evidence for it, an owner, a deadline and a way of checking it has worked. Explain why a recommendation such as 'improve cyber security' or 'train staff' would not be enough.`,
      500
    )
  ]
});

export const week11Session2 = [
  retrieval,
  identifyingImpacts,
  directIndirectCosts,
  calculatingCost,
  recordingResponse,
  evaluatingEffectiveness,
  evidenceOrAssumption,
  recurringWeaknesses,
  identifyingTrends,
  improvingArrangements,
  justifiedRecommendations,
  completingIncidentReport,
  reviewingIncidentReport,
  appliedKnowledgeChallenge
];
