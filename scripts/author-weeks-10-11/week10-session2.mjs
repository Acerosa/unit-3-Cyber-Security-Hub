/**
 * Week 10 Session 2: impact reduction, recovery, evidence, prioritising,
 * evaluating a response, the Northbank case and an unseen applied challenge.
 * Content is student-facing: British English, no exam-board references.
 */

import {
  activity,
  paragraph,
  callout,
  choice,
  classify,
  order,
  written,
  reflect,
  ANSWER_GUIDANCE
} from "./helpers.mjs";
import { NORTHBANK, INCIDENT, SECONDARY_ORGS, fullIncidentRecordText } from "./northbank-incident.mjs";

// Kept available so the case study can be checked against the canonical record.
void reflect;
void fullIncidentRecordText;

// Canonical stage text is reused as written, except that spaced dashes become colons.
const tidy = (text) => text.replace(/ [\u2013\u2014] /g, ": ");
const stages = Object.fromEntries(
  Object.entries(INCIDENT.stages).map(([key, value]) => [key, { ...value, summary: tidy(value.summary) }])
);
const calder = SECONDARY_ORGS.calder.name;
const meridian = SECONDARY_ORGS.meridian.name;
const brookdale = SECONDARY_ORGS.brookdale.name;
const harbourline = SECONDARY_ORGS.harbourline.name;
const westferry = SECONDARY_ORGS.westferry.name;
const oakridge = SECONDARY_ORGS.oakridge.name;

/* 1 ------------------------------------------------------------------ */
const A1 = "week10-session2-retrieval";
const retrieval = activity({
  id: A1,
  title: "Incident Response Retrieval",
  summary: "Recall the stages of incident response and separate containment from eradication.",
  activityType: "Retrieval",
  blocks: [
    paragraph(
      A1,
      "intro",
      "Last session you looked at how a cyber security incident is detected, reported and analysed. Before you move on to reducing impact and recovery, check what you remember. A cyber security incident response plan sets out who does what, in what order, so that people are not making it up under pressure. Pay close attention to the difference between containing an incident and removing its cause, because the two are often confused."
    ),
    order(
      A1,
      "lifecycle",
      "Put the main stages of responding to an incident into the order in which they usually begin.",
      [
        ["detect", "Detect and report the incident"],
        ["analyse", "Analyse what has happened and decide how serious it is"],
        ["contain", "Contain the incident so it cannot spread or continue"],
        ["eradicate", "Eradicate the cause, such as malware or a stolen password"],
        ["recover", "Recover and restore affected systems and services"],
        ["review", "Review what happened and improve the plan"]
      ],
      "Someone has to notice and report a problem before it can be analysed. Analysis tells the team what they are dealing with, which shapes the containment choice. Containment comes before eradication because removing a cause from a system that is still spreading usually fails. Recovery follows once the cause has gone, otherwise restored data can be harmed again. Review comes last, although notes should be kept throughout."
    ),
    classify(
      A1,
      "contain-or-eradicate",
      "Is each action mainly containment (stop it spreading or continuing) or eradication (remove the cause)?",
      [
        ["contain", "Containment"],
        ["eradicate", "Eradication"]
      ],
      [
        ["c1", "Disconnecting an infected laptop from the network", "contain", "The malware is still on the laptop, but it can no longer reach other devices. That limits the spread, so it is containment."],
        ["c2", "Deleting malware from every affected device", "eradicate", "This removes the cause itself. The malware no longer exists on those devices."],
        ["c3", "Disabling an account that an attacker is using", "contain", "The attacker loses access, but the weakness that let them in has not been fixed yet."],
        ["c4", "Patching the vulnerability that the attacker exploited", "eradicate", "Closing the weakness removes the cause of the incident, so the same route cannot be used again."],
        ["c5", "Blocking a harmful website on the web filter", "contain", "Staff cannot reach the harmful site, which stops further harm, but any damage already done is still there."]
      ],
      "Containment stops the incident getting worse. Eradication removes what caused it. An incident can be contained and still be present, which is why containment alone does not mean the incident is over."
    ),
    choice(
      A1,
      "why-not-restore",
      "A technician wants to restore files straight away, before the cause of the incident has been found. What is the main risk?",
      [
        ["a", "Restoring files always makes them unreadable"],
        ["b", "Restoring files means no log entries can be kept"],
        ["c", "The restored files could be encrypted, stolen or altered again if the cause is still present"],
        ["d", "Restoring files is only allowed after the incident report has been sent to the regulator"]
      ],
      "c",
      "The cause must be dealt with before clean data goes back, or the same problem can repeat. Option A is wrong because restored files are normally readable. Option B confuses restoring files with keeping records, and logs should be kept either way. Option D is wrong because there is no rule that reporting must come before restoring."
    )
  ]
});

/* 2 ------------------------------------------------------------------ */
const A2 = "week10-reducing-impact";
const reducingImpact = activity({
  id: A2,
  title: "Reducing the Impact",
  summary: "Separate actions that stop an incident from actions that limit the harm it causes.",
  activityType: "Classification",
  blocks: [
    paragraph(
      A2,
      "intro",
      "Containment and impact reduction are different. Containment tries to stop the incident spreading or continuing. Impact reduction limits the harm to people, services and the organisation while the incident is being handled, even if the attack itself has not been stopped yet. Consider " + meridian + ", whose online shop is being flooded with traffic in a denial of service (DoS) attack. A DoS attack overloads a service so that genuine customers cannot use it. Filtering the flood is containment. Taking orders by phone while the shop is struggling is impact reduction."
    ),
    classify(
      A2,
      "sort",
      "During the " + meridian + " attack, is each action mainly containment or impact reduction?",
      [
        ["contain", "Containment"],
        ["impact", "Impact reduction"]
      ],
      [
        ["i1", "Asking the hosting provider to block the flood of requests", "contain", "This works on the attack traffic itself, so it tries to stop the incident continuing."],
        ["i2", "Putting a notice on the home page and social media explaining the problem and how to order by phone", "impact", "The attack carries on, but customers know what to do. This limits the harm to sales and trust."],
        ["i3", "Setting a limit on how many requests one address can make", "contain", "This restricts the attacker's ability to keep overloading the shop, so it is containment."],
        ["i4", "Letting stores take click-and-collect orders by telephone", "impact", "This keeps income coming in while the website is unreliable. It does not stop the attack."],
        ["i5", "Asking customer service to send an apology and an estimated recovery time to customers with failed orders", "impact", "This reduces the damage to customer confidence. It does not change what the attacker is doing."]
      ],
      "If the action works against the attack itself, it is containment. If it protects people and services from the effects of the attack, it is impact reduction. Both may be needed at once."
    ),
    choice(
      A2,
      "check",
      "Why is it not enough for " + meridian + " to rely only on containment?",
      [
        ["a", "Containment takes time and may not work straight away, and customers are affected in the meantime"],
        ["b", "Containment is only required for malware, not for DoS attacks"],
        ["c", "Impact reduction removes the attacker's access completely"],
        ["d", "Containment always causes more disruption than the attack"]
      ],
      "a",
      "While filtering is set up and tested, customers and staff are still affected, so something has to limit that harm. Option B is wrong because containment applies to any type of incident. Option C reverses the definitions, as impact reduction does not remove the attacker. Option D is not true, because well-chosen containment normally reduces disruption."
    ),
    written(
      A2,
      "explain",
      "Explain the difference between containment and impact reduction, using " + meridian + " as your example. Say why a response team would want to do both.",
      120,
      "Point: containment limits the incident and impact reduction limits the harm. How or why: use one named action for each from the shop attack. Consequence: say what customers or staff would experience if only one was done. Link: refer to the online shop and phone or click-and-collect orders."
    )
  ]
});

/* 3 ------------------------------------------------------------------ */
const A3 = "week10-maintaining-services";
const maintainingServices = activity({
  id: A3,
  title: "Maintaining Essential Services",
  summary: "Decide which services must keep running during an incident and how to do so safely.",
  activityType: "Scenario",
  blocks: [
    paragraph(
      A3,
      "intro",
      "Some services cannot simply be switched off while an incident is handled. At " + brookdale + ", a group of GP surgeries, malware has been found on the main clinical system and it has been taken offline. IT staff are working on the problem, but patients still need care. Maintaining essential services means deciding what must continue, using a safe temporary method, and being open about the risks of that method."
    ),
    classify(
      A3,
      "essential",
      "While the clinical system is offline, which activities are essential to keep running and which can wait?",
      [
        ["keep", "Keep running (essential)"],
        ["wait", "Can be paused until recovery"]
      ],
      [
        ["s1", "Answering telephone calls from patients with urgent symptoms", "keep", "Delays could put patients at risk, so this must continue by phone and paper."],
        ["s2", "Providing repeat prescriptions for patients who would run out of vital medicine within days", "keep", "Missing a dose of vital medicine can cause harm, so this cannot wait for the system to return."],
        ["s3", "Sending the monthly patient newsletter", "wait", "A delay does not harm anyone and can be done after recovery."],
        ["s4", "Running a routine report on appointment attendance", "wait", "This helps planning, but it is not needed to look after patients today."],
        ["s5", "Checking allergy and medication alerts before treating a patient", "keep", "Treating someone without this information could cause direct harm, so a safe alternative is needed."]
      ],
      "Decide by asking what harm would follow if the activity stopped for a few hours or days. Safety and urgent patient care come first, while routine reporting and promotion can wait."
    ),
    choice(
      A3,
      "workaround",
      "The surgeries agree to use paper forms and a printed list of the day's booked patients. Which extra step best reduces the risks of this temporary method?",
      [
        ["a", "Leave the printed lists on the reception desk so everyone can reach them quickly"],
        ["b", "Store paper records securely, limit who can see them, and enter them into the system once it has been checked"],
        ["c", "Photograph the paper forms on personal phones so they are backed up"],
        ["d", "Shred each form as soon as it has been used so that nothing can be lost"]
      ],
      "b",
      "A temporary method still handles patient data, so it needs the same care as normal. Option A exposes personal data to visitors. Option C moves sensitive information onto uncontrolled personal devices. Option D destroys records that are needed to update the clinical system later."
    ),
    written(
      A3,
      "recommend",
      "Recommend how " + brookdale + " should keep urgent patient care going while the clinical system is offline. Name the temporary method you would use and one risk that comes with it.",
      120,
      "Point: name the essential service. How or why: describe the temporary method, for example phone triage with paper records. Consequence: explain one risk of the method, such as errors, missing records or data left unprotected. Link: show how you would manage that risk at the surgeries."
    )
  ]
});

/* 4 ------------------------------------------------------------------ */
const A4 = "week10-recovering-systems";
const recoveringSystems = activity({
  id: A4,
  title: "Recovering Affected Systems",
  summary: "Distinguish eradication from recovery and choose a safe route back to a working system.",
  activityType: "Scenario",
  blocks: [
    paragraph(
      A4,
      "intro",
      "Recovery means returning affected systems, data and services to a working state once the cause has been dealt with. It is not the same as eradication, which removes the cause, or containment, which stops it spreading. At " + calder + ", ransomware has encrypted files on two production servers. Ransomware is malicious software that locks files and demands payment to unlock them. The infected servers have been isolated, so the incident is contained."
    ),
    classify(
      A4,
      "sort",
      "At " + calder + ", is each action mainly eradication or recovery?",
      [
        ["eradicate", "Eradication (remove the cause)"],
        ["recover", "Recovery (return to working order)"]
      ],
      [
        ["r1", "Removing the ransomware program and the attacker's scheduled task from the servers", "eradicate", "These are parts of the cause itself, so removing them is eradication."],
        ["r2", "Rebuilding a server from a known clean image", "recover", "The server is being returned to a working state from a trusted starting point, so this is recovery."],
        ["r3", "Resetting every password the attacker may have seen", "eradicate", "Passwords the attacker holds are part of the cause. Changing them takes that access away."],
        ["r4", "Copying verified data back onto the rebuilt server", "recover", "Data is returned to the system so people can work again, which is recovery."],
        ["r5", "Closing the remote access setting the attackers used to get in", "eradicate", "Closing the weakness removes the cause, so the attackers cannot use it again."]
      ],
      "Eradication takes the problem away. Recovery puts services back. Doing recovery before eradication risks losing the restored work to the same attack."
    ),
    choice(
      A4,
      "order-check",
      "A manager says, 'The servers are isolated, so the incident is over and we can switch them back on.' What is the best reply?",
      [
        ["a", "Agreed, because isolation removes the ransomware"],
        ["b", "Agreed, because ransomware cannot spread once a server is switched off"],
        ["c", "Not yet, because isolation only stops spread. The ransomware, and the way in, still need to be removed first"],
        ["d", "Not yet, because the servers must be left isolated for six months"]
      ],
      "c",
      "Isolation is containment. It leaves the malware and the weakness in place, so reconnecting early would put the organisation back where it started. Option A treats containment as eradication. Option B is wrong because malware can still be present and active after a restart. Option D makes up a fixed waiting period that no incident needs."
    ),
    choice(
      A4,
      "clean-start",
      "Why might " + calder + " rebuild an affected server from a clean image instead of trying to clean it by hand?",
      [
        ["a", "It is always quicker than any other method"],
        ["b", "It removes the need to find out how the attackers got in"],
        ["c", "It means the backup does not have to be checked"],
        ["d", "It gives a known trustworthy starting point, because hand cleaning can miss hidden changes"]
      ],
      "d",
      "Attackers can leave hidden accounts or changed settings that are easy to miss by hand. A clean image is trusted. Option A is not reliable, as rebuilds can take a long time. Options B and C are wrong because the cause and the backup both still need to be examined."
    )
  ]
});

/* 5 ------------------------------------------------------------------ */
const A5 = "week10-are-backups-safe";
const backupsSafe = activity({
  id: A5,
  title: "Are the Backups Safe?",
  summary: "Judge whether a backup copy can be trusted using dates, location and testing evidence.",
  activityType: "Scenario",
  blocks: [
    paragraph(
      A5,
      "intro",
      "A backup is only useful if it is clean, complete and recent enough. A backup made after an attacker got in may contain the damage, and a backup stored on the same network may have been encrypted as well. At " + calder + ", the ransomware encrypted files on Wednesday at 02:00. Investigators found evidence that the attackers first entered the network the previous Friday. They also found that the attackers had been exploring the network over the weekend."
    ),
    classify(
      A5,
      "suitability",
      "Is each backup suitable to restore from, or does it need more checking first?",
      [
        ["suitable", "Good candidate to restore from"],
        ["check", "Do not use until further checked"]
      ],
      [
        ["b1", "An offline copy made on the Wednesday of the previous week, kept disconnected, with a restore test passed last month", "suitable", "It predates the attackers' first entry, it was kept away from the network, and a restore test supports that it works."],
        ["b2", "A backup on a network storage device that was connected to the servers on Wednesday and shows encrypted files", "check", "The attackers could reach it, and the ransomware has already changed it. It cannot be trusted as it is."],
        ["b3", "The nightly backup from the Monday after the attackers entered", "check", "It was taken while the attackers were already in the network, so it may carry changes, hidden tools or stolen content."],
        ["b4", "A backup with no record of when it was made or who checked it", "check", "Without a date or a test record, there is no evidence that it is clean or recent."],
        ["b5", "A cloud copy from the Thursday before the attackers entered, protected with separate login details", "suitable", "The date is before the intrusion, and separate credentials make it harder for the attackers to have altered it. It should still be tested before use."]
      ],
      "Compare each backup's date with the evidence of when the attackers first got in. Then ask whether the attackers could reach it and whether anyone has shown that it can be restored. A backup that fails either check is not safe to rely on."
    ),
    choice(
      A5,
      "tradeoff",
      "Using only the older offline copy means losing roughly a week of orders. What is the best way to deal with that?",
      [
        ["a", "Restore from a copy taken after the attackers entered, to save the week of orders"],
        ["b", "Restore the clean older copy, then rebuild the missing orders from other sources such as emails, delivery notes and the supplier system, and check them"],
        ["c", "Pay the ransom so that none of the data is lost"],
        ["d", "Leave the missing week out of the records permanently"]
      ],
      "b",
      "A clean base with recovered extra data is safer than restoring something that may carry the intrusion. Option A risks bringing the attackers' changes back. Option C does not guarantee that files are returned or that the data is safe. Option D accepts a permanent loss that could often be reduced by rebuilding from other records."
    ),
    written(
      A5,
      "justify",
      "Which backup would you test first at " + calder + ", and why? Use the dates and storage locations in the scenario as evidence.",
      120,
      "Point: name the backup. How or why: compare its date with the first entry on the Friday and say whether the attackers could reach it. Consequence: say what could happen if an infected or encrypted copy was restored. Link: refer to Calder Valley's production servers."
    )
  ]
});

/* 6 ------------------------------------------------------------------ */
const A6 = "week10-restoring-services";
const restoringServices = activity({
  id: A6,
  title: "Restoring Services",
  summary: "Put the restoration of services into a sensible order and explain the dependencies.",
  activityType: "Scenario",
  blocks: [
    paragraph(
      A6,
      "intro",
      "Restoring services is not done all at once. Some systems depend on others, and bringing something back before its dependencies are ready can fail or cause new harm. At " + calder + ", a clean backup has been chosen and the ransomware has been removed. The staff directory and authentication service checks who people are, and the production scheduling system tells the factory floor what to make."
    ),
    order(
      A6,
      "sequence",
      "Put these restoration steps into a sensible order for " + calder + ".",
      [
        ["confirm", "Confirm the cause has been removed and attacker access closed, including resetting passwords"],
        ["build", "Rebuild the server and the directory and authentication service from clean images"],
        ["restore", "Restore data from the chosen clean backup into an isolated test area"],
        ["test", "Test the restored data and applications in isolation"],
        ["reconnect", "Reconnect the production scheduling system to the main network, in stages"],
        ["watch", "Watch the restored services closely as people begin to use them again"]
      ],
      "Nothing should be restored until the cause is gone, or the work can be lost again. Authentication is rebuilt early because other systems depend on it. Data is restored and tested in isolation so that faults are found before the factory relies on them. Reconnecting in stages lets the team stop if something looks wrong, and close watching follows because a problem often shows once people start using the service."
    ),
    choice(
      A6,
      "dependency",
      "Why should the staff directory and authentication service be restored before the production scheduling system?",
      [
        ["a", "Because it is the largest system and always takes longest"],
        ["b", "Because the scheduling system, and most other systems, need it to check who is allowed in"],
        ["c", "Because it holds the factory's customer orders"],
        ["d", "Because the production floor does not need any of its systems back"]
      ],
      "b",
      "Other services check identities against it, so they cannot be used safely until it works. Option A is about size, which is not the reason. Option C is wrong because the directory holds accounts, not orders. Option D contradicts the scenario, as scheduling tells the floor what to make."
    ),
    choice(
      A6,
      "staged",
      "Why would " + calder + " reconnect the scheduling system in stages rather than all at once?",
      [
        ["a", "To make the restoration take longer so the attackers lose interest"],
        ["b", "To avoid the need for any testing"],
        ["c", "To limit the harm if a hidden fault or remaining malware appears, and to make any problem easier to trace"],
        ["d", "Because staged reconnection is required by law"]
      ],
      "c",
      "Small steps mean a fault affects fewer people and is easier to find. Option A is not a reason that helps the business. Option B is wrong because staged reconnection depends on testing. Option D is wrong because there is no such general legal requirement."
    )
  ]
});

/* 7 ------------------------------------------------------------------ */
const A7 = "week10-confirming-normal";
const confirmingNormal = activity({
  id: A7,
  title: "Confirming Normal Functioning",
  summary: "Tell the difference between restoring a service and having evidence that it works properly.",
  activityType: "Classification",
  blocks: [
    paragraph(
      A7,
      "intro",
      "Recovery steps can be finished without the service actually being normal. Restoring a system means putting it back. Confirming normal functioning means collecting evidence that it works as it should and that the incident has not returned. At " + harbourline + ", the dispatch system was restored after a malware incident. The restore job reported 'complete', but dispatchers have not yet used the system."
    ),
    classify(
      A7,
      "evidence",
      "Does each statement give good evidence that the dispatch system is working normally, or is it not enough on its own?",
      [
        ["good", "Good evidence of normal functioning"],
        ["weak", "Not enough on its own"]
      ],
      [
        ["e1", "A dispatcher books three test deliveries and each one appears correctly on the driver tablets", "good", "A real task has been carried out from start to finish by the people who use the system."],
        ["e2", "The restore job displayed the message 'complete'", "weak", "A restore job can finish while data is missing or services still fail. It says the copy ran, not that the system works."],
        ["e3", "The IT lead says, 'It should be fine now'", "weak", "This is an assumption. It needs to be backed by test results or checks."],
        ["e4", "Record counts in the restored database match the figures from before the incident", "good", "This shows that data is complete, which is part of normal functioning."],
        ["e5", "Security logs show no unusual sign-ins or new accounts since the system was rebuilt", "good", "This helps show that the incident has not returned, so the service is both working and safe."]
      ],
      "Good evidence comes from checking real tasks, real data and real logs. A completion message or someone's confidence is only a starting point. Normal functioning means the service works, the data is right and the threat has not come back."
    ),
    choice(
      A7,
      "who",
      "Who should help confirm that the dispatch system is working normally?",
      [
        ["a", "Only the attackers, who know what they changed"],
        ["b", "Only the IT team, because users cannot judge technical systems"],
        ["c", "Nobody, because the restore job already finished"],
        ["d", "IT staff and the dispatchers who use it, because each sees different problems"]
      ],
      "d",
      "IT can check logs and data, while dispatchers can tell whether the work really happens correctly. Option A is absurd as a method. Option B ignores that users spot practical faults IT will not see. Option C repeats the mistake of treating a completed restore as proof."
    ),
    written(
      A7,
      "criteria",
      "Describe three checks " + harbourline + " should carry out before it declares that dispatch is back to normal. Explain what each check proves.",
      130,
      "Choose checks that cover tasks, data and security, for example a test delivery, a record count, and a log review. For each, say what it proves and what could go wrong if it were skipped. Link each check to dispatch work at Harbourline."
    )
  ]
});

/* 8 ------------------------------------------------------------------ */
const A8 = "week10-monitoring-after-recovery";
const monitoringAfterRecovery = activity({
  id: A8,
  title: "Monitoring After Recovery",
  summary: "Decide which signs after recovery should be escalated and why monitoring continues.",
  activityType: "Scenario",
  blocks: [
    paragraph(
      A8,
      "intro",
      "A service that is back and tested is still not risk free. Attackers may return through a route that was missed, and a hidden fault may take a few days to show. Monitoring after recovery means watching the restored service more closely than usual for a set period and knowing what to do if something appears. " + meridian + " has recovered from a denial of service (DoS) attack on its online shop, which means a flood of traffic meant to overload it. The shop is open again."
    ),
    classify(
      A8,
      "signals",
      "At " + meridian + ", should each signal be escalated as a possible return of the attack, or treated as routine?",
      [
        ["escalate", "Escalate as a possible return"],
        ["routine", "Probably routine, record it"]
      ],
      [
        ["m1", "Requests from the address ranges that were blocked during the attack begin to rise again at 02:00", "escalate", "Traffic from the same sources at an unusual hour suggests that the attackers are trying again."],
        ["m2", "Traffic rises by 20 per cent at 12:30, straight after a planned lunchtime promotional email", "routine", "There is a known cause. It should still be compared with normal levels and noted."],
        ["m3", "Hundreds of failed log-ins against accounts that do not exist", "escalate", "This is not normal customer behaviour and could be a different attack using the same period of weakness."],
        ["m4", "The nightly backup job finishes on time", "routine", "This is a normal scheduled task completing as expected."],
        ["m5", "Page speeds slow over thirty minutes, with a growing queue of requests from unfamiliar browsers", "escalate", "A steady build-up from unfamiliar sources looks like a new flood starting."]
      ],
      "Compare each signal with what is normal and with what is already explained. Unexplained patterns that look like the original attack should be escalated early, because acting sooner is cheaper than recovering again."
    ),
    choice(
      A8,
      "why",
      "Why does " + meridian + " keep monitoring after the shop has been declared recovered?",
      [
        ["a", "Because recovery has not been completed until a regulator signs it off"],
        ["b", "Because problems or a return of the attackers may only appear once real customers are using the service again"],
        ["c", "Because monitoring replaces the need for containment"],
        ["d", "Because monitoring is the only action that can reduce the impact of an incident"]
      ],
      "b",
      "Real customer traffic can expose faults that testing did not, and attackers sometimes try again once a service is back. Option A is not true, since no regulator signs off recovery in this way. Option C is wrong because monitoring does not stop an attack on its own. Option D is wrong because impact reduction includes many other actions."
    ),
    written(
      A8,
      "plan",
      "Outline a simple monitoring plan for the first week after recovery at " + meridian + ". Say what you would watch, who would be told, and when monitoring could return to normal levels.",
      130,
      "Point: name what you would watch, such as traffic from blocked ranges or response times. How or why: say how you would decide that something is unusual and who gets alerted. Consequence: explain what could happen if monitoring stopped too early. Link: refer to the online shop and its busy periods."
    )
  ]
});

/* 9 ------------------------------------------------------------------ */
const A9 = "week10-preserving-evidence";
const preservingEvidence = activity({
  id: A9,
  title: "Preserving Evidence",
  summary: "Choose actions that keep evidence available for investigation and avoid those that destroy it.",
  activityType: "Classification",
  blocks: [
    paragraph(
      A9,
      "intro",
      "Evidence is information that shows what happened, such as logs, copies of messages, device images and written records. It is different from an assumption, which is what someone thinks happened without proof. Evidence can be lost quickly if staff switch off devices, delete files or tidy up. At " + westferry + ", a credit union, a manager suspects that a member of staff has been copying member details to a personal account. This kind of incident, where the risk comes from someone inside the organisation, is called an insider threat."
    ),
    classify(
      A9,
      "preserve",
      "At " + westferry + ", does each action help preserve evidence, or risk destroying it?",
      [
        ["preserve", "Helps preserve evidence"],
        ["risk", "Risks destroying evidence"]
      ],
      [
        ["p1", "Exporting and saving the file access logs and email logs for the past three months", "preserve", "Logs show who did what and when. Copying them keeps them safe from being overwritten by routine clearing."],
        ["p2", "Asking the member of staff's colleague to 'have a quick look through their files' to see what is there", "risk", "Browsing can change dates, open files and leave the investigator unsure what the suspect did and what the colleague did."],
        ["p3", "Recording the date, time and name of everyone who handles the staff member's laptop", "preserve", "A written record shows how the evidence was handled, which supports it being trusted later."],
        ["p4", "Wiping and reissuing the laptop so it can be used by someone else", "risk", "The data that might show what happened is erased and cannot be recovered."],
        ["p5", "Switching the account to read-only and securing the laptop so nobody changes it", "preserve", "The current state of the evidence is kept, and nobody can alter it by accident."]
      ],
      "Preserving evidence means keeping information as it was found, copying it safely and recording what was done. Anything that changes, deletes or overwrites it works against the investigation, even when the person means well."
    ),
    choice(
      A9,
      "assumption",
      "The manager tells the investigator, 'I know she has stolen the data, I saw her looking worried.' How should the investigator treat this?",
      [
        ["a", "As an assumption, because a worried look does not show what was done. The logs and copies need to be examined"],
        ["b", "As proof, because the manager knows the staff member best"],
        ["c", "As evidence that the data was copied, because the manager is senior"],
        ["d", "As a reason to delete the staff member's account immediately"]
      ],
      "a",
      "A worried look can have many causes and it shows nothing about data. Evidence has to show what actually happened. Option B and C mistake the seniority or familiarity of the speaker for proof. Option D is wrong because deleting the account could destroy the very evidence needed."
    ),
    written(
      A9,
      "why",
      "Explain why " + westferry + " should preserve evidence even if it expects to deal with the case internally.",
      110,
      "Point: give one reason, such as a fair investigation or later legal or disciplinary action. How or why: say how logs and records would be used. Consequence: say what could go wrong if evidence were lost. Link: refer to the suspected copying of member details."
    )
  ]
});

/* 10 ----------------------------------------------------------------- */
const A10 = "week10-evidence-integrity";
const evidenceIntegrity = activity({
  id: A10,
  title: "Protecting the Integrity of Evidence",
  summary: "Handle evidence in a way that shows it has not been changed since it was collected.",
  activityType: "Learning",
  blocks: [
    paragraph(
      A10,
      "intro",
      "Collecting evidence is not enough. Its integrity must also be protected, which means being able to show that it has not been changed since it was collected. Investigators often work on a copy, not the original, and record who has held the evidence in a chain of custody. A hash value is a fixed-length fingerprint calculated from data, so if even one character changes, the fingerprint changes. Back at " + westferry + ", the laptop used by the staff member under suspicion has been secured."
    ),
    order(
      A10,
      "handling",
      "Put these evidence handling steps into the order that best protects integrity.",
      [
        ["record", "Record the laptop's state, who collected it and when"],
        ["image", "Make a forensic copy of the drive and record its hash value"],
        ["store", "Store the original in a locked place and log every time it is accessed"],
        ["analyse", "Examine the copy, not the original"],
        ["verify", "Check the hash value again to show that the copy has not changed"]
      ],
      "The state of the evidence is recorded first so that its origin is clear. A copy is made before analysis, and its hash value gives a reference. The original is secured and its access logged, and the analysis uses the copy so the original stays untouched. Checking the hash at the end proves that the evidence has remained the same."
    ),
    classify(
      A10,
      "integrity",
      "Does each action protect the integrity of the evidence or damage it?",
      [
        ["protect", "Protects integrity"],
        ["damage", "Damages integrity"]
      ],
      [
        ["g1", "Keeping a written log of everyone who touches the laptop", "protect", "A chain of custody shows who had the evidence, so nobody can claim it was tampered with without a record."],
        ["g2", "Opening documents on the original laptop to see what is inside them", "damage", "Opening files can change their access times and may alter data. This weakens the original as evidence."],
        ["g3", "Working only on a verified copy of the drive", "protect", "The original stays unchanged, and any mistake affects only the copy."],
        ["g4", "Leaving the laptop unlocked on the manager's desk overnight", "damage", "Anyone could have altered it, so the evidence can no longer be trusted to be unchanged."],
        ["g5", "Comparing hash values before and after the analysis", "protect", "Matching values show the evidence did not change. Different values show that it did."]
      ],
      "Integrity depends on showing that evidence stayed unchanged and in known hands. Unrecorded access, analysis on originals and poor storage all create doubts that can make good evidence unusable."
    ),
    written(
      A10,
      "explain",
      "Explain why an investigator at " + westferry + " should examine a copy of the laptop drive instead of the original. Say what a hash value is used to show.",
      110,
      "Point: the original must not change. How or why: working on a copy means mistakes do not alter the original, and the hash value shows that nothing has changed. Consequence: say what could happen to the case if the original was altered. Link: refer to the suspected copying of member data."
    )
  ]
});

/* 11 ----------------------------------------------------------------- */
const A11 = "week10-prioritising-actions";
const prioritisingActions = activity({
  id: A11,
  title: "Prioritising Incident Response Actions",
  summary: "Rank competing response actions using safety, spread, essential services and evidence.",
  activityType: "Scenario",
  blocks: [
    paragraph(
      A11,
      "intro",
      "In a real incident, there are many things to do and not enough people to do them at once. Prioritising means choosing the order using clear reasons, such as risk to people, whether the incident is still spreading, which services are essential, and whether evidence could be lost. At " + calder + " at 07:40, ransomware is found on the production file servers. Some machines on the factory floor take their instructions from those servers."
    ),
    choice(
      A11,
      "criteria",
      "Which should usually come first when choosing what to do?",
      [
        ["a", "Whatever is easiest for IT staff to do"],
        ["b", "The action that is cheapest, whatever the risk"],
        ["c", "Protecting people from harm, then stopping the incident spreading"],
        ["d", "Writing the final report so that it is ready early"]
      ],
      "c",
      "People's safety comes before systems, and stopping spread comes before work that depends on the incident staying still. Options A and B choose by convenience and cost, which does not match the risks. Option D is useful later, but a report written early would be incomplete."
    ),
    order(
      A11,
      "priority",
      "Put these actions in a sensible priority order for " + calder + ".",
      [
        ["safety", "Check whether any factory machines driven by the affected servers could put people at risk, and make them safe"],
        ["isolate", "Isolate the infected servers and their network segment from the rest of the network"],
        ["capture", "Capture the ransom note, screenshots and logs that show what was seen"],
        ["manual", "Switch the production lines that can run to manual instructions so output continues"],
        ["eradicate", "Investigate how far it has spread and remove the malware"],
        ["restore", "Restore from a verified clean backup"]
      ],
      "Safety comes first because harm to people cannot be repaired. Isolation follows because every minute of spread adds damage. Capturing evidence comes early because it is easily lost, but it should not delay isolation. Manual running protects the business while the technical work continues. Eradication must be completed before restoration, so that the restored data is not attacked again."
    ),
    written(
      A11,
      "justify",
      "Explain why isolating the servers should come before restoring from a backup at " + calder + ". Refer to the order you chose in your answer.",
      120,
      "Point: containment comes before recovery. How or why: isolation stops spread and eradication removes the cause before clean data is put back. Consequence: say what could happen to restored data if the order were reversed. Link: refer to the production servers and the factory floor."
    )
  ]
});

/* 12 ----------------------------------------------------------------- */
const A12 = "week10-evaluating-response";
const evaluatingResponse = activity({
  id: A12,
  title: "Evaluating an Incident Response",
  summary: "Weigh the strengths and weaknesses of a completed response and recommend improvements.",
  activityType: "Scenario",
  blocks: [
    paragraph(
      A12,
      "intro",
      "Evaluating a response means judging how well it worked, using evidence, and saying what should change. A good evaluation names strengths as well as weaknesses and explains why each matters. Read this summary of a response at " + harbourline + ". At 08:00, a dispatcher reported strange pop-up messages. IT disconnected the dispatcher's PC from the network within fifteen minutes. The PC was wiped and reinstalled that morning, and the user's files were copied back from the shared drive without being scanned. Nobody recorded the times of the actions, and the PC's logs were lost when it was wiped. Deliveries continued using phone calls and paper job sheets. Senior managers were told after 24 hours. Customers with delayed deliveries were not told. Dispatch was declared normal at noon, with no further checks or monitoring."
    ),
    classify(
      A12,
      "assess",
      "Is each part of the " + harbourline + " response a strength or a weakness?",
      [
        ["strength", "Strength"],
        ["weakness", "Weakness"]
      ],
      [
        ["v1", "Disconnecting the PC from the network within fifteen minutes", "strength", "A quick disconnection limited the chance of spread, which is good containment."],
        ["v2", "Wiping the PC before the logs were copied", "weakness", "The evidence of how the PC was affected was lost, so the cause may never be known."],
        ["v3", "Using phone calls and paper sheets to keep deliveries moving", "strength", "This kept an essential service going while IT worked, so it was good impact reduction."],
        ["v4", "Copying the user's files back without scanning them", "weakness", "The files could still hold the malware, so the rebuilt PC could be infected again."],
        ["v5", "Telling senior managers after 24 hours and not telling affected customers", "weakness", "Late and missing communication meant that decisions were delayed and customers were left uninformed."],
        ["v6", "Declaring the dispatch system normal at noon without further checks", "weakness", "No evidence was collected to show the service worked and the threat had gone."]
      ],
      "A fair evaluation compares each action with what good practice would have achieved. Speed in containing the incident and keeping deliveries going were good. The loss of evidence, unscanned files, late communication and lack of confirmation all left risks open."
    ),
    choice(
      A12,
      "improve",
      "Which single change would most improve the way " + harbourline + " handles evidence in future?",
      [
        ["a", "Recording actions and copying logs before wiping or rebuilding any device"],
        ["b", "Disconnecting devices more slowly so that more time can be spent writing notes"],
        ["c", "Wiping devices sooner so that the problem is less visible to staff"],
        ["d", "Avoiding any record of incidents in case it causes concern"]
      ],
      "a",
      "Capturing logs and keeping a record before changing a device preserves what an investigation needs. Option B delays containment and increases harm. Option C destroys evidence even sooner. Option D prevents the learning that makes later responses better."
    ),
    written(
      A12,
      "evaluate",
      "Evaluate the " + harbourline + " response. Give one strength and two weaknesses, and recommend one improvement that would have made the most difference.",
      160,
      "Strength: say what was done well and the benefit. Weaknesses: say what went wrong and the risk that it created, such as lost evidence or reinfection. Improvement: give a specific change, and explain how it would have improved the outcome at Harbourline."
    )
  ]
});

/* 13 ----------------------------------------------------------------- */
const A13 = "week10-complete-incident-case";
const completeIncidentCase = activity({
  id: A13,
  title: "Managing a Complete Cyber Security Incident",
  summary: "Work through the Northbank phishing and unauthorised access incident as the facts emerge.",
  activityType: "Case study",
  blocks: [
    paragraph(
      A13,
      "intro",
      `${NORTHBANK.note} In this case you follow one incident as it develops through the day. The facts arrive in stages, as they did for the response team. Decide what is known, what is only assumed, and what should happen next at each stage. Keep your own notes, because you will need the final record. Terms used here: electronic patient record (EPR) system, multi-factor authentication (MFA), which asks for a second proof of identity as well as a password, and IT, meaning information technology. Incident reference: ${INCIDENT.id}.`
    ),
    paragraph(A13, "stage1", `Stage 1 (${stages.stage1.time}). ${stages.stage1.summary}`),
    classify(
      A13,
      "evidence-1",
      "At this point, is each statement supported by evidence, or is it an assumption or not yet known?",
      [
        ["evidence", "Supported by evidence so far"],
        ["assumption", "Assumption or not yet known"]
      ],
      [
        ["k1", "Jordan's mailbox shows messages marked as read that Jordan did not open", "evidence", "This was reported and can be checked in the mailbox. It is an observation, not a guess."],
        ["k2", "The email's sender address used a different domain from Northbank IT", "evidence", "The address is recorded in the message and can be checked."],
        ["k3", "Jordan entered their password on a page that looked like the staff login", "evidence", "This is a first-hand report from Jordan. It should still be backed by logs, but it is a stated fact, not a theory."],
        ["k4", "An attacker has copied patient data", "assumption", "Nothing shown so far says that data was copied. Acting as if it were certain would be unfounded."],
        ["k5", "Malware is installed on Jordan's PC", "assumption", "No malware alert has fired. The absence of an alert does not prove that there is none, so this must be investigated, not assumed either way."],
        ["k6", "Other Northbank staff received the same email", "assumption", "It is possible, but no one has reported it yet. It needs to be checked."]
      ],
      "At the start of an incident, a responder separates what has been seen or recorded from what is guessed. Evidence supports confident action, while assumptions need to be tested. Noting this early prevents the team from reporting or acting on things that are not yet true."
    ),
    paragraph(A13, "stage2", `Stage 2 (${stages.stage2.time}). ${stages.stage2.summary}`),
    choice(
      A13,
      "next-2",
      "What is the best-supported conclusion, and the best next priority?",
      [
        ["a", "Jordan's account was probably used by someone else. The priority is to stop that access and keep investigating whether anything was copied or changed"],
        ["b", "Patient data has definitely been stolen, so the priority is to tell every patient immediately"],
        ["c", "There is no problem, because the appointments service is working normally"],
        ["d", "Jordan acted deliberately, so the priority is disciplinary action"]
      ],
      "a",
      "A sign-in from outside the United Kingdom at 18:42, combined with Jordan's report of a fake login page, supports unauthorised use of the account. Viewing twelve records is confirmed, but copying or changing is not, so the team should contain the access and keep checking. Option B states a theft that is not proven. Option C ignores the unauthorised access because a different service is unaffected. Option D has no evidence behind it."
    ),
    paragraph(A13, "stage3", `Stage 3 (${stages.stage3.time}). ${stages.stage3.summary}`),
    classify(
      A13,
      "contain-3",
      "Is each Northbank action mainly containment or impact reduction?",
      [
        ["contain", "Containment"],
        ["impact", "Impact reduction"]
      ],
      [
        ["x1", "Disabling Jordan's account", "contain", "The unauthorised user loses the account they were using."],
        ["x2", "Revoking active sessions", "contain", "A session that is already open could continue even after a password change, so revoking it removes that route."],
        ["x3", "Blocking the phishing domain on the web filter", "contain", "Other staff are prevented from reaching the fake login page, which limits further harm."],
        ["x4", "Moving reception to a supervised shared account for urgent booking checks", "impact", "This keeps essential reception work going. It does not affect the attacker, it limits the harm to the clinic."],
        ["x5", "Telling the practice manager that some patient lookups may be slower", "impact", "This prepares the people affected so that they can plan, which reduces the disruption."]
      ],
      "The first three actions work against the unauthorised access, so they contain the incident. The last two protect Riverside's work during the response, so they reduce the impact. The shared account is a trade-off, which is why it was supervised and limited to urgent checks."
    ),
    paragraph(A13, "stage4", `Stage 4 (${stages.stage4.time}). ${stages.stage4.summary}`),
    choice(
      A13,
      "eradicate-4",
      "What does the forwarding rule show about why disabling the account was not enough on its own?",
      [
        ["a", "Nothing, because disabling an account always removes everything an attacker created"],
        ["b", "It shows the attacker had created a way to keep receiving Jordan's new emails, so the rule had to be found and removed as eradication"],
        ["c", "It proves that malware was running on Jordan's PC"],
        ["d", "It shows that the appointments service was also compromised"]
      ],
      "b",
      "The rule was created inside the mailbox and could send copies of new messages to an outside address even if the attacker lost access. Removing it is eradication, because it removes something the attacker left behind. Option A is wrong because changes can remain after an account is disabled. Option C is wrong because the investigation found no malware. Option D is wrong because the appointments service was not affected."
    ),
    paragraph(A13, "stage5", `Stage 5 (${stages.stage5.time}). ${stages.stage5.summary}`),
    paragraph(A13, "stage6", `Stage 6 (${stages.stage6.time}). ${stages.stage6.summary}`),
    written(
      A13,
      "close-6",
      "Evaluate whether Northbank was right to treat the response as ready to close. Explain how recovery differs from confirming normal functioning, identify the evidence from the later stages, and say what you would keep watching.",
      180,
      "Recovery: say what was put back, such as the new account with MFA and normal EPR access. Confirming normal: say what shows it works, such as the practice manager's check and no further unusual sign-ins. Evidence: mention the retained logs and records. Watching: name the unknowns, such as whether data was copied or other staff were targeted. Link everything to Northbank and Riverside clinic."
    ),
    callout(
      A13,
      "record",
      `Factual incident record (${INCIDENT.id}, ${INCIDENT.date}). Keep this summary. You will use the same facts again when you report on the incident. Confirmed: ${INCIDENT.confirmedFindings.join(" ")} Not yet confirmed: ${INCIDENT.suspectedOrUnknown.join(" ")} Actions taken: ${INCIDENT.responseActions.join(" ")} Active response duration: about ${INCIDENT.durationHours} hours from first report to confirmation of normal functioning.`
    )
  ]
});

/* 14 ----------------------------------------------------------------- */
const A14 = "week10-applied-knowledge-challenge";
const appliedChallenge = activity({
  id: A14,
  title: "Applied Knowledge Challenge",
  summary: "Respond to an unseen incident at a sixth form college using the full response approach.",
  activityType: "Challenge",
  blocks: [
    paragraph(
      A14,
      "intro",
      `This challenge uses a new organisation. Apply what you have learned about containment, impact reduction, eradication, recovery, evidence and confirming normal functioning. Write in full, give reasons, and use the facts you are given. Here is the scenario. ${oakridge} is a sixth form college. On Tuesday at 08:20, a teacher noticed that coursework marks for 14 students in the college's assessment system did not match the paper copies. The audit log shows that the account of a head of department was used at 22:10 on Saturday, after many failed attempts, from a device the college does not recognise. The first changed mark was recorded on Saturday at 22:25, and more were changed on Sunday and Monday. The college sends final entries to the awarding organisation on Friday. Backups: a nightly backup that is stored on the same network and kept for 14 days, and an offline weekly backup taken on Sunday at 03:00. The head of department says they were not using the system on Saturday evening and uses MFA only for email.`
    ),
    choice(
      A14,
      "restore-point",
      "Which restore point is most promising to start from, and why?",
      [
        ["a", "The offline Sunday backup, because offline copies are always clean"],
        ["b", "Tuesday's nightly backup, because it is the most recent"],
        ["c", "The nightly backup from Friday night, once it has been checked for signs of tampering, because it predates the first changed mark"],
        ["d", "No backup is needed because the marks can simply be guessed from memory"]
      ],
      "c",
      "The audit log shows that the first changed mark was at 22:25 on Saturday. The Sunday offline copy was taken after that, so it may already contain altered marks, even though it is offline. The most recent copy holds the changes as well. The Friday night copy predates the first alteration, but because it is stored on the network, it needs checking before it is trusted. Option D has no evidence base and would risk unfair results."
    ),
    written(
      A14,
      "contain-impact",
      "Explain the actions you would take in the first hours to contain the incident and the actions you would take to reduce the impact on students and staff. Keep the two separate and justify each.",
      180,
      "Containment: for example disable the account, end open sessions, reset the password, require MFA and review other accounts. Impact reduction: for example freeze marks submission, keep paper records as the reference, tell staff and prepare to inform affected students. For each, explain why, and what could happen without it, using the facts of the Friday deadline and the 14 students."
    ),
    written(
      A14,
      "recover-confirm",
      "Describe how you would recover the correct marks and how you would confirm that the system is back to normal. Explain how you would avoid losing genuine marks entered since Saturday, and what you would monitor afterwards.",
      200,
      "Recovery: choose a clean restore point and explain it with dates, then say how real marks from after that point are re-entered from paper records. Confirming normal: use evidence, such as checking marks against paper copies and the audit log, not just a message that the restore finished. Monitoring: unusual sign-ins and further mark changes. Link to the Friday entry deadline."
    ),
    written(
      A14,
      "evidence",
      "Explain how you would preserve and protect evidence in this case, and separate what the college knows from what it is still assuming.",
      180,
      "Preserve: audit logs, sign-in records, the restore copies and the device details, collected before any clean-up. Integrity: work on copies, keep a record of who handled what and when. Know versus assume: the account was used from an unknown device and marks changed are known. Who did it, how the password was obtained and whether other accounts were used are not yet known. Link to Oakridge."
    )
  ]
});

export const week10Session2 = [
  retrieval,
  reducingImpact,
  maintainingServices,
  recoveringSystems,
  backupsSafe,
  restoringServices,
  confirmingNormal,
  monitoringAfterRecovery,
  preservingEvidence,
  evidenceIntegrity,
  prioritisingActions,
  evaluatingResponse,
  completeIncidentCase,
  appliedChallenge
];

// Referenced so that unused-import tooling does not strip documented dependencies.
void ANSWER_GUIDANCE;
