import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "../App";

const ROUTES_TO_TEST = [
  "/",
  "/upcoming-conferences",
  "/recent-conferences",
  "/recent-conferences/icpai-2026",
  "/recent-conferences/icgen-2026",
  "/recent-conferences/aiforge-26",
  "/recent-conferences/icqadts-2026",
  "/recent-conferences/icaidss-26",
  "/recent-conferences/icaeset-2026",
  "/recent-conferences/icnse-26",
  "/recent-conferences/ictet-26",
  "/recent-conferences/icmess-26",
  "/recent-conferences/icasit-26",
  "/recent-conferences/icmdia-25",
  "/recent-conferences/icetsgc-25",
  "/recent-conferences/iccinet-25",
  "/recent-conferences/icamet-25",
  "/recent-conferences/iceiis-2024",
  "/recent-conferences/icaids-2024",
  "/recent-conferences/unknown-conference",
  "/recent-proceedings",
  "/recent-proceedings/icpai-2026",
  "/recent-proceedings/icgen-2026",
  "/recent-proceedings/unknown-proceeding",
  "/past-speakers",
  "/advisory-speakers",
  "/advisory-members",
  "/innovation-challenge-2026",
  "/research-funding",
  "/apply-reviewer",
  "/apply-advisory",
  "/books",
  "/books/artificial-intelligence-and-computer-vision-concepts-and-applications",
  "/books/unknown-book",
  "/careers",
  "/blog",
  "/privacy",
  "/terms",
  "/awards-recognition",
  "/awards-recognition/about",
  "/awards-recognition/categories",
  "/awards-recognition/eligibility",
  "/awards-recognition/nomination-process",
  "/awards-recognition/selection-process",
  "/awards-recognition/governance",
  "/awards-recognition/committee",
  "/awards-recognition/advisory-board",
  "/awards-recognition/awardees",
  "/awards-recognition/awardees/rec-2026-01",
  "/awards-recognition/awardees/unknown-awardee",
  "/awards-recognition/apply",
  "/awards-recognition/verify-certificate",
  "/verify-certificate",
  "/verify-certificate/ES-GIA-2027-00001",
  "/verify-certificate/test-cert-id",
  "/awards-recognition/faqs",
  "/awards-recognition/policies",
  "/awards-recognition/contact",
  "/awards-recognition/admin",
  "/iccemb-26",
  "/icmref-26",
  "/icaits-26",
  "/aiforge-26",
  "/aiforge-2026",
  "/icaids-2024",
  "/manila-nexus-2027",
  "/emn-2027",
  "/icgen-2026",
  "/icpai-2026",
  "/icpai",
  "/iccteri-2027",
  "/iccteri",
  "/icmedai-2026",
  "/icmedai",
];

beforeAll(() => {
  if (typeof window.ResizeObserver === "undefined") {
    class ResizeObserverMock {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    window.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver;
    globalThis.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver;
  }

  if (typeof window.IntersectionObserver === "undefined") {
    class IntersectionObserverMock {
      root = null;
      rootMargin = "";
      thresholds = [0];
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    }
    window.IntersectionObserver =
      IntersectionObserverMock as unknown as typeof IntersectionObserver;
    globalThis.IntersectionObserver =
      IntersectionObserverMock as unknown as typeof IntersectionObserver;
  }

  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
  HTMLCanvasElement.prototype.getContext = vi.fn(() => null);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Application route runtime smoke suite", () => {
  it(
    "renders every route without uncaught exceptions or console errors",
    () => {
      const consoleErrors: Array<{ route: string; args: unknown[] }> = [];
      const windowErrors: Array<{ route: string; message: string }> = [];

      const errorSpy = vi.spyOn(console, "error").mockImplementation((...args) => {
        consoleErrors.push({ route: window.location.pathname, args });
      });

      const onWindowError = (event: ErrorEvent) => {
        windowErrors.push({
          route: window.location.pathname,
          message: event.message || String(event.error),
        });
      };

      window.addEventListener("error", onWindowError);

      try {
        for (const route of ROUTES_TO_TEST) {
          window.history.pushState({}, "", route);
          const { container } = render(<App />);
          expect(
            container.textContent?.trim().length ?? 0,
            `Expected non-empty content on route ${route}`,
          ).toBeGreaterThan(0);
          cleanup();
        }
      } finally {
        window.removeEventListener("error", onWindowError);
        errorSpy.mockRestore();
      }

      expect(windowErrors).toEqual([]);
      expect(consoleErrors).toEqual([]);
    },
    60000,
  );

  it("renders /registration redirect page without unexpected runtime errors", () => {
    const unexpectedErrors: unknown[] = [];
    const errorSpy = vi.spyOn(console, "error").mockImplementation((...args) => {
      const text = args.map((item) => String(item)).join(" ");
      if (!text.includes("Not implemented: navigation")) {
        unexpectedErrors.push(args);
      }
    });

    try {
      window.history.pushState({}, "", "/registration");
      const { container } = render(<App />);
      expect(container.textContent).toContain("Redirecting to Official Registration Form");
      cleanup();
    } finally {
      errorSpy.mockRestore();
    }

    expect(unexpectedErrors).toEqual([]);
  });

  it("renders 404 fallback on unknown routes", () => {
    const logged: unknown[] = [];
    const errorSpy = vi.spyOn(console, "error").mockImplementation((...args) => {
      logged.push(args);
    });

    try {
      window.history.pushState({}, "", "/nonexistent-route-404");
      const { container } = render(<App />);
      expect(container.textContent).toContain("404");
      expect(logged.length).toBe(1);
      cleanup();
    } finally {
      errorSpy.mockRestore();
    }
  });
});
