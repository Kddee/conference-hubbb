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

    const speakerNames = within(speakersSection as HTMLElement)
      .getAllByRole("heading", { level: 3 })
      .map((el) => el.textContent?.trim());

    const expectedPrefix = icpai2026Speakers.map((s) => s.name);
    expect(speakerNames.slice(0, expectedPrefix.length)).toEqual(expectedPrefix);
    expect(speakerNames[expectedPrefix.length]).toBe("Dr. Blerat Cenaj");
    expect(
      speakerNames.filter(
        (name) => name === "Assoc. Prof. Ts. Dr. Noor Suhana Binti Sulaiman",
      ),
    ).toHaveLength(1);
  });
});
