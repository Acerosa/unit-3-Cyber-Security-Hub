/**
 * Canonical Northbank Community Health Partnership incident record.
 * Shared by Week 10 (response) and Week 11 (reporting).
 * Facts must stay consistent across both weeks.
 */

export const NORTHBANK = {
  name: "Northbank Community Health Partnership",
  note: "Northbank Community Health Partnership is a fictional health organisation used in this unit. It holds patient records, runs clinic booking systems and has reception staff.",
  sites: {
    riverside: "Riverside clinic",
    harbour: "Harbour View clinic"
  },
  systems: {
    email: "Staff email",
    epr: "Electronic patient record (EPR) system",
    appointments: "Hosted appointments service",
    share: "Riverside shared clinical drive",
    vpn: "Remote access (VPN)",
    directory: "Staff directory and authentication service"
  },
  roles: {
    reception: "Reception staff",
    it: "IT support",
    irt: "Incident response lead",
    senior: "Senior management",
    clinical: "Clinical staff",
    dpo: "Data protection adviser"
  },
  staff: {
    reporter: {
      name: "Jordan Hale",
      role: "Receptionist at Riverside clinic"
    },
    itLead: {
      name: "Samira Khan",
      role: "IT support lead"
    },
    incidentLead: {
      name: "Priya Desai",
      role: "Incident response lead"
    },
    manager: {
      name: "Helen Marsh",
      role: "Riverside practice manager"
    }
  }
};

/**
 * Progressive incident timeline. Week 10 reveals stages gradually.
 * Week 11 provides the complete record for reporting.
 */
export const INCIDENT = {
  id: "NB-2026-0417-RIV",
  title: "Unauthorised access following a phishing email at Riverside clinic",
  date: "17 April 2026",
  target: "Northbank Community Health Partnership – Riverside clinic staff account and electronic patient record system",
  stages: {
    stage1: {
      time: "09:15",
      summary:
        "Jordan Hale, a receptionist at Riverside clinic, reports that their staff email shows messages marked as read that they did not open. Jordan also received an email the previous afternoon with the subject 'Password reset required – staff mailbox'. The sender address looked similar to Northbank IT but used a different domain. Jordan clicked the link and entered their password on a page that looked like the staff login screen. No malware alert has fired yet."
    },
    stage2: {
      time: "09:45",
      summary:
        "Samira Khan in IT support reviews authentication logs. Jordan's account signed in at 18:42 the previous evening from an internet address outside the United Kingdom. The same session opened twelve electronic patient record (EPR) entries for patients booked at Riverside that week. The hosted appointments service shows normal availability. Harbour View clinic has reported no unusual activity. It is not yet confirmed whether any records were copied or changed."
    },
    stage3: {
      time: "10:10",
      summary:
        "Priya Desai, the incident response lead, agrees containment actions with IT support: disable Jordan's account, revoke active sessions, reset the password after a clean device check, and block the phishing domain on the web filter. Riverside reception moves to a supervised shared account with a temporary password for urgent booking checks only. Helen Marsh, the practice manager, is told that some patient lookups may be slower while access is restricted."
    },
    stage4: {
      time: "11:30",
      summary:
        "Investigation finds no malware on Jordan's PC. The phishing site harvested credentials. Logs show the external session ended at 19:05. No evidence of further accounts being accessed. Two EPR entries show 'record viewed' events only. No clinical notes were edited. A forwarding rule that would have sent copies of new inbox messages to an external address had been created on Jordan's mailbox; IT support removes it. Multi-factor authentication (MFA) was not enabled on reception accounts."
    },
    stage5: {
      time: "13:20",
      summary:
        "Jordan's account is recreated with a new password and MFA. The temporary reception account is retired. EPR access for Riverside reception is restored with the normal role permissions. Staff are told to treat unexpected password emails as suspicious and to report them before clicking. Monitoring watches authentication logs for further unusual sign-ins for the rest of the day."
    },
    stage6: {
      time: "16:00",
      summary:
        "Helen Marsh confirms reception can book and look up appointments normally. Samira Khan reports no further unusual authentication events. Priya Desai records the timeline, the logs retained, who handled evidence, and that patient record changes were not identified. A full incident report will be completed in the following days."
    }
  },
  confirmedFindings: [
    "Jordan Hale entered their password on a phishing page the previous afternoon.",
    "An external sign-in used Jordan's credentials at 18:42.",
    "Twelve EPR patient records were viewed during that session.",
    "No clinical notes were edited.",
    "A malicious email forwarding rule was created and later removed.",
    "No malware was found on the Riverside reception PC.",
    "MFA was not enabled on reception accounts at the time.",
    "Harbour View clinic and the hosted appointments service were not affected."
  ],
  suspectedOrUnknown: [
    "Whether any patient data was copied off the system during the viewing session.",
    "Whether the phishing campaign targeted other Northbank staff who have not yet reported."
  ],
  responseActions: [
    "Disabled the compromised account and revoked active sessions.",
    "Blocked the phishing domain on the web filter.",
    "Removed the unauthorised mailbox forwarding rule.",
    "Reset credentials and enforced MFA on the restored reception account.",
    "Used a temporary supervised account so urgent reception work could continue.",
    "Preserved authentication logs, mailbox rule change records and the incident timeline.",
    "Confirmed normal reception and EPR use before closing the active response."
  ],
  impacts: {
    operational:
      "Riverside reception access was restricted for approximately three hours. Some patient lookups were slower. Clinics continued using the temporary process.",
    confidentiality:
      "Twelve patient records were viewed without a clinical need by an unauthorised session. Copying off-system is not confirmed.",
    integrity: "No evidence that clinical records were altered.",
    availability: "EPR and appointments remained available. Only the compromised account was disabled.",
    safety: "No direct clinical harm was identified. Delayed lookups created a short period of slower reception support."
  },
  costs: {
    itStaffHours: { hours: 14, rate: 45, label: "IT support and incident lead time" },
    temporaryCover: { amount: 180, label: "Extra reception supervision during containment" },
    specialistAdvice: { amount: 0, label: "External specialist advice (not required)" },
    systemRebuild: { amount: 0, label: "System rebuild (not required)" },
    estimatedNotification: {
      amount: 1200,
      label: "Estimated cost if patient notification letters are later required",
      status: "potential"
    }
  },
  durationHours: 7,
  severityHints: {
    systemsAffected: "One staff account and related EPR viewing session; appointments service unaffected",
    usersAffected: "One reception account; Riverside reception colleagues used a temporary process",
    dataSensitivity: "Patient records viewed; copying not confirmed",
    disruption: "About three hours of restricted reception access",
    financial: "Confirmed staff time and supervision costs; notification costs only if later required",
    safety: "No confirmed clinical harm"
  }
};

export const SECONDARY_ORGS = {
  oakridge: {
    name: "Oakridge Sixth Form College",
    sector: "education"
  },
  harbourline: {
    name: "Harbourline Logistics",
    sector: "logistics"
  },
  meridian: {
    name: "Meridian Retail Group",
    sector: "retail"
  },
  calder: {
    name: "Calder Valley Manufacturing",
    sector: "manufacturing"
  },
  westferry: {
    name: "Westferry Credit Union",
    sector: "financial services"
  },
  brookdale: {
    name: "Brookdale Primary Care Network",
    sector: "healthcare"
  }
};

/** Student-facing incident record panel text for Week 11. */
export function fullIncidentRecordText() {
  const c = INCIDENT.costs;
  const staffCost = c.itStaffHours.hours * c.itStaffHours.rate;
  return [
    `${NORTHBANK.note}`,
    "",
    `Incident reference: ${INCIDENT.id}`,
    `Date: ${INCIDENT.date}`,
    `Organisation: ${NORTHBANK.name}`,
    `Site: ${NORTHBANK.sites.riverside}`,
    "",
    "Timeline",
    `09:15 — ${INCIDENT.stages.stage1.summary}`,
    `09:45 — ${INCIDENT.stages.stage2.summary}`,
    `10:10 — ${INCIDENT.stages.stage3.summary}`,
    `11:30 — ${INCIDENT.stages.stage4.summary}`,
    `13:20 — ${INCIDENT.stages.stage5.summary}`,
    `16:00 — ${INCIDENT.stages.stage6.summary}`,
    "",
    "Confirmed findings",
    ...INCIDENT.confirmedFindings.map((item) => `• ${item}`),
    "",
    "Not yet confirmed",
    ...INCIDENT.suspectedOrUnknown.map((item) => `• ${item}`),
    "",
    "Response actions taken",
    ...INCIDENT.responseActions.map((item) => `• ${item}`),
    "",
    "Impact summary",
    `Operational: ${INCIDENT.impacts.operational}`,
    `Confidentiality: ${INCIDENT.impacts.confidentiality}`,
    `Integrity: ${INCIDENT.impacts.integrity}`,
    `Availability: ${INCIDENT.impacts.availability}`,
    `Safety: ${INCIDENT.impacts.safety}`,
    "",
    "Cost evidence",
    `• ${c.itStaffHours.label}: ${c.itStaffHours.hours} hours at £${c.itStaffHours.rate} per hour = £${staffCost}`,
    `• ${c.temporaryCover.label}: £${c.temporaryCover.amount}`,
    `• ${c.specialistAdvice.label}: £${c.specialistAdvice.amount}`,
    `• ${c.systemRebuild.label}: £${c.systemRebuild.amount}`,
    `• ${c.estimatedNotification.label}: £${c.estimatedNotification.amount} (${c.estimatedNotification.status})`,
    "",
    `Active response duration: approximately ${INCIDENT.durationHours} hours from first report to confirmation of normal functioning.`
  ].join("\n");
}
