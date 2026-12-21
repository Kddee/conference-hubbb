import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import PastSpeakers from "@/pages/PastSpeakers";
import { icpai2026Speakers } from "@/data/icpai2026Speakers";

describe("PastSpeakers Featured Past Speakers list", () => {
  it("lists all ICPAI-2026 speakers first in All Featured Speakers before prior speakers without duplicates", () => {
    render(
      <MemoryRouter>
        <PastSpeakers />
      </MemoryRouter>,
    );

    expect(screen.getByText("Featured Past Speakers")).toBeInTheDocument();
    const sectionHeading = screen.getByRole("heading", {
      name: "All Featured Speakers",
    });
    const speakersSection = sectionHeading.closest("section");
    expect(speakersSection).not.toBeNull();

    const firstPreviousSpeaker = within(
      speakersSection as HTMLElement,
    ).getByRole("heading", { name: "Dr. Blerat Cenaj" });

    let previousSpeakerHeading: HTMLElement | null = null;
    for (const icpaiSpeaker of icpai2026Speakers) {
      const heading = within(speakersSection as HTMLElement).getByRole(
        "heading",
        { name: icpaiSpeaker.name },
      );

      expect(
        heading.compareDocumentPosition(firstPreviousSpeaker) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();

      if (previousSpeakerHeading) {
        expect(
          previousSpeakerHeading.compareDocumentPosition(heading) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
      }

      previousSpeakerHeading = heading;
    }

    expect(
      within(speakersSection as HTMLElement).getAllByRole("heading", {
        name: "Assoc. Prof. Ts. Dr. Noor Suhana Binti Sulaiman",
      }),
    ).toHaveLength(1);
  });
});
