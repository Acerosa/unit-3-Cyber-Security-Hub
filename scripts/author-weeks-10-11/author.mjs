/**
 * Replace planned Week 10 (24-activity draft) with the 28-activity LO4 4.1 sequence
 * and add Week 11 incident reporting (LO4 4.2). Safe to re-run.
 *
 * Package version 0.6.0 supersedes the unpublished 0.5.0 Week 10 draft while
 * preserving Week 9 content already present in the package.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { shell, slugOf } from "./helpers.mjs";
import { week10Session1 } from "./week10-session1.mjs";
import { week10Session2 } from "./week10-session2.mjs";
import { week11Session1 } from "./week11-session1.mjs";
import { week11Session2 } from "./week11-session2.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const contentDir = join(root, "content/unit-3-cyber-security");

const PACKAGE_VERSION = "0.6.0";
const CURRICULUM_VERSION = "0.5.0";
const HUB_VERSION = "0.5.0";

const week10Activities = [...week10Session1, ...week10Session2];
const week11Activities = [...week11Session1, ...week11Session2];
const newActivities = [...week10Activities, ...week11Activities];

if (week10Session1.length !== 14 || week10Session2.length !== 14) {
  throw new Error(`Week 10 sessions must each have 14 activities (got ${week10Session1.length}, ${week10Session2.length})`);
}
if (week11Session1.length !== 14 || week11Session2.length !== 14) {
  throw new Error(`Week 11 sessions must each have 14 activities (got ${week11Session1.length}, ${week11Session2.length})`);
}

const newIds = new Set(newActivities.map((item) => item.id));
if (newIds.size !== 56) {
  throw new Error(`Expected 56 unique activity ids, got ${newIds.size}`);
}

const activities = JSON.parse(readFileSync(join(contentDir, "activities.json"), "utf8"));
const kept = activities.filter((item) => !String(item.id).startsWith("week10-") && !String(item.id).startsWith("week11-"));
const nextActivities = [...kept, ...newActivities];
writeFileSync(join(contentDir, "activities.json"), JSON.stringify(nextActivities, null, 2) + "\n");

const session10a = week10Session1.map((item) => item.id);
const session10b = week10Session2.map((item) => item.id);
const session11a = week11Session1.map((item) => item.id);
const session11b = week11Session2.map((item) => item.id);

const sessions = JSON.parse(readFileSync(join(contentDir, "sessions.json"), "utf8"));
const sessionsWithout1011 = sessions.filter(
  (session) => !String(session.id).startsWith("week-10-") && !String(session.id).startsWith("week-11-")
);

const week10Sessions = [
  {
    schema: "lp.content.session",
    schemaVersion: "0.1.0",
    id: "week-10-session-1",
    version: "0.1.0",
    metadata: {
      title: "Session 1: Incident response and containment",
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
      title: "Session 2: Recovery and response evaluation",
      kind: "session",
      sortOrder: 2,
      status: "planned"
    },
    relationships: { week: "week-10", activities: session10b }
  }
];

const week11Sessions = [
  {
    schema: "lp.content.session",
    schemaVersion: "0.1.0",
    id: "week-11-session-1",
    version: "0.1.0",
    metadata: {
      title: "Session 1: Understanding and analysing incident reports",
      kind: "session",
      sortOrder: 1,
      status: "planned"
    },
    relationships: { week: "week-11", activities: session11a }
  },
  {
    schema: "lp.content.session",
    schemaVersion: "0.1.0",
    id: "week-11-session-2",
    version: "0.1.0",
    metadata: {
      title: "Session 2: Producing and evaluating incident reports",
      kind: "session",
      sortOrder: 2,
      status: "planned"
    },
    relationships: { week: "week-11", activities: session11b }
  }
];

const sessionsNext = [...sessionsWithout1011, ...week10Sessions, ...week11Sessions];
writeFileSync(join(contentDir, "sessions.json"), JSON.stringify(sessionsNext, null, 2) + "\n");

const weeks = JSON.parse(readFileSync(join(contentDir, "weeks.json"), "utf8"));
const weeksNext = weeks.filter((week) => week.id !== "week-10" && week.id !== "week-11");
weeksNext.push(
  {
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
  },
  {
    schema: "lp.content.week",
    schemaVersion: "0.1.0",
    id: "week-11",
    version: "0.1.0",
    metadata: {
      teachingWeek: 11,
      title: "Cyber Security Incident Reports",
      status: "planned",
      professionalPractice: "LO4 / 4.2 cyber security incident reports"
    },
    relationships: {
      curriculum: "unit-3-cyber-security-curriculum",
      learningOutcomes: ["LO4"],
      assignment: "formative-practice",
      sessions: ["week-11-session-1", "week-11-session-2"]
    }
  }
);
writeFileSync(join(contentDir, "weeks.json"), JSON.stringify(weeksNext, null, 2) + "\n");

const outcomes = JSON.parse(readFileSync(join(contentDir, "learning-outcomes.json"), "utf8"));
const outcomesNext = outcomes.filter((item) => item.id !== "LO4");
outcomesNext.push({
  schema: "lp.content.learning-outcome",
  schemaVersion: "0.1.0",
  id: "LO4",
  version: "0.1.0",
  metadata: {
    title: "Understand how to manage cyber security incidents",
    coverageNote:
      "Week 10 covers specification point 4.1: preparing for incidents, establishing extent, containment, eradication, impact reduction, recovery, confirming normal functioning and evidence preservation. Week 11 covers specification point 4.2: incident report purpose and structure, categorisation, attacker analysis, impact and costs, recording responses and future management recommendations."
  },
  relationships: {}
});
writeFileSync(join(contentDir, "learning-outcomes.json"), JSON.stringify(outcomesNext, null, 2) + "\n");

const curriculum = JSON.parse(readFileSync(join(contentDir, "curriculum.json"), "utf8"));
curriculum.version = CURRICULUM_VERSION;
curriculum.relationships.learningOutcomes = ["LO1", "LO3", "LO4"];
curriculum.relationships.weeks = [
  "week-1",
  "week-2",
  "week-3",
  "week-4",
  "week-5",
  "week-6",
  "week-7",
  "week-8",
  "week-9",
  "week-10",
  "week-11"
];
writeFileSync(join(contentDir, "curriculum.json"), JSON.stringify(curriculum, null, 2) + "\n");

const hub = JSON.parse(readFileSync(join(contentDir, "hub.json"), "utf8"));
hub.version = HUB_VERSION;
writeFileSync(join(contentDir, "hub.json"), JSON.stringify(hub, null, 2) + "\n");

const index = JSON.parse(readFileSync(join(contentDir, "index.json"), "utf8"));
index.version = PACKAGE_VERSION;
writeFileSync(join(contentDir, "index.json"), JSON.stringify(index, null, 2) + "\n");

const pkg = {
  schema: "lp.content.package",
  schemaVersion: "0.1.0",
  id: "unit-3-cyber-security-content",
  version: PACKAGE_VERSION,
  hub,
  curriculum,
  learningOutcomes: outcomesNext,
  assignments: JSON.parse(readFileSync(join(contentDir, "assignments.json"), "utf8")),
  weeks: weeksNext,
  sessions: sessionsNext,
  activities: nextActivities
};
writeFileSync(join(contentDir, "package.json"), JSON.stringify(pkg, null, 2) + "\n");

function clearWeekActivityDirs(weekNumber) {
  const weekDir = join(root, `week-${weekNumber}`);
  if (!existsSync(weekDir)) {
    mkdirSync(weekDir, { recursive: true });
    return;
  }
  for (const entry of readdirSync(weekDir)) {
    const full = join(weekDir, entry);
    if (entry === "index.html") continue;
    if (statSync(full).isDirectory()) rmSync(full, { recursive: true, force: true });
  }
}

function writeWeekShells(weekNumber, activitiesForWeek, weekTitle, weekDescription) {
  clearWeekActivityDirs(weekNumber);
  mkdirSync(join(root, `week-${weekNumber}`), { recursive: true });
  writeFileSync(
    join(root, `week-${weekNumber}/index.html`),
    shell({
      week: weekNumber,
      title: `Week ${weekNumber}: ${weekTitle}`,
      description: weekDescription,
      page: `week-${weekNumber}`,
      activitySlug: "",
      view: "week"
    })
  );

  const routes = [];
  for (const item of activitiesForWeek) {
    const slug = slugOf(item.id, weekNumber);
    const directory = join(root, `week-${weekNumber}`, slug);
    mkdirSync(directory, { recursive: true });
    const title = `${item.metadata.title} | Week ${weekNumber}`;
    const description = `Week ${weekNumber} activity: ${item.metadata.title}.`;
    writeFileSync(
      join(directory, "index.html"),
      shell({
        week: weekNumber,
        title,
        description,
        page: `week-${weekNumber}-${slug}`,
        activitySlug: slug,
        view: "activity"
      })
    );
    routes.push({
      route: `week-${weekNumber}/${slug}/index.html`,
      view: "activity",
      page: `week-${weekNumber}-${slug}`,
      section: `week-${weekNumber}`,
      week: weekNumber,
      activity: slug,
      activityId: "",
      title,
      description,
      heading: item.metadata.title,
      subtitle: "",
      scripts: ["js/core/backend-progress.js"],
      redirectTo: ""
    });
  }
  return routes;
}

const week10Routes = writeWeekShells(
  10,
  week10Activities,
  "Responding to a Cyber Security Incident",
  "Week 10 overview: responding to a cyber security incident, from preparation and containment through recovery and evidence preservation."
);
const week11Routes = writeWeekShells(
  11,
  week11Activities,
  "Cyber Security Incident Reports",
  "Week 11 overview: analysing evidence, categorising incidents and producing cyber security incident reports."
);

const inventoryPath = join(root, "test/fixtures/route-inventory.json");
const inventory = JSON.parse(readFileSync(inventoryPath, "utf8"));
inventory.routes = inventory.routes.filter(
  (route) => !String(route.route).startsWith("week-10/") && !String(route.route).startsWith("week-11/")
);

const week10Overview = {
  route: "week-10/index.html",
  view: "week",
  page: "week-10",
  section: "week-10",
  week: 10,
  activity: "",
  activityId: "",
  title: "Week 10: Responding to a Cyber Security Incident",
  description:
    "Week 10 overview: responding to a cyber security incident, from preparation and containment through recovery and evidence preservation.",
  heading: "Week 10: Responding to a Cyber Security Incident",
  subtitle: "",
  scripts: [],
  redirectTo: ""
};
const week11Overview = {
  route: "week-11/index.html",
  view: "week",
  page: "week-11",
  section: "week-11",
  week: 11,
  activity: "",
  activityId: "",
  title: "Week 11: Cyber Security Incident Reports",
  description:
    "Week 11 overview: analysing evidence, categorising incidents and producing cyber security incident reports.",
  heading: "Week 11: Cyber Security Incident Reports",
  subtitle: "",
  scripts: [],
  redirectTo: ""
};

const week9End = inventory.routes.findIndex((route) => route.route === "week-9/index.html");
let insertAt = inventory.routes.findIndex(
  (route, index) => index > week9End && !String(route.route).startsWith("week-9/")
);
if (insertAt === -1) insertAt = inventory.routes.length;
inventory.routes.splice(insertAt, 0, week10Overview, ...week10Routes, week11Overview, ...week11Routes);
writeFileSync(inventoryPath, JSON.stringify(inventory, null, 2) + "\n");

const typeCounts = {};
for (const item of newActivities) {
  for (const block of item.blocks) {
    if (["heading", "paragraph", "callout"].includes(block.type)) continue;
    typeCounts[block.type] = (typeCounts[block.type] || 0) + 1;
  }
}

console.log(
  JSON.stringify(
    {
      packageVersion: PACKAGE_VERSION,
      activitiesTotal: nextActivities.length,
      week10: week10Activities.length,
      week11: week11Activities.length,
      sessionCounts: {
        week10session1: session10a.length,
        week10session2: session10b.length,
        week11session1: session11a.length,
        week11session2: session11b.length
      },
      interactiveBlockTypes: typeCounts,
      routesWeek10: week10Routes.length,
      routesWeek11: week11Routes.length
    },
    null,
    2
  )
);
