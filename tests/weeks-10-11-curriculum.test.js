const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const pkg = JSON.parse(
  fs.readFileSync(path.join(root, "content/unit-3-cyber-security/package.json"), "utf8")
);

const BANNED = /\bOCR\b|\bLO[1-4]\b|section 4\.[12]|specification|awarding body|assessment criterion|\u2014/i;

test("Weeks 10 and 11 ship planned with 14 activities per session", () => {
  assert.equal(pkg.weeks.find((week) => week.id === "week-10")?.metadata?.title, "Responding to a Cyber Security Incident");
  assert.equal(pkg.weeks.find((week) => week.id === "week-11")?.metadata?.title, "Cyber Security Incident Reports");
  assert.equal(pkg.weeks.find((week) => week.id === "week-10")?.metadata?.status, "planned");
  assert.equal(pkg.weeks.find((week) => week.id === "week-11")?.metadata?.status, "planned");

  for (const sessionId of [
    "week-10-session-1",
    "week-10-session-2",
    "week-11-session-1",
    "week-11-session-2"
  ]) {
    const session = pkg.sessions.find((item) => item.id === sessionId);
    assert.ok(session, sessionId);
    assert.equal(session.metadata.status, "planned");
    assert.equal(session.relationships.activities.length, 14);
  }
});

test("Week 10 and 11 activity ids are unique and present in the package", () => {
  const week10 = pkg.activities.filter((item) => String(item.id).startsWith("week10-"));
  const week11 = pkg.activities.filter((item) => String(item.id).startsWith("week11-"));
  assert.equal(week10.length, 28);
  assert.equal(week11.length, 28);
  assert.equal(new Set(week10.map((item) => item.id)).size, 28);
  assert.equal(new Set(week11.map((item) => item.id)).size, 28);
  assert.ok(week10.some((item) => item.id === "week10-complete-incident-case"));
  assert.ok(week11.some((item) => item.id === "week11-completing-incident-report"));
});

test("new Week 10 and 11 student-facing blocks avoid awarding-body language", () => {
  const activities = pkg.activities.filter(
    (item) => String(item.id).startsWith("week10-") || String(item.id).startsWith("week11-")
  );
  for (const activity of activities) {
    for (const block of activity.blocks || []) {
      const content = JSON.stringify(block.content || {});
      assert.equal(
        BANNED.test(content),
        false,
        `${activity.id} / ${block.id} contains banned student-facing wording`
      );
    }
  }
});
