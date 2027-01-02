import { describe, it, expect, beforeAll } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import RecentConferences from "@/pages/RecentConferences";
import UpcomingConferences from "@/pages/UpcomingConferences";

beforeAll(() => {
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
});

describe("Upcoming and Recent Conferences archiving", () => {
  it("lists ICPAI-2026 first in 2026 Archive on /recent-conferences and links to /icpai-2026", () => {
    render(
      <MemoryRouter>
        <RecentConferences />
      </MemoryRouter>,
    );

    const archiveHeading = screen.getByRole("heading", { name: "2026 Archive" });
    const archiveSection = archiveHeading.parentElement?.parentElement;
    expect(archiveSection).not.toBeNull();

    const icpaiHeading = within(archiveSection as HTMLElement).getByRole(
      "heading",
      { name: "ICPAI-2026" },
    );
    const icgenHeading = within(archiveSection as HTMLElement).getByRole(
      "heading",
      { name: "ICGEN-2026" },
    );

    expect(
      icpaiHeading.compareDocumentPosition(icgenHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    expect(
      within(archiveSection as HTMLElement).getByText("20 December 2026"),
    ).toBeInTheDocument();
    expect(
      within(archiveSection as HTMLElement).getByAltText("ICPAI-2026"),
    ).toHaveAttribute("src", "/conferences/icpai-2026-thumbnail.jpg");

    const viewLinks = within(archiveSection as HTMLElement).getAllByRole(
      "link",
      { name: /View Memories & Photos/i },
    );
    expect(viewLinks[0]).toHaveAttribute("href", "/icpai-2026");
  });

  it("removes ICPAI-2026 from /upcoming-conferences while keeping remaining upcoming conferences", () => {
    render(
      <MemoryRouter>
        <UpcomingConferences />
      </MemoryRouter>,
    );

    expect(
      screen.queryByText(/ICPAI-2026: International Conference on Physical AI/i),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/International Conference on Computing, Technology, Research, and Emerging Innovations \(ICCTERI 2027\)/i),
    ).toBeInTheDocument();
    expect(screen.getByText("21 Feb 2027")).toBeInTheDocument();
    expect(screen.getByText(/Reg Closes: 19 Feb 2027/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Eminsphere Manila Nexus 2027/i),
    ).toBeInTheDocument();
  });
});
