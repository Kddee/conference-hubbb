import { describe, it, expect, beforeAll } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Icpai2026 from "@/pages/conferences/Icpai2026";

beforeAll(() => {
  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

describe("Icpai2026 speakers and More Info popups", () => {
  it(
    "renders speaker sections and opens More Info popups with expected content for each speaker",
    () => {
    render(
      <MemoryRouter>
        <Icpai2026 />
      </MemoryRouter>,
    );

    expect(screen.getByText("Featured Conference Speakers")).toBeInTheDocument();
    expect(screen.getByText("Keynote, Plenary & Invited Faculty")).toBeInTheDocument();

    expect(screen.queryByText("Dr. Karl Sieg")).not.toBeInTheDocument();
    expect(
      screen.queryByText("Dr. Vanessa Mothilal (DBM, MBA)"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText("Dr. Gauthier Emmanuel Vinée, MD"),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Wade Sorochan")).not.toBeInTheDocument();
    expect(screen.queryByText("Dr. Zaynab Benabdallah")).not.toBeInTheDocument();

    const beyzaHeading = screen.getByText("Assoc. Prof. Dr. Dr. Beyza Karadede Ünal");
    const rowanHeading = screen.getByText("Rowan Elselmy");
    const vincenzoHeading = screen.getByText("Dr Vincenzo De Masi");
    const milanHeading = screen.getByText("Mr. Milan Rana");
    const rutherfordHeading = screen.getByText("Rutherford Pascal");
    const jazzerHeading = screen.getByText("JAZZER ARELLANO LOTO");
    const yoshidaHeading = screen.getByText("Dr. Yoshida Gonzales Ticona");
    const rachaelHeading = screen.getByText("Amb. Chief Dr. Rachael O. Iliemena-Ifeanyi.");
    const umeshHeading = screen.getByText("Mr. Umesh Motwani");
    const venkataHeading = screen.getByText("Venkata Pruthvi Teja Pandugayala");
    const krittaganHeading = screen.getByText("Krittagan Charlie Dhoppupa");
    const anishHeading = screen.getByText("Anish Baheti");
    const sundayHeading = screen.getByText("Professor Sunday Ijuo Ukpata");
    const rahulHeading = screen.getByText("Rahul Amte");
    const kishoreHeading = screen.getByText("Kishore Bandela");
    const fouadHeading = screen.getByText("Dr. Fouad Gamal Luxor");
    const ajayHeading = screen.getByText("Ajay Vutukuri");
    const sulaimanHeading = screen.getByText("Sulaiman Kafeero");
    const chaymaHeading = screen.getByText("Chayma HOUMAMI");
    const rajnishHeading = screen.getByText("Rajnish Singh");
    expect(
      beyzaHeading.compareDocumentPosition(rowanHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      rowanHeading.compareDocumentPosition(vincenzoHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      vincenzoHeading.compareDocumentPosition(rutherfordHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      rutherfordHeading.compareDocumentPosition(jazzerHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      jazzerHeading.compareDocumentPosition(yoshidaHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      yoshidaHeading.compareDocumentPosition(milanHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      milanHeading.compareDocumentPosition(rachaelHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      rachaelHeading.compareDocumentPosition(umeshHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      venkataHeading.compareDocumentPosition(krittaganHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      rahulHeading.compareDocumentPosition(kishoreHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      kishoreHeading.compareDocumentPosition(fouadHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      krittaganHeading.compareDocumentPosition(anishHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      anishHeading.compareDocumentPosition(sundayHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      ajayHeading.compareDocumentPosition(sulaimanHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      chaymaHeading.compareDocumentPosition(rajnishHeading) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    const keynoteSection = document.getElementById("keynote-speakers");
    const plenarySection = document.getElementById("plenary-speakers");
    const invitedSection = document.getElementById("invited-speakers");
    expect(keynoteSection).not.toBeNull();
    expect(plenarySection).not.toBeNull();
    expect(invitedSection).not.toBeNull();
    expect(within(keynoteSection as HTMLElement).getByText("Shamsa Abdullah Rashid Al Sharji, MSc")).toBeInTheDocument();
    expect(within(plenarySection as HTMLElement).queryByText("Shamsa Abdullah Rashid Al Sharji, MSc")).not.toBeInTheDocument();
    expect(within(plenarySection as HTMLElement).getByText("Kishore Bandela")).toBeInTheDocument();
    expect(within(plenarySection as HTMLElement).getByText("Chayma HOUMAMI")).toBeInTheDocument();
    expect(within(plenarySection as HTMLElement).queryByText("Cadi Ayyad University")).not.toBeInTheDocument();
    expect(within(plenarySection as HTMLElement).getByText("Rajnish Singh")).toBeInTheDocument();
    expect(within(plenarySection as HTMLElement).queryByText("Praneetha Kotla")).not.toBeInTheDocument();
    expect(within(invitedSection as HTMLElement).getByText("Praneetha Kotla")).toBeInTheDocument();
    expect(within(invitedSection as HTMLElement).getByText("Anish Baheti")).toBeInTheDocument();
    expect(within(invitedSection as HTMLElement).getByText("Ajay Vutukuri")).toBeInTheDocument();

    const speakerExpectations = [
      {
        name: "Assoc. Prof. Dr. Dr. Beyza Karadede Ünal",
        snippets: [
          "Department of Orthodontics, Faculty of Dentistry, at İzmir Kâtip Çelebi University, Türkiye",
          "integrating Artificial Intelligence and digital technologies into craniofacial diagnosis",
        ],
      },
      {
        name: "Rowan Elselmy",
        snippets: [
          "architect, computational designer, researcher, and Assistant Professor at De Montfort University Dubai",
          "TEDx speaker and published researcher",
        ],
      },
      {
        name: "Dr Vincenzo De Masi",
        snippets: [
          "Guangdong University of Foreign Studies in Guangzhou, China",
          "University of Lugano, Switzerland",
          "Symbiotic Metaverse",
        ],
      },
      {
        name: "Rutherford Pascal",
        snippets: [
          "Founder & CEO of Glass Walls Leadership",
          "Genzyme/Sanofi Corporation",
        ],
      },
      {
        name: "JAZZER ARELLANO LOTO",
        snippets: [
          "Torrijos Poblacion School of Arts and Trades (TPSAT)",
          "Technical Education and Skills Development Authority (TESDA), Philippines",
          "Physical AI, and humanoid robotics",
        ],
      },
      {
        name: "Dr. Yoshida Gonzales Ticona",
        snippets: [
          "Universidad Privada del Valle / UNIVALLE",
          "emerging economies and Latin America",
        ],
      },
      {
        name: "Mr. Milan Rana",
        snippets: [
          "Python, R, Java, C, C++, Groovy, and Node.js",
          "MySQL, Redis, and Hadoop",
          "Amazon Web Services (AWS), Microsoft Azure, and VMware",
        ],
      },
      {
        name: "Amb. Chief Dr. Rachael O. Iliemena-Ifeanyi.",
        snippets: [
          "Department of Accountancy, Faculty of Management Sciences at Nnamdi Azikiwe University, Awka, Nigeria",
          "Auditing and Forensic Accounting",
          "Institute of Chartered Accountants of Nigeria (ICAN)",
        ],
      },
      {
        name: "Mr. Umesh Motwani",
        snippets: [
          "over 15 years of experience in software engineering",
          "Generative AI, Agentic AI, distributed systems",
          "IEEE member holding multiple cloud and AI certifications",
        ],
      },
      {
        name: "Dr. Mariam Ahmed Abu Alim",
        snippets: [
          "Yarmouk University, Jordan",
          "Auburn University, USA",
          "humanoid robotics, embodied intelligence",
        ],
      },
      {
        name: "Prof. Dr. Aftab Yusuf Raj",
        snippets: [
          "Sher-E-Bangla Medical College",
          "Alberta Children's Hospital, Canada",
          "United Hospital in Dhaka, Bangladesh",
        ],
      },
      {
        name: "Shamsa Abdullah Rashid Al Sharji, MSc",
        snippets: [
          "Senior Nurse at Khoula Hospital, Oman",
          "42.1% to 25.9% across 165 cases",
        ],
      },
      {
        name: "Amos Osikpemhi Onoshoze Ozemoya (PhD)",
        snippets: [
          "Accounting and Finance researcher, business strategist, management consultant, and PhD researcher at Ahmadu Bello University, Nigeria",
          "financial reporting quality and AI",
        ],
      },
      {
        name: "Dr. Maigari Haruna Bello",
        snippets: [
          "Chief Lecturer at the Federal College of Education, Yola, Adamawa State, Nigeria",
          "Deputy Director of Undergraduate Studies",
        ],
      },
      {
        name: "Cyril Jamelot",
        snippets: [
          "currently manages the communication agency CECYDI",
          "Coca-Cola, Yoplait, and Alpro",
        ],
      },
      {
        name: "Assoc. Prof. Ts. Dr. Noor Suhana Binti Sulaiman",
        snippets: [
          "University College TATI (UC TATI), Malaysia",
          "deep learning-based cardiac arrhythmia detection",
        ],
      },
      {
        name: "Rahul Amte",
        snippets: [
          "Cloud Architect at Nivid Infotech Inc., USA",
          "Wilmington University, USA",
          "Multi-Cloud Architectures, DevSecOps, Serverless Computing",
        ],
      },
      {
        name: "Kishore Bandela",
        snippets: [
          "Western New England University",
          "MassDOT standards",
          "RMS-360",
        ],
      },
      {
        name: "Dr. Fouad Gamal Luxor",
        snippets: [
          "ThinkTank Business Development Consultancy",
          "Ain Shams University",
        ],
      },
      {
        name: "Abhijith Neil Abraham",
        snippets: [
          "CEO of Vitalops.ai",
          "Blackbox AI",
          "BioSimCSE",
          "College of Engineering, Trivandrum",
        ],
      },
      {
        name: "Elizaveta Panfilova",
        snippets: [
          "Russian National Research Medical University",
          "Federal Scientific Center of Psychological and Interdisciplinary Research in Moscow",
          "psychophysiological and cognitive features of elite athletes",
        ],
      },
      {
        name: "Ganesh Harke",
        snippets: [
          "over 18 years of experience",
          "IEEE Senior Member holding a Master of Science degree in Financial Engineering",
          "AI governance",
        ],
      },
      {
        name: "Chayma HOUMAMI",
        snippets: [
          "Cadi Ayyad University, Marrakech, Morocco",
          "General Directorate of Taxation (DGI)",
          "omnichannel banking",
        ],
      },
      {
        name: "Rajnish Singh",
        snippets: [
          "Senior Technical Program Manager",
          "patient-facing AI solutions, AI-driven clinical trials, digital humans",
          "reimagining clinical trials through AI-powered digital humans and embodied intelligence",
        ],
      },
      {
        name: "Prof. Daisy Mae R. Bongtiwon",
        snippets: [
          "Associate Professor II at the Eulogio",
          "Physics Digital Learning Support System",
        ],
      },
      {
        name: "Alesa Durgaryan",
        snippets: [
          "European University of Armenia",
          "ASPIRE Training and Development",
        ],
      },
      {
        name: "Venkata Pruthvi Teja Pandugayala",
        snippets: [
          "Master's degree in Computing from Wichita State University",
          "Senior Data Engineer at LatentView Analytics",
          "Power BI, Snowflake, Matillion",
        ],
      },
      {
        name: "Krittagan Charlie Dhoppupa",
        snippets: [
          "over 20 years of teaching experience across primary, vocational, and higher education levels",
          "Kru-Rak-Tin project",
        ],
      },
      {
        name: "Anish Baheti",
        snippets: [
          "Founder of Train My Brain",
          "University of Technology Sydney",
          "Brain Mapping",
        ],
      },
      {
        name: "Professor Sunday Ijuo Ukpata",
        snippets: [
          "Professor of Business Management at Federal University Wukari",
          "NGN 580 million internally generated revenue",
        ],
      },
      {
        name: "Vivekanand Raikar",
        snippets: [
          "over 19 years of experience in software engineering",
          "Architecture-Aware Agentic DevOps Framework (AAADF)",
          "Orion Global Hackathon 2026",
        ],
      },
      {
        name: "Dr. Allama ELMEHDI",
        snippets: [
          "Global Health Investment & Innovation Strategist",
          "UNU-CRIS",
        ],
      },
      {
        name: "Dr. (Cand) Diyan Parwatiningtyas",
        snippets: [
          "Indonesia Defense University, Bogor, Indonesia",
          "applied geophysics",
          "water desalination systems",
        ],
      },
      {
        name: "Ajay Vutukuri",
        snippets: [
          "Amazon in Seattle",
          "Amazon Bedrock",
          "NIH Human Reference Atlas",
        ],
      },
      {
        name: "Sulaiman Kafeero",
        snippets: [
          "Muslim Centre for Justice and Law (MCJL)",
          "12 books on research and evaluation",
          "Jönköping University (Sweden)",
        ],
      },
      {
        name: "Praneetha Kotla",
        snippets: [
          "Lead RPA Developer and Solutions Architect",
          "Charlotte Section Vice Chair",
          "Carolina Women in Tech",
        ],
      },
    ];

    for (const { name, snippets } of speakerExpectations) {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(screen.queryByTestId("speaker-popup-backdrop")).not.toBeInTheDocument();

      const heading = screen.getByText(name);
      const card = heading.closest("div.rounded-3xl");
      expect(card).not.toBeNull();

      const moreInfoButton = within(card as HTMLElement).getByRole("button", {
        name: /more info/i,
      });
      fireEvent.click(moreInfoButton);

      const backdrop = screen.getByTestId("speaker-popup-backdrop");
      expect(backdrop).toHaveClass("fixed", "inset-0", "z-40", "backdrop-blur-[3px]");

      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeInTheDocument();
      for (const snippet of snippets) {
        expect(dialog).toHaveTextContent(snippet);
      }

      fireEvent.click(within(dialog).getByRole("button", { name: /close/i }));
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(screen.queryByTestId("speaker-popup-backdrop")).not.toBeInTheDocument();
    }

    // Clicking the blurred backdrop also closes the popup and clears the blur
    const firstCard = screen
      .getByText("Assoc. Prof. Dr. Dr. Beyza Karadede Ünal")
      .closest("div.rounded-3xl");
    fireEvent.click(
      within(firstCard as HTMLElement).getByRole("button", { name: /more info/i }),
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("speaker-popup-backdrop"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByTestId("speaker-popup-backdrop")).not.toBeInTheDocument();
  }, 60000);
});
