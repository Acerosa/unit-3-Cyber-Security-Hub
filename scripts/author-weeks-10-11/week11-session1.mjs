/**
 * Week 11 Session 1: Incident reporting, categorisation and attacker analysis.
 * 14 activities. Usable without completing Week 10: each activity that needs
 * the Northbank incident carries the facts it needs.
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
import { NORTHBANK, INCIDENT, SECONDARY_ORGS } from "./northbank-incident.mjs";

const bind = (id) => ({
  p: (key, text) => paragraph(id, key, text),
  note: (key, text) => callout(id, key, text),
  choose: (key, prompt, options, correct, feedback) => choice(id, key, prompt, options, correct, feedback),
  sort: (key, prompt, categories, items, feedback) => classify(id, key, prompt, categories, items, feedback),
  rank: (key, prompt, items, feedback) => order(id, key, prompt, items, feedback),
  write: (key, prompt, minChars) => written(id, key, prompt, minChars)
});

const staffCost = INCIDENT.costs.itStaffHours.hours * INCIDENT.costs.itStaffHours.rate;
const confirmedCost = staffCost + INCIDENT.costs.temporaryCover.amount;

const org = SECONDARY_ORGS;

/** Short, self-contained summary so no activity depends on Week 10. */
const INCIDENT_SUMMARY = `${NORTHBANK.note} On ${INCIDENT.date}, Jordan Hale, a receptionist at ${NORTHBANK.sites.riverside}, reported odd activity in their staff email. The day before, Jordan had clicked a link in an email that looked like a password reset from Northbank IT and had typed their password into a page that imitated the staff login screen. Logs later showed that the stolen password was used from outside the United Kingdom at 18:42 that evening, and twelve patient records in the electronic patient record (EPR) system were viewed. The account was disabled, access was restored safely, and normal reception work resumed by 16:00. This is the incident you will report on.`;

const FACT_FILE = [
  "Confirmed: Jordan entered their password on a phishing page the afternoon before the report.",
  "Confirmed: an external sign-in used Jordan's credentials at 18:42 and ended at 19:05.",
  "Confirmed: twelve EPR patient records were viewed during that session; no clinical notes were edited.",
  "Confirmed: a forwarding rule that would copy new inbox messages to an external address was created on Jordan's mailbox, then removed by IT support.",
  "Confirmed: no malware was found on the reception PC; multi-factor authentication (MFA) was not enabled on reception accounts.",
  "Confirmed: Harbour View clinic and the hosted appointments service were not affected.",
  "Not confirmed: whether any patient data was copied off the system.",
  "Not confirmed: whether other Northbank staff received the same phishing email."
].join(" ");

/* ------------------------------------------------------------------ 1 */
const a1 = bind("week11-after-recovery");
const afterRecovery = activity({
  id: "week11-after-recovery",
  title: "What Happens After Recovery?",
  summary: "See why an incident is not finished when systems work again and why a written report is needed.",
  activityType: "Learning",
  blocks: [
    a1.p("context", INCIDENT_SUMMARY),
    a1.p(
      "intro",
      "When normal service returns, the urgent work of a cyber security incident is over. The learning, however, has barely started. Many people were not in the room when decisions were made: senior managers, the data protection adviser, colleagues at other clinics and the staff who will run the service next year. A written incident report turns what happened into a record that those people can read, trust and act on."
    ),
    a1.note(
      "key-idea",
      "Key idea: during an incident the priority is to stop harm and restore service. After recovery the priority is to explain what happened, how serious it was, what it cost, what was done and what should change."
    ),
    a1.choose(
      "after",
      "Riverside reception can book and look up appointments normally again at 16:00. Which statement is the most accurate?",
      [
        ["a", "The incident is closed because service has returned, so no further record is needed"],
        ["b", "The live response has ended, but the record still has to be completed, checked and reviewed so the organisation can learn from it"],
        ["c", "A report is only needed if copying of patient data has been confirmed"],
        ["d", "Priya Desai's working notes are a finished report and can be filed as they are"]
      ],
      "b",
      "Recovery ends the urgent work, not the need for an accurate record. Working notes are written under pressure and for the people handling the incident. A report is written afterwards for a wider audience, and it is useful whether or not the worst outcome was confirmed."
    ),
    a1.sort(
      "when",
      "Sort each task into the work done mainly during the live response or the work done mainly in the follow-up report.",
      [
        ["during", "Mainly during the live response"],
        ["after", "Mainly in the follow-up report"]
      ],
      [
        ["t1", "Disable the compromised account and revoke active sessions", "during", "This stops harm continuing, so it cannot wait for a report."],
        ["t2", "Add up IT staff hours and the cost of extra reception supervision", "after", "Costs are usually totalled once the work is complete and the figures are available."],
        ["t3", "Block the phishing domain on the web filter", "during", "This is a containment action taken while the incident is live."],
        ["t4", "Set out clearly what is confirmed and what is still unknown", "after", "A report needs a checked, balanced account that separates evidence from assumption."],
        ["t5", "Restore access using the normal role permissions", "during", "This is recovery work that returns the service to normal."],
        ["t6", "Recommend that MFA is enabled on all reception accounts in future", "after", "Looking ahead and recommending change is the purpose of the review that follows recovery."]
      ],
      "Response work is urgent and practical. Reporting work is reflective: it checks the facts, measures the effect and recommends change."
    ),
    a1.write(
      "why-report",
      "Northbank's systems are working again. Explain two reasons why the organisation still needs a full written report on this incident, and say who would use the report.",
      180
    )
  ]
});

/* ------------------------------------------------------------------ 2 */
const a2 = bind("week11-responding-or-reporting");
const respondingOrReporting = activity({
  id: "week11-responding-or-reporting",
  title: "Responding or Reporting?",
  summary: "Distinguish live response notes from the finished incident report and connect one to the other.",
  activityType: "Classification",
  blocks: [
    a2.p(
      "intro",
      "Responding and reporting are linked but they are not the same job. Responding means handling the incident while it is live: finding out what is happening, containing it, removing it and restoring service. Reporting means producing a structured, checked account afterwards. The notes taken during the response are the raw material for the report, but they are not the report."
    ),
    a2.p(
      "link",
      `Here is how the two connect. At about 10:10 on ${INCIDENT.date}, the incident response lead and IT support agreed to disable Jordan's account and block the phishing domain. In a live log, that might be a quick line: 'Account disabled, domain blocked.' In the report's responses section, the same action needs more: what was done, who did it, when, why it was chosen and what effect it had.`
    ),
    a2.sort(
      "compare",
      "Decide whether each statement describes responding, reporting, or both.",
      [
        ["respond", "Responding"],
        ["report", "Reporting"],
        ["both", "Both"]
      ],
      [
        ["s1", "Written while events are still unfolding, with decisions made quickly", "respond", "Live notes are brief and written under time pressure."],
        ["s2", "Written once the facts are checked, for readers who were not there", "report", "A report is prepared afterwards for a wider audience."],
        ["s3", "Aims to stop harm continuing and get the service working", "respond", "That is the purpose of live response."],
        ["s4", "Aims to explain what happened, what it cost and what should change", "report", "Explanation, measurement and recommendation are the purpose of a report."],
        ["s5", "Records times and who did what", "both", "Timestamps and ownership matter in live notes and in the finished report."],
        ["s6", "Must keep confirmed facts separate from assumptions", "both", "Mixing the two causes wrong decisions during a response and misleading conclusions in a report."]
      ],
      "The report depends on good response records, and good response records are written with the future report in mind."
    ),
    a2.choose(
      "tone",
      "A note made at 09:15 says: 'Jordan has been really stupid and let some foreign hacker in.' What should happen when this is used for the report?",
      [
        ["a", "Copy it unchanged because it is a primary source"],
        ["b", "Replace it with neutral, evidence-based wording, for example that Jordan entered a password on a page imitating the staff login, and that the origin of the attacker has not been confirmed"],
        ["c", "Remove the whole entry because early notes should never be used"],
        ["d", "Keep the opinion but add the word 'allegedly'"]
      ],
      "b",
      "A report should be objective. Blaming wording is unhelpful and the claim about the attacker's origin is an assumption. Use what the evidence shows."
    ),
    a2.write(
      "convert",
      "A live note reads: '11:30 forwarding rule found and removed.' Explain what extra information a report's responses section should add to this entry and why each addition is useful to a reader who was not involved.",
      180
    )
  ]
});

/* ------------------------------------------------------------------ 3 */
const a3 = bind("week11-why-incident-reports");
const whyIncidentReports = activity({
  id: "week11-why-incident-reports",
  title: "Why Organisations Produce Incident Reports",
  summary: "Explain the purposes of an incident report and who uses it.",
  activityType: "Learning",
  blocks: [
    a3.p(
      "intro",
      "Incident reports are not paperwork for its own sake. A good report helps an organisation do several things at once: keep an accurate record, learn what went wrong, decide what to improve, show that the incident was handled responsibly and compare incidents over time to see patterns."
    ),
    a3.p(
      "audiences",
      "Different readers need different things from the same report. Senior management decide where to spend time and money. The IT and security team check which controls worked and which did not. A data protection adviser considers whether personal data was involved and whether anyone outside the organisation must be told. Organisations follow their own procedures and the law that applies to them when making that decision, so a report should give the adviser accurate facts and avoid guessing. Staff benefit when lessons are turned into practical advice."
    ),
    a3.sort(
      "audience",
      "Match each need to the reader most likely to rely on the incident report for it.",
      [
        ["mgmt", "Senior management"],
        ["tech", "IT and security team"],
        ["dpa", "Data protection adviser"],
        ["staff", "Clinic staff"]
      ],
      [
        ["n1", "Deciding whether to fund MFA for every reception account", "mgmt", "Funding and priorities are management decisions that rely on impact and cost evidence."],
        ["n2", "Checking whether the logs gave early warning and which technical settings need changing", "tech", "Reviewing detection and technical controls is the IT and security team's work."],
        ["n3", "Judging whether patient data was involved and what was and was not confirmed", "dpa", "The adviser needs accurate facts about personal data in order to apply the organisation's procedures and the relevant law."],
        ["n4", "Learning what an unexpected password email looks like and who to tell", "staff", "Practical lessons for staff should flow from what the report found."]
      ],
      "One report serves several audiences, so it has to be clear, accurate and organised enough for each of them to find what they need."
    ),
    a3.choose(
      "not-purpose",
      "Which of these is NOT a good purpose for an incident report?",
      [
        ["a", "Keeping an accurate record of what happened and when"],
        ["b", "Identifying a person to blame so that they can be punished"],
        ["c", "Recording what the incident cost and how it affected the organisation"],
        ["d", "Recommending changes that reduce the chance of the incident happening again"]
      ],
      "b",
      "Reports should focus on what happened and how to improve systems, processes and training. If blame is the aim, staff become afraid to report problems and the organisation loses the early warnings it needs. Where there is a conduct issue, organisations deal with it through separate procedures."
    ),
    a3.write(
      "future",
      `Explain two ways a well-written report on the ${NORTHBANK.sites.riverside} phishing incident could help ${NORTHBANK.name} in the future. Link each way to a specific reader or decision.`,
      200
    )
  ]
});

/* ------------------------------------------------------------------ 4 */
const a4 = bind("week11-report-structure");
const reportStructure = activity({
  id: "week11-report-structure",
  title: "Understanding Incident Report Structure",
  summary: "Learn the common fields of an incident report and the question each one answers.",
  activityType: "Learning",
  blocks: [
    a4.p(
      "intro",
      "Reports follow a structure so that readers can find information quickly and so that nothing important is missed. Organisations use their own templates and may name sections differently, but the same content is nearly always there. In this unit, the report has eleven fields."
    ),
    a4.p("identify", "Title: a short, factual label for the incident. Date: when the incident happened, and when it was detected or reported if those are different. Target: what was attacked or affected, such as a system, account, site or service."),
    a4.p("describe", "Description: an objective account of what happened, based on evidence. Categorisation: the incident type and its severity. Severity is commonly described as Critical, Significant, Minor or Negligible."),
    a4.p("attacker", "Techniques: how the attack was carried out. Capability: an assessment of the attacker's skill, resources and organisation, based on the evidence."),
    a4.p("consequences", "Impact: the effects on people, data, services and the organisation. Costs: the financial and resource costs, separating confirmed figures from estimates."),
    a4.p("action", "Responses: what was done to contain, remove and recover, and by whom. Future management: what should change so the organisation is better prepared next time."),
    a4.sort(
      "group",
      "Group each field by the main job it does in the report.",
      [
        ["identify", "Identify the incident"],
        ["describe", "Describe and classify it"],
        ["attacker", "Analyse the attack"],
        ["measure", "Measure the consequences"],
        ["learn", "Record action and learning"]
      ],
      [
        ["f1", "Title", "identify", "The title labels the incident so it can be found and referred to."],
        ["f2", "Date", "identify", "The date places the incident in time."],
        ["f3", "Target", "identify", "The target says what was attacked or affected."],
        ["f4", "Description", "describe", "The description gives the objective account."],
        ["f5", "Categorisation", "describe", "Categorisation classifies the type and severity."],
        ["f6", "Techniques", "attacker", "Techniques explain how the attack was carried out."],
        ["f7", "Capability", "attacker", "Capability is a judgement about the attacker's ability and resources."],
        ["f8", "Impact", "measure", "Impact describes the effects of the incident."],
        ["f9", "Costs", "measure", "Costs put financial and resource figures on those effects."],
        ["f10", "Responses", "learn", "Responses record what was done."],
        ["f11", "Future management", "learn", "Future management records what will change as a result."]
      ],
      "The fields move from identifying the incident, to describing it, to analysing the attack, to measuring effects, to learning from it."
    ),
    a4.choose(
      "future",
      "A reader asks: 'What should we do so this is less likely to happen again?' Which field should answer this?",
      [
        ["a", "Description"],
        ["b", "Impact"],
        ["c", "Future management"],
        ["d", "Target"]
      ],
      "c",
      "Future management holds recommendations and planned changes. The description records what happened, impact records effects and target records what was affected."
    )
  ]
});

/* ------------------------------------------------------------------ 5 */
const a5 = bind("week11-where-evidence-belongs");
const whereEvidenceBelongs = activity({
  id: "week11-where-evidence-belongs",
  title: "Where Does the Evidence Belong?",
  summary: "Place pieces of evidence from the Northbank incident in the correct report field.",
  activityType: "Classification",
  blocks: [
    a5.p("context", INCIDENT_SUMMARY),
    a5.p(
      "intro",
      "A common weakness in reports is putting the right evidence in the wrong place. A report where costs are tucked into the description, or recommendations are mixed into the impact, is harder to use. Each field has a job, and each piece of evidence should sit where it does that job."
    ),
    a5.sort(
      "place",
      "Decide which report field each piece of Northbank evidence belongs in.",
      [
        ["description", "Description"],
        ["techniques", "Techniques"],
        ["impact", "Impact"],
        ["costs", "Costs"],
        ["responses", "Responses"],
        ["future", "Future management"]
      ],
      [
        ["e1", "A sign-in using Jordan's credentials took place at 18:42 and 12 EPR entries were opened before the session ended at 19:05", "description", "This states the sequence of events in neutral terms."],
        ["e2", "A look-alike email led to a password being typed into a fake staff login page", "techniques", "This explains how the attack was carried out."],
        ["e3", "Riverside reception access was restricted for about three hours", "impact", "This is an effect on the service."],
        ["e4", `IT support and incident lead time: ${INCIDENT.costs.itStaffHours.hours} hours at £${INCIDENT.costs.itStaffHours.rate} per hour = £${staffCost}`, "costs", "This is a confirmed financial figure with its calculation."],
        ["e5", "The mailbox forwarding rule was removed and the account was recreated with MFA", "responses", "This records actions taken."],
        ["e6", "Consider enabling MFA on all staff accounts and run refresher training on suspicious password emails", "future", "These are recommendations for change."],
        ["e7", "Patient confidentiality was affected because twelve records were viewed without a clinical need", "impact", "This describes a consequence for people and data, rather than reporting the event itself."],
        ["e8", `A potential cost of £${INCIDENT.costs.estimatedNotification.amount} if patient notification letters are later required`, "costs", "This is a cost figure, and it is labelled as potential so it is not mixed with confirmed spending."]
      ],
      "Each field has its own job. Facts about events go in the description, method in techniques, effects in impact, figures in costs, actions in responses and recommendations in future management."
    ),
    a5.choose(
      "repeat",
      "The same fact, such as the twelve viewed records, is relevant to the description, the impact and the categorisation. What is the best approach?",
      [
        ["a", "Write it in full in every section so no reader misses it"],
        ["b", "State it where it belongs in each field, in the way that field needs it, and keep wording consistent without copying whole paragraphs"],
        ["c", "Only mention it once, in the description, and leave other fields blank"],
        ["d", "Use different numbers in each section depending on how serious you want it to look"]
      ],
      "b",
      "A fact can matter to several fields. Each field uses it for its own purpose, and the facts must be consistent. Different numbers in different sections would damage trust in the whole report."
    ),
    a5.choose(
      "neutral",
      "Which wording is the best way to record Jordan's part in the incident in the description?",
      [
        ["a", "Jordan carelessly gave away their password"],
        ["b", "Jordan entered their password on a page that imitated the staff login screen"],
        ["c", "Jordan broke the rules on email safety"],
        ["d", "Jordan is responsible for the breach"]
      ],
      "b",
      "The description should state what happened, not judge the person. The other options include opinion or blame that the evidence does not establish."
    )
  ]
});

/* ------------------------------------------------------------------ 6 */
const a6 = bind("week11-writing-incident-title");
const writingIncidentTitle = activity({
  id: "week11-writing-incident-title",
  title: "Writing an Effective Incident Title",
  summary: "Write short, factual and specific titles that do not blame, exaggerate or guess.",
  activityType: "Learning",
  blocks: [
    a6.p(
      "intro",
      "The title is often the only part of a report that some people read. It appears in lists, dashboards and emails. An effective title is short, factual and specific. It says what happened, where and, if known, how. It does not blame a person, exaggerate the seriousness, or state something that is not yet confirmed."
    ),
    a6.p(
      "checks",
      "A quick test: could a reader who knows nothing about the incident tell from the title what kind of event it was and where it took place? Does every word in it match the evidence?"
    ),
    a6.choose(
      "northbank",
      `Facts: a stolen password was used to access ${NORTHBANK.sites.riverside} systems after a phishing email. Copying of data is not confirmed. Which title is most effective?`,
      [
        ["a", "Hacker attack on Northbank"],
        ["b", "Jordan Hale clicked a phishing link"],
        ["c", INCIDENT.title],
        ["d", "Major data breach at Riverside clinic"]
      ],
      "c",
      "Option c is specific about what happened, where and how. Option a is vague and assumes a hacker. Option b blames an individual. Option d overstates the case because copying of data is not confirmed."
    ),
    a6.sort(
      "judge",
      "Decide whether each title is effective or needs improving.",
      [
        ["good", "Effective title"],
        ["weak", "Needs improving"]
      ],
      [
        ["t1", `Ransomware encryption of the dispatch system at ${org.harbourline.name} depots`, "good", "It says what happened, to which system and where."],
        ["t2", "IT problem", "weak", "It is far too vague to tell the reader anything."],
        ["t3", `${org.westferry.name} staff member caused data leak`, "weak", "It blames a person and states a cause and an outcome that may not be confirmed."],
        ["t4", `Unauthorised access to a ${org.brookdale.name} shared drive using compromised staff credentials`, "good", "It states the type of incident, the target and the method."],
        ["t5", "Cyber attack", "weak", "Every incident in this unit is a cyber attack, so the title does not identify this one."],
        ["t6", `Disruption to ${org.calder.name} line 2 control system following malware infection`, "good", "It identifies the system, the effect and the cause."]
      ],
      "Effective titles are specific, neutral and match the evidence."
    ),
    a6.write(
      "write-title",
      `Scenario: On 3 March 2026, the website of ${org.meridian.name} could not be reached by customers for about two hours. Investigation showed that a flood of requests from many sources overwhelmed the web servers. Write a title for the incident report. Then write the date and target entries, and give a sentence explaining why your title is effective.`,
      150
    )
  ]
});

/* ------------------------------------------------------------------ 7 */
const a7 = bind("week11-objective-description");
const objectiveDescription = activity({
  id: "week11-objective-description",
  title: "Writing an Objective Incident Description",
  summary: "Separate evidence from opinion and assumption and write a factual description of the incident.",
  activityType: "Scenario",
  blocks: [
    a7.p(
      "intro",
      "The description tells the story of the incident. An objective description is based on evidence and written in neutral language. It states what is confirmed, says clearly what is not yet confirmed, and avoids opinions, blame and guesses presented as facts. It usually follows time order, and includes enough detail for a reader to follow events without needing the logs."
    ),
    a7.p("record-intro", "Use this fact file for the Northbank incident."),
    a7.p("record", `${INCIDENT_SUMMARY} ${FACT_FILE}`),
    a7.sort(
      "sentences",
      "Decide whether each sentence is suitable for an objective description.",
      [
        ["objective", "Objective and evidence-based"],
        ["assume", "Assumption presented as fact"],
        ["opinion", "Opinion or blame"]
      ],
      [
        ["s1", "Authentication logs show a sign-in to Jordan's account at 18:42 from an address outside the United Kingdom.", "objective", "It reports what the logs show and nothing more."],
        ["s2", "The attacker must have copied all twelve records they viewed.", "assume", "Viewing is confirmed, copying is not. This turns a possibility into a fact."],
        ["s3", "Jordan was careless and should have known better.", "opinion", "This is a judgement about a person, not a description of events."],
        ["s4", "The investigation has not yet confirmed whether any patient data was copied off the system.", "objective", "Stating what is unconfirmed is part of being objective."],
        ["s5", "The attacker is probably a criminal gang based abroad.", "assume", "A sign-in address does not show who was behind it, or where they were."],
        ["s6", "A forwarding rule was created on Jordan's mailbox and later removed by IT support.", "objective", "It is confirmed and it is neutral."],
        ["s7", "Reception was a disaster all morning.", "opinion", "It is vague and emotive. The evidence supports restricted access for about three hours."],
        ["s8", "No malware was found on Jordan's PC.", "objective", "A negative finding is still a finding and belongs in the description."]
      ],
      "Objective writing reports what the evidence shows, says plainly what is unknown, and leaves out opinion."
    ),
    a7.write(
      "draft",
      "Write the description section of the incident report for the Northbank incident in five to seven sentences. Use time order, include what is confirmed, state clearly what is not yet confirmed, and avoid blame and opinion.",
      300
    )
  ]
});

/* ------------------------------------------------------------------ 8 */
const a8 = bind("week11-understanding-categorisation");
const understandingCategorisation = activity({
  id: "week11-understanding-categorisation",
  title: "Understanding Incident Categorisation",
  summary: "Learn the difference between incident type and severity, and the factors used to judge severity.",
  activityType: "Learning",
  blocks: [
    a8.p(
      "intro",
      "Categorisation helps an organisation compare incidents and decide how much attention each one needs. There are two common ways to categorise. The incident type says what kind of event it was, such as phishing, malware, unauthorised access, denial of service or accidental data loss. The severity says how serious it was."
    ),
    a8.p(
      "severity",
      "In this unit we use four severity categories. Critical: the effect is very serious, for example essential services stopped across the organisation, sensitive data confirmed lost or exposed on a large scale, or people harmed. Significant: an important service is disrupted or sensitive data is affected, with real consequences, but the scope is limited and the situation is under control. Minor: a small, short-lived effect on a few users or a non-essential system, with no sensitive data affected and easy recovery. Negligible: the attack was prevented or had no meaningful effect, and nothing is needed beyond a log entry."
    ),
    a8.p(
      "factors",
      "To decide severity, look at several factors together: how many systems and users were affected, how sensitive the data was, how long and how badly the service was disrupted, whether anyone was put at risk, how confident you are in the evidence, and the financial effect. No single factor tells the whole story."
    ),
    a8.note(
      "own-procedures",
      "Organisations may have their own procedures and scales. A cost that is trivial to a large national company could be serious for a small charity, so this unit does not set universal money thresholds. Always apply the scale your organisation uses and explain how you reached your judgement."
    ),
    a8.rank(
      "scale",
      "Put the four severity categories in order from least serious to most serious.",
      [
        ["negligible", "Negligible"],
        ["minor", "Minor"],
        ["significant", "Significant"],
        ["critical", "Critical"]
      ],
      "The scale rises from Negligible, where nothing meaningful happened, to Critical, where the effects are very serious."
    ),
    a8.sort(
      "type-or-severity",
      "Decide whether each term describes an incident type or a severity category.",
      [
        ["type", "Incident type (what kind)"],
        ["severity", "Severity (how serious)"]
      ],
      [
        ["x1", "Phishing", "type", "Phishing describes the kind of event."],
        ["x2", "Critical", "severity", "Critical describes seriousness."],
        ["x3", "Malware infection", "type", "This is a kind of incident."],
        ["x4", "Minor", "severity", "Minor describes seriousness."],
        ["x5", "Denial of service", "type", "This is a kind of incident."],
        ["x6", "Significant", "severity", "Significant describes seriousness."],
        ["x7", "Unauthorised access", "type", "This is a kind of incident."],
        ["x8", "Negligible", "severity", "Negligible describes seriousness."]
      ],
      "Type and severity answer different questions, and a complete categorisation gives both."
    ),
    a8.choose(
      "cost-alone",
      "Why is cost alone a poor way to decide severity?",
      [
        ["a", "Cost is never relevant to severity"],
        ["b", "Cost may not be known early on, may mean different things for different organisations, and does not capture harm to people or loss of trust"],
        ["c", "Severity should always be set by the lowest cost figure"],
        ["d", "Only large organisations record costs"]
      ],
      "b",
      "Cost is one useful factor, but it is incomplete on its own. It can be unknown at first, depends on the size of the organisation and misses effects that are not financial."
    )
  ]
});

/* ------------------------------------------------------------------ 9 */
const a9 = bind("week11-categorising-incidents");
const categorisingIncidents = activity({
  id: "week11-categorising-incidents",
  title: "Categorising Incidents",
  summary: "Apply the four severity categories to clear-cut scenarios from different organisations.",
  activityType: "Classification",
  blocks: [
    a9.p(
      "intro",
      "Now apply the severity categories. Use this scale for the activity. Critical: essential services stopped across the organisation or many sites, or sensitive data confirmed lost or exposed on a large scale, or people harmed. Significant: an important service disrupted or sensitive data affected, with real consequences, but limited in scope and under control. Minor: small, short-lived effect on a few users or a non-essential system, no sensitive data affected, easy recovery. Negligible: prevented, or no meaningful effect."
    ),
    a9.sort(
      "severity",
      "Decide which severity category best fits each incident.",
      [
        ["critical", "Critical"],
        ["significant", "Significant"],
        ["minor", "Minor"],
        ["negligible", "Negligible"]
      ],
      [
        ["i1", `A phishing email sent to ${org.oakridge.name} was stopped by the mail filter and was never delivered to any inbox.`, "negligible", "The attack was prevented and had no meaningful effect."],
        ["i2", `A self-service kiosk in one ${org.meridian.name} store showed a defaced screen for 30 minutes. Nothing else was affected and no customer data was involved.`, "minor", "The effect is small and short-lived, on a non-essential system, with no sensitive data."],
        ["i3", `An attack stopped production on one line at ${org.calder.name} for six hours. Service was restored from backup and no data was lost.`, "significant", "An important service was disrupted with real consequences, but the scope was limited and it was brought under control."],
        ["i4", `Names, addresses and account numbers of thousands of ${org.westferry.name} members were confirmed to have been copied by an attacker.`, "critical", "Sensitive data was confirmed exposed on a large scale."],
        ["i5", `Ransomware halted the dispatch system at every ${org.harbourline.name} depot for two days.`, "critical", "An essential service was stopped across the organisation."],
        ["i6", `An attacker was confirmed to have accessed the notes of 20 patients held on one ${org.brookdale.name} laptop. The laptop was isolated and the situation was contained on the same day.`, "significant", "Sensitive data was affected with real consequences, but the scope was limited and under control."],
        ["i7", `Guest wifi at ${org.oakridge.name} was slow for 20 minutes because of a scan from one student device. No data was affected.`, "minor", "A small, short-lived effect on a non-essential service with no data affected."],
        ["i8", `An internet port scan against ${org.meridian.name} was blocked by the firewall and recorded in the logs only.`, "negligible", "Nothing meaningful happened beyond a log entry."]
      ],
      "Look at scope, sensitivity of data, importance of the service and the evidence together to reach the best-fit category."
    ),
    a9.choose(
      "review",
      "A first estimate rates an incident as Minor, but later evidence shows sensitive records were copied. What should happen?",
      [
        ["a", "Leave the category as it is, because the first judgement was made at the time"],
        ["b", "Review and update the category, and record in the report why it changed"],
        ["c", "Delete the original category from the record"],
        ["d", "Ask staff to say it was Minor so that reports match"]
      ],
      "b",
      "Categorisation should follow the evidence. When the picture changes, update the category and make the reason visible. Deleting or forcing the earlier judgement hides how the understanding developed."
    )
  ]
});

/* ------------------------------------------------------------------ 10 */
const a10 = bind("week11-borderline-incidents");
const borderlineIncidents = activity({
  id: "week11-borderline-incidents",
  title: "Borderline Incidents",
  summary: "Justify a category in writing when the evidence points in more than one direction.",
  activityType: "Scenario",
  blocks: [
    a10.p(
      "intro",
      "Real incidents rarely match a scale perfectly. One factor may suggest Minor while another suggests Significant. In these cases, the written justification matters more than the label. A reader should be able to see which factors you weighed, which evidence you treated as confirmed and what would change your mind. More than one answer can be reasonable if it is argued well from the evidence."
    ),
    a10.p(
      "scale",
      "Scale reminder. Critical: essential services stopped widely, sensitive data confirmed exposed on a large scale, or people harmed. Significant: an important service disrupted or sensitive data affected, with real consequences but limited and under control. Minor: small and short-lived, no sensitive data, easy recovery. Negligible: prevented or no meaningful effect. If your organisation has its own scale, apply that instead."
    ),
    a10.choose(
      "approach",
      "Two factors in an incident point to different categories. What is the best approach?",
      [
        ["a", "Always choose the lower category to avoid alarming people"],
        ["b", "Always choose the higher category to be safe, whatever the evidence"],
        ["c", "Choose the category the evidence best supports under your organisation's scale, explain which factors you weighed, state what is unconfirmed and review as facts emerge"],
        ["d", "Leave categorisation blank until the case is fully closed"]
      ],
      "c",
      "Choosing a category is a reasoned judgement. Always going low or high ignores the evidence, and leaving the field blank leaves decision makers without guidance."
    ),
    a10.p(
      "case-a",
      `Case A: the Northbank incident. ${FACT_FILE} Reception access was restricted for about three hours. Sensitive patient records were viewed, but only twelve, from one account, and the service continued using a temporary process. Confirmed costs are £${confirmedCost}; a further £${INCIDENT.costs.estimatedNotification.amount} is potential only.`
    ),
    a10.write(
      "case-a-response",
      "Choose a severity category for Case A (Critical, Significant, Minor or Negligible). Justify it by weighing at least three factors from the evidence, say what remains unconfirmed, and describe one new finding that would make you change the category.",
      250
    ),
    a10.p(
      "case-b",
      `Case B: a former locum doctor at ${org.brookdale.name} used a shared practice login that had not been disabled to view the appointment list for about 40 patients over a week. The list shows names and appointment times but no clinical details. There was no disruption to services. The login was disabled when the problem was noticed.`
    ),
    a10.p(
      "case-c",
      `Case C: the online banking login page of ${org.westferry.name} was unavailable to members for 90 minutes on a quiet Sunday morning after a denial of service attack. No data was affected and the service returned without any intervention beyond the attack ending.`
    ),
    a10.write(
      "case-bc-response",
      "Choose Case B or Case C. State which severity category you think fits best, and justify it in writing by explaining which factors point towards a higher category, which point towards a lower one and how you weighed them. You may note that a different category could be argued, but you must make a decision and explain it.",
      250
    )
  ]
});

/* ------------------------------------------------------------------ 11 */
const a11 = bind("week11-attacker-techniques");
const attackerTechniques = activity({
  id: "week11-attacker-techniques",
  title: "Identifying Attacker Techniques",
  summary: "Identify the techniques used in an incident and distinguish them from weaknesses and outcomes.",
  activityType: "Learning",
  blocks: [
    a11.p("context", INCIDENT_SUMMARY),
    a11.p(
      "intro",
      "When we analyse an attacker, four separate questions are useful. Who might they be (the attacker type)? Why did they do it (the motivation)? How did they do it (the techniques)? How able are they (the capability)? This activity focuses on techniques. A technique is a method an attacker uses to reach their goal, such as phishing, guessing or reusing passwords, installing malware, exploiting unpatched software, flooding a service with traffic, or using a valid account without permission."
    ),
    a11.p(
      "caution",
      "Techniques must be backed by evidence. In the Northbank incident, no malware was found on the reception PC, so malware should not be listed as a technique. A weakness in the defence, such as MFA not being enabled, helped the attack succeed, but it is not something the attacker did. An outcome, such as records being viewed, is the result of techniques, not a technique itself."
    ),
    a11.sort(
      "evidence",
      "Decide what each piece of Northbank evidence shows.",
      [
        ["phish", "Phishing and credential harvesting"],
        ["valid", "Use of valid credentials"],
        ["rule", "Mailbox forwarding rule"],
        ["not", "Not a technique: a weakness or an outcome"]
      ],
      [
        ["e1", "An email imitated a Northbank IT password reset but came from a different domain", "phish", "A deceptive message sent to trick someone is phishing."],
        ["e2", "A fake staff login page captured the password Jordan typed", "phish", "Capturing credentials through a fake page is credential harvesting."],
        ["e3", "A sign-in to Jordan's account at 18:42 used the captured password from outside the United Kingdom", "valid", "The attacker used a genuine credential without permission."],
        ["e4", "A rule was created to send copies of new inbox messages to an external address", "rule", "A forwarding rule can give ongoing access to information. It is a deliberate action by the attacker."],
        ["e5", "MFA was not enabled on reception accounts", "not", "This is a weakness in Northbank's defences, not something the attacker did."],
        ["e6", "Twelve patient records were viewed", "not", "This is an outcome and part of the impact."]
      ],
      "Techniques are actions by the attacker. Weaknesses and outcomes belong elsewhere in the report."
    ),
    a11.choose(
      "best",
      "Which entry is written best for the techniques field of the Northbank report?",
      [
        ["a", "Hacking"],
        ["b", "The attacker used phishing to harvest a password, then used the valid credentials to sign in, then created a mailbox forwarding rule"],
        ["c", "Northbank had weak security so the attacker got in easily"],
        ["d", "The attacker installed malware and took over the PC"]
      ],
      "b",
      "Option b names each technique in sequence and is supported by the evidence. Option a is vague, option c is a judgement about weaknesses and option d contradicts the finding that no malware was found."
    ),
    a11.write(
      "chain",
      "In your own words, describe the sequence of techniques used in the Northbank incident. For each technique, point to the piece of evidence that supports it, and say one thing the evidence does not show.",
      250
    )
  ]
});

/* ------------------------------------------------------------------ 12 */
const a12 = bind("week11-attacker-capability");
const attackerCapability = activity({
  id: "week11-attacker-capability",
  title: "Assessing Attacker Capability",
  summary: "Judge attacker capability from the evidence and recognise the limits of that judgement.",
  activityType: "Scenario",
  blocks: [
    a12.p("context", INCIDENT_SUMMARY),
    a12.p(
      "intro",
      "Capability means how able the attacker is to carry out attacks of this kind. It includes their technical skill, their tools and resources, how well they plan and how organised they are. Capability is a judgement, not a fact, so a report should say what evidence supports it. A simple scale of low, moderate or high is often used, though organisations may use different wording."
    ),
    a12.p(
      "indicators",
      "Signs of lower capability include relying on common, ready-made methods, simple or short attacks and no attempt to avoid detection. Signs of higher capability include careful preparation, custom tools, attempts to hide activity, ways of keeping access over time and attacks across several systems. Be careful: a simple technique does not prove a low capability, because skilled attackers often use simple methods when those methods work."
    ),
    a12.sort(
      "indicators-sort",
      "Decide what each piece of Northbank evidence suggests about the attacker's capability.",
      [
        ["lower", "Suggests lower capability"],
        ["higher", "Suggests higher capability"],
        ["neither", "Does not show attacker capability (reflects Northbank's weakness)"]
      ],
      [
        ["c1", "The attack used only credentials. No malware or special tools were found.", "lower", "Reliance on common methods and no custom tools suggest limited resources."],
        ["c2", "A forwarding rule was created to keep receiving copies of new messages", "higher", "It shows some planning to keep access beyond the initial session."],
        ["c3", "The session lasted about 20 minutes and no other account or service was reached", "lower", "The attacker's activity was narrow. This could also mean they were interrupted, so it is not conclusive."],
        ["c4", "The stolen password was used within hours of being captured", "higher", "Acting quickly suggests some organisation and a ready process."],
        ["c5", "MFA was not enabled on reception accounts", "neither", "This describes a gap in Northbank's defences, not what the attacker can do."],
        ["c6", "Reception staff had not been shown how to spot look-alike domains", "neither", "This is a gap in awareness at Northbank, not evidence about the attacker."]
      ],
      "Capability must be judged from what the attacker did and used, not from what the target failed to have in place."
    ),
    a12.choose(
      "overall",
      "Which overall assessment of the attacker's capability is best supported by the Northbank evidence?",
      [
        ["a", "High: this was clearly a sophisticated state-backed operation"],
        ["b", "Low to moderate: common phishing and valid credentials were used, with some planning shown by the forwarding rule, but there is no evidence of advanced tools or wide activity"],
        ["c", "None: the attack was unsuccessful"],
        ["d", "Cannot be commented on, because the attacker has not been identified"]
      ],
      "b",
      "Option b links its judgement to evidence on both sides. Option a claims much more than the evidence shows. Option c is wrong because the attack succeeded in viewing records. Option d is unhelpful, as capability can be assessed from the evidence even when the attacker is unknown."
    ),
    a12.write(
      "judge",
      "Write a capability assessment for the incident report. State your judgement (for example low, moderate or high), give at least two pieces of evidence that support it, and explain one limit on how confident you can be.",
      250
    )
  ]
});

/* ------------------------------------------------------------------ 13 */
const a13 = bind("week11-technique-motivation-capability");
const techniqueMotivationCapability = activity({
  id: "week11-technique-motivation-capability",
  title: "Technique, Motivation or Capability?",
  summary: "Classify statements about attackers and correct common misconceptions that blur the categories.",
  activityType: "Classification",
  blocks: [
    a13.p(
      "intro",
      "Reports often blur four ideas that need to be kept separate. The attacker type is who they are, for example an organised criminal group, an insider or a lone opportunist. The motivation is why they acted, such as financial gain, disruption, ideology or revenge. The technique is how they acted. The capability is how able and well resourced they are."
    ),
    a13.sort(
      "classify",
      "Decide which of the four ideas each statement describes.",
      [
        ["technique", "Technique"],
        ["motivation", "Motivation"],
        ["capability", "Capability"],
        ["type", "Attacker type"]
      ],
      [
        ["s1", "Sent a look-alike password reset email to staff", "technique", "This is a method used in the attack."],
        ["s2", "Wanted to sell patient details to buyers", "motivation", "This explains why, not how."],
        ["s3", "Has well-developed tools, time to prepare and works as a team", "capability", "This describes ability and resources."],
        ["s4", "An organised criminal group", "type", "This says who the attacker is."],
        ["s5", `Disagreed with a ${org.oakridge.name} policy and wanted to embarrass the college publicly`, "motivation", "This is a reason for acting."],
        ["s6", `Used a flood of requests from thousands of devices against ${org.meridian.name}'s website`, "technique", "This is a method of attack."],
        ["s7", "Knew how to hide activity from logs and kept access for months", "capability", "This shows skill and persistence."],
        ["s8", "A current employee with legitimate access to the system", "type", "This says who the attacker is."],
        ["s9", "Hoped to be paid a ransom to restore encrypted files", "motivation", "This explains why the attack was carried out."],
        ["s10", "Guessed weak passwords repeatedly until one worked", "technique", "This is a method of attack."],
        ["s11", "Limited technical skill and relied on tools made by others", "capability", "This describes how able the attacker is."]
      ],
      "Keeping the four ideas apart makes the analysis clearer and prevents claims the evidence cannot support."
    ),
    a13.choose(
      "m1",
      "A student writes: 'The attacker used phishing, so their motivation was financial.' What is wrong with this reasoning?",
      [
        ["a", "Nothing: phishing is always used for money"],
        ["b", "A technique does not tell you the motivation. Phishing can serve financial, political, espionage or other aims, so motivation needs its own evidence"],
        ["c", "Phishing is a motivation, not a technique"],
        ["d", "Motivation should never be mentioned in a report"]
      ],
      "b",
      "The same technique can serve many motivations. Motivation can be discussed as possible or likely, but it should be supported by separate evidence and not inferred from method alone."
    ),
    a13.choose(
      "m2",
      "A student writes: 'It was only a basic phishing attack, so the attacker had little capability and the risk was low.' What is the best correction?",
      [
        ["a", "Basic techniques always mean a skilled attacker"],
        ["b", "A simple technique can be chosen because it works. Capability should be judged from all the evidence, such as planning, speed and persistence, and the impact has to be judged separately"],
        ["c", "Phishing is too complex to assess"],
        ["d", "Risk depends only on the attacker's capability"]
      ],
      "b",
      "Skilled attackers often use simple techniques because they are cheap and effective. Capability and impact are different questions."
    ),
    a13.choose(
      "m3",
      "A student writes: 'The attacker used a valid password, so they must be an insider.' What is the best response?",
      [
        ["a", "Correct: only insiders have valid passwords"],
        ["b", "A valid password can be stolen, as in the Northbank incident, so using one does not show the attacker's type. That needs separate evidence"],
        ["c", "Insiders never use passwords"],
        ["d", "Type should never be considered"]
      ],
      "b",
      "In the Northbank incident, the valid credentials were captured by phishing from an external party. Using a valid account is a technique and does not identify who the attacker is."
    ),
    a13.write(
      "northbank",
      `For the Northbank incident, explain the difference between technique, motivation and capability. State one technique and one capability judgement you can support from the evidence. Then explain why you should be careful about stating a motivation as fact when the attacker has not been identified.`,
      300
    )
  ]
});

/* ------------------------------------------------------------------ 14 */
const a14 = bind("week11-session1-knowledge-check");
const knowledgeCheck = activity({
  id: "week11-session1-knowledge-check",
  title: "Session Knowledge Check",
  summary: "Check understanding of report purpose, structure, categorisation and attacker analysis.",
  activityType: "Retrieval",
  blocks: [
    a14.p(
      "intro",
      `Use what you have learned this session. The questions refer to ${NORTHBANK.name} and to other organisations. Where a question asks you to write, support your answer with evidence.`
    ),
    a14.choose(
      "purpose",
      "Which is the best description of the main purpose of an incident report?",
      [
        ["a", "To prove that the IT team did not make any mistakes"],
        ["b", "To record what happened, how serious it was, what it cost and what was done, so the organisation can learn and improve"],
        ["c", "To identify who should be disciplined"],
        ["d", "To replace the live response notes"]
      ],
      "b",
      "A report supports record keeping, learning and improvement. It is not designed to defend or blame, and it complements the live notes."
    ),
    a14.choose(
      "field",
      `Which field should contain the entry 'IT support and incident lead time: ${INCIDENT.costs.itStaffHours.hours} hours at £${INCIDENT.costs.itStaffHours.rate} per hour = £${staffCost}'?`,
      [
        ["a", "Impact"],
        ["b", "Costs"],
        ["c", "Responses"],
        ["d", "Capability"]
      ],
      "b",
      "This is a figure with a calculation, so it belongs under costs. Impact describes effects more broadly and responses describe actions."
    ),
    a14.choose(
      "title",
      `Which is the most effective title for an incident in which ransomware stopped the dispatch system at all depots of ${org.harbourline.name}?`,
      [
        ["a", "Cyber incident"],
        ["b", "Staff opened a bad attachment"],
        ["c", `Ransomware encryption of the dispatch system at ${org.harbourline.name} depots`],
        ["d", "The worst attack the company has ever suffered"]
      ],
      "c",
      "The title is specific, neutral and matches the evidence."
    ),
    a14.choose(
      "objective",
      "Which sentence is best suited to an objective incident description?",
      [
        ["a", "The attacker was obviously a professional hacker."],
        ["b", "Staff were careless with their passwords."],
        ["c", "Logs show a sign-in at 18:42 from outside the United Kingdom, and it has not been confirmed who carried it out."],
        ["d", "The attack was a total disaster for the clinic."]
      ],
      "c",
      "Option c states what the logs show and what is unconfirmed. The others contain assumption, blame or opinion."
    ),
    a14.choose(
      "severity",
      `Ransomware halted the dispatch system at every ${org.harbourline.name} depot for two days. Using the scale from this session, which category fits best?`,
      [
        ["a", "Negligible"],
        ["b", "Minor"],
        ["c", "Significant"],
        ["d", "Critical"]
      ],
      "d",
      "An essential service was stopped across the organisation for two days, which meets the description of Critical."
    ),
    a14.choose(
      "motivation",
      "Which of these is a statement about motivation?",
      [
        ["a", "The attacker sent a fake invoice by email"],
        ["b", "The attacker hoped to be paid to restore the data"],
        ["c", "The attacker could write their own malware"],
        ["d", "The attacker was a member of staff"]
      ],
      "b",
      "Motivation is why the attacker acted. The other options describe technique, capability and attacker type."
    ),
    a14.sort(
      "fields",
      "Place each entry in the report field where it belongs.",
      [
        ["description", "Description"],
        ["categorisation", "Categorisation"],
        ["techniques", "Techniques"],
        ["capability", "Capability"],
        ["impact", "Impact"],
        ["future", "Future management"]
      ],
      [
        ["r1", "Significant: sensitive records were viewed, but the scope was limited and the situation was under control", "categorisation", "A severity category with its reason is categorisation."],
        ["r2", "A look-alike email led to a password being entered on a fake login page", "techniques", "This explains how the attack was carried out."],
        ["r3", "Common methods were used with some planning shown by the forwarding rule, but no advanced tools were found", "capability", "This is a judgement about the attacker's ability, supported by evidence."],
        ["r4", "Riverside reception access was restricted for about three hours", "impact", "This is an effect on the service."],
        ["r5", "At 18:42 an external sign-in used Jordan's credentials and twelve EPR records were opened", "description", "This is an objective account of events."],
        ["r6", "Enable MFA on all reception accounts and run phishing awareness refreshers", "future", "These are recommendations for change."]
      ],
      "Putting evidence in the right field makes the report clear and easy to use."
    ),
    a14.write(
      "scenario",
      `Scenario: On 12 May 2026, a staff member at ${org.brookdale.name} received a phone call from someone claiming to be from IT who asked for their password. The staff member gave it. The caller then viewed the staff rota, which holds names and shift times only, for about two weeks of shifts. The account was reset within 30 minutes. No patient data was affected and there was no disruption to services. Write a short report extract that includes: a title; a severity category with a justification (you may note if another category could be argued); the technique used; and one comment on the attacker's capability or motivation, with a note on how confident you can be.`,
      350
    )
  ]
});

export const week11Session1 = [
  afterRecovery,
  respondingOrReporting,
  whyIncidentReports,
  reportStructure,
  whereEvidenceBelongs,
  writingIncidentTitle,
  objectiveDescription,
  understandingCategorisation,
  categorisingIncidents,
  borderlineIncidents,
  attackerTechniques,
  attackerCapability,
  techniqueMotivationCapability,
  knowledgeCheck
];
