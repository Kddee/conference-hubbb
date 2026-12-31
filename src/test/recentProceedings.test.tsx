import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import RecentProceedings from "@/pages/RecentProceedings";
import ProceedingDetail from "@/pages/ProceedingDetail";

const EXPECTED_ICPAI_VIDEO_SEQUENCE = [
  { speaker: "Rajnish Singh", videoId: "vUn0_S-IV_c" },
  { speaker: "Vivekanand Raikar", videoId: "LBCU7wz1DhQ" },
  { speaker: "Jazzer Arellano Loto", videoId: "BtuVnYpnRz4" },
  { speaker: "Assoc. Prof. Ts. Dr. Noor Suhana Binti Sulaiman", videoId: "vS4_5A4q3gg" },
  { speaker: "Assoc. Prof. Krittagan Charlie Dhoppupa", videoId: "4Yy30HDY2kQ" },
  { speaker: "Dr. (Cand) Diyan Parwatiningtyas", videoId: "Y0ewstpAjPs" },
  { speaker: "Prof. Dr. Aftab Yusuf Raj", videoId: "JBhXgMI_BX8" },
  { speaker: "Rowan Elselmy", videoId: "VsJvnCzGkdU" },
  { speaker: "Shamsa Abdullah Rashid Al Sharji, MSc", videoId: "oojYB49TUrE" },
  { speaker: "Assoc. Prof. Dr. Dr. Beyza Karadede Ünal", videoId: "i-EdAaEgwCg" },
  { speaker: "Dr. Mariam Ahmed Abu Alim", videoId: "UaWloKHtPVU" },
  { speaker: "Ajay Vutukuri", videoId: "DRU5Z18SD1Y" },
  { speaker: "Elizaveta Panfilova", videoId: "kPAinP6dS7U" },
  { speaker: "Amos Osikpemhi Onoshoze Ozemoya (PhD)", videoId: "h8BYaQJaL98" },
  { speaker: "Dr. Yoshida Gonzales Ticona", videoId: "M5ZjqIbHmU8" },
  { speaker: "Rutherford Pascal", videoId: "gZ6YIJRGlh4" },
  { speaker: "Dr. Maigari Haruna Bello", videoId: "K93lU5WXnXU" },
  { speaker: "Kishore Bandela", videoId: "SEb2IeRK584" },
  { speaker: "Mr. Umesh Motwani", videoId: "-yYrQ5hOm8w" },
  { speaker: "Praneetha Kotla", videoId: "CdaZKLitk1U" },
  { speaker: "Mr. Milan Rana", videoId: "agJoMS9VQEE" },
  { speaker: "Venkata Pruthvi Teja Pandugayala", videoId: "34cD8ismlQM" },
  { speaker: "Rahul Amte", videoId: "65_U1aEVLF0" },
  { speaker: "Abhijith Neil Abraham", videoId: "lSdzR9Q_6Hk" },
  { speaker: "Ganesh Harke", videoId: "fOMn-hciYQU" },
  { speaker: "Prof. Alesa Durgaryan", videoId: "RBRrdNHkUj4" },
];

describe("RecentProceedings and ICPAI-2026 Digital Library", () => {
  it("lists Proceeding ICPAI-2026 first under Latest Volumes on /recent-proceedings", () => {
    render(
      <MemoryRouter>
        <RecentProceedings />
      </MemoryRouter>,
    );

    expect(screen.getByText("Digital Conference Proceedings")).toBeInTheDocument();
    expect(screen.getByText("Latest Volumes")).toBeInTheDocument();

    const icpaiTitle = screen.getByRole("heading", { name: "Proceeding ICPAI-2026" });
    const icgenTitle = screen.getByRole("heading", { name: "Proceeding ICGEN-2026" });

    expect(
      icpaiTitle.compareDocumentPosition(icgenTitle) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    const icpaiLink = icpaiTitle.closest("a");
    expect(icpaiLink).toHaveAttribute("href", "/recent-proceedings/icpai-2026");
    expect(within(icpaiLink as HTMLElement).getByText("26 Videos")).toBeInTheDocument();
    expect(
      within(icpaiLink as HTMLElement).getByText("ISBN: 978-81-183524-5-7"),
    ).toBeInTheDocument();
  });

  it("renders Proceeding ICPAI-2026 without awards, with 6 Physical AI tracks, 26 ordered speaker videos, and conclusion after Prof. Alesa Durgaryan", () => {
    render(
      <MemoryRouter initialEntries={["/recent-proceedings/icpai-2026"]}>
        <Routes>
          <Route path="/recent-proceedings/:id" element={<ProceedingDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Proceeding ICPAI-2026" }),
    ).toBeInTheDocument();
    expect(screen.getByText("978-81-183524-5-7")).toBeInTheDocument();

    expect(
      screen.queryByText("Conference Honors & Leadership Awards"),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Special Honor")).not.toBeInTheDocument();

    expect(
      screen.getByText("Embodied AI & Vision-Language-Action (VLA) Architectures"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Humanoid Robotics, Dexterous Manipulation & Locomotion"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Spatial Intelligence, World Models & 3D Neural Representations"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Autonomous Vehicles, Aerial Drones & Multi-Robot Swarm Intelligence"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Edge Neuromorphic Hardware & Real-Time Sensorimotor Actuation"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Sim-to-Real Transfer, Industrial Twins & Safety Certification"),
    ).toBeInTheDocument();

    expect(screen.getByText("Participate in ICPAI-2026 Proceedings")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Conference Portal/i })).toHaveAttribute(
      "href",
      "/icpai-2026",
    );

    expect(screen.queryByText("Prof. Daisy Mae R. Bongtiwon")).not.toBeInTheDocument();

    const iframes = document.querySelectorAll("iframe");
    expect(iframes).toHaveLength(26);

    let prevSpeakerEl: HTMLElement | null = null;
    EXPECTED_ICPAI_VIDEO_SEQUENCE.forEach((entry, idx) => {
      expect(iframes[idx]).toHaveAttribute(
        "src",
        `https://www.youtube.com/embed/${entry.videoId}?rel=0`,
      );
      const speakerEl = screen.getByText(entry.speaker);
      expect(speakerEl).toBeInTheDocument();
      if (prevSpeakerEl) {
        expect(
          prevSpeakerEl.compareDocumentPosition(speakerEl) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
      }
      prevSpeakerEl = speakerEl;
    });

    expect(
      screen.queryByRole("heading", { name: "Conclusion" }),
    ).not.toBeInTheDocument();
    const conclusionPara = screen.getByText(
      /serves as an international platform for researchers, academicians, engineers, and innovators/i,
    );
    expect(conclusionPara).toBeInTheDocument();
    expect(
      (prevSpeakerEl as unknown as HTMLElement).compareDocumentPosition(conclusionPara) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      screen.getByText(/Overall, ICPAI-2026 represents an important initiative towards connecting research/i),
    ).toBeInTheDocument();
  });

  it("keeps Proceeding ICGEN-2026 format and award section intact", () => {
    render(
      <MemoryRouter initialEntries={["/recent-proceedings/icgen-2026"]}>
        <Routes>
          <Route path="/recent-proceedings/:id" element={<ProceedingDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Proceeding ICGEN-2026" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Conference Honors & Leadership Awards"),
    ).toBeInTheDocument();
    expect(screen.getByText("Participate in ICGEN-2026 Proceedings")).toBeInTheDocument();
  });
});
