import { cleanup, render, screen, within } from "@testing-library/react";
import { useEffect, useState, type ReactNode } from "react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import pkg from "../content/unit-3-cyber-security/package.json";
import { Unit3Navigation } from "./components/Unit3Navigation";
import type { ContentPackage } from "./curriculum/from-package";
import { configureBundledPackage, runtimeContentPackage } from "./curriculum/runtime-weeks";
import { ActivityPage } from "./pages/ActivityPage";
import { HomePage } from "./pages/HomePage";
import { WeekPage } from "./pages/WeekPage";
import { buildUnit3Navigation } from "./paths";

const bundled = pkg as ContentPackage;

beforeAll(() => {
  configureBundledPackage(bundled);
});

afterEach(() => {
  cleanup();
  delete window.__lpPackage;
  delete window.__lpLivePackage;
  delete window.__lpPublishedCurriculum;
});

function withWeekStatus(source: ContentPackage, updates: Record<string, string>): ContentPackage {
  const clone = structuredClone(source);
  for (const week of clone.weeks || []) {
    if (updates[week.id] && week.metadata) week.metadata.status = updates[week.id];
  }
  return clone;
}

function applyLiveCurriculum(live: ContentPackage) {
  window.__lpLivePackage = live;
  window.__lpPackage = runtimeContentPackage(live);
}

function DeferredCurriculum({
  live,
  children
}: {
  live: ContentPackage;
  children: (pkg: ContentPackage | null) => ReactNode;
}) {
  const [current, setCurrent] = useState<ContentPackage | null>(null);
  useEffect(() => {
    let cancelled = false;
    void Promise.resolve(live).then((next) => {
      if (!cancelled) setCurrent(next);
    });
    return () => {
      cancelled = true;
    };
  }, [live]);
  return <>{children(current)}</>;
}

describe("Unit 3 shared week visibility", () => {
  it("A — available week is linked in navigation, home and direct route", () => {
    const live = withWeekStatus(bundled, { "week-1": "available" });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 1" })).toBeTruthy();
    cleanup();

    render(<Unit3Navigation items={buildUnit3Navigation(".", live)} brandTitle="Unit 3" />);
    expect(within(screen.getByRole("navigation", { name: "Main navigation" })).getByRole("link", { name: "Week 1" })).toBeTruthy();
    cleanup();

    render(
      <WeekPage
        context={{ page: "week-1", section: "week-1", root: "..", view: "week", week: 1 }}
        contentReady
        adaptersReady={false}
      />
    );
    expect(screen.getByText("Examination context")).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Week not available yet" })).toBeNull();
  });

  it("B — planned week is locked in navigation, home and direct route", () => {
    const live = withWeekStatus(bundled, { "week-2": "planned" });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.queryByRole("link", { name: "Open Week 2" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Threats and Vulnerabilities" })).toBeTruthy();
    cleanup();

    render(<Unit3Navigation items={buildUnit3Navigation(".", live)} brandTitle="Unit 3" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).queryByRole("link", { name: "Week 2" })).toBeNull();
    expect(within(nav).getByText("Week 2")).toBeTruthy();
    cleanup();

    render(
      <WeekPage
        context={{ page: "week-2", section: "week-2", root: "..", view: "week", week: 2 }}
        contentReady
        adaptersReady={false}
      />
    );
    expect(screen.getByRole("heading", { name: "Week not available yet" })).toBeTruthy();
    expect(screen.queryByText("Learning this week")).toBeNull();
  });

  it("C — make available unlocks navigation after runtime reload", () => {
    const planned = withWeekStatus(bundled, { "week-3": "planned" });
    const available = withWeekStatus(bundled, { "week-3": "available" });

    const { rerender } = render(<HomePage root="." livePackage={planned} />);
    expect(screen.queryByRole("link", { name: "Open Week 3" })).toBeNull();
    rerender(<HomePage root="." livePackage={available} />);
    expect(screen.getByRole("link", { name: "Open Week 3" })).toBeTruthy();
  });

  it("D — hide from learners locks navigation, home and direct route", () => {
    const available = withWeekStatus(bundled, { "week-3": "available" });
    const planned = withWeekStatus(bundled, { "week-3": "planned" });

    const { rerender: rerenderHome } = render(<HomePage root="." livePackage={available} />);
    expect(screen.getByRole("link", { name: "Open Week 3" })).toBeTruthy();
    rerenderHome(<HomePage root="." livePackage={planned} />);
    expect(screen.queryByRole("link", { name: "Open Week 3" })).toBeNull();
    cleanup();

    const { rerender: rerenderWeek } = render(
      <WeekPage
        context={{ page: "week-3", section: "week-3", root: "..", view: "week", week: 3 }}
        contentReady
        adaptersReady={false}
      />
    );
    applyLiveCurriculum(available);
    expect(screen.getByText("Examination context")).toBeTruthy();
    applyLiveCurriculum(planned);
    rerenderWeek(
      <WeekPage
        context={{ page: "week-3", section: "week-3", root: "..", view: "week", week: 3 }}
        contentReady
        adaptersReady={false}
      />
    );
    expect(screen.getByRole("heading", { name: "Week not available yet" })).toBeTruthy();
  });

  it("E — non-sequential availability keeps weeks 1 and 3 open while week 2 is locked", () => {
    const live = withWeekStatus(bundled, {
      "week-1": "available",
      "week-2": "planned",
      "week-3": "available"
    });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 1" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Open Week 2" })).toBeNull();
    expect(screen.getByRole("link", { name: "Open Week 3" })).toBeTruthy();
    cleanup();

    render(<Unit3Navigation items={buildUnit3Navigation(".", live)} brandTitle="Unit 3" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).getByRole("link", { name: "Week 1" })).toBeTruthy();
    expect(within(nav).queryByRole("link", { name: "Week 2" })).toBeNull();
    expect(within(nav).getByRole("link", { name: "Week 3" })).toBeTruthy();
  });

  it("planned sessions keep placeholders and do not fall back to classic week HTML", () => {
    const live = structuredClone(bundled);
    for (const session of live.sessions || []) {
      if (session.relationships?.week === "week-2" && session.metadata) {
        session.metadata.status = "planned";
      }
    }
    applyLiveCurriculum(live);

    render(
      <WeekPage
        context={{ page: "week-2", section: "week-2", root: "..", view: "week", week: 2 }}
        contentReady
        adaptersReady={false}
      />
    );
    expect(screen.getAllByText("Not released yet").length).toBeGreaterThan(0);
    expect(screen.queryByText("Learning this week")).toBeNull();
    expect(screen.queryByText("Loading Unit 3 materials...")).toBeNull();
    expect(document.querySelector("[data-unit3-host]")).toBeNull();
  });

  it("blocks a direct activity route when the session is planned", () => {
    const live = structuredClone(bundled);
    const session = live.sessions?.find((item) => item.id === "week-2-session-2");
    if (!session?.metadata) throw new Error("missing week-2-session-2");
    session.metadata.status = "planned";
    applyLiveCurriculum(live);

    render(
      <ActivityPage
        context={{
          page: "week-2-session2-retrieval",
          section: "week-2",
          root: "..",
          view: "activity",
          week: 2,
          activity: "session2-retrieval"
        }}
        contentReady
        adaptersReady={false}
      />
    );
    expect(screen.getByRole("heading", { name: "Not released yet" })).toBeTruthy();
    expect(document.querySelector("[data-lp-activity]")).toBeNull();
  });

  it("F — live publication status overrides bundled fallback both ways", () => {
    const bundledAvailable = withWeekStatus(bundled, { "week-4": "available" });
    const livePlanned = withWeekStatus(bundled, { "week-4": "planned" });
    expect(runtimeContentPackage(livePlanned).weeks?.find((week) => week.id === "week-4")?.metadata?.status)
      .toBe("planned");

    render(<HomePage root="." livePackage={livePlanned} />);
    expect(screen.queryByRole("link", { name: "Open Week 4" })).toBeNull();
    cleanup();

    const bundledPlanned = withWeekStatus(bundled, { "week-4": "planned" });
    const liveAvailable = withWeekStatus(bundled, { "week-4": "available" });
    expect(runtimeContentPackage(liveAvailable).weeks?.find((week) => week.id === "week-4")?.metadata?.status)
      .toBe("available");
    render(<HomePage root="." livePackage={liveAvailable} />);
    expect(screen.getByRole("link", { name: "Open Week 4" })).toBeTruthy();
  });

  it("Week 8 remains available while Weeks 9 to 11 ship planned and stay locked in light and dark themes", () => {
    expect(bundled.weeks?.find((week) => week.id === "week-8")?.metadata?.status).toBe("available");
    expect(bundled.weeks?.find((week) => week.id === "week-9")?.metadata?.status).toBe("planned");
    expect(bundled.weeks?.find((week) => week.id === "week-10")?.metadata?.status).toBe("planned");
    expect(bundled.weeks?.find((week) => week.id === "week-11")?.metadata?.status).toBe("planned");
    expect(
      (bundled.sessions || [])
        .filter((session) =>
          session.id.startsWith("week-9-session-")
          || session.id.startsWith("week-10-session-")
          || session.id.startsWith("week-11-session-")
        )
        .every((session) => session.metadata?.status === "planned")
    ).toBe(true);

    for (const theme of ["light", "dark"] as const) {
      document.documentElement.setAttribute("data-theme", theme);
      document.documentElement.setAttribute("data-theme-preference", theme);
      applyLiveCurriculum(bundled);

      render(<HomePage root="." livePackage={bundled} />);
      expect(screen.getByRole("link", { name: "Open Week 8" })).toBeTruthy();
      expect(screen.queryByRole("link", { name: "Open Week 9" })).toBeNull();
      expect(screen.queryByRole("link", { name: "Open Week 10" })).toBeNull();
      expect(screen.queryByRole("link", { name: "Open Week 11" })).toBeNull();
      cleanup();

      render(<Unit3Navigation items={buildUnit3Navigation(".", bundled)} brandTitle="Unit 3" />);
      const nav = within(screen.getByRole("navigation", { name: "Main navigation" }));
      expect(nav.getByRole("link", { name: "Week 8" })).toBeTruthy();
      expect(nav.queryByRole("link", { name: "Week 9" })).toBeNull();
      expect(nav.queryByRole("link", { name: "Week 10" })).toBeNull();
      expect(nav.queryByRole("link", { name: "Week 11" })).toBeNull();
      cleanup();

      render(
        <WeekPage
          context={{ page: "week-9", section: "week-9", root: "..", view: "week", week: 9 }}
          contentReady
          adaptersReady={false}
        />
      );
      expect(screen.getByRole("heading", { name: /not available|not released/i })).toBeTruthy();
      cleanup();

      render(
        <ActivityPage
          context={{
            page: "week-9-data-at-rest",
            section: "week-9",
            root: "..",
            view: "activity",
            week: 9,
            activity: "data-at-rest"
          }}
          contentReady
          adaptersReady={false}
        />
      );
      expect(screen.getByRole("heading", { name: /not available yet|not released yet/i })).toBeTruthy();
      expect(document.querySelector("[data-lp-activity]")).toBeNull();
      cleanup();

      render(
        <ActivityPage
          context={{
            page: "week-10-understanding-containment",
            section: "week-10",
            root: "..",
            view: "activity",
            week: 10,
            activity: "understanding-containment"
          }}
          contentReady
          adaptersReady={false}
        />
      );
      expect(screen.getByRole("heading", { name: /not available yet|not released yet/i })).toBeTruthy();
      expect(document.querySelector("[data-lp-activity]")).toBeNull();
      cleanup();

      render(
        <ActivityPage
          context={{
            page: "week-11-completing-incident-report",
            section: "week-11",
            root: "..",
            view: "activity",
            week: 11,
            activity: "completing-incident-report"
          }}
          contentReady
          adaptersReady={false}
        />
      );
      expect(screen.getByRole("heading", { name: /not available yet|not released yet/i })).toBeTruthy();
      expect(document.querySelector("[data-lp-activity]")).toBeNull();
      cleanup();
    }

    document.documentElement.removeAttribute("data-theme");
    document.documentElement.removeAttribute("data-theme-preference");
  });

  it("admin visibility can activate Week 9 by overlaying available status", () => {
    const live = structuredClone(bundled);
    const week = live.weeks?.find((item) => item.id === "week-9");
    if (!week?.metadata) throw new Error("missing week-9");
    week.metadata.status = "available";
    for (const session of live.sessions || []) {
      if (session.id.startsWith("week-9-session-") && session.metadata) {
        session.metadata.status = "available";
      }
    }
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 9" })).toBeTruthy();
  });
});
