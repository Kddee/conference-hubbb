export interface CompanyInfo {
  name: string;
  tagline: string;
  logo: string;
  trademarkInfo?: {
    applicationNo: string;
    act: string;
  };
  certifications: { name: string; badge: string; description?: string; }[];
}

export interface ConferenceData {
  id: string;
  title: string;
  date: string;
  location: string;
  isbn?: string;
  description: string;
  registrationLink?: string;
  collaboration?: string;
  thematicTracks?: string[];
  milestones?: { name: string; date: string; }[];
  speakers?: { name: string; designation: string; university: string; image: string; category?: string; }[];
  patron?: { name: string; role: string; description: string; organization: string; location: string; image: string; };
  advisoryBoard?: { name: string; designation?: string; role?: string; university?: string; location?: string; image: string; category?: string; }[];
  glimpses?: string[];
}

export interface ProceedingAward {
  title: string;
  subtitle?: string;
  recipient: string;
  designation: string;
  organization: string;
  image: string;
  description?: string;
  highlights?: string[];
}

export interface ProceedingThematicTrack {
  title: string;
  description: string;
}

export interface ProceedingDetailedContent {
  overview?: string[];
  thematicTracks?: ProceedingThematicTrack[];
  editorialHighlights?: string[];
  ctaTitle?: string;
  ctaDescription?: string;
  portalLink?: string;
  cmtLink?: string;
}

export interface ProceedingData {
  id: string;
  title: string;
  date: string;
  description: string;
  location?: string;
  isbn?: string;
  hidePapersAndIndexingStats?: boolean;
  award?: ProceedingAward;
  detailedContent?: ProceedingDetailedContent;
  downloadLink?: string;
  abstractLink?: string;
  videos?: (string | { url: string; speaker?: string; title?: string })[];
  conclusion?: string[];
  papers?: { title: string; authors: string; pdfLink: string; }[];
}

export const companyInfo: CompanyInfo = {
  name: "Eminsphere™",
  tagline: "Global Academic, Research & Innovation Platform",
  logo: "/assets/company logo .png",
  trademarkInfo: {
    applicationNo: "7244652",
    act: "Applied for under the Trade Marks Act, 1999 (Sec 18(1))"
  },
  certifications: [
    {
      name: "ISO 9001:2015 Certified",
      badge: "/assets/iso usab.jpg"
    }
  ]
};

export const upcomingConferences: Record<string, ConferenceData> = {
  "icaist-26": {
    id: "icaist-26",
    title: "ICQADTS-2026",
    date: "14 June 2026",
    location: "Virtual Mode | Global Participation",
    description: "ICQADTS-2026 is a high-impact international research forum dedicated to the advancement of next-generation intelligent computational ecosystems. It focuses on the integration of Quantum Computing, AI, Autonomous Systems Engineering, and Cyber-Physical Digital Twin infrastructures. All submissions undergo a double-blind peer-review process, offering ISBN Proceedings and recommendations for Scopus/WoS indexed journals.",
    thematicTracks: [
      "Quantum Machine Intelligence (Hybrid learning, variational circuits)",
      "Autonomous Digital Twin Systems (Self-evolving environments, industrial twins)",
      "Cyber-Physical Intelligent Systems (Embedded AI, Edge/Fog computing)",
      "AI for Sustainable Systems (Energy-efficient frameworks, Green data centers)",
      "Secure & Post-Quantum Computing (Quantum-resistant cryptography, Blockchain trust)",
      "Human-Centric Intelligent Systems (Explainable AI, Brain-computer interfaces)"
    ],
    milestones: [
      { name: "Paper Submission Deadline", date: "8 June 2026" },
      { name: "Acceptance Notification", date: "12 June 2026" },
      { name: "Camera Ready & Registration", date: "13 June 2026" }
    ]
  },
  "icgen-2026": {
    id: "icgen-2026",
    title: "International Conference on Generative AI, Frontier Technologies & Intelligent Autonomous Systems (ICGEN-2026)",
    date: "25 October 2026",
    isbn: "978-81-182375-1-8",
    location: "Hybrid Mode | Worldwide Virtual",
    registrationLink: "https://forms.gle/M6GiaTdkpqH8DWWe6",
    cmtLink: "https://cmt3.research.microsoft.com/ICGEN2026",
    description: "ICGEN-2026 (International Conference on Generative AI, Frontier Technologies & Intelligent Autonomous Systems) is an international flagship conference dedicated to groundbreaking advances in Generative AI, Autonomous Agentic Orchestration, Sovereign Foundation Models, and Physical Deep-Tech. Uniting Silicon Valley innovators, global researchers, and NRI technology leaders, all accepted submissions undergo rigorous double-blind peer review and are published in official Conference Proceedings with assigned ISBN Numbers (ISBN: 978-81-182375-1-8) and indexing across Google Scholar, with recommendations for Scopus/WoS indexed journals.",
    thematicTracks: [
      "Generative AI, Large Language Models & Foundation Models (Pre-training, fine-tuning, reasoning architectures, multimodal LLMs)",
      "Autonomous Agentic AI & Multi-Agent Orchestration (Tool-use, self-reflective agents, multi-agent swarms, planning frameworks)",
      "Enterprise GenAI, Scalable Cloud Systems & Sovereign LLMs (Production deployment, low-latency inference, on-prem AI, cloud-native scale)",
      "Physical AI, Autonomous Robotics & Embodied Intelligence (Edge neural systems, autonomous drones, humanoid robotics, digital twins)",
      "Frontier AI Safety, Alignment, Red-Teaming & Global Governance (Adversarial robustness, mechanistic interpretability, safety benchmarks)",
      "AI in Science, Healthcare & High-Impact Frontiers (AI drug discovery, precision genomics, climate modeling, scientific computing)"
    ],
    milestones: [
      { name: "Paper / Abstract Submission Deadline", date: "23 October 2026" },
      { name: "Final Registration & Camera-Ready", date: "25 October 2026" },
      { name: "Main Conference Sessions", date: "25 October 2026" }
    ],
    advisoryBoard: [
      { name: "Damodhara Reddy Palavali", designation: "IEEE Senior Member | Zero Trust & Identity Security Specialist | Sbase Technologies USA", university: "USA", image: "/speakers/damodhara-reddy-palavali.jpg", category: "Advisory Member" },
      { name: "Heinz Dollberg", designation: "Executive Vice President (ret.), Allianz", university: "Germany", image: "/speakers/heinz-dollberg.jpg", category: "Advisory Member" },
      { name: "Peter Kasahara", designation: "CXO for AI & Data Leadership and Innovation / Fortune 200 Group Chief Data Officer", university: "Zurich, Switzerland", image: "/speakers/peter-kasahara.jpg", category: "Advisory Member" },
      { name: "Ms. Fadwa Saad AlBawardi", designation: "Saudi Arabian Entrepreneur & Founder, FSAB Consultancy | Senior Consultant in Digital Transformation, AI & Data Strategy | UN ITU Speaker & UNITAR Trainer", university: "Saudi Arabia", image: "/speakers/fadwa-saad-albawardi.jpg", category: "Advisory Member" },
      { name: "Pam Didner", designation: "AI Keynote Speaker | Making AI Make Sense for Business Professionals | 5x Author & Consultant | Inc Magazine Columnist", university: "Raleigh-Durham, Carolina, USA", image: "/speakers/pam-didner.jpg", category: "Advisory Member" }
    ],
    speakers: [
      { name: "Harshini Gadam", designation: "Enterprise Generative AI & Autonomous Systems Expert", university: "USA", image: "/speakers/harshini-gadam.png", category: "Keynote Speaker" },
      { name: "Dr Montsheng Letsoalo", designation: "Founder & Social Neuroscientist, Trauma Neuro Institute", university: "South Africa", image: "/speakers/dr-montsheng-letsoalo.jpg", category: "Keynote Speaker" },
      { name: "Sanjay Kumar", designation: "IT Operations & Digital Transformation Expert", university: "USA", image: "/speakers/sanjay-kumar.png", category: "Keynote Speaker" },
      { name: "Shubh Chandra Roy", designation: "Technology & Engineering Leader | Enterprise Engineering & Cloud Systems", university: "USA", image: "/speakers/shubh-chandra-roy.jpg", category: "Keynote Speaker" },
      { name: "FNU Lovleen Kaur", designation: "Generative AI & Agentic AI Expert | Software Engineering, Full-Stack Development & Enterprise AI Solutions", university: "USA", image: "/speakers/fnu-lovleen-kaur.jpg", category: "Keynote Speaker" },
      { name: "Dr. Pallavi Omkar Sawant", designation: "Assistant Professor", university: "M. L. Dahanukar College of Commerce (Autonomous), Mumbai, India", image: "/speakers/dr-pallavi-omkar-sawant.jpg", category: "Keynote Speaker" },
      { name: "Dr. Walida Ounruean", designation: "Faculty of Education, Curriculum and Instruction, Uttaradit Rajabhat University", university: "Thailand", image: "/speakers/dr-walida-ounruean.png", category: "Keynote Speaker" },
      { name: "Prof. Rehab Hegazy, PhD", designation: "Professor of Pharmacology & Secretary-General, Medical Research and Clinical Studies Institute, National Research Centre (NRC)", university: "Egypt", image: "/speakers/prof-rehab-hegazy.jpg", category: "Keynote Speaker" },
      { name: "Dr. Carolina Barandiaran", designation: "Academic Leader & Researcher, Academic Research & Innovation", university: "Argentina", image: "/speakers/dr-carolina-barandiaran.png", category: "Keynote Speaker" },
      { name: "Richard Afoakwah-Nti", designation: "Founder & CEO, Rich Dream Consult | IT Expert & Entrepreneur", university: "Accra, Ghana", image: "/speakers/richard-afoakwah-nti.png", category: "Keynote Speaker" },
      { name: "Dr. Marek Wasiluk", designation: "Clinical Research Expert", university: "Poland", image: "/speakers/dr-marek-wasiluk.png", category: "Keynote Speaker" },
      { name: "Antara", designation: "Cloud & Data Architecture Expert", university: "USA", image: "/speakers/antara.png", category: "Keynote Speaker" },
      { name: "Prathap Raghavan", designation: "Director of Product Management, Santander", university: "USA", image: "/speakers/prathap-raghavan.png", category: "Keynote Speaker" },
      { name: "Vipin Das", designation: "Cloud Solution Architect | Platform, DevOps, Infrastructure, Security & FinOps", university: "Centreville, Virginia, USA", image: "/speakers/vipin-das.png", category: "Keynote Speaker" },
      { name: "Suresh Srinivasan", designation: "Enterprise Software & Big Data Engineering Expert", university: "USA", image: "/speakers/suresh-srinivasan.jpg", category: "Keynote Speaker" },
      { name: "Abhishek Sutar", designation: "Deep Learning & AI Optimization Expert", university: "USA", image: "/speakers/abhishek-sutar.png", category: "Keynote Speaker" },
      { name: "Dr. Ruth Abiola Adimula, Esq. fspsp", designation: "Associate Professor, Centre for Peace and Strategic Studies, University of Ilorin", university: "Nigeria", image: "/speakers/dr-ruth-abiola-adimula.png", category: "Keynote Speaker" }
    ],
    glimpses: [
      "/conferences/icgen-glimpse-1.png",
      "/conferences/icgen-glimpse-2.png",
      "/conferences/icgen-glimpse-3.png",
      "/conferences/icgen-glimpse-4.png",
      "/conferences/icgen-glimpse-5.png",
      "/conferences/icgen-glimpse-6.png",
      "/conferences/icgen-glimpse-7.png",
      "/conferences/icgen-glimpse-8.png",
      "/conferences/icgen-glimpse-9.png",
      "/conferences/icgen-glimpse-10.png",
      "/conferences/icgen-glimpse-11.png",
      "/conferences/icgen-glimpse-12.png",
      "/conferences/icgen-glimpse-13.png",
      "/conferences/icgen-glimpse-14.png"
    ]
  },
  "icpai-2026": {
    id: "icpai-2026",
    title: "International Conference on Physical AI, Humanoid Robotics & Embodied Intelligence (ICPAI-2026)",
    date: "20 December 2026",
    location: "Hybrid Mode | Worldwide Virtual",
    isbn: "978-81-183524-5-7",
    registrationLink: "https://forms.gle/JEAh1X5JwAdPn4zT6",
    cmtLink: "https://cmt3.research.microsoft.com/ICPAI2026",
    description: "ICPAI-2026 (International Conference on Physical AI, Humanoid Robotics & Embodied Intelligence) is an international scientific forum dedicated to Embodied AI, Humanoid Robotics, Vision-Language-Action (VLA) architectures, and Autonomous Spatial Systems. All accepted and registered submissions undergo double-blind peer review, are published in official Conference Proceedings with assigned ISBN (ISBN: 978-81-183524-5-7), and are submitted for discoverability in Google Scholar, with select papers considered for Scopus/WoS partner special issues.",
    thematicTracks: [
      "Embodied AI & Vision-Language-Action (VLA) Architectures (Sensorimotor policies, multimodal spatial reasoning)",
      "Humanoid Robotics, Dexterous Manipulation & Locomotion (Bipedal dynamics, whole-body control, tactile feedback)",
      "Spatial Intelligence, World Models & 3D Neural Representations (NeRFs, 3D Gaussian Splatting, simulation physics)",
      "Autonomous Vehicles, Aerial Drones & Multi-Robot Swarm Orchestration (Cooperative fleets, decentralized navigation)",
      "Edge Neuromorphic Hardware & Real-Time Sensorimotor Actuation (Low-latency inference, embedded robotics compute)",
      "Sim-to-Real Transfer, Industrial Twins & Safety Certification (Domain randomization, factory robotics, fail-safe AI)"
    ],
    speakers: [
      {
        name: "Assoc. Prof. Dr. Dr. Beyza Karadede Ünal",
        designation: "Associate Professor",
        university: "İzmir Kâtip Çelebi University, Türkiye",
        image: "/speakers/dr-beyza-karadede-unal.jpg",
        category: "Keynote Speaker"
      },
      {
        name: "Rowan Elselmy",
        designation: "Assistant Professor in Architecture",
        university: "De Montfort University Dubai, UAE",
        image: "/speakers/rowan-elselmy.jpg",
        category: "Keynote Speaker"
      },
      {
        name: "Dr Vincenzo De Masi",
        designation: "Associate Professor",
        university: "Guangdong University of Foreign Studies, Guangzhou, China",
        image: "/speakers/dr-vincenzo-de-masi.jpg",
        category: "Keynote Speaker"
      },
      {
        name: "Rutherford Pascal",
        designation: "Founder & CEO",
        university: "Glass Walls Leadership, USA",
        image: "/speakers/rutherford-pascal.jpg",
        category: "Keynote Speaker"
      },
      {
        name: "JAZZER ARELLANO LOTO",
        designation: "Instructor III",
        university: "Technical Education and Skills Development Authority | Torrijos Poblacion School of Arts and Trades, Philippines",
        image: "/speakers/jazzer-arellano-loto.png",
        category: "Keynote Speaker"
      },
      {
        name: "Dr. Yoshida Gonzales Ticona",
        designation: "Full Professor & Academic Researcher",
        university: "Valley Private University (Universidad Privada del Valle), Bolivia",
        image: "/speakers/dr-yoshida-gonzales-ticona.png",
        category: "Keynote Speaker"
      },
      {
        name: "Mr. Milan Rana",
        designation: "Software Architecture, Cloud Architecture, AIOps & Quantum Computing Expert",
        university: "United States",
        image: "/speakers/mr-milan-rana.jpg",
        category: "Keynote Speaker"
      },
      {
        name: "Amb. Chief Dr. Rachael O. Iliemena-Ifeanyi.",
        designation: "ACA, ACTI, MAMSSRN | Associate Professor of Accounting",
        university: "Nnamdi Azikiwe University, Nigeria",
        image: "/speakers/dr-rachael-o-iliemena-ifeanyi.jpg",
        category: "Keynote Speaker"
      },
      {
        name: "Mr. Umesh Motwani",
        designation: "Technology & Engineering Leader",
        university: "AI, Cloud Computing & Enterprise Architecture Expert, USA",
        image: "/speakers/mr-umesh-motwani.png",
        category: "Keynote Speaker"
      },
      {
        name: "Dr. Mariam Ahmed Abu Alim",
        designation: "Associate Professor of Kinesiology and Sports Biomechanics",
        university: "Yarmouk University, Jordan",
        image: "/speakers/dr-mariam-ahmed-abu-alim.jpg",
        category: "Keynote Speaker"
      },
      {
        name: "Prof. Dr. Aftab Yusuf Raj",
        designation: "Senior Consultant, Pediatrics & Neonatology",
        university: "Dhaka, Bangladesh",
        image: "/speakers/prof-dr-aftab-yusuf-raj.png",
        category: "Keynote Speaker"
      },
      {
        name: "Shamsa Abdullah Rashid Al Sharji, MSc",
        designation: "Directorate General of Khoula Hospital",
        university: "Ministry of Health, Muscat, Sultanate of Oman",
        image: "/speakers/shamsa-al-sharji.jpg",
        category: "Keynote Speaker"
      },
      {
        name: "Amos Osikpemhi Onoshoze Ozemoya (PhD)",
        designation: "Researcher & Corporate Consultant",
        university: "YASFAB GLOBAL EMPIRE LIMITED / Ahmadu Bello University, Zaria, Nigeria",
        image: "/speakers/dr-amos-ozemoya.jpg",
        category: "Plenary Speaker"
      },
      {
        name: "Dr. Maigari Haruna Bello",
        designation: "Academic Scholar & Researcher",
        university: "Federal College of Education Yola, Nigeria",
        image: "/speakers/dr-maigari-haruna-bello.jpg",
        category: "Plenary Speaker"
      },
      {
        name: "Cyril Jamelot",
        designation: "Managing Director",
        university: "Cecydi Communication Agency, France",
        image: "/speakers/cyril-jamelot.png",
        category: "Plenary Speaker"
      },
      {
        name: "Assoc. Prof. Ts. Dr. Noor Suhana Binti Sulaiman",
        designation: "Dean, Research & Postgraduate Management (JPPS)",
        university: "University College TATI (UC TATI), Malaysia",
        image: "/speakers/dr-noor-suhana.jpg",
        category: "Plenary Speaker"
      },
      {
        name: "Rahul Amte",
        designation: "Cloud Architect",
        university: "United States of America",
        image: "/speakers/rahul-amte.jpg",
        category: "Plenary Speaker"
      },
      {
        name: "Kishore Bandela",
        designation: "Civil & Construction Engineer",
        university: "Western New England University, United States of America",
        image: "/speakers/kishore-bandela.jpg",
        category: "Plenary Speaker"
      },
      {
        name: "Dr. Fouad Gamal Luxor",
        designation: "Founder & CEO – ThinkTank Consultancy | Co-Founder & Managing Partner – Mindset Sports Development",
        university: "Chairperson – SMEs Consultancy Committee, Egyptian Chambers of Commerce, Egypt",
        image: "/speakers/dr-fouad-gamal-luxor.png",
        category: "Plenary Speaker"
      },
      {
        name: "Abhijith Neil Abraham",
        designation: "ML Inference Engineer and CEO",
        university: "Vitalops.ai, USA",
        image: "/speakers/abhijith-neil-abraham.jpg",
        category: "Plenary Speaker"
      },
      {
        name: "Elizaveta Panfilova",
        designation: "Research Fellow",
        university: "Federal Scientific Center of Psychological and Interdisciplinary Research, Moscow, Russia",
        image: "/speakers/elizaveta-panfilova.jpg",
        category: "Plenary Speaker"
      },
      {
        name: "Ganesh Harke",
        designation: "AI Governance Expert, Financial Engineering, Financial Technology, Scalable & Distributed Systems",
        university: "USA",
        image: "/speakers/ganesh-harke.png",
        category: "Plenary Speaker"
      },
      {
        name: "Chayma HOUMAMI",
        designation: "PhD Researcher in Management Sciences | Administrator at the General Directorate of Taxation (DGI) | APJI Regional Coordinator",
        university: "Morocco",
        image: "/speakers/chayma-houmami.jpg",
        category: "Plenary Speaker"
      },
      {
        name: "Rajnish Singh",
        designation: "Senior Technical Program Manager",
        university: "United States",
        image: "/speakers/rajnish-singh.jpg",
        category: "Plenary Speaker"
      },
      {
        name: "Prof. Daisy Mae R. Bongtiwon",
        designation: "Professor",
        university: "Eulogio Amang Rodriguez Institute of Science & Technology, Philippines",
        image: "/speakers/prof-daisy-mae-bongtiwon.jpg",
        category: "Invited Speaker"
      },
      {
        name: "Alesa Durgaryan",
        designation: "Professor, European University of Armenia | Academic Director, Italian Business School in Armenia",
        university: "President, ASPIRE Training and Development, Armenia",
        image: "/speakers/alesa-durgaryan.jpg",
        category: "Invited Speaker"
      },
      {
        name: "Venkata Pruthvi Teja Pandugayala",
        designation: "Senior Data Engineer",
        university: "LatentView Analytics, United States",
        image: "/speakers/venkata-pruthvi-teja-pandugayala.jpg",
        category: "Invited Speaker"
      },
      {
        name: "Krittagan Charlie Dhoppupa",
        designation: "Associate Professor, Muban Chombueng Rajabhat University | Faculty of Education",
        university: "Specialist in Education, Curriculum and Instructional Development, Outcome-Based Education (OBE), and Thai Language Education, Thailand",
        image: "/speakers/krittagan-charlie-dhoppupa.png",
        category: "Invited Speaker"
      },
      {
        name: "Anish Baheti",
        designation: "Human Performance & Wellbeing Speaker, Certified Ikigai Coach, author and 4x TEDx Speaker",
        university: "Australia",
        image: "/speakers/anish-baheti.jpg",
        category: "Invited Speaker"
      },
      {
        name: "Professor Sunday Ijuo Ukpata",
        designation: "(Adjunct) Dean, Postgraduate School",
        university: "Kwararafa University Wuakri, Nigeria",
        image: "/speakers/prof-sunday-ijuo-ukpata.jpg",
        category: "Invited Speaker"
      },
      {
        name: "Vivekanand Raikar",
        designation: "Industry Practitioner and Independent Researcher",
        university: "Austin, Texas, USA",
        image: "/speakers/vivekanand-raikar.jpg",
        category: "Invited Speaker"
      },
      {
        name: "Dr. Allama ELMEHDI",
        designation: "GCC Director",
        university: "Biotechnology Business Institute Cambridge (BBIC), Dubai, UAE",
        image: "/speakers/dr-allama-elmehdi.jpg",
        category: "Invited Speaker"
      },
      {
        name: "Dr. (Cand) Diyan Parwatiningtyas",
        designation: "Lecturer, Department of Physics",
        university: "Indonesia Defense University, Indonesia",
        image: "/speakers/dr-diyan-parwatiningtyas.jpg",
        category: "Invited Speaker"
      },
      {
        name: "Ajay Vutukuri",
        designation: "Software Engineering, AI & Cloud Architect",
        university: "United States",
        image: "/speakers/ajay-vutukuri.jpg",
        category: "Invited Speaker"
      },
      {
        name: "Sulaiman Kafeero",
        designation: "Chief Executive Officer & Monitoring, Evaluation and Learning (MEL) Specialist",
        university: "Muslim Centre for Justice and Law (MCJL), Uganda",
        image: "/speakers/sulaiman-kafeero.png",
        category: "Invited Speaker"
      },
      {
        name: "Praneetha Kotla",
        designation: "Lead RPA Developer & Solutions Architect",
        university: "IEEE Senior Member | IEEE Charlotte Section Vice Chair, United States of America",
        image: "/speakers/praneetha-kotla.jpg",
        category: "Invited Speaker"
      }
    ],
    milestones: [
      { name: "Paper / Abstract Submission Deadline", date: "13 December 2026" },
      { name: "Acceptance Notification", date: "16 December 2026" },
      { name: "Final Registration & Camera-Ready", date: "18 December 2026" },
      { name: "Main Conference Sessions", date: "20 December 2026" }
    ]
  },
  "iccteri-2027": {
    id: "iccteri-2027",
    title: "International Conference on Computing, Technology, Research, and Emerging Innovations (ICCTERI 2027)",
    date: "21 Feb 2027",
    location: "Hybrid Mode | Worldwide Virtual",
    registrationLink: "https://forms.gle/M6GiaTdkpqH8DWWe6",
    cmtLink: "https://cmt3.research.microsoft.com",
    description: "The International Conference on Computing, Technology, Research, and Emerging Innovations (ICCTERI 2027) is a premier global forum exploring groundbreaking advancements across computer science, artificial intelligence, cloud computing, data science, cybersecurity, IoT, and emerging digital technologies. Held on 21 Feb 2027 (Registration closes 19 Feb 2027), all accepted papers undergo double-blind peer review and are published in official Conference Proceedings with assigned ISBN Numbers and indexing across Google Scholar, with select papers recommended for Scopus/WoS partner journals.",
    thematicTracks: [
      "Artificial Intelligence, Machine Learning & Intelligent Systems (Deep learning, foundation models, XAI, autonomous reasoning)",
      "Cloud Computing, Distributed Systems & Edge Intelligence (Serverless, microservices, edge-to-cloud, green computing)",
      "Data Science, Big Data Analytics & Predictive Modeling (Stream processing, forecasting, knowledge graphs, data governance)",
      "Cybersecurity, Blockchain & Resilient Network Architectures (Zero-trust, post-quantum cryptography, smart contracts, 5G/6G)",
      "Software Engineering, IoT & Autonomous Cyber-Physical Systems (Modern architectures, AI-assisted development, smart sensors, robotics)",
      "Emerging Technologies, Quantum Computing & Sustainable Innovation (Quantum ML, AR/VR/MR, digital twins, EdTech, green tech)"
    ],
    milestones: [
      { name: "Paper / Abstract Submission Deadline", date: "15 Jan 2027" },
      { name: "Final Registration & Camera-Ready", date: "19 Feb 2027" },
      { name: "Main Conference Sessions", date: "21 Feb 2027" }
    ]
  },
  "icaits-26": {
    id: "icaits-26",
    title: "International Conference on Artificial Intelligence & Intelligent Technology Systems (ICAITS-26)",
    date: "26 July 2026",
    location: "Global Participation",
    description: "A prestigious platform for discussing cutting-edge innovations in engineering systems and computing paradigms. It provides an interdisciplinary forum for sharing research findings and practical experiences. All submissions undergo a double-blind peer-review process, offering ISBN Proceedings and recommendations for Scopus/WoS indexed journals.",
    thematicTracks: [
      "Artificial Intelligence & Machine Learning",
      "Data Science & Big Data Analytics",
      "Electronics & Communication Engineering",
      "IoT & Embedded Systems",
      "Robotics & Automation",
      "Cybersecurity & Blockchain",
      "Cloud & Edge Computing"
    ],
    milestones: [
      { name: "Paper Submission", date: "10 June 2026" },
      { name: "Final Acceptance", date: "18 June 2026" },
      { name: "Registration Deadline", date: "26 June 2026" }
    ]
  },
  "aiforge-26": {
    id: "aiforge-26",
    title: "AIFORGE 2026",
    isbn: "978-81-687765-9-3",
    date: "6 September 2026",
    location: "Hybrid Mode",
    registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSdovsHUgDTtUSLoXdyufXRN67K59HSiLsxhmOUKQaE9VRcdwA/viewform?usp=publish-editor",
    cmtLink: "https://cmt3.research.microsoft.com/AIFORGE2026",
    description: "International Conference on Agentic Intelligence for Foundations, Orchestration, Research, Governance and Engineering. A premier platform exploring advancements in Agentic AI, foundation models, and AI orchestration. It focuses on the integration of AI with robust engineering and governance frameworks. All submissions undergo a double-blind peer-review process, offering ISBN Proceedings (ISBN: 978-81-687765-9-3) with indexing across Google Scholar and Web of Science (WoS).",
    thematicTracks: [
      "Foundation Models & LLMs",
      "Agentic Intelligence",
      "AI Orchestration & Systems",
      "AI Governance & Ethics",
      "AI Engineering",
      "Applied AI Research"
    ],
    milestones: [
      { name: "Paper Submission", date: "28 August 2026" },
      { name: "Acceptance Notification", date: "2 September 2026" },
      { name: "Registration Deadline", date: "4 September 2026" }
    ],
    speakers: [
      { name: "Wiktoria Gromowa-Cieślik", category: "Distinguished Speaker", designation: "CEO & Chief Metrics Officer, Human-Tech Fusion (HTFusion)", university: "Poland", image: "/speakers/wiktoria-gromowa-cieslik.jpg" },
      { name: "Prof. Dr. Alexander Bull", category: "Plenary Speaker", designation: "IU International University", university: "Germany", image: "https://static.wixstatic.com/media/30814e_add55fc0895a4b0b9aebdd381f822484~mv2.jpeg" },
      { name: "Hardeep Singh Tiwana", category: "Keynote Speaker", designation: "Golden Kubestronaut, The Kubernetes Show Creator", university: "USA", image: "/speakers/hardeep-singh-tiwana.jpg" },
      { name: "Dr. Sravanthi Dontu", category: "Keynote Speaker", designation: "Independent Researcher, Corporate Professional, University of the Cumberlands", university: "USA", image: "/speakers/dr-sravanthi-dontu.jpg" },
      { name: "Dr. Santosh Reddy Addula", category: "Keynote Speaker", designation: "Department of Information Technology, University of the Cumberlands, Williamsburg, Kentucky", university: "USA", image: "/speakers/dr-santosh-reddy-addula.png" },
      { name: "Dr. Peter Kamau, CPA-K", category: "Plenary Speaker", designation: "Founder & CEO, PETKAM Solutions Ltd | Govt. Consultant, National Employment Authority", university: "Kenya", image: "/speakers/dr-peter-kamau.jpg" },
      { name: "Parikshit Sahagal", category: "Keynote Speaker", designation: "Technical Project Manager, CoStar Group Inc", university: "USA", image: "/speakers/parikshit-sahagal.jpg" },
      { name: "Jaco Visagie", category: "Distinguished Speaker", designation: "Professor of Statistics, North-West University", university: "South Africa", image: "/speakers/jaco-visagie.jpg" },
      { name: "Dr. Dina Alkhodary", category: "Plenary Speaker", designation: "Associate Professor of Business Administration, Middle East University", university: "Jordan", image: "/speakers/dr-dina-alkhodary.jpg" },
      { name: "Mayank Atreya", category: "Keynote Speaker", designation: "Technology & Engineering Leader, Enterprise Architecture & AI/ML", university: "USA", image: "/speakers/mayank-atreya.jpg" },
      { name: "Piyush Shukla", category: "Keynote Speaker", designation: "Technology & Engineering Leader", university: "USA", image: "/speakers/piyush-shukla.jpg" },
      { name: "Eka Devidze", category: "Invited Speaker", designation: "Chardins Voyages, International Black Sea University", university: "Georgia", image: "/speakers/dr-eka-devidze.jpg" },
      { name: "Assoc. Prof. Dr. Muliati Hj. Sedek", category: "Invited Speaker", designation: "Deputy Director (Scholarship Excellence), CAES, Universiti Teknikal Malaysia Melaka (UTeM)", university: "Malaysia", image: "/speakers/dr-muliati-sedek.jpg" },
      { name: "Assoc. Prof. Ts. Dr. Noor Suhana Binti Sulaiman", category: "Invited Speaker", designation: "Dean, Research & Postgraduate Management (JPPS), University College TATI (UC TATI)", university: "Malaysia", image: "/speakers/dr-noor-suhana.jpg" },
      { name: "Sandeep Kumar Khandelwal", category: "Invited Speaker", designation: "AI, DevOps & Cloud Computing Expert", university: "USA", image: "/speakers/sandeep-kumar-khandelwal.jpg" },
      { name: "Prof. Rehab Hegazy, PhD", category: "Invited Speaker", designation: "Professor of Pharmacology, Medical Research & Clinical Studies Institute, National Research Centre (NRC)", university: "Egypt", image: "/speakers/prof-rehab-hegazy.jpg" },
      { name: "Prof. Intakhab Alam Khan", category: "Invited Speaker", designation: "King Abdulaziz University, Saudi Arabia & Visiting Prof, Samarkand State University", university: "Saudi Arabia", image: "/speakers/prof-intakhab-alam-khan.jpg" },
      { name: "Osman ARAYICI", category: "Invited Speaker", designation: "Dept. of Interior Architecture, Mimar Sinan Fine Arts University / Modoko Academy", university: "Turkey", image: "/speakers/osman-arayici.jpg" },
      { name: "Swarnabindu Roy", category: "Keynote Speaker", designation: "Data Engineering, Data Architecture & Program Management", university: "USA", image: "/speakers/swarnabindu-roy.jpg" },
      { name: "Payal R.", category: "Keynote Speaker", designation: "Senior Data Engineer, Data Modeling, Data Warehousing & ETL Pipelines", university: "USA", image: "/speakers/payal-r.jpg" },
      { name: "Dr. Carolina Barandiaran", category: "Keynote Speaker", designation: "Academic Leader & Researcher", university: "Argentina", image: "/speakers/dr-carolina-barandiaran.jpg" },
      { name: "Nino Devidze", category: "Distinguished Speaker", designation: "Tourism Educator & Program Manager, The University of Georgia", university: "Georgia", image: "/speakers/dr-eka-devidze.jpg" },
      { name: "Lali Mikeladze", category: "Distinguished Speaker", designation: "Head of the BA Program in Tourism, Caucasus International University", university: "Georgia", image: "/speakers/lali-mikeladze.jpg" }
    ]
  },
  "manila-nexus-2027": {
    id: "manila-nexus-2027",
    title: "Eminsphere Manila Nexus 2027 (EMN 2027)",
    date: "20–21 March 2027",
    location: "Hybrid — In-Person Manila, Philippines + Online",
    registrationLink: "#",
    description: "International Conference on Intelligent Computing, Emerging Systems and Digital Futures. A premier global summit bringing together researchers, academics, technology professionals, industry leaders, innovators, and emerging scholars to explore the evolving landscape of intelligent computing, emerging digital systems, and future technologies in Manila, Philippines.",
    thematicTracks: [
      "Intelligent Computing & Artificial Intelligence (AI, Generative AI, Agentic AI, Machine Learning)",
      "Emerging Computing Systems (Cloud, Edge, Distributed, Quantum Computing, HPC)",
      "Data, Analytics & Knowledge Systems (Big Data, Data Engineering, Knowledge Graphs)",
      "Cybersecurity & Digital Trust (Zero Trust, Privacy Engineering, Adversarial AI)",
      "Smart Technologies & Digital Engineering (IoT, Robotics, Automation, Digital Twins)",
      "Future Digital Society & Governance (AI Governance, Responsible AI, Tech Ethics)"
    ],
    milestones: [
      { name: "Call for Papers Opens", date: "15 October 2026" },
      { name: "Paper Submission Deadline", date: "20 January 2027" },
      { name: "Acceptance Notification", date: "10 February 2027" },
      { name: "Camera-Ready & Early Registration", date: "25 February 2027" },
      { name: "Final Registration Deadline", date: "10 March 2027" },
      { name: "Main Conference", date: "20–21 March 2027" }
    ],
    speakers: [
      { name: "Dr. Jitendra Pandey, FHEA", designation: "TPC Chair & Senior Faculty Member", university: "Middle East College, Oman", image: "https://static.wixstatic.com/media/30814e_bf66c69035bc4e41bc50c2345187c6f2~mv2.jpeg" }
    ]
  }
};

upcomingConferences["wsgen-2026"] = upcomingConferences["icgen-2026"];

export const proceedings: Record<string, ProceedingData> = {
  "icpai-2026": {
    id: "icpai-2026",
    title: "Proceeding ICPAI-2026",
    date: "2026",
    location: "Hybrid Mode / Worldwide Virtual",
    isbn: "978-81-183524-5-7",
    description: "Official proceedings of the International Conference on Physical AI, Humanoid Robotics & Embodied Intelligence (ICPAI-2026). Presenting peer-reviewed research in Embodied AI, Vision-Language-Action (VLA) architectures, Humanoid Robotics, Spatial Intelligence, Autonomous Vehicles, Edge Neuromorphic Hardware, and Sim-to-Real Safety Certification.",
    hidePapersAndIndexingStats: true,
    detailedContent: {
      overview: [
        "The International Conference on Physical AI, Humanoid Robotics & Embodied Intelligence (ICPAI-2026) is an international scientific forum dedicated to bridging digital foundation models with real-world physical execution across Embodied AI, Humanoid Robotics, Spatial Computing, and Autonomous Cyber-Physical Systems.",
        "Held in Hybrid Mode on 20 December 2026, ICPAI-2026 convened keynote, plenary, and invited speakers alongside researchers, engineers, and university faculty from international institutions, examining sensorimotor learning, whole-body dynamics, 3D world models, and physical autonomy.",
        "All accepted and registered manuscripts undergo rigorous double-blind peer review, are published in official Conference Proceedings with assigned ISBN 978-81-183524-5-7, and are submitted for discoverability in Google Scholar, with select high-caliber contributions considered for partner Scopus and Web of Science (WoS) special issues."
      ],
      thematicTracks: [
        {
          title: "Embodied AI & Vision-Language-Action (VLA) Architectures",
          description: "Multimodal sensorimotor policies & action tokenization, VLA models for cross-embodiment generalization, RLHF-R for robotic teleoperation & self-supervised learning, and multimodal spatial reasoning & affordance prediction."
        },
        {
          title: "Humanoid Robotics, Dexterous Manipulation & Locomotion",
          description: "Bipedal locomotion, terrain adaptation & recovery, multi-fingered dexterous manipulation & tactile sensing, whole-body control (WBC) & MPC frameworks, and high-torque actuators & human-robot collaboration."
        },
        {
          title: "Spatial Intelligence, World Models & 3D Neural Representations",
          description: "Generative 3D world models & physics simulators, NeRFs & 3D Gaussian Splatting for real-time SLAM, geometric deep learning & semantic mapping, and dynamic scene graphs & LiDAR-inertial sensor fusion."
        },
        {
          title: "Autonomous Vehicles, Aerial Drones & Multi-Robot Swarm Intelligence",
          description: "Autonomous driving foundation models & corner cases, decentralized multi-agent swarms & task allocation, UAVs for autonomous inspection, rescue & logistics, and V2X protocols, collaborative sensing & fleet orchestration."
        },
        {
          title: "Edge Neuromorphic Hardware & Real-Time Sensorimotor Actuation",
          description: "Event-based neuromorphic cameras & SNNs, ultra-low latency edge TPUs for loop control, energy-efficient edge computing for mobile robots, and embedded co-design, thermal & power budgets."
        },
        {
          title: "Sim-to-Real Transfer, Industrial Twins & Safety Certification",
          description: "Domain randomization & high-fidelity physics sims, industrial digital twins for manufacturing lines, formal verification & fail-safe safety guarantees, and adversarial robustness, ISO compliance & ethics."
        }
      ],
      editorialHighlights: [
        "Official ISBN Registration: Assigned ISBN 978-81-183524-5-7 ensuring permanent library cataloging and international bibliographic reference.",
        "Rigorous Double-Blind Peer Review: Every submission is evaluated by an international technical committee of domain experts in Physical AI and Robotics.",
        "Google Scholar Discoverability & DOIs: Official archival preparation for Google Scholar indexing alongside eligible DOI registration.",
        "Partner Journal Recommendations: Select high-impact contributions recommended for Scopus and Web of Science (WoS) indexed special issues."
      ],
      ctaTitle: "Participate in ICPAI-2026 Proceedings",
      ctaDescription: "Explore the official ICPAI-2026 conference portal, review the six frontier Physical AI technical tracks, or access submission workflows via Microsoft CMT.",
      portalLink: "/icpai-2026",
      cmtLink: "https://cmt3.research.microsoft.com/ICPAI2026"
    },
    videos: [
      { url: "https://youtu.be/vUn0_S-IV_c", speaker: "Rajnish Singh", title: "Plenary Presentation | ICPAI-2026" },
      { url: "https://youtu.be/LBCU7wz1DhQ", speaker: "Vivekanand Raikar", title: "Invited Presentation | ICPAI-2026" },
      { url: "https://youtu.be/BtuVnYpnRz4", speaker: "Jazzer Arellano Loto", title: "Keynote Presentation | ICPAI-2026" },
      { url: "https://youtu.be/vS4_5A4q3gg", speaker: "Assoc. Prof. Ts. Dr. Noor Suhana Binti Sulaiman", title: "Plenary Presentation | ICPAI-2026" },
      { url: "https://youtu.be/4Yy30HDY2kQ", speaker: "Assoc. Prof. Krittagan Charlie Dhoppupa", title: "Invited Presentation | ICPAI-2026" },
      { url: "https://youtu.be/Y0ewstpAjPs", speaker: "Dr. (Cand) Diyan Parwatiningtyas", title: "Invited Presentation | ICPAI-2026" },
      { url: "https://youtu.be/JBhXgMI_BX8", speaker: "Prof. Dr. Aftab Yusuf Raj", title: "Keynote Presentation | ICPAI-2026" },
      { url: "https://youtu.be/VsJvnCzGkdU", speaker: "Rowan Elselmy", title: "Keynote Presentation | ICPAI-2026" },
      { url: "https://youtu.be/oojYB49TUrE", speaker: "Shamsa Abdullah Rashid Al Sharji, MSc", title: "Keynote Presentation | ICPAI-2026" },
      { url: "https://youtu.be/i-EdAaEgwCg", speaker: "Assoc. Prof. Dr. Dr. Beyza Karadede Ünal", title: "Keynote Presentation | ICPAI-2026" },
      { url: "https://youtu.be/UaWloKHtPVU", speaker: "Dr. Mariam Ahmed Abu Alim", title: "Keynote Presentation | ICPAI-2026" },
      { url: "https://youtu.be/DRU5Z18SD1Y", speaker: "Ajay Vutukuri", title: "Invited Presentation | ICPAI-2026" },
      { url: "https://youtu.be/kPAinP6dS7U", speaker: "Elizaveta Panfilova", title: "Plenary Presentation | ICPAI-2026" },
      { url: "https://youtu.be/h8BYaQJaL98", speaker: "Amos Osikpemhi Onoshoze Ozemoya (PhD)", title: "Plenary Presentation | ICPAI-2026" },
      { url: "https://youtu.be/M5ZjqIbHmU8", speaker: "Dr. Yoshida Gonzales Ticona", title: "Keynote Presentation | ICPAI-2026" },
      { url: "https://youtu.be/gZ6YIJRGlh4", speaker: "Rutherford Pascal", title: "Keynote Presentation | ICPAI-2026" },
      { url: "https://youtu.be/K93lU5WXnXU", speaker: "Dr. Maigari Haruna Bello", title: "Plenary Presentation | ICPAI-2026" },
      { url: "https://youtu.be/SEb2IeRK584", speaker: "Kishore Bandela", title: "Plenary Presentation | ICPAI-2026" },
      { url: "https://youtu.be/-yYrQ5hOm8w", speaker: "Mr. Umesh Motwani", title: "Keynote Presentation | ICPAI-2026" },
      { url: "https://youtu.be/CdaZKLitk1U", speaker: "Praneetha Kotla", title: "Invited Presentation | ICPAI-2026" },
      { url: "https://youtu.be/agJoMS9VQEE", speaker: "Mr. Milan Rana", title: "Keynote Presentation | ICPAI-2026" },
      { url: "https://youtu.be/34cD8ismlQM", speaker: "Venkata Pruthvi Teja Pandugayala", title: "Invited Presentation | ICPAI-2026" },
      { url: "https://youtu.be/65_U1aEVLF0", speaker: "Rahul Amte", title: "Plenary Presentation | ICPAI-2026" },
      { url: "https://youtu.be/lSdzR9Q_6Hk", speaker: "Abhijith Neil Abraham", title: "Plenary Presentation | ICPAI-2026" },
      { url: "https://youtu.be/fOMn-hciYQU", speaker: "Ganesh Harke", title: "Plenary Presentation | ICPAI-2026" },
      { url: "https://youtu.be/RBRrdNHkUj4", speaker: "Prof. Alesa Durgaryan", title: "Invited Presentation | ICPAI-2026" }
    ],
    conclusion: [
      "The International Conference on Physical AI, Humanoid Robotics & Embodied Intelligence (ICPAI-2026) serves as an international platform for researchers, academicians, engineers, and innovators to share knowledge, present research, and explore emerging advancements in Physical AI and robotics. The conference covers six major research areas, including Embodied AI, Humanoid Robotics, Spatial Intelligence, Autonomous Systems, Neuromorphic Hardware, and Sim-to-Real Technologies.",
      "Through keynote speeches, plenary sessions, invited presentations, and peer-reviewed research contributions, ICPAI-2026 encourages innovation, interdisciplinary collaboration, and the practical application of advanced technologies. Its official proceedings with ISBN 978-81-183524-5-7 provide an academic reference for the presented research.",
      "Overall, ICPAI-2026 represents an important initiative towards connecting research with real-world technological applications and promoting the future development of intelligent, autonomous, and human-centred systems on a global platform."
    ]
  },
  "icgen-2026": {
    id: "icgen-2026",
    title: "Proceeding ICGEN-2026",
    date: "2026",
location: "Hybrid Mode / New Delhi & Global Virtual Access",
    isbn: "978-81-182375-1-8",
    description: "Official proceedings of the International Conference on Generative AI, Frontier Technologies & Intelligent Autonomous Systems (ICGEN-2026). Presenting groundbreaking research in Generative AI, Autonomous Agentic Orchestration, Sovereign Foundation Models, and Physical Deep-Tech, alongside executive recognition for leadership in enterprise digital transformation.",
    hidePapersAndIndexingStats: true,
    award: {
      title: "Leadership Excellence Award",
      subtitle: "Presented in Recognition of Outstanding Leadership",
      recipient: "Sanjay Kumar",
      designation: "IT Operations & Digital Transformation Expert",
      organization: "Enterprise IT & Digital Transformation, USA",
      image: "/conferences/icgen-2026-leadership-award-sanjay-kumar.jpg",
      description: "In recognition of distinguished enterprise leadership, pioneering advancements in large-scale IT operations, cloud architectures, and transformative contributions to modern digital ecosystems, the ICGEN-2026 International Conference proudly presents the Leadership Excellence Award to Sanjay Kumar.",
      highlights: [
        "Architecting resilient multi-cloud infrastructures and mission-critical enterprise platforms.",
        "Spearheading strategic IT operations and intelligent automation workflows across distributed global organizations.",
        "Guiding digital transformation initiatives that bridge traditional infrastructure with cutting-edge AI and data analytics.",
        "Demonstrating exceptional global leadership and mentorship across international technology communities."
      ]
    },
    detailedContent: {
      overview: [
        "The International Conference on Generative AI, Frontier Technologies & Intelligent Autonomous Systems (ICGEN-2026) is the premier global scientific and industry confluence dedicated to the most transformative technological shift of our generation: the rise of Generative AI, Autonomous Agentic Systems, Foundation Models, and Frontier Deep-Tech.",
        "Held in Hybrid Mode with interactive physical sessions and global virtual access, ICGEN-2026 convenes an elite international assembly of AI research scientists, Silicon Valley architects, European academic chairs, and prominent Non-Resident Indian (NRI) technology leaders from over 50 nations.",
        "The proceedings represent a curated body of academic and industrial research, addressing critical frontiers from foundation model architectures and multi-agent coordination to physical embodied intelligence, high-performance cloud operations, and trustworthy governance frameworks."
      ],
      thematicTracks: [
        {
          title: "Generative AI & Foundation Models",
          description: "Sovereign foundation models, multi-modal reasoning benchmarks, parameter-efficient fine-tuning, retrieval-augmented generation (RAG), and next-generation neural architectures."
        },
        {
          title: "Autonomous Agentic Systems & Orchestration",
          description: "Multi-agent collaboration, goal-directed autonomy, agentic workflows, deterministic execution guardrails, and self-improving cognitive systems."
        },
        {
          title: "Enterprise IT Operations & Digital Transformation",
          description: "Mission-critical cloud infrastructure, site reliability engineering, AIOps, high-availability distributed systems, and scalable enterprise modernization."
        },
        {
          title: "Physical AI, Robotics & Embodied Intelligence",
          description: "Vision-Language-Action (VLA) models, humanoid robotics, spatial computing, autonomous navigation, and cyber-physical digital twins."
        },
        {
          title: "Post-Quantum Security & Trustworthy Systems",
          description: "Quantum-safe cryptography, zero-trust enterprise security, privacy-preserving AI, and resilient cyber-defense mechanisms."
        },
        {
          title: "AI Governance, Ethics & Policy",
          description: "Algorithmic transparency, global compliance standards, AI safety red-teaming, and institutional governance frameworks."
        }
      ],
      editorialHighlights: [
        "Official ISBN Registration: Assigned ISBN 978-81-182375-1-8 ensuring permanent library cataloging and international bibliographic reference.",
        "Rigorous Double-Blind Peer Review: Each submission is evaluated by an international Technical Program Committee of distinguished domain experts.",
        "Permanent Digital Object Identifiers (DOI): Guaranteed permanent digital archiving and seamless citation tracking across global scientific repositories.",
        "Partner Journal Recommendations: Top-tier submissions fast-tracked for publication consideration in Scopus and Web of Science (WoS) indexed special issues."
      ]
    },
    videos: [
      { url: "https://youtu.be/ckWvuXaJAUk", speaker: "Damodhara Reddy Palavali", title: "Keynote Presentation | ICGEN-2026" },
      { url: "https://youtu.be/8y9xq7DZBLs", speaker: "Richard Afoakwah-Nti", title: "Keynote Presentation | ICGEN-2026" },
      { url: "https://youtu.be/xHgU2vD_Wuw", speaker: "Antara", title: "Paper Presentation | ICGEN-2026" },
      { url: "https://youtu.be/FR3dRc0EDzA", speaker: "Prof. Rehab Hegazy", title: "Keynote Presentation | ICGEN-2026" },
      { url: "https://youtu.be/Fq1N7pN3IWc", speaker: "FNU Lovleen Kaur", title: "Paper Presentation | ICGEN-2026" },
      { url: "https://youtu.be/-uwHeIxUhcU", speaker: "Vipin Das", title: "Keynote Presentation | ICGEN-2026" },
      { url: "https://youtu.be/7etKfsfmem4", speaker: "Abhishek Sutar", title: "Paper Presentation | ICGEN-2026" },
      { url: "https://youtu.be/P00PEPsDa3s", speaker: "Prathap Raghavan", title: "Keynote Presentation | ICGEN-2026" },
      { url: "https://youtu.be/GMSHTjueJYI", speaker: "Harshini Gadam", title: "Paper Presentation | ICGEN-2026" },
      { url: "https://youtu.be/tTCaw84jbwc", speaker: "Dr. Pallavi Omkar Sawant", title: "Keynote Address | ICGEN-2026" },
      { url: "https://youtu.be/03Nk4tn9qhk", speaker: "Dr. Ruth Abiola Adimula", title: "Keynote Presentation | ICGEN-2026" },
      { url: "https://youtu.be/WoBsAzssphg", speaker: "Sanjay Kumar", title: "Keynote Presentation | ICGEN-2026" },
      { url: "https://youtu.be/9kttwXlZAl4", speaker: "Dr. Montsheng Letsoalo", title: "Keynote Presentation | ICGEN-2026" },
      { url: "https://youtu.be/-xUL5rcEOiE", speaker: "Suresh Srinivasan", title: "Keynote Presentation | ICGEN-2026" },
      { url: "https://youtu.be/EF0-zz0ETwY", speaker: "Dr. Marek Wasiluk", title: "Keynote Presentation | ICGEN-2026" }
    ]
  },
  "aiforge-26": {
    id: "aiforge-26",
    title: "Proceeding AIFORGE 2026",
    date: "2026",
    description: "Official proceedings and presentations from the International Conference on Agentic Intelligence for Foundations, Orchestration, Research, Governance and Engineering (AIFORGE 2026).",
    videos: [
      "https://youtu.be/VeEkB4VtKgY",
      "https://youtu.be/vOQAjvSZMqM",
      "https://youtu.be/xut980IesMk",
      "https://youtu.be/ulZ4EwhZi5Q",
      "https://youtu.be/WMOJO4nlfXI",
      "https://youtu.be/wkWylcWr02s",
      "https://youtu.be/BT8Ei15-eYs",
      "https://youtu.be/kQB8PYq3Vno",
      "https://youtu.be/ArA87EykBCU",
      "https://youtu.be/C9zioy0cMlE",
      "https://youtu.be/jOleBaTuf6c",
      "https://youtu.be/C6NfHP_-WWw",
      "https://youtu.be/7Tdrtl-vAsU",
      "https://youtu.be/3VYRLMCOVgo",
      "https://youtu.be/VNCI9j2JQa4",
      "https://youtu.be/dJmGW1VWX0w"
    ]
  },
  "icaits-26": {
    id: "icaits-26",
    title: "Proceeding ICAITS-26",
    date: "2026",
    description: "Official proceedings and presentations from the International Conference on Artificial Intelligence & Intelligent Technology Systems (ICAITS-26).",
    videos: [
      "https://youtu.be/W0fjUwSOBJE",
      "https://youtu.be/Taf51th6xXk",
      "https://youtu.be/ZKErROWtHKI",
      "https://youtu.be/-Vca3iW3g8g",
      "https://youtu.be/H5OqtMlefKw",
      "https://youtu.be/Uu5lF5DKfc8",
      "https://youtu.be/ycau7w9AD3o",
      "https://youtu.be/WUYocAXmnAk",
      "https://youtu.be/PIJdSaoq76o",
      "https://youtu.be/TUGkMH1Jig4",
      "https://youtu.be/6Dd60RlN6kA"
    ]
  },
  "iccemb-26": {
    id: "iccemb-26",
    title: "Proceeding ICCEMB-26",
    date: "2026",
    description: "Official proceedings from the International Conference on Computer Science, Education, Medical and Business (ICCEMB-26).",
    videos: [
      { url: "https://youtu.be/YvStQzCwJu0", speaker: "Dr. Aida Mehrad", title: "Organizational Change Management in the Digital Age" },
      { url: "https://youtu.be/jOqUqje9u4Y", speaker: "Prof. Dr. G. A. Hinge", title: "Keynote Presentation" },
      { url: "https://youtu.be/hFJAwML-wOg", speaker: "Amit Kukker", title: "Keynote Presentation" },
      { url: "https://youtu.be/twORFj05SmY", speaker: "Dr. Marek Wasiluk", title: "AI in Medical Science" },
      { url: "https://youtu.be/fT3-4J49wyo", speaker: "Nadine Zeinoun", title: "Emotional Intelligence" },
      { url: "https://youtu.be/_lRKU-kWXrk", speaker: "Navin Kumar Chhibber", title: "Getting Ready for Post-Quantum Security" },
      { url: "https://youtu.be/tohOP6Haq3I", speaker: "Pankaj Arora", title: "Garbage In, Failure Out" },
      { url: "https://youtu.be/2rPpVN4eixk", speaker: "Dr. Shashi Bala Rai", title: "Use of AI in Teaching & Research" },
      { url: "https://youtu.be/ZG568Lr4Njs", speaker: "Aishwarya Tyagi", title: "Salesforce Innovation and Process Excellence" },
      { url: "https://youtu.be/TZo9LyI9Gcw", speaker: "Dr. Walida Ounruean", title: "Differentiated Instructions" },
      { url: "https://youtu.be/8nyv0CqSCTo", speaker: "Karan Kumar Ratra", title: "System-Triggered Customer Self-Remediation" },
      { url: "https://youtu.be/oJXkP4vankk", speaker: "Dr. Jitendra Pandey", title: "Opening Address" }
    ]
  },
  "icqadts-2026": {
    id: "icqadts-2026",
    title: "Proceeding ICQADTS-2026",
    date: "2026",
    description: "Official proceedings and presentations from the International Conference on Quantum-AI Driven Autonomous Digital Twin Systems (ICQADTS-2026).",
    videos: [
      "https://youtu.be/xuL3P-bBKgU",
      "https://youtu.be/Em2Pz6cYwoY",
      "https://youtu.be/0FmpMQE9FWY",
      "https://youtu.be/7YbMUU10CLs",
      "https://youtu.be/WernBsg8O7Q",
      "https://youtu.be/g7XJWAEwaDo",
      "https://youtu.be/jPzWRHmCyug",
      "https://youtu.be/8aILSGa5hBg",
      "https://youtu.be/Hdya75te1zM",
      "https://youtu.be/9bKh5GhIb2c",
      "https://youtu.be/dShRtaoWiVk",
      "https://youtu.be/afovSZ9CeeE"
    ]
  },
  "copy-of-proceeding-icaeset-2026-26": {
    id: "copy-of-proceeding-icaeset-2026-26",
    title: "Proceeding ICAIDSS-2026",
    date: "2026",
    description: "Official proceedings from the International Conference on Artificial Intelligence and Data Science Solutions.",
    videos: [
      "https://youtu.be/5FesuF9NCsA?si=dGvSfg_JP_N5Acoz",
      "https://youtu.be/7gOZPwm2ofs?si=dRRNCYZ_NpllBsFH",
      "https://youtu.be/STRttiIu_Yk?si=AFXiRTr6EDYqoA2G",
      "https://youtu.be/IC1OsPGVGsc?si=tni84cgtvvBfKt6Q",
      "https://youtu.be/Em0Haiohr5g?si=eF4uwc4pGyX6DPz-",
      "https://youtu.be/-YYG4z0ZjM8?si=zhrjZGTuUMJJ_ZPb",
      "https://youtu.be/Ty_rUYeDdks?si=6flNYgBm805Ec7Yr",
      "https://youtu.be/ajY0Y0PlC_I?si=A28sx0BUM2Xs6jsb"
    ]
  },
  "copy-of-proceeding-icnse-26": {
    id: "copy-of-proceeding-icnse-26",
    title: "Proceeding ICAESET-2026",
    date: "2026",
    description: "Full research compendium and journal abstracts from the ICAESET-2026 conference.",
    videos: ["PpccRDDsw1k", "ujuwrmFSCZQ", "TWzp3ADxfIc", "Xxs7Kpf7hT4", "u8gCmG1Qm8M", "EqtDxy590fg", "cDVmhL3SUzE", "FZRTxgOAL4Y"]
  },
  "copy-of-proceeding-ictet-26": {
    id: "copy-of-proceeding-ictet-26",
    title: "Proceeding ICNSE-26",
    date: "2026",
    description: "Published papers and author presentations from ICNSE-26 focusing on Networking and Software Engineering.",
    videos: ["WAu3ZK-aMCs", "wpLib8tqUIE", "tgQMY3oxIHQ", "YOJIRoZyHDo", "O1blIF-S36k", "wpXhq4XFfqU", "VD7L-JnF-3c", "8Q1RaaVd--M", "ziZk6ZH65jE"]
  },
  "copy-of-proceeding-icmess-26": {
    id: "copy-of-proceeding-icmess-26",
    title: "Proceeding ICTET-26",
    date: "2026",
    description: "Technology and Engineering Trends conference papers from ICTET-26.",
    videos: ["V3SIabuurjU", "ivagv4eUKMw", "qaH31wvepRs", "C8CIqoNOM64", "3bB9Tt9XgRE", "G61IgITTEL0", "49haAp1yEGI", "R2wuwgkvbTo", "-j5edNSt3RI", "g0-SUB_tCr4", "jke6pZyTvRA", "ELlIR_EJ-zQ", "RWHaBSxiD9c", "7-EBlGl7Ubk"]
  },
  "copy-of-proceeding-icasit-26": {
    id: "copy-of-proceeding-icasit-26",
    title: "Proceeding ICMESS-26",
    date: "2026",
    description: "Management, Economics, and Social Sciences conference proceeding archives.",
    videos: ["CEc9Jsc_kCc", "ALLLQmylkLo", "9Mo2hFyA9Jk", "F6JSF4hOASA"],
    papers: [
      {
        title: "Digital Ecosystems and The Future of Autonomous Agents",
        authors: "Dr. L. Kumar, Prof. S. Ramesh",
        pdfLink: "#"
      },
      {
        title: "Economic Impacts of Cloud Scalability in Enterprise Environments",
        authors: "Dr. A. Patel, Mr. J. Singh",
        pdfLink: "#"
      },
      {
        title: "Advances in Management Strategies for Tech Innovation",
        authors: "S. Desai, K. Joshi",
        pdfLink: "#"
      }
    ]
  },
  "proceeding-icasit-26": {
    id: "proceeding-icasit-26",
    title: "Proceeding ICASIT-26",
    date: "2026",
    description: "Advanced Science and Information Technology proceedings compendium.",
    videos: ["bqBRsRe8yAo", "7WN2uLBqkpw", "D8DxzPEe4Rs", "V3SIabuurjU", "_PloauKDo3I", "GIF8ljGrvBc", "8g2Aow3zMUA", "REa4QqDDuyA"]
  },
  "icmdia-25-1": {
    id: "icmdia-25-1",
    title: "Proceeding ICMDIA-25",
    date: "2025",
    description: "The International Conference on Multidisciplinary Developments in Innovation and Advancement (ICMDIA-25), held on December 14, 2025, successfully brought together researchers, academicians, and industry experts from across the globe. The conference featured insightful keynote sessions, technical presentations, and engaging discussions, highlighting emerging trends, innovative ideas, and interdisciplinary collaboration. ICMDIA-25 served as a dynamic platform for knowledge exchange and global academic networking.",
    videos: ["CEc9Jsc_kCc", "cRawYUUGvfE", "sK4t6-_YA0M", "WabTO7zXvWQ", "1lmwe5oqGxU", "-tWPmWroZmY", "KNRVvkplZtA", "cA1B82hXh8I", "jsaNkjwExeQ", "JyBorQ10xbA", "-FNVs3CNVwQ", "TFzKCm8tyns"]
  },
  "proceeding-icetsgc-25": {
    id: "proceeding-icetsgc-25",
    title: "Proceeding ICETSGC-25",
    date: "2025",
    description: "We are pleased to officially launch the Conference Proceedings of the International Conference on Emerging Technologies, Sustainability, and Global Collaboration (ICETSGC-25). This compilation brings together high-quality research papers, keynote contributions, and innovative ideas presented by scholars, academicians, and industry experts from around the world. The proceedings reflect the conference’s commitment to fostering global collaboration, advancing sustainable technological solutions, and promoting impactful research across diverse domains. We extend our sincere appreciation to all contributors, reviewers, and participants for their valuable efforts in making this publication a significant milestone in the ICETSGC series.",
    videos: ["9Mo2hFyA9Jk", "F6JSF4hOASA", "ombTUtaHuWA", "paKzapZAkC4", "5dpDefLhDDk"]
  },
  "icamet25": {
    id: "icamet25",
    title: "Proceeding ICAMET 2025",
    date: "2025",
    description: "International Conference on AI, Management, Engineering, and Technology (ICAMET 2025) held in Pune, India at Genba Sopanrao Moze College of Engineering, an accredited institution approved by AICTE and affiliated to Savitribai Phule Pune University. ISBN Number: 978-93-342-5206-4.",
    papers: [
      {
        title: "Integration of Artificial Intelligence in Engineering Paradigms",
        authors: "Dr. V. Sharma, Prof. P. Deshmukh",
        pdfLink: "#"
      },
      {
        title: "Algorithmic Efficiency in Network Security and Blockchain",
        authors: "Mr. T. Gupta, Dr. N. Patil",
        pdfLink: "#"
      },
      {
        title: "Next-Generation Materials for Electronics Engineering",
        authors: "A. Singh, M. Kaur",
        pdfLink: "#"
      },
      {
        title: "Strategic Management of AI Systems in Enterprise Resource Planning",
        authors: "Dr. K. Joshi, M. Iyer",
        pdfLink: "#"
      },
      {
        title: "Optimized Cloud Architectures for High-Performance Computing",
        authors: "Prof. S. Verma, Dr. R. Bhat",
        pdfLink: "#"
      }
    ]
  },

  "iceiis24": {
    id: "iceiis24",
    title: "Proceeding ICEIIS-2024",
    date: "2024",
    description: "International Conference on Edge AI & Intelligent Infrastructure Systems (ICEIIS-2024), focused on the deployment of intelligent systems at the edge, integrating AI with real-world infrastructure including smart cities, industrial automation, and IoT ecosystems. Date: 04 Feb 2024 | Virtual. The conference explores real-time intelligent systems operating under constrained environments, enabling scalable, energy-efficient, and adaptive infrastructure solutions.",
    papers: [
      {
        title: "Edge AI Frameworks for Real-Time Infrastructure Monitoring",
        authors: "Dr. R. Desai, Prof. A. Mehta",
        pdfLink: "#"
      },
      {
        title: "Optimizing IoT Ecosystems Through Intelligent Node Deployment",
        authors: "N. Kumar, S. Shah",
        pdfLink: "#"
      },
      {
        title: "Energy-Efficient Algorithms for Smart City Sensor Networks",
        authors: "Dr. M. Joshi, P. Bhat",
        pdfLink: "#"
      },
      {
        title: "Predictive Maintenance in Industrial IoT using Edge Intelligence",
        authors: "Dr. H. Wang, Prof. S. Lee",
        pdfLink: "#"
      },
      {
        title: "Latency Optimization in Cyber-Physical Systems at the Edge",
        authors: "Dr. E. Schmidt, M. Johansson",
        pdfLink: "#"
      }
    ]
  },
  "icaids-2024": {
    id: "icaids-2024",
    title: "Proceeding ICAIDS-2024",
    date: "2024",
    description: "International Conference on Autonomous AI & Distributed Intelligence Systems (ICAIDS-2024), bringing together researchers and practitioners exploring scalable artificial intelligence, multi-agent systems, and distributed intelligent architectures. Date: 10 March 2024 | Virtual Mode. The conference focuses on decentralized decision-making, autonomous system coordination, and resilient AI infrastructures.",
    papers: [
      {
        title: "Decentralized Decision-Making in Multi-Agent Systems",
        authors: "Dr. K. Raghavan, Dr. P. Iyer",
        pdfLink: "#"
      },
      {
        title: "Resilient Architectures for Autonomous AI Deployment",
        authors: "S. Nair, V. Menon",
        pdfLink: "#"
      },
      {
        title: "Trust and Verification in Distributed Intelligent Networks",
        authors: "Prof. R. Krishnan",
        pdfLink: "#"
      },
      {
        title: "Agentic AI Frameworks for Enterprise Supply Chain Optimization",
        authors: "Dr. M. Chen, A. Kumar",
        pdfLink: "#"
      },
      {
        title: "Zero-Trust Security Models in Decentralized Autonomous Systems",
        authors: "Dr. L. Silva, J. Patel",
        pdfLink: "#"
      }
    ]
  },
  "conference-proceedings": {
    id: "conference-proceedings",
    title: "Proceeding ICCINET-25",
    date: "2025",
    description: "The International Conference on Computational Intelligence and Emerging Technologies (ICCINET-25), held on October 25, 2025, proudly announces the official launch of its conference proceedings. The proceedings comprise a collection of peer-reviewed research papers presented during the conference, highlighting the latest advancements, innovative methodologies, and emerging applications in computational intelligence, machine learning, and smart technologies. This publication reflects the collaborative efforts of researchers, academicians, and industry experts from across the globe, contributing to the growing body of knowledge in intelligent systems and emerging technologies.",
    videos: ["g5v9ePzJCoY", "NFuRe39dIl4", "Y1lMMQOjvPo", "t_0RhQn7Esw", "79cjkRdtHl0", "v8dKQ--66qk", "ALLLQmylkLo", "xROSdLVB-_A", "7fUH0kegnu0", "ZvPg8uiHmfE"],
    papers: [
      {
        title: "An Exploration of Game-Based Learning and Incidental Learning",
        authors: "Gaura Kumar Gupta, Shubhangi Sachin Pharande",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_61dfcc3a38164d7c8c60e54efe7e41ea.pdf?index=true"
      },
      {
        title: "Sustainable Digital Transformation: Ethics and Security in Smart Organizations",
        authors: "Dr. Mrunal Pandit, Ashwini Mohite, Dr. Tanaji Dabade",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_77cd07b51ae7481790323616b9fc8f62.pdf?index=true"
      },
      {
        title: "Artificial Intelligence and Machine Learning: Foundations, Applications, and Future Directions",
        authors: "Dr. Shaikh Abdul Waheed, Prof. Vrushali More, Prof. Indranil Mukherjee",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_84c6325a69d640eeb23d596c6957ec5e.pdf?index=true"
      },
      {
        title: "Embodied Multimodal Artificial Intelligence for Real Time Physical Interaction",
        authors: "Pallavi Shingade, Mr. Rakesh Ramakrishna Pai, Dileep Kumar Pandiya",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_0ef09a31c4264e5298e7eafe785e530e.pdf"
      },
      {
        title: "Design of Artificial Intelligence Sensors Using Physics Tools",
        authors: "Dr. Tushar Jagdale, Shital Dhaigude, Dr S A Patil",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_8f152363b8b74f61bb5722b301e4f64c.pdf"
      },
      {
        title: "Smart Healthcare Assistant: AI Powered Chatbot For Remote Medical Support and Guidance.",
        authors: "Miss.Pawar Vrushali Subhash, Dr.D.B. Hanchate, Dr.S. S.Bere",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_4bd161e7b9744d53b83e4b55c71eef94.pdf"
      },
      {
        title: "Deep Learning Approaches for Predicting Student Academic Performance in Higher Education",
        authors: "Poornima Vishal Bhumkar, Dr.Suhas Pakhare, Ramesh Kakade, Pratik Mandlik, Dr. Tanaji Dabade",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_d886379f59794c5a96cc41e4179c3ae9.pdf"
      },
      {
        title: "A Computational Performance Analysis of Artificial Intelligence Models for Classification Tasks",
        authors: "Rohit Sunil Dhende",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_c871804bb98a44d180571d2dc43ca26e.pdf"
      },
      {
        title: "Leveraging Databases to Enhance Business Intelligence (BI) and Statistical Accuracy (SA)",
        authors: "Shubhangi Sachin Pharande, Gaurav Kumar Gupta, Dr. Tanaji Dabade",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_72507c3662fc452e99948ba44970a626.pdf?index=true"
      },
      {
        title: "Artificial Intelligence in the Construction Industry and Its Role in Building a Sustainable Future",
        authors: "Dr Sambhaji Patil, Dr. Ushadevi Patil, Prof. Salunkhe Abhijit Ashok, Dr Neha Patil",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_336e9096d9294e7183d2758f3cafa5cf.pdf"
      },
      {
        title: "Advancements and Applications of Artificial Intelligence: A Data-Driven Analysis",
        authors: "Neelam Jain, Dr. Dikshendra Sarpate, Vatsala Priya Indramohan, Prof.Pranjali N. Kharate, Deepak K. Sharma",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_8384e12d3df34505a5fc99ea633d88a3.pdf"
      },
      {
        title: "EBG for wireless communication",
        authors: "Pooja Kailas Raut, Dr. mrs.Vaishali M. Dhede, Dr. Rahul M. Muljakar",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_5008d902f5634160a6b828624e2a763d.pdf"
      },
      {
        title: "Design & optimization of AI-Integrated Devices using Physics Tools: A Review",
        authors: "Miss Shital Dhaigude, Dr Tushar Jagdale",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_54694b05b76d41feb26b384ecc4bf822.pdf"
      },
      {
        title: "Harnessing AI for Competitive Advantage in Marketing Management: A Futuristic Perspective",
        authors: "Amruta Kale Jadhav, Dipali Dhumal Jadhav, Seema Jadhav Pagare, Dr. Tanaji Dabade",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_5979e9af3f5d40eab642d07ea2366032.pdf"
      },
      {
        title: "AI and the Future of Education: Disruptions, Dilemmas and Directions",
        authors: "Mouhssin AIT EL MOUDEN, Bani KOUMACHI, Ali AIT SI MHAMED, Moulay Sadik MALIKI, Lahcen AIT IDIR",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_0cab9a8e6a074fdd84161cf9c14b8888.pdf"
      },
      {
        title: "An Analytical Review of Issues and Growth Prospects of Migrated Students from Satara to Pune",
        authors: "Sandhya Vijay Sankpal, Dr. Vishal Pandurang Deshmukh",
        pdfLink: "https://www.eminsphere.com/_files/ugd/30814e_da52d8b1002947c887a06378a1aef80b.pdf"
      }
    ]
  }
};
