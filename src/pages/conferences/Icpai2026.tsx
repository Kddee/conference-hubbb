import { useState, useEffect } from "react";
import SEOHead from "@/components/SEOHead";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Calendar,
  MapPin,
  Sparkles,
  ArrowRight,
  BookOpen,
  Users,
  Award,
  ShieldCheck,
  Clock,
  Globe,
  Cpu,
  Zap,
  Network,
  Database,
  HelpCircle,
  ChevronDown,
  ExternalLink,
  BadgeCheck,
  Building2,
  Bot,
  Mail,
  X
} from "lucide-react";

const CONFERENCE_TARGET_DATE = new Date("2026-12-20T09:00:00+08:00");

function useCountdown(target: Date) {
  const calc = () => {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };
  const [countdown, setCountdown] = useState(calc);
  useEffect(() => {
    const timer = setInterval(() => setCountdown(calc()), 1000);
    return () => clearInterval(timer);
  }, []);
  return countdown;
}

const conferenceData = {
  id: "ICPAI-2026",
  shortTitle: "ICPAI-2026",
  fullTitle: "International Conference on Physical AI, Humanoid Robotics & Embodied Intelligence",
  fullForm: "International Conference on Physical AI, Humanoid Robotics & Embodied Intelligence (ICPAI-2026)",
  isbn: "978-81-183524-5-7",
  theme: "From Foundation Models to Embodied Action: Humanoids, Spatial Intelligence & Autonomous World Models",
  tagline: "An International Scientific Forum Connecting Physical AI Researchers, Robotics Scholars, and Industry Practitioners",
  date: "20 December 2026",
  registrationDeadline: "18 December 2026",
  mode: "Hybrid Mode • Worldwide Virtual",
  registrationLink: "https://forms.gle/JEAh1X5JwAdPn4zT6",
  cmtLink: "https://cmt3.research.microsoft.com/ICPAI2026",
  
  about: [
    "The International Conference on Physical AI, Humanoid Robotics & Embodied Intelligence (ICPAI-2026) is an international scientific forum dedicated to bridging digital foundation models with real-world physical execution across Embodied AI, Humanoid Robotics, Spatial Computing, and Autonomous Cyber-Physical Systems.",
    "Held in Hybrid Mode on 20 December 2026, ICPAI-2026 brings together researchers, engineers, academic faculty, and industry practitioners across international institutions. The conference provides a double-blind peer-reviewed platform examining sensorimotor learning, whole-body dynamics, 3D world models, and physical autonomy.",
    "All accepted and registered papers will be published in official Conference Proceedings with assigned ISBN registration (ISBN: 978-81-183524-5-7) and submitted for discoverability in Google Scholar. Select high-caliber contributions may be recommended for consideration in partner Scopus and Web of Science (WoS) indexed special issues, subject to independent editorial evaluation."
  ],

  highlights: [
    { stat: "13", label: "Countries Represented", desc: "Confirmed international speaker roster" },
    { stat: "6", label: "Specialized Tracks", desc: "VLA models, Humanoids & Spatial AI" },
    { stat: "20 Dec", label: "Conference Date", desc: "One-day international conference" },
    { stat: "ISBN", label: "Official Proceedings", desc: "978-81-183524-5-7 assigned" }
  ],

  pillars: [
    {
      icon: Bot,
      title: "Embodied AI & Humanoids Focus",
      desc: "Anchored in transformative physical AI research: Vision-Language-Action (VLA) models, dexterous manipulation, and humanoid robotics."
    },
    {
      icon: Users,
      title: "Global Research & Industry Convergence",
      desc: "Engage with international scholars, academic faculty, and industry practitioners across engineering, computing, and applied sciences."
    },
    {
      icon: BookOpen,
      title: "ISBN Proceedings & Journal Consideration",
      desc: "Accepted and registered papers are published in official ISBN proceedings (978-81-183524-5-7). Select high-impact manuscripts may be recommended for partner Scopus/WoS journals, subject to editorial review."
    },
    {
      icon: Globe,
      title: "Accessible Hybrid Platform",
      desc: "Participate either on-site or virtually through interactive live sessions designed to accommodate delegates across global time zones."
    },
    {
      icon: ShieldCheck,
      title: "Double-Blind Peer Review",
      desc: "Rigorous technical screening by our international review committee ensuring objective evaluation and high academic credibility."
    },
    {
      icon: Award,
      title: "Prestigious Global Honors & Citations",
      desc: "Recognizing excellence through five global honors: Global Innovation Excellence, Industry Leadership, Research Impact, Emerging Professional, and Outstanding Presentation Awards."
    }
  ],

  tracks: [
    {
      id: "track-1",
      number: "01",
      icon: Cpu,
      title: "Embodied AI & Vision-Language-Action (VLA) Architectures",
      topics: [
        "End-to-end multimodal sensorimotor policies & action tokenization",
        "Vision-Language-Action (VLA) models for cross-embodiment generalization",
        "Reinforcement learning from human feedback for robotic teleoperation (RLHF-R)",
        "Self-supervised representation learning from massive video & interaction datasets",
        "Multimodal spatial reasoning and affordance prediction in complex environments"
      ]
    },
    {
      id: "track-2",
      number: "02",
      icon: Bot,
      title: "Humanoid Robotics, Dexterous Manipulation & Locomotion",
      topics: [
        "Bipedal dynamic locomotion, terrain adaptation & disturbance recovery",
        "Multi-fingered dexterous manipulation and tactile sensing integration",
        "Whole-body control (WBC) and model predictive control (MPC) frameworks",
        "Actuator design, high-torque density motors, and lightweight harmonic drives",
        "Human-robot collaboration, intuitive safety zones, and ergonomic co-presence"
      ]
    },
    {
      id: "track-3",
      number: "03",
      icon: Database,
      title: "Spatial Intelligence, World Models & 3D Neural Representations",
      topics: [
        "Generative 3D world models and predictive physics simulators",
        "Neural Radiance Fields (NeRFs) & 3D Gaussian Splatting for real-time robotic SLAM",
        "Geometric deep learning for 3D point cloud segmentation & semantic mapping",
        "Dynamic scene graph generation and temporal episodic spatial memory",
        "Visual odometry and LiDAR-inertial sensor fusion under extreme perceptual degradation"
      ]
    },
    {
      id: "track-4",
      number: "04",
      icon: Network,
      title: "Autonomous Vehicles, Aerial Drones & Multi-Robot Swarm Intelligence",
      topics: [
        "End-to-end autonomous driving foundation models and corner-case handling",
        "Decentralized multi-agent robot swarms and consensus-based task allocation",
        "Unmanned aerial vehicles (UAVs) for autonomous inspection, rescue & logistics",
        "Vehicle-to-Everything (V2X) communication protocols and collaborative sensing",
        "Fleet-level simulation, orchestration, and continuous over-the-air learning"
      ]
    },
    {
      id: "track-5",
      number: "05",
      icon: Zap,
      title: "Edge Neuromorphic Hardware & Real-Time Sensorimotor Actuation",
      topics: [
        "Event-based neuromorphic cameras and spiking neural networks (SNNs)",
        "Ultra-low latency edge tensor processing units (TPUs) for millisecond loop control",
        "Energy-efficient edge computing architectures for untethered mobile robots",
        "Embedded hardware-software co-design for high-bandwidth robotic proprioception",
        "Thermal management and power budgets in high-performance autonomous agents"
      ]
    },
    {
      id: "track-6",
      number: "06",
      icon: ShieldCheck,
      title: "Sim-to-Real Transfer, Industrial Twins & Safety Certification",
      topics: [
        "Domain randomization, system identification, and high-fidelity physics simulators",
        "Industrial digital twins for gigawatt-scale automated manufacturing lines",
        "Formal verification and fail-safe safety guarantees for autonomous robotics",
        "Adversarial robustness and cyber-physical security against physical spoofing",
        "International robotics standards, ISO compliance, and ethical autonomous deployment"
      ]
    }
  ],

  milestones: [
    {
      step: "01",
      title: "Call for Papers & Submissions",
      date: "Active & Open",
      desc: "Submissions portal accepting full research papers, work-in-progress, and technical abstracts."
    },
    {
      step: "02",
      title: "Paper / Abstract Submission Deadline",
      date: "13 December 2026",
      desc: "Final date to submit manuscripts for double-blind peer evaluation."
    },
    {
      step: "03",
      title: "Final Registration & Camera-Ready",
      date: "18 December 2026",
      desc: "Deadline for author registration and final publication-ready manuscript upload."
    },
    {
      step: "04",
      title: "International Conference Sessions",
      date: "20 December 2026",
      desc: "Keynote addresses, technical presentation tracks, live robotics demonstrations & global awards."
    }
  ],

  publication: [
    {
      title: "ISBN Conference Proceedings",
      img: "https://i.postimg.cc/VvnzKNKj/image.png",
      desc: "All accepted and registered papers will be published in official conference proceedings with an assigned ISBN Number (ISBN: 978-81-183524-5-7), supporting academic visibility, citation, and archival recognition."
    },
    {
      title: "Google Scholar Discoverability",
      img: "/google-scholar.svg",
      desc: "Published proceedings are prepared and submitted for discoverability, citation tracking, and broader international accessibility in Google Scholar."
    },
    {
      title: "Scopus & Web of Science Consideration",
      img: "https://i.postimg.cc/0NX5QF6x/image.png",
      desc: "Selected high-quality papers may be recommended for submission to partner journals indexed in Scopus and Web of Science, subject to independent peer review and editorial evaluation."
    },
    {
      title: "DOI & Digital Preservation",
      img: "/doi-logo.svg",
      desc: "Eligible manuscripts published in the official proceedings may be assigned a Digital Object Identifier (DOI), subject to publisher indexing arrangements, to support long-term accessibility."
    }
  ],

  awards: [
    {
      title: "Global Innovation Excellence Award",
      desc: "Recognizes outstanding innovation and visionary solutions.",
      badge: "Visionary Innovation"
    },
    {
      title: "Industry Leadership Award",
      desc: "Honors excellence in demonstrating significant industry impact and leadership.",
      badge: "Executive Leadership"
    },
    {
      title: "Research Impact Award",
      desc: "Awarded for exceptional contributions to research and technological advancement.",
      badge: "Scientific Advancement"
    },
    {
      title: "Emerging Professional Award",
      desc: "Celebrates promising talent and emerging leaders in the field.",
      badge: "Rising Talent"
    },
    {
      title: "Outstanding Presentation Award",
      desc: "Recognizes the most compelling, clear, and impactful presentation.",
      badge: "Delivery Excellence"
    }
  ],

  faqs: [
    {
      q: "What is the primary scope of ICPAI-2026?",
      a: "ICPAI-2026 centers on Physical Artificial Intelligence, Embodied AI, Humanoid Robotics, Vision-Language-Action models, 3D Spatial Computing, and Autonomous Cyber-Physical Systems."
    },
    {
      q: "Can international authors participate and present online?",
      a: "Yes. ICPAI-2026 operates in a fully hybrid format. Authors and delegates can present their research virtually with real-time Q&A and digital certificate issuance, or attend in person."
    },
    {
      q: "How are the conference proceedings published and indexed?",
      a: "All accepted and registered papers are published in the official Conference Proceedings with assigned ISBN registration (ISBN: 978-81-183524-5-7) and submitted for discoverability in Google Scholar. Eligible papers may receive DOI registration subject to publisher arrangements, and select high-quality manuscripts may be considered for partner Scopus and Web of Science special issues."
    },
    {
      q: "How does the peer-review process work?",
      a: "All submissions undergo double-blind peer review by qualified domain experts. Authors receive constructive review feedback within 3 to 5 business days from submission."
    }
  ],

  speakers: [
    {
      name: "Assoc. Prof. Dr. Dr. Beyza Karadede Ünal",
      designation: "Associate Professor",
      organization: "İzmir Kâtip Çelebi University",
      country: "Türkiye 🇹🇷",
      image: "/speakers/dr-beyza-karadede-unal.jpg",
      category: "Keynote Speaker",
      moreInfo: [
        "Assoc. Prof. Dr. Dr. Beyza Karadede Ünal is an Associate Professor in the Department of Orthodontics, Faculty of Dentistry, at İzmir Kâtip Çelebi University, Türkiye. She holds two doctoral degrees in Orthodontics and Histology and Embryology, combining expertise in clinical dentistry, craniofacial biology, and developmental sciences.",
        "Her research focuses on orthodontics, orthognathic surgery, craniofacial morphology, 3D imaging, digital dentistry, artificial intelligence, and sleep-related breathing disorders. She is actively engaged in international research collaborations, scientific publications, postgraduate supervision, and academic development.",
        "She has extensive experience in scientific publishing, academic book editing, international lectures, journal peer-review, and undergraduate and postgraduate dental education.",
        "Her current work emphasizes integrating Artificial Intelligence and digital technologies into craniofacial diagnosis, orthodontic assessment, and personalized treatment planning, contributing to advancements in modern dentistry."
      ]
    },
    {
      name: "Rowan Elselmy",
      designation: "Assistant Professor in Architecture",
      organization: "De Montfort University Dubai",
      country: "UAE 🇦🇪",
      image: "/speakers/rowan-elselmy.jpg",
      category: "Keynote Speaker",
      moreInfo: [
        "Rowan Elselmy is an architect, computational designer, researcher, and Assistant Professor at De Montfort University Dubai exploring the intersection of artificial intelligence, computational design, robotic fabrication, and emerging architectural technologies.",
        "Her research focuses on intelligent, performance-driven design workflows bridging digital computation and physical manufacturing—spanning robotic 3D printing, generative design, multi-objective optimization, AI-assisted design automation, large-scale additive manufacturing, and environmentally responsive architectural systems.",
        "A TEDx speaker and published researcher, she also advances architectural education by integrating AI-powered tools, interactive computational environments, and experimental making into design pedagogy."
      ]
    },
    {
      name: "Dr Vincenzo De Masi",
      designation: "Associate Professor",
      organization: "Guangdong University of Foreign Studies",
      country: "Guangzhou, China 🇨🇳",
      image: "/speakers/dr-vincenzo-de-masi.jpg",
      category: "Keynote Speaker",
      moreInfo: [
        "Dr Vincenzo De Masi is Associate Professor of Journalism and Communication at Guangdong University of Foreign Studies in Guangzhou, China, holding a PhD in Communication Sciences from the University of Lugano, Switzerland, where his doctoral work examined animation production and distribution in China.",
        "His research investigates generative artificial intelligence in audiovisual production—including synthetic media, creative authorship, and the relationship between human agency and automated systems—alongside virtual environments and metaverse applications in cultural heritage preservation and communication.",
        "Editor of Architectures, Governance, and Operational Realities in the Symbiotic Metaverse (IGI Global) and widely published on Chinese creative industries and digital media, he trained in cinematography and sound recording in Milan and directs the Italian Film Summer School in Veneto."
      ]
    },
    {
      name: "Rutherford Pascal",
      designation: "Founder & CEO",
      organization: "Glass Walls Leadership",
      country: "USA 🇺🇸",
      image: "/speakers/rutherford-pascal.jpg",
      category: "Keynote Speaker",
      moreInfo: [
        "Rutherford Pascal is Founder & CEO of Glass Walls Leadership and a certified John Maxwell Leadership Trainer, Coach, and Speaker dedicated to empowering individuals and organizations through keynote presentations, transformative leadership training, and coaching.",
        "With an extensive leadership track record in the pharmaceutical industry at Genzyme/Sanofi Corporation, he led multiple high-performing sales teams, spearheaded the market-leading launch of Novel Compound, and pioneered the R.I.S.E. initiative championing diversity, inclusivity, and empowerment—earning accolades including three-time Champion for Customers winner, Circle of Excellence, Summit Award, and Premier Award.",
        "Holding a Bachelor of Science from Arizona State University, he is actively engaged in community and leadership service, including board roles with the Vacaville Neighborhoods Boys and Girls Club and a proposed community bank focused on Veterans and first responders in Arizona, the United Way of the Bay Area Community Investment Council, and past presidency of Danville A.M. Toastmasters International."
      ]
    },
    {
      name: "JAZZER ARELLANO LOTO",
      designation: "Instructor III",
      organization: "Technical Education and Skills Development Authority | Torrijos Poblacion School of Arts and Trades",
      country: "Philippines 🇵🇭",
      image: "/speakers/jazzer-arellano-loto.png",
      category: "Keynote Speaker",
      moreInfo: [
        "Jazzer Arellano Loto is an Instructor III at Torrijos Poblacion School of Arts and Trades (TPSAT) under the Technical Education and Skills Development Authority (TESDA), Philippines, actively involved in technical-vocational education and training (TVET), competency-based training, curriculum and instructional materials development, digital learning, educational research, and workforce development.",
        "He has contributed to developing and implementing TVET training programmes that integrate digital learning platforms with practical, competency-based instructional approaches to strengthen training delivery and align vocational education with evolving industry needs.",
        "Advocating future-ready education, he explores integrating research, innovation, Physical AI, and humanoid robotics into workforce skills development—emphasizing a balance between technological innovation and human development to empower educators and learners."
      ]
    },
    {
      name: "Dr. Yoshida Gonzales Ticona",
      designation: "Full Professor & Academic Researcher",
      organization: "Valley Private University (Universidad Privada del Valle)",
      country: "Bolivia 🇧🇴",
      image: "/speakers/dr-yoshida-gonzales-ticona.png",
      category: "Keynote Speaker",
      moreInfo: [
        "Dr. Yoshida Gonzales Ticona is a Full Professor and academic researcher with over 15 years of experience in higher education at Valley Private University (Universidad Privada del Valle / UNIVALLE), Bolivia. Her areas of expertise encompass business management, international trade, financial management, and commercial engineering.",
        "Taking an interdisciplinary approach across management, economics, international business, and technology, her research examines digital transformation, organizational competitiveness, innovation, entrepreneurship, and institutional development—with special emphasis on emerging economies and Latin America.",
        "She also researches the transformation of higher education in the age of generative AI—focusing on competency-based learning, assessment practices, academic integrity, and critical thinking—and advocates human-centered innovation that translates knowledge and technology into long-term value creation."
      ]
    },
    {
      name: "Mr. Milan Rana",
      designation: "Software Architecture, Cloud Architecture, AIOps & Quantum Computing Expert",
      organization: "",
      country: "United States 🇺🇸",
      image: "/speakers/mr-milan-rana.jpg",
      category: "Keynote Speaker",
      moreInfo: [
        "Mr. Milan Rana is a technology professional focused on programming, database management, cloud technologies, and predictive analytics, passionate about exploring everyday opportunities through technology and developing practical solutions to emerging challenges.",
        "His technical expertise spans programming languages including Python, R, Java, C, C++, Groovy, and Node.js, alongside database and data technologies such as MySQL, Redis, and Hadoop.",
        "He also possesses knowledge of leading cloud and virtualization platforms—including Amazon Web Services (AWS), Microsoft Azure, and VMware—with key interests in predictive analytics, software development, cloud computing, and data-driven technological innovation."
      ]
    },
    {
      name: "Amb. Chief Dr. Rachael O. Iliemena-Ifeanyi.",
      designation: "ACA, ACTI, MAMSSRN | Associate Professor of Accounting",
      organization: "Nnamdi Azikiwe University",
      country: "Nigeria 🇳🇬",
      image: "/speakers/dr-rachael-o-iliemena-ifeanyi.jpg",
      category: "Keynote Speaker",
      moreInfo: [
        "Dr. Rachael Okwudili Iliemena-Ifeanyi is in the Department of Accountancy, Faculty of Management Sciences at Nnamdi Azikiwe University, Awka, Nigeria, holding a Ph.D. in Accounting, a Master's degree with Distinction, and a Bachelor's degree in Accountancy with First Class Honours.",
        "Her academic and research interests span Auditing and Forensic Accounting, Corporate Reporting, Management Accounting, Human Resource Management, and Firm and Environmental Sustainability, with numerous research articles, book contributions, and national and international conference presentations.",
        "Actively involved in academic leadership, research supervision, and editorial activities, she is an Associate Member of the Institute of Chartered Accountants of Nigeria (ICAN) and a member of the Association of Management and Social Sciences Researchers of Nigeria, dedicated to advancing accounting education and sustainable business practices."
      ]
    },
    {
      name: "Mr. Umesh Motwani",
      designation: "Technology & Engineering Leader",
      organization: "AI, Cloud Computing & Enterprise Architecture Expert",
      country: "USA 🇺🇸",
      image: "/speakers/mr-umesh-motwani.png",
      category: "Keynote Speaker",
      moreInfo: [
        "Mr. Umesh Motwani is a technology and engineering leader with over 15 years of experience in software engineering, artificial intelligence, cloud computing, and enterprise architecture.",
        "His expertise spans Generative AI, Agentic AI, distributed systems, and digital transformation, with a proven track record of designing and delivering mission-critical, scalable solutions for global enterprises across diverse industries.",
        "An IEEE member holding multiple cloud and AI certifications, he actively engages in technical research, peer reviewing, hackathon judging, and mentoring emerging technology professionals to drive innovation, engineering excellence, and meaningful business impact."
      ]
    },
    {
      name: "Dr. Mariam Ahmed Abu Alim",
      designation: "Associate Professor of Kinesiology and Sports Biomechanics",
      organization: "Yarmouk University",
      country: "Jordan 🇯🇴",
      image: "/speakers/dr-mariam-ahmed-abu-alim.jpg",
      category: "Keynote Speaker",
      moreInfo: [
        "Dr. Mariam Ahmed Abu Alim is an Associate Professor of Kinesiology and Sports Biomechanics at Yarmouk University, Jordan, holding a Ph.D. in Biomechanics and Sport Science from Auburn University, USA, with expertise spanning human movement science, biomechanics, motor learning, perceptual-cognitive performance, and AI in sport science.",
        "Vice President of the Arab Society for Biomechanics and Motor Behavior and former Assistant Dean for Quality Assurance and E-Learning, she has published research in international peer-reviewed journals and received multiple academic and research excellence awards.",
        "Her current research bridges human movement science with artificial intelligence, exploring how biomechanical principles and motor learning mechanisms can inform humanoid robotics, embodied intelligence, and adaptive human–machine interaction."
      ]
    },
    {
      name: "Prof. Dr. Aftab Yusuf Raj",
      designation: "Senior Consultant, Pediatrics & Neonatology",
      organization: "",
      country: "Dhaka, Bangladesh 🇧🇩",
      image: "/speakers/prof-dr-aftab-yusuf-raj.png",
      category: "Keynote Speaker",
      moreInfo: [
        "Prof. Dr. Aftab Yusuf Raj graduated from Sher-E-Bangla Medical College and trained in Pediatrics & Neonatology, serving across medical colleges and hospitals including several years as Associate Professor of Pediatrics and Neonatology.",
        "He completed specialized training in his field at the All India Institute of Medical Sciences (AIIMS), Calgary Medical University (Neonatology), and Alberta Children's Hospital, Canada, and has served as a Consultant at United Hospital in Dhaka, Bangladesh."
      ]
    },
    {
      name: "Shamsa Abdullah Rashid Al Sharji, MSc",
      designation: "Directorate General of Khoula Hospital",
      organization: "Ministry of Health, Muscat, Sultanate of Oman",
      country: "Muscat, Oman 🇴🇲",
      image: "/speakers/shamsa-al-sharji.jpg",
      category: "Keynote Speaker",
      moreInfo: [
        "Shamsa Abdullah Rashid Al Sharji is a Senior Nurse at Khoula Hospital, Oman, where she leads projects applying the seven pillars of clinical governance to preoperative and postoperative care, co-founded the ICU clinical governance framework, and previously served as Director of Nursing Affairs on secondment.",
        "Her quality-improvement work includes building the Neuro-Spine ERAS outcomes dashboard—where recorded complications fell from 42.1% to 25.9% across 165 cases—achieving fewer complications and shorter stays in elective craniotomy ERAS, and leading ICU pressure ulcer prevention as Acting Chair of the Pressure Ulcer Task Force to reach zero-case months.",
        "A national Lean Six Sigma Black Belt coach with clinical governance certification, she earned her BSc (Hons) and MSc in Advanced Practice at Cardiff University alongside postgraduate diplomas from the University of South Wales and Oman Specialized Nursing Institute, and won the Paper Presentation Award at the 2024 World Nursing Care Congress in Canada and third place for best abstract at MEAPEN 2025 in Dubai."
      ]
    },
    {
      name: "Amos Osikpemhi Onoshoze Ozemoya (PhD)",
      designation: "Researcher & Corporate Consultant",
      organization: "YASFAB GLOBAL EMPIRE LIMITED / Ahmadu Bello University, Zaria",
      country: "Nigeria 🇳🇬",
      image: "/speakers/dr-amos-ozemoya.jpg",
      category: "Plenary Speaker",
      moreInfo: [
        "Amos Osikpemhi Onoshoze Ozemoya is an Accounting and Finance researcher, business strategist, management consultant, and PhD researcher at Ahmadu Bello University, Nigeria, with multidisciplinary interests spanning financial reporting, strategic management, and Artificial Intelligence (AI).",
        "He has authored numerous scholarly articles on financial reporting quality and AI, examining how emerging technologies shape business innovation, intelligent decision-making, organizational competitiveness, and the future of work.",
        "His professional experience encompasses AI, financial analysis, business advisory, research consultancy, and developing business solutions—advocating the integration of sound financial principles, strategic thinking, and responsible technological adoption for sustainable organizational growth."
      ]
    },
    {
      name: "Dr. Maigari Haruna Bello",
      designation: "Academic Scholar & Researcher",
      organization: "Federal College of Education Yola",
      country: "Nigeria 🇳🇬",
      image: "/speakers/dr-maigari-haruna-bello.jpg",
      category: "Plenary Speaker",
      moreInfo: [
        "Dr. Maigari Haruna Bello is a Chief Lecturer at the Federal College of Education, Yola, Adamawa State, Nigeria, serving since 2006 in the School of Early Childhood Care and Primary Education. Holding a PhD (2024), Master's degree (2019), Postgraduate Diploma in Education, Bachelor's degree, and Nigeria Certificate in Education, his research centers on nomadic education, basic education, early childhood care, curriculum implementation, and inclusive education.",
        "He has authored a book on Islamic Studies and Moral Education along with peer-reviewed journal articles and book chapters, presented at national and international conferences, and attended capacity-building workshops with UNESCO, USAID, UNICEF, Save the Children, and the National Commission for Colleges of Education.",
        "In academic leadership, he currently serves as Deputy Director of Undergraduate Studies after previously serving as Head of Open and Distance Learning and School Coordinator, and is a journal reviewer, research instrument validator, former Commissioner of the Adamawa State House of Assembly Service Commission, and National Education and Training Officer of the National Tsangaya Education Integrated Initiatives of Nigeria."
      ]
    },
    {
      name: "Cyril Jamelot",
      designation: "Managing Director",
      organization: "Cecydi Communication Agency",
      country: "France 🇫🇷",
      image: "/speakers/cyril-jamelot.png",
      category: "Plenary Speaker",
      moreInfo: [
        "Cyril Jamelot is an international speaker, consultant, trainer, author, and professor in marketing, communication, storytelling, and management, and currently manages the communication agency CECYDI.",
        "A former international senior marketing executive at Coca-Cola, Yoplait, and Alpro, he helps companies and individuals stand out through creative strategies, inspiring leadership, and storytelling-driven communication for the digital era."
      ]
    },
    {
      name: "Assoc. Prof. Ts. Dr. Noor Suhana Binti Sulaiman",
      designation: "Dean, Research & Postgraduate Management (JPPS)",
      organization: "University College TATI (UC TATI)",
      country: "Malaysia 🇲🇾",
      image: "/speakers/dr-noor-suhana.jpg",
      category: "Plenary Speaker",
      moreInfo: [
        "Associate Professor Ts. Dr. Noor Suhana Sulaiman is Dean of the Department of Research and Graduate Management and a Senior Lecturer at University College TATI (UC TATI), Malaysia. Holding a PhD in Computer Science with over 15 years of experience in teaching, research, innovation, and academic leadership, her expertise spans cybersecurity, artificial intelligence, computer networks, network security, IoT security, and information security.",
        "She also serves as Postgraduate Coordinator at the Faculty of Computer, Media and Technology Management, Head of the CyNet Special Interest Group, Associate Editor-in-Chief of IJCCT, Global Executive Fellow at STREEAMD Mind RECORDS, Associate Researcher at the Terengganu Big Data Institute (TBDI), Research Fellow of the ICT Cluster, External Academic Advisor to Kolej Yayasan Pahang, Kolej Komuniti Kemaman, and DRB-HICOM University of Malaysia, and a Professional Assessment Panel Member of MBOT.",
        "As Principal Investigator on FRGS, STG, and Matching Grant projects, her research covers deep learning-based cardiac arrhythmia detection, cybersecurity awareness models, and digital learning security frameworks. A recipient of multiple national and international innovation awards, she actively supervises undergraduate and postgraduate students and mentors innovation groups."
      ]
    },
    {
      name: "Rahul Amte",
      designation: "Cloud Architect",
      organization: "",
      country: "United States of America 🇺🇸",
      image: "/speakers/rahul-amte.jpg",
      category: "Plenary Speaker",
      moreInfo: [
        "Rahul Amte is a Cloud Architect at Nivid Infotech Inc., USA, holding a Master's degree in Information Systems Technologies from Wilmington University, USA, with over 13 years of experience across Cloud Computing, Cloud Architecture, Platform Engineering, DevOps, Cloud Security, and Site Reliability Engineering (SRE).",
        "He has contributed to technology initiatives across healthcare, insurance, aviation, and government sectors—specializing in enterprise cloud transformation, infrastructure modernization, intelligent automation, and secure, scalable, resilient cloud-native solutions—with research interests spanning Artificial Intelligence, Multi-Cloud Architectures, DevSecOps, Serverless Computing, Cloud Automation, and Observability.",
        "Active in the academic and research community through scholarly publications, peer reviewing, keynote presentations, and international conferences, he focuses on integrating AI with cloud infrastructure and bridging academic research with practical industry applications."
      ]
    },
    {
      name: "Kishore Bandela",
      designation: "Civil & Construction Engineer",
      organization: "Western New England University",
      country: "United States of America 🇺🇸",
      image: "/speakers/kishore-bandela.jpg",
      category: "Plenary Speaker",
      moreInfo: [
        "Kishore Bandela (Western New England University) is a civil and construction engineer with 5+ years of onsite field and office experience across oil & gas, underground reservoir, commercial, and residential building projects with national and international firms. He holds a master's degree in construction management, a bachelor's degree in construction/civil engineering, and a diploma in civil engineering.",
        "Specializing in pre- and post-construction works, bridge maintenance, traffic safety, construction inspection, and contract compliance for state and federal infrastructure projects, he ensures structural integrity, material compliance, quality estimating aligned with MassDOT standards, and contract adherence for large-scale bridge maintenance.",
        "Proficient in advanced project management systems such as RMS-360, he recommends repair strategies based on field conditions and drives timely, efficient delivery of infrastructure projects to enhance public safety and transportation reliability."
      ]
    },
    {
      name: "Dr. Fouad Gamal Luxor",
      designation: "Founder & CEO – ThinkTank Consultancy | Co-Founder & Managing Partner – Mindset Sports Development",
      organization: "Chairperson – SMEs Consultancy Committee, Egyptian Chambers of Commerce",
      country: "Egypt 🇪🇬",
      image: "/speakers/dr-fouad-gamal-luxor.png",
      category: "Plenary Speaker",
      moreInfo: [
        "Dr. Fouad Luxor is a business development strategist, management consultant, entrepreneur, and executive serving as Founder and CEO of ThinkTank Business Development Consultancy, Co-Founder and Managing Partner of Mindset Sports Development, and Chairperson of the SMEs Consultancy Committee within the Egyptian Chambers of Commerce.",
        "He holds a PhD in Marketing from Ain Shams University, a Master's degree in Marketing from the Arab Academy for Science, Technology and Maritime Transport, and executive education in innovation and strategy at Harvard, with experience across corporate strategy, financial modeling, business valuation, restructuring, investment readiness, and international sports development.",
        "His work bridges academic insight and executive practice by integrating emerging technologies, artificial intelligence, and data-driven methodologies to drive sustainable growth, operational excellence, financial efficiency, and corporate governance."
      ]
    },
    {
      name: "Abhijith Neil Abraham",
      designation: "ML Inference Engineer and CEO",
      organization: "Vitalops.ai",
      country: "USA 🇺🇸",
      image: "/speakers/abhijith-neil-abraham.jpg",
      category: "Plenary Speaker",
      moreInfo: [
        "Abhijith Neil Abraham is an AI researcher, Machine Learning Engineer, and entrepreneur with over six years of experience building advanced AI systems, large language models, intelligent automation, and scalable software. As CEO of Vitalops.ai, he leads AI engineering, enterprise automation, LLM inference optimization, and agentic AI—and previously contributed to LLM optimization at Blackbox AI (serving 10M+ users), achieving over 2× speed improvements using vLLM and SGLang on NVIDIA Blackwell GPUs while delivering five products in ten months across supply chain and finance.",
        "His research and open-source contributions include BioSimCSE (ACL LOUHI Workshop) in biomedical NLP, TableQA (open-source NL-to-SQL project and publication), a co-authored chapter in Springer's Advanced Deep Learning for Engineers and Scientists (2021), and projects such as Openvibe, Datatune, Opendesk, Jako, and EasyEnergy spanning agentic coding, data transformation, and distributed ML.",
        "Having held engineering and leadership roles at Gomi.ai, Aecmaster, Autonomio, and Saama, he specializes in Generative AI, LLMs, multi-agent systems, GPU computing, NLP, and distributed systems. Holding a B.Tech in Electrical and Electronics Engineering from the College of Engineering, Trivandrum, India, he has also mentored more than 5,000 individuals."
      ]
    },
    {
      name: "Elizaveta Panfilova",
      designation: "Research Fellow",
      organization: "Federal Scientific Center of Psychological and Interdisciplinary Research, Moscow",
      country: "Russia 🇷🇺",
      image: "/speakers/elizaveta-panfilova.jpg",
      category: "Plenary Speaker",
      moreInfo: [
        "Elizaveta Panfilova obtained her degree in medical biophysics from the Russian National Research Medical University, researching localization methods for travelling EEG waves, and served as a Research Assistant (2022–2023) at the Institute of Higher Nervous Activity and Neurophysiology investigating high anxiety and performance, gaze behaviour, and physiological markers in obsessive-compulsive disorder (OCD).",
        "As a Research Fellow at the Federal Scientific Center of Psychological and Interdisciplinary Research in Moscow, she works on sports science projects while completing her PhD thesis at Moscow State University on the psychophysiological and cognitive features of elite athletes, including psychomotor reactions, visual behaviour, and mental skills.",
        "Throughout her research career, she has focused on applying innovative technologies—including biomedical signal acquisition and analysis, virtual reality environments, tracking systems and sensors, eye-tracking, and machine learning—to scientific investigation."
      ]
    },
    {
      name: "Ganesh Harke",
      designation: "AI Governance Expert, Financial Engineering, Financial Technology, Scalable & Distributed Systems",
      organization: "",
      country: "USA 🇺🇸",
      image: "/speakers/ganesh-harke.png",
      category: "Plenary Speaker",
      moreInfo: [
        "Ganesh Harke is a technology executive with over 18 years of experience driving transformation across financial services and technology through AI, scalable distributed systems, and innovation.",
        "An IEEE Senior Member holding a Master of Science degree in Financial Engineering, his expertise spans AI governance, financial engineering, financial services technology, and scalable systems—bringing a strong perspective on responsible innovation across complex, large-scale enterprise systems."
      ]
    },
    {
      name: "Chayma HOUMAMI",
      designation: "PhD Researcher in Management Sciences | Administrator at the General Directorate of Taxation (DGI) | APJI Regional Coordinator",
      organization: "",
      country: "Morocco 🇲🇦",
      image: "/speakers/chayma-houmami.jpg",
      category: "Plenary Speaker",
      moreInfo: [
        "Chayma HOUMAMI is a PhD Researcher in Management Sciences at Cadi Ayyad University, Marrakech, Morocco, serving as Administrator at the General Directorate of Taxation (DGI) and APJI Regional Coordinator for Morocco.",
        "Bringing nine years of experience in the banking sector alongside public administration experience, her research focuses on digital transformation, omnichannel banking, technology adoption, customer experience, and artificial intelligence."
      ]
    },
    {
      name: "Rajnish Singh",
      designation: "Senior Technical Program Manager",
      organization: "",
      country: "United States 🇺🇸",
      image: "/speakers/rajnish-singh.jpg",
      category: "Plenary Speaker",
      moreInfo: [
        "Rajnish Singh is an AI & Digital Transformation Leader and Senior Technical Program Manager with over 15 years of experience driving technology innovation and enterprise transformation for Fortune 100 organizations across healthcare, life sciences, pharmaceuticals, banking, and financial services—specializing in patient-facing AI solutions, AI-driven clinical trials, digital humans, Generative AI, LLMs, RAG, conversational AI, and agentic AI.",
        "In healthcare and life sciences, he advances clinical trial innovation through AI-powered patient engagement, personalized therapy education, and digital-human experiences that simplify complex clinical information and improve accessibility, alongside enterprise-scale cloud, automation, and customer experience modernization.",
        "Committed to responsible, human-centered AI grounded in privacy, informed consent, transparency, ethical AI governance, and human oversight, he speaks at ICPAI-2026 on reimagining clinical trials through AI-powered digital humans and embodied intelligence."
      ]
    },
    {
      name: "Prof. Daisy Mae R. Bongtiwon",
      designation: "Professor",
      organization: "Eulogio Amang Rodriguez Institute of Science & Technology",
      country: "Philippines 🇵🇭",
      image: "/speakers/prof-daisy-mae-bongtiwon.jpg",
      category: "Invited Speaker",
      moreInfo: [
        "Prof. Daisy Mae R. Bongtiwon is an Associate Professor II at the Eulogio “Amang” Rodriguez Institute of Science and Technology (EARIST), where she integrates artificial intelligence into STEM instruction, leads STEM and AI youth initiatives, and develops digital learning resources such as the Physics Digital Learning Support System. Recipient of EARIST's 2023 Best Research Award, she also completed specialized training at the Philippine Nuclear Research Institute.",
        "She has authored works on STEMified instruction and AI-integrated personalized learning, and has spoken at conferences in Singapore, Vietnam, and the United States—including the 2024 NSTA conference in Denver and 2026 engagements at the University of Houston–Clear Lake, Houston City College, and SEAMEO CPRN."
      ]
    },
    {
      name: "Alesa Durgaryan",
      designation: "Professor, European University of Armenia | Academic Director, Italian Business School in Armenia",
      organization: "President, ASPIRE Training and Development",
      country: "Armenia 🇦🇲",
      image: "/speakers/alesa-durgaryan.jpg",
      category: "Invited Speaker",
      moreInfo: [
        "Prof. Alesa Durgaryan is a university lecturer, international speaker, and teacher educator in Armenia, lecturing at the European University of Armenia, serving as Academic Director at the Italian Business School in Armenia, and leading ASPIRE Training and Development as President. She holds a PhD in Pedagogical Sciences from Armenian State Pedagogical University named after Khachatur Abovyan and master's degrees in Psychology and Foreign Languages.",
        "Her teaching and training span EFL/ESL, English for specific purposes, and TOEFL/IELTS preparation, including lecturing at ELTA University in the Czech Republic and teacher training with EduArmenia, the British Council in Armenia, and ITTI Armenia.",
        "She has represented Armenia in international education projects, published scholarly articles on English language teaching and digital tools in teacher development, and completed continuing professional development in TESOL, TKT modules, business English, and CLIL."
      ]
    },
    {
      name: "Venkata Pruthvi Teja Pandugayala",
      designation: "Senior Data Engineer",
      organization: "LatentView Analytics",
      country: "United States 🇺🇸",
      image: "/speakers/venkata-pruthvi-teja-pandugayala.jpg",
      category: "Invited Speaker",
      moreInfo: [
        "Venkata Pruthvi Teja Pandugayala is a Data Engineering professional holding a Master's degree in Computing from Wichita State University and currently serving as a Senior Data Engineer at LatentView Analytics.",
        "With technical expertise spanning Power BI, Snowflake, Matillion, and data pipeline development, he builds near real-time data pipelines, optimizes data models, and collaborates with backend engineering teams to enhance data integration, processing efficiency, and analytical capabilities.",
        "His work focuses on modern data engineering, cloud-based data platforms, business intelligence, and scalable data architecture to drive data-driven decision-making."
      ]
    },
    {
      name: "Krittagan Charlie Dhoppupa",
      designation: "Associate Professor, Muban Chombueng Rajabhat University | Faculty of Education",
      organization: "Specialist in Education, Curriculum and Instructional Development, Outcome-Based Education (OBE), and Thai Language Education",
      country: "Thailand 🇹🇭",
      image: "/speakers/krittagan-charlie-dhoppupa.png",
      category: "Invited Speaker",
      moreInfo: [
        "Krittagan Charlie Dhoppupa has over 20 years of teaching experience across primary, vocational, and higher education levels, specializing in curriculum and instructional development and teaching Thai as a mother tongue.",
        "His research centers on interdisciplinary integration—including short-term special education courses for early childhood and primary teachers under the Kru-Rak-Tin project, the Thainess Curriculum for the Western Central Region in the Trend of Digital Transformation, and textbooks on Outcome-Based Education (OBE) curricula—and currently explores using technological media to address Thai listening, speaking, reading, and writing challenges in small-sized schools."
      ]
    },
    {
      name: "Anish Baheti",
      designation: "Human Performance & Wellbeing Speaker, Certified Ikigai Coach, author and 4x TEDx Speaker",
      organization: "",
      country: "Australia 🇦🇺",
      image: "/speakers/anish-baheti.jpg",
      category: "Invited Speaker",
      moreInfo: [
        "Anish Baheti is a Human Performance & Wellbeing Speaker, Certified Ikigai Coach, Award Winning Author, and Founder of Train My Brain®, working at the intersection of human performance, wellbeing, self-awareness, and purpose.",
        "A Chartered Accountant holding an MBA in Accounting & Finance from the University of Technology Sydney, he brings nearly two decades of experience across education, professional development, human behaviour, and experiential learning—exploring resilience, emotional wellbeing, Ikigai, and meaningful performance through proprietary experiences including Brain Mapping, The Life Deck®, and 3 6 9 12™ Meditation.",
        "Through Train My Brain®, he creates and delivers high-impact learning experiences across corporate leadership, education, entrepreneurship, TEDx stages, conferences, and universities in India and internationally."
      ]
    },
    {
      name: "Professor Sunday Ijuo Ukpata",
      designation: "(Adjunct) Dean, Postgraduate School",
      organization: "Kwararafa University Wuakri",
      country: "Nigeria 🇳🇬",
      image: "/speakers/prof-sunday-ijuo-ukpata.jpg",
      category: "Invited Speaker",
      moreInfo: [
        "Professor Sunday Ijuo Ukpata is a Professor of Business Management at Federal University Wukari, Nigeria, specializing in Organizational Behavior and Human Resource Management, and currently serves as Adjunct Dean of the Postgraduate School at Kwararafa University, Wukari, where he also served as Acting Vice-Chancellor (August–September 2026).",
        "With concurrent university service spanning 24 years in Federal and 20 years in Private institutions, he has led strategic academic delivery and managed an NGN 580 million internally generated revenue university budget.",
        "An international consultant to the United Nations and World Bank projects, he has led cross-border teams across four ECOWAS countries and national programmes in Nigeria's six geopolitical zones, including a USD 240,000 UNICEF FCDO-funded programme consultancy and an NGN 6.8 million cross-border market survey."
      ]
    },
    {
      name: "Vivekanand Raikar",
      designation: "Industry Practitioner and Independent Researcher",
      organization: "",
      country: "Austin, Texas, USA 🇺🇸",
      image: "/speakers/vivekanand-raikar.jpg",
      category: "Invited Speaker",
      moreInfo: [
        "Vivekanand Raikar is a Cloud, DevOps, and Digital Transformation professional with over 19 years of experience in software engineering, enterprise automation, cloud infrastructure, and technology modernization across Oracle Cloud Infrastructure (OCI), Amazon Web Services (AWS), and Microsoft Azure—spanning DevOps, DevSecOps, CI/CD automation, infrastructure as code, container orchestration, cloud security, and observability.",
        "Throughout his career at organizations including Oracle, Finastra, and Driscoll’s, he has driven enterprise cloud transformation, infrastructure modernization, secure software delivery, and operational excellence.",
        "His research focuses on Artificial Intelligence, Agentic AI, autonomous infrastructure, intelligent automation, and AI-driven DevSecOps architectures—authoring the Architecture-Aware Agentic DevOps Framework (AAADF) and researching AIDM-DevSecOps for secure multi-cloud infrastructure—while also contributing as Best Judge Award recipient at the Orion Global Hackathon 2026 and Session Judge at ICCIS 2026."
      ]
    },
    {
      name: "Dr. Allama ELMEHDI",
      designation: "GCC Director",
      organization: "Biotechnology Business Institute Cambridge (BBIC)",
      country: "Dubai, UAE 🇦🇪",
      image: "/speakers/dr-allama-elmehdi.jpg",
      category: "Invited Speaker",
      moreInfo: [
        "Dr. Allama ELMEHDI is a Global Health Investment & Innovation Strategist and GCC Director at the Biotechnology Business Institute Cambridge (BBIC), advancing biotechnology, healthcare innovation, executive education, and strategic partnerships across the Gulf region.",
        "She is a Visiting Research Fellow and Expert at UNU-CRIS focusing on nature, climate, health, and health-system resilience, as well as a Fellow at the Center for Global Health Security & Diplomacy (CGHSD).",
        "With a medical background, an MBA in Biotechnology and International Business Administration, and postgraduate training in health economics and financing, her expertise spans healthcare robotics compliance, digital health, pharmaceutical market access, health diplomacy, and building resilient health systems across conflict zones, emerging markets, Africa, and the GCC."
      ]
    },
    {
      name: "Dr. (Cand) Diyan Parwatiningtyas",
      designation: "Lecturer, Department of Physics",
      organization: "Indonesia Defense University",
      country: "Indonesia 🇮🇩",
      image: "/speakers/dr-diyan-parwatiningtyas.jpg",
      category: "Invited Speaker",
      moreInfo: [
        "Diyan Parwatiningtyas earned her bachelor's degree in Physics from Padjadjaran University (2001) and master's degree in Engineering Physics from Bandung Institute of Technology (2007), and is currently pursuing her Ph.D. in Physics (Geophysics) at Universitas Brawijaya Malang while serving as a Lecturer in the Department of Physics at Indonesia Defense University, Bogor, Indonesia.",
        "Her applied geophysics research investigates structural geology across plate-tectonics sequences alongside developing numerical models for fault movement, identifying slip planes in landslide-prone areas, and characterizing subsurface aquifers and mineral deposits.",
        "She has further extended her research into manufacturing—developing water desalination systems utilizing mineral rock formulations—as well as renewable energy and waste recycling technologies."
      ]
    },
    {
      name: "Ajay Vutukuri",
      designation: "Software Engineering, AI & Cloud Architect",
      organization: "",
      country: "United States 🇺🇸",
      image: "/speakers/ajay-vutukuri.jpg",
      category: "Invited Speaker",
      moreInfo: [
        "Ajay Vutukuri is a Software Engineering, AI & Cloud Architect at Amazon in Seattle working on large-scale data infrastructure, specializing in cloud capacity automation and AI-driven operations to provision, scale, and run cloud storage safely—including automation at Amazon S3 and serving as technical lead on an Amazon Bedrock generative AI operational assistant.",
        "Previously, at Indiana University's Cyberinfrastructure for Network Science Center, he built data-quality and visualization tools for the NIH Human Reference Atlas, and at Tata Consultancy Services worked on an IoT system processing device data through machine learning models and a cloud data pipeline.",
        "Focused on making data and AI infrastructure dependable at scale, he brings this perspective to physical AI, supporting cloud systems where robots store sensor data, train models, and deploy updates safely."
      ]
    },
    {
      name: "Sulaiman Kafeero",
      designation: "Chief Executive Officer & Monitoring, Evaluation and Learning (MEL) Specialist",
      organization: "Muslim Centre for Justice and Law (MCJL)",
      country: "Uganda 🇺🇬",
      image: "/speakers/sulaiman-kafeero.png",
      category: "Invited Speaker",
      moreInfo: [
        "Sulaiman Kafeero is a Ugandan Monitoring, Evaluation and Learning (MEL) specialist, action researcher, author of 12 books on research and evaluation, and Chief Executive Officer of the Muslim Centre for Justice and Law (MCJL) with over 20 years of social development experience across civil society, public institutions, and international partners.",
        "His expertise spans programme design, results-based management, outcome harvesting, data analysis, participatory learning, and knowledge management—advancing access to justice, disability inclusion, religious minority rights, youth development, peacebuilding, and preventing violent extremism.",
        "From 2023 to 2025 he chaired the Uganda Knowledge Management, Monitoring, Evaluation and Learning Technical Working Group of the Joint Initiative for Strategic Religious Action, and since 2016 has mentored 14 learners in partnership with Jönköping University (Sweden) and the Mwanza Cotton Project (Tanzania)."
      ]
    },
    {
      name: "Praneetha Kotla",
      designation: "Lead RPA Developer & Solutions Architect",
      organization: "IEEE Senior Member | IEEE Charlotte Section Vice Chair",
      country: "United States of America 🇺🇸",
      image: "/speakers/praneetha-kotla.jpg",
      category: "Invited Speaker",
      moreInfo: [
        "Praneetha Kotla is a Lead RPA Developer and Solutions Architect with over 12 years of IT experience specializing in intelligent automation, artificial intelligence, enterprise digital transformation, robotic process automation, generative AI, intelligent document processing, and cloud automation architecture.",
        "Leading cross-functional teams to drive operational efficiency, modernization, and cost optimization, she also contributes actively through IEEE (Senior Member & Charlotte Section Vice Chair), Carolina Women in Tech, and Women In Product—championing responsible AI adoption, mentorship, and diversity in technology."
      ]
    }
  ],
};

const speakerSections = [
  {
    id: "keynote-speakers",
    title: "Keynote Speakers",
    subtitle: "Leading authorities delivering flagship keynote addresses at ICPAI-2026.",
    badgeClasses: "bg-primary/15 text-primary border-primary/30",
    speakers: conferenceData.speakers.filter((s) => s.category === "Keynote Speaker"),
  },
  {
    id: "plenary-speakers",
    title: "Plenary Speakers",
    subtitle: "Distinguished experts presenting plenary perspectives across science, healthcare, and leadership.",
    badgeClasses: "bg-accent/15 text-accent border-accent/30",
    speakers: conferenceData.speakers.filter((s) => s.category === "Plenary Speaker"),
  },
  {
    id: "invited-speakers",
    title: "Invited Speakers",
    subtitle: "Renowned scholars and institutional directors sharing invited research insights.",
    badgeClasses: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    speakers: conferenceData.speakers.filter((s) => s.category === "Invited Speaker"),
  },
];

interface SpeakerProfile {
  name: string;
  designation: string;
  organization: string;
  country: string;
  image: string;
  category: string;
  moreInfo?: string[];
}

const SpeakerCard = ({
  speaker,
  badgeClasses,
  isOpen,
  onOpenChange,
}: {
  speaker: SpeakerProfile;
  badgeClasses: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const card = (
    <Card className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] max-w-sm group relative overflow-hidden rounded-3xl bg-card/60 border border-white/10 hover:border-primary/50 backdrop-blur-md p-6 flex flex-col items-center text-center shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/20 transition-all" />

      {/* Category Badge */}
      <div className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full border mb-4 shadow-sm uppercase tracking-wider ${badgeClasses}`}>
        <Sparkles className="h-3 w-3" />
        <span>{speaker.category}</span>
      </div>

      {/* Headshot Portrait Frame */}
      <div className="relative w-40 h-48 sm:w-44 sm:h-52 mb-4 overflow-hidden rounded-2xl border-2 border-primary/30 bg-[#030914] shadow-md group-hover:border-primary group-hover:shadow-primary/20 transition-all shrink-0">
        <img
          src={speaker.image}
          alt={speaker.name}
          className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Country Badge */}
      <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/25 mb-3 shadow-sm">
        <span>{speaker.country}</span>
      </div>

      {/* Speaker Name */}
      <h4 className="font-serif font-bold text-xl text-white mb-2 group-hover:text-primary transition-colors leading-snug">
        {speaker.name}
      </h4>

      {/* Designation */}
      <p className="text-xs sm:text-sm font-semibold text-accent mb-2 leading-relaxed">
        {speaker.designation}
      </p>

      {/* Organization */}
      {speaker.organization && (
        <p
          className={`text-xs text-muted-foreground leading-relaxed${
            speaker.moreInfo
              ? " mb-4"
              : " pt-2 mt-auto border-t border-white/5 w-full"
          }`}
        >
          {speaker.organization}
        </p>
      )}

      {/* More Info Trigger */}
      {speaker.moreInfo && (
        <div className="mt-auto w-full pt-3 border-t border-white/10">
          <PopoverTrigger asChild>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors py-1 px-3 rounded-full hover:bg-primary/10 cursor-pointer"
            >
              <span>More Info</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </PopoverTrigger>
        </div>
      )}
    </Card>
  );

  if (!speaker.moreInfo) {
    return card;
  }

  return (
    <Popover open={isOpen} onOpenChange={onOpenChange}>
      <PopoverPrimitive.Anchor asChild>{card}</PopoverPrimitive.Anchor>
      <PopoverContent
        side="right"
        align="center"
        sideOffset={12}
        collisionPadding={16}
        className="relative w-[calc(100vw-2rem)] sm:w-[28rem] max-h-[75vh] overflow-y-auto bg-[#0B1324] border border-primary/30 text-slate-200 p-5 sm:p-6 rounded-2xl shadow-2xl"
      >
        <div className="space-y-3 pr-6 text-xs sm:text-sm leading-relaxed text-slate-200 text-left">
          {speaker.moreInfo.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <PopoverPrimitive.Close
          type="button"
          className="absolute right-3.5 top-3.5 rounded-sm opacity-70 text-slate-200 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </PopoverPrimitive.Close>
      </PopoverContent>
    </Popover>
  );
};

const Icpai2026 = () => {
  const countdown = useCountdown(CONFERENCE_TARGET_DATE);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openSpeaker, setOpenSpeaker] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-[#050B14] text-foreground selection:bg-primary selection:text-primary-foreground font-sans relative overflow-hidden">
      {openSpeaker !== null && (
        <div
          data-testid="speaker-popup-backdrop"
          aria-hidden="true"
          onClick={() => setOpenSpeaker(null)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[3px] transition-opacity duration-200"
        />
      )}
      <SEOHead
        title="ICPAI-2026 | International Conference on Physical AI, Humanoid Robotics & Embodied Intelligence"
        description="Join ICPAI-2026 on 20 December 2026. An international conference exploring Physical AI, Humanoids, VLA models, and Autonomous Robotics. Official ISBN Conference Proceedings & Peer-Reviewed Research."
        canonical="https://www.eminsphere.com/icpai-2026"
        schema={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: conferenceData.fullTitle,
          description: conferenceData.theme,
          startDate: "2026-12-20T09:00:00+08:00",
          endDate: "2026-12-20T19:00:00+08:00",
          eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: {
            "@type": "VirtualLocation",
            name: conferenceData.mode,
            url: "https://www.eminsphere.com/icpai-2026"
          },
          organizer: {
            "@type": "Organization",
            name: "EminSphere™",
            url: "https://www.eminsphere.com"
          },
          workFeatured: {
            "@type": "Book",
            name: "ICPAI-2026 Official Conference Proceedings",
            isbn: conferenceData.isbn
          }
        }}
      />

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-150px] left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[140px]" />
        <div className="absolute top-[100px] right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[140px]" />
      </div>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-white/10">
        <div className="container max-w-6xl mx-auto px-4 text-center">
          
          {/* Top Category Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
            <Sparkles className="h-4 w-4" />
            <span>International Conference • December 2026</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-white mb-4 sm:mb-6 leading-tight max-w-5xl mx-auto">
            {conferenceData.fullTitle}
          </h1>

          {/* ISBN for Conference Proceedings */}
          <div className="inline-flex items-center justify-center gap-2.5 px-4 sm:px-5 py-2 rounded-full bg-accent/10 border border-accent/30 text-slate-200 text-xs sm:text-sm md:text-base font-medium mb-6 backdrop-blur-sm shadow-sm">
            <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-accent shrink-0" />
            <span>
              ISBN No. for conference proceedings :{" "}
              <span className="font-mono font-bold text-accent tracking-wider">
                {conferenceData.isbn}
              </span>
            </span>
          </div>

          {/* Subtitle / Theme */}
          <p className="text-lg sm:text-2xl font-serif text-accent font-semibold mb-4 max-w-4xl mx-auto">
            "{conferenceData.theme}"
          </p>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            {conferenceData.tagline}
          </p>

          {/* COUNTDOWN TIMER */}
          <div className="max-w-xl mx-auto mb-10 p-4 sm:p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3 font-semibold flex items-center justify-center gap-2">
              <Clock className="h-3.5 w-3.5 text-accent" /> Countdown to Conference Sessions
            </div>
            <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
              <div className="bg-black/40 rounded-xl p-2 sm:p-3 border border-white/5">
                <div className="text-xl sm:text-3xl font-black text-primary font-mono">{countdown.days}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground uppercase font-medium">Days</div>
              </div>
              <div className="bg-black/40 rounded-xl p-2 sm:p-3 border border-white/5">
                <div className="text-xl sm:text-3xl font-black text-primary font-mono">{countdown.hours}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground uppercase font-medium">Hours</div>
              </div>
              <div className="bg-black/40 rounded-xl p-2 sm:p-3 border border-white/5">
                <div className="text-xl sm:text-3xl font-black text-primary font-mono">{countdown.minutes}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground uppercase font-medium">Mins</div>
              </div>
              <div className="bg-black/40 rounded-xl p-2 sm:p-3 border border-white/5">
                <div className="text-xl sm:text-3xl font-black text-accent font-mono">{countdown.seconds}</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground uppercase font-medium">Secs</div>
              </div>
            </div>
          </div>

          {/* Quick Meta Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-10">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-sm">
              <Calendar className="h-4 w-4 text-primary" />
              <span>Conference: {conferenceData.date}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-sm">
              <Clock className="h-4 w-4 text-accent" />
              <span>Reg Closes: {conferenceData.registrationDeadline}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-sm">
              <MapPin className="h-4 w-4 text-accent" />
              <span>{conferenceData.mode}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-sm">
              <BookOpen className="h-4 w-4 text-primary" />
              <span>ISBN: {conferenceData.isbn}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-sm">
              <ShieldCheck className="h-4 w-4 text-accent" />
              <span>Double-Blind Peer Review</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
            <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-black h-12 sm:h-14 px-8 rounded-full shadow-gold hover:-translate-y-0.5 transition-all text-sm sm:text-base">
              <a href={conferenceData.registrationLink} target="_blank" rel="noopener noreferrer">
                Register Online (Before 18 Dec) <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto bg-accent/15 hover:bg-accent/25 border-accent/40 text-accent font-bold h-12 sm:h-14 px-8 rounded-full shadow-md hover:-translate-y-0.5 transition-all text-sm sm:text-base">
              <a href={conferenceData.cmtLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                Submit via CMT <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border-white/20 text-white font-bold h-12 sm:h-14 px-7 rounded-full transition-all text-sm sm:text-base">
              <a href="#speakers">Featured Speakers</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border-white/20 text-white font-bold h-12 sm:h-14 px-7 rounded-full transition-all text-sm sm:text-base">
              <a href="#tracks">Robotics Tracks</a>
            </Button>
          </div>
        </div>
      </section>

      {/* FAST FACTS BAR */}
      <section className="container max-w-6xl relative z-20 -mt-8 sm:-mt-10 mb-16 sm:mb-24 px-4 mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {conferenceData.highlights.map((h, i) => (
            <Card key={i} className="glass-strong border-white/10 p-5 rounded-2xl flex flex-col items-center text-center shadow-lg hover:border-primary/40 transition-colors">
              <div className="text-2xl sm:text-4xl font-serif font-black text-primary mb-1">{h.stat}</div>
              <div className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider mb-1">{h.label}</div>
              <div className="text-[11px] text-muted-foreground">{h.desc}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* ABOUT THE CONFERENCE & INTERNATIONAL FORUM BANNER */}
      <section className="container max-w-6xl mb-16 sm:mb-20 px-4 mx-auto space-y-8">
        <Card className="glass-strong border-white/10 p-6 sm:p-10 rounded-3xl shadow-xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-3">
            <BookOpen className="h-4 w-4" /> About the Conference
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">
            Conference Overview & Scientific Scope
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {conferenceData.about.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </Card>

        <div className="relative rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-primary/15 via-card to-accent/15 border border-white/10 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="h-3.5 w-3.5" /> International Academic & Industry Forum
              </div>
              <h3 className="text-xl sm:text-3xl font-serif font-bold text-white mb-2 leading-snug">
                Advancing Research in Physical AI, Robotics & Embodied Systems
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                ICPAI-2026 provides an international hybrid venue bringing together researchers, university faculty, engineers, and industry practitioners. Participating either in person or virtually, delegates benefit from structured double-blind peer review, interdisciplinary exchange, and official conference proceedings dissemination.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-3">
                <Globe className="h-6 w-6 text-accent shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">International Participation</div>
                  <div className="text-[10px] text-muted-foreground">Speakers confirmed across 13 countries</div>
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-3">
                <Building2 className="h-6 w-6 text-primary shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Hybrid Research Exchange</div>
                  <div className="text-[10px] text-muted-foreground">Live keynotes, technical tracks & Q&A</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY ATTEND / VALUE PILLARS */}
      <section className="py-12 sm:py-20 bg-card/20 border-y border-border/40">
        <div className="container max-w-6xl px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-3">
              <BadgeCheck className="h-4 w-4" /> Global Value Proposition
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Why Delegates & Researchers Choose ICPAI-2026
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Designed to meet rigorous international standards of academic excellence, career advancement, and high-impact dissemination.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {conferenceData.pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Card key={idx} className="glass border-white/10 p-6 rounded-2xl flex flex-col justify-between hover:border-accent/40 transition-all hover:-translate-y-1 group">
                  <div>
                    <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-white mb-2">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{pillar.desc}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* THEMATIC TRACKS */}
      <section id="tracks" className="scroll-mt-24 py-16 sm:py-24 container max-w-6xl px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-accent mb-3">
            <Cpu className="h-4 w-4" /> Call For Papers (CFP)
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Six Frontier Physical AI Tracks
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Submissions are invited across specialized technical tracks spanning Embodied AI, Humanoid Robotics, Spatial Computing, and Industrial Autonomy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {conferenceData.tracks.map((t) => {
            const Icon = t.icon;
            return (
              <Card key={t.id} className="glass-strong border-white/10 p-6 rounded-2xl hover:border-primary/50 transition-all flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-accent px-2.5 py-1 rounded-md bg-accent/10 border border-accent/20">
                      TRACK {t.number}
                    </span>
                    <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary/10 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-white mb-4 leading-snug">
                    {t.title}
                  </h3>
                  <ul className="space-y-2 mb-6">
                    {t.topics.map((topic, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button asChild variant="outline" size="sm" className="w-full rounded-xl border-white/10 hover:border-primary/40 hover:bg-primary/5 text-xs">
                  <a href={conferenceData.cmtLink} target="_blank" rel="noopener noreferrer">
                    Submit to Track {t.number} <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                  </a>
                </Button>
              </Card>
            );
          })}
        </div>
      </section>

      {/* FEATURED CONFERENCE SPEAKERS */}
      <section id="speakers" className="scroll-mt-24 py-16 sm:py-24 container max-w-6xl px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-3">
            <Users className="h-4 w-4" /> Keynote, Plenary & Invited Faculty
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Featured Conference Speakers
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Distinguished scholars, university faculty, and international domain leaders delivering keynote, plenary, and invited addresses at ICPAI-2026.
          </p>
        </div>

        <div className="space-y-16 sm:space-y-20">
          {speakerSections.map((section, sectionIdx) => {
            const rows = Array.from(
              { length: Math.ceil(section.speakers.length / 3) },
              (_, i) => section.speakers.slice(i * 3, i * 3 + 3)
            );
            return (
              <div
                key={section.id}
                id={section.id}
                className={`scroll-mt-24${sectionIdx > 0 ? " pt-12 sm:pt-16 border-t border-white/10" : ""}`}
              >
                <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                    {section.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {section.subtitle}
                  </p>
                </div>

                {rows.map((row, rowIdx) => (
                  <div
                    key={rowIdx}
                    className={`flex flex-wrap justify-center gap-6 max-w-6xl mx-auto${rowIdx > 0 ? " mt-6" : ""}`}
                  >
                    {row.map((s) => (
                      <SpeakerCard
                        key={s.name}
                        speaker={s}
                        badgeClasses={section.badgeClasses}
                        isOpen={openSpeaker === s.name}
                        onOpenChange={(open) => setOpenSpeaker(open ? s.name : null)}
                      />
                    ))}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      {/* MILESTONES & TIMELINE */}
      <section className="py-16 sm:py-24 bg-card/30 border-y border-white/10">
        <div className="container max-w-6xl px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-3">
              <Calendar className="h-4 w-4" /> Important Deadlines
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
              Conference Timeline & Milestones
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Mark these essential dates to ensure your research is peer-reviewed and indexed.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {conferenceData.milestones.map((m, idx) => (
              <Card key={idx} className="glass border-white/10 p-6 rounded-2xl relative overflow-hidden group hover:border-accent/40 transition-colors">
                <div className="text-4xl font-serif font-black text-white/10 mb-2">{m.step}</div>
                <div className="text-sm font-bold text-accent mb-1">{m.date}</div>
                <h3 className="text-base font-bold text-white mb-2">{m.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICATION & INDEXING */}
      <section className="py-16 sm:py-24 container max-w-6xl px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-accent mb-3">
            <BookOpen className="h-4 w-4" /> Scholarly Integrity
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
            Publication & Indexing Opportunities
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            All accepted and registered papers will be published in official proceedings with ISBN registration, prepared for academic discoverability and dissemination.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {conferenceData.publication.map((item, idx) => (
            <Card key={idx} className="glass-strong border-white/10 p-6 rounded-2xl flex flex-col justify-between hover:border-primary/40 transition-colors">
              <div>
                <div className="h-14 flex items-center justify-center mb-4 p-2 bg-white/5 rounded-xl border border-white/5">
                  <img src={item.img} alt={item.title} className="max-h-10 max-w-full object-contain filter brightness-95" />
                </div>
                <h3 className="text-base font-serif font-bold text-white mb-2 text-center">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed text-center">{item.desc}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Microsoft CMT Service Plain Acknowledgment & Submission */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center max-w-3xl mx-auto">
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
            The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support.
          </p>
          <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-black px-8 h-12 shadow-lg hover:-translate-y-0.5 transition-all text-sm sm:text-base">
            <a href={conferenceData.cmtLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
              Submit via CMT <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>

      {/* AWARDS & HONORS */}
      <section className="py-16 sm:py-24 bg-card/20 border-t border-white/10">
        <div className="container max-w-6xl px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-3">
              <Award className="h-4 w-4" /> Global Honors
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
              Conference Awards & Citations
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Distinguishing outstanding research excellence across the global robotics and AI scientific community.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {conferenceData.awards.map((award, idx) => (
              <Card key={idx} className="glass-strong border-white/10 p-6 rounded-2xl w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex flex-col justify-between hover:border-primary/40 transition-colors">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase mb-4">
                    {award.badge}
                  </div>
                  <h3 className="text-lg font-serif font-bold text-white mb-2">{award.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{award.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-16 sm:py-24 container max-w-4xl px-4 mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-accent mb-3">
            <HelpCircle className="h-4 w-4" /> Author Support
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Everything you need to know about submissions, hybrid presentations, and indexing.
          </p>
        </div>

        <div className="space-y-4">
          {conferenceData.faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <Card key={i} className="glass border-white/10 rounded-2xl overflow-hidden transition-all">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 text-white hover:text-primary transition-colors"
                >
                  <span className="font-serif font-bold text-base sm:text-lg">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? "rotate-180 text-primary" : "text-muted-foreground"}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-[#050B14] via-card to-[#050B14] border-t border-white/10">
        <div className="container max-w-4xl px-4 text-center mx-auto">
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-white mb-4">
            Ready to Present Your Physical AI Research?
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto mb-8">
            Join international researchers, university faculty, and technology practitioners on 20 December 2026.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-black px-8 h-12 sm:h-14 rounded-full shadow-gold hover:-translate-y-0.5 transition-all">
              <a href={conferenceData.registrationLink} target="_blank" rel="noopener noreferrer">
                Register for ICPAI-2026 <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border-white/20 text-white font-bold px-8 h-12 sm:h-14 rounded-full transition-all">
              <a href={conferenceData.cmtLink} target="_blank" rel="noopener noreferrer">
                Submit via CMT <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
          <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm text-muted-foreground">
            <Mail className="h-4 w-4 text-accent" />
            <span>
              Conference Secretariat & Author Inquiries:{" "}
              <a href="mailto:info@eminsphere.com" className="text-accent hover:underline font-medium">
                info@eminsphere.com
              </a>
            </span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Icpai2026;
