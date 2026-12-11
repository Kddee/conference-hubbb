import React, { useState, useEffect } from "react";
import SEOHead from "@/components/SEOHead";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Calendar,
  MapPin,
  Sparkles,
  ArrowRight,
  BookOpen,
  Users,
  Award,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Globe,
  Cpu,
  Zap,
  Network,
  Database,
  Leaf,
  HeartPulse,
  Laptop,
  FileCheck2,
  HelpCircle,
  ChevronDown,
  ExternalLink,
  Presentation,
  Flame,
  BadgeCheck,
  Plane,
  Building2,
  AlertTriangle,
  Bot,
  Book,
  Video,
  PlayCircle,
  FileText,
  Camera,
  ZoomIn,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

import glimpse1 from "@/assets/Screenshot 2026-10-25 170721.png";
import glimpse2 from "@/assets/Screenshot 2026-10-25 174240.png";
import glimpse3 from "@/assets/Screenshot 2026-10-25 175854.png";
import glimpse4 from "@/assets/Screenshot 2026-10-25 181342.png";
import glimpse5 from "@/assets/Screenshot 2026-10-25 182055.png";
import glimpse6 from "@/assets/Screenshot 2026-10-25 184242.png";
import glimpse7 from "@/assets/Screenshot 2026-10-25 192527.png";
import glimpse8 from "@/assets/Screenshot 2026-10-25 194120.png";
import glimpse9 from "@/assets/Screenshot 2026-10-25 202356.png";
import glimpse10 from "@/assets/Screenshot 2026-10-25 203938.png";
import glimpse11 from "@/assets/Screenshot 2026-10-25 213538.png";
import glimpse12 from "@/assets/Screenshot 2026-10-25 220138.png";
import glimpse13 from "@/assets/Screenshot 2026-10-25 221557.png";
import glimpse14 from "@/assets/Screenshot 2026-10-25 221605.png";



const REGISTRATION_DEADLINE_DATE = new Date("2026-10-25T23:59:59+08:00");
const CONFERENCE_TARGET_DATE = new Date("2026-10-25T09:00:00+08:00");

const calcCountdown = (target: Date) => {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

function useCountdown(target: Date) {
  const [countdown, setCountdown] = useState(() => calcCountdown(target));
  useEffect(() => {
    const timer = setInterval(() => setCountdown(calcCountdown(target)), 1000);
    return () => clearInterval(timer);
  }, [target]);
  return countdown;
}

const conferenceData = {
  id: "ICGEN-2026",
  shortTitle: "ICGEN-2026",
  fullTitle: "International Conference on Generative AI, Frontier Technologies & Intelligent Autonomous Systems",
  fullForm: "International Conference on Generative AI, Frontier Technologies & Intelligent Autonomous Systems (ICGEN-2026)",
  theme: "Next-Gen Generative AI, Agentic Workflows & Frontier Autonomous Intelligence",
  tagline: "Where Silicon Valley GenAI Architects, Global AI Researchers, and NRI Technology Leaders Pioneer the Future of Intelligence",
  date: "25 October 2026",
  registrationDeadline: "23 October 2026",
  mode: "Hybrid Mode • Worldwide Virtual",
  isbn: "978-81-182375-1-8",
  registrationLink: "https://forms.gle/M6GiaTdkpqH8DWWe6",
  cmtLink: "https://cmt3.research.microsoft.com/ICGEN2026",
  
  about: [
    "The International Conference on Generative AI, Frontier Technologies & Intelligent Autonomous Systems (ICGEN-2026) is the premier global scientific and industry confluence dedicated to the most transformative technological shift of our generation: the rise of Generative AI, Autonomous Agentic Systems, Foundation Models, and Frontier Deep-Tech.",
    "Held in Hybrid Mode on 25 October 2026, ICGEN-2026 convenes an elite international assembly of AI research scientists, Silicon Valley architects, European academic chairs, and prominent Non-Resident Indian (NRI) technology leaders from over 50 nations. The conference delivers a high-impact, peer-reviewed forum to dissect groundbreaking advancements in multi-agent orchestration, reasoning benchmarks, enterprise GenAI scale, and embodied physical intelligence.",
    "All accepted and registered papers will be published in official Conference Proceedings with assigned ISBN 978-81-182375-1-8, submitted for global cataloging across Google Scholar and leading scientific indices, with top-tier submissions fast-tracked for publication in partner Scopus and Web of Science (WoS) indexed special issues."
  ],

  highlights: [
    { stat: "50+", label: "Nations Represented", desc: "Global academic & Silicon Valley delegates" },
    { stat: "6", label: "Frontier AI Tracks", desc: "Agentic AI, LLMs to Embodied Systems" },
    { stat: "25 Oct", label: "Final Registration", desc: "Strict registration closing deadline" },
    { stat: "ISBN", label: "Official Proceedings", desc: "Assigned ISBN 978-81-182375-1-8" }
  ],

  pillars: [
    {
      icon: Bot,
      title: "Frontier GenAI & Agentic AI Focus",
      desc: "Anchored in the world's most trending tech domains: Autonomous Agents, Foundation Model Alignment, Multimodal LLMs, and Embodied Physical AI."
    },
    {
      icon: Users,
      title: "Silicon Valley & NRI Diaspora Confluence",
      desc: "Connect directly with prominent Indian-origin technology executives, US cloud innovators, and European research leaders driving Tier-1 enterprise GenAI systems."
    },
    {
      icon: BookOpen,
      title: "ISBN Proceedings & Scopus Fast-Track",
      desc: "All accepted papers receive official ISBN 978-81-182375-1-8 publication and permanent DOI identifiers, with top 15% high-impact manuscripts fast-tracked to Scopus (Q1/Q2) & Web of Science journals."
    },
    {
      icon: Globe,
      title: "Global Dual-Stage Hybrid Platform",
      desc: "Present either in person or virtually via our interactive low-latency global broadcast, synchronized across Americas, Europe, and Asia-Pacific time zones with full interactive digital participation."
    },
    {
      icon: ShieldCheck,
      title: "Strict Double-Blind Peer Review",
      desc: "Submissions undergo stringent evaluation by our international technical review board, providing authors with transparent, high-value editorial critique within 5 working days."
    },
    {
      icon: Award,
      title: "Prestigious Global Honors & Citations",
      desc: "Celebrate scientific excellence with the Best Research Paper Gold Award, Best Student Presenter Citation, and the Frontier AI Innovation Trophy awarded at the conference."
    }
  ],

  tracks: [
    {
      id: "track-1",
      number: "01",
      icon: Cpu,
      title: "Generative AI, Large Language Models & Foundation Models",
      topics: [
        "Architectures for Next-Gen LLMs, Multimodal Transformers & Mixture-of-Experts (MoE)",
        "Foundation model alignment, RLHF/DPO, reasoning benchmarks & synthetic data",
        "Context window expansion, KV-cache optimization & sub-quadratic attention",
        "Model distillation, quantization, LoRA & parameter-efficient fine-tuning",
        "Generative AI for automated code synthesis, formal verification & chip architecture"
      ]
    },
    {
      id: "track-2",
      number: "02",
      icon: Zap,
      title: "Autonomous Agentic AI, Multi-Agent Orchestration & Reasoning",
      topics: [
        "Autonomous multi-agent swarms, self-reflective cognitive loops & tool execution",
        "Hierarchical planning, goal decomposition & long-horizon episodic memory",
        "Neuro-symbolic computing & causal inference architectures in autonomous agents",
        "Multi-agent game theory, cooperative consensus & automated negotiation protocols",
        "Agentic benchmarking, safety bounds & human-in-the-loop oversight frameworks"
      ]
    },
    {
      id: "track-3",
      number: "03",
      icon: Database,
      title: "Enterprise GenAI, Scalable Cloud Systems & Sovereign LLMs",
      topics: [
        "Enterprise RAG (Retrieval-Augmented Generation) & high-dimensional vector databases",
        "Private on-premise & sovereign LLM deployment frameworks for critical sectors",
        "Kubernetes orchestration for distributed GPU/TPU training & inferencing clusters",
        "High-throughput model serving, vLLM & continuous latency optimization",
        "Zero-trust security, model confidentiality & enterprise compliance in generative AI"
      ]
    },
    {
      id: "track-4",
      number: "04",
      icon: Network,
      title: "Physical AI, Autonomous Robotics & Embodied Intelligence",
      topics: [
        "Embodied foundation models for dexterous robotic manipulation & locomotion",
        "Vision-Language-Action (VLA) models & real-time multimodal edge sensory fusion",
        "Industrial digital twins & predictive robotic automation at gigawatt scale",
        "Autonomous vehicles, spatial intelligence & coordinated drone swarm intelligence",
        "Ultra-low latency edge inferencing, neuromorphic processors & hardware accelerators"
      ]
    },
    {
      id: "track-5",
      number: "05",
      icon: ShieldCheck,
      title: "Frontier AI Safety, Alignment, Red-Teaming & Global Governance",
      topics: [
        "Frontier AI catastrophic risk mitigation, containment & model guardrailing",
        "Automated adversarial red-teaming, prompt injection & jailbreak defenses",
        "Explainable AI (XAI), mechanistic interpretability & internal representation mapping",
        "Watermarking, deepfake detection & cryptographic synthetic provenance tracking",
        "Global AI governance frameworks, regulatory compliance & international alignment"
      ]
    },
    {
      id: "track-6",
      number: "06",
      icon: HeartPulse,
      title: "AI in Science, Healthcare & High-Impact Frontiers",
      topics: [
        "AI-driven scientific discovery, computational biology, protein folding & drug design",
        "Multimodal clinical diagnostics, pathology AI & high-resolution medical imaging",
        "Privacy-preserving federated learning across international medical networks",
        "Quantum computing & quantum machine learning (QML) algorithms",
        "GenAI applications in quantitative finance, legal tech & predictive modeling"
      ]
    }
  ],

  milestones: [
    {
      step: "01",
      title: "Call for Papers & Submissions",
      date: "Active & Open",
      desc: "Submissions portal accepting full papers, short papers, and research abstracts."
    },
    {
      step: "02",
      title: "Paper / Abstract Submission Deadline",
      date: "23 October 2026",
      desc: "Final date to upload manuscripts for double-blind peer evaluation."
    },
    {
      step: "03",
      title: "Final Registration",
      date: "25 October 2026",
      desc: "Strict deadline for author registration and final publication-ready upload."
    },
    {
      step: "04",
      title: "International Conference Sessions",
      date: "25 October 2026",
      desc: "Keynote addresses, technical paper defenses, live demos & global awards."
    }
  ],

  videos: [
    { id: "ckWvuXaJAUk", url: "https://youtu.be/ckWvuXaJAUk", speaker: "Damodhara Reddy Palavali", role: "IEEE Senior Member | Zero Trust & Security Specialist", title: "Keynote Presentation | ICGEN-2026", org: "Sbase Technologies USA" },
    { id: "8y9xq7DZBLs", url: "https://youtu.be/8y9xq7DZBLs", speaker: "Richard Afoakwah-Nti", role: "Founder & CEO | IT Expert & Entrepreneur", title: "Keynote Presentation | ICGEN-2026", org: "Rich Dream Consult (RDC) • Ghana" },
    { id: "xHgU2vD_Wuw", url: "https://youtu.be/xHgU2vD_Wuw", speaker: "Antara", role: "Cloud & Data Architecture Expert", title: "Paper Presentation | ICGEN-2026", org: "Enterprise Cloud Architecture • USA" },
    { id: "FR3dRc0EDzA", url: "https://youtu.be/FR3dRc0EDzA", speaker: "Prof. Rehab Hegazy, PhD", role: "Professor of Pharmacology & Secretary-General", title: "Keynote Presentation | ICGEN-2026", org: "National Research Centre (NRC) • Egypt" },
    { id: "Fq1N7pN3IWc", url: "https://youtu.be/Fq1N7pN3IWc", speaker: "FNU Lovleen Kaur", role: "Generative AI & Agentic AI Expert", title: "Paper Presentation | ICGEN-2026", org: "Enterprise AI Solutions • USA" },
    { id: "-uwHeIxUhcU", url: "https://youtu.be/-uwHeIxUhcU", speaker: "Vipin Das", role: "Cloud Solution Architect | Platform, DevOps & Security", title: "Keynote Presentation | ICGEN-2026", org: "Enterprise Cloud Architecture • USA" },
    { id: "7etKfsfmem4", url: "https://youtu.be/7etKfsfmem4", speaker: "Abhishek Sutar", role: "Deep Learning & AI Optimization Expert", title: "Paper Presentation | ICGEN-2026", org: "Deep Learning & AI Optimization • USA" },
    { id: "P00PEPsDa3s", url: "https://youtu.be/P00PEPsDa3s", speaker: "Prathap Raghavan", role: "Director of Product Management & Technology Leader", title: "Keynote Presentation | ICGEN-2026", org: "Santander • USA" },
    { id: "GMSHTjueJYI", url: "https://youtu.be/GMSHTjueJYI", speaker: "Harshini Gadam", role: "Enterprise Generative AI & Autonomous Systems Expert", title: "Paper Presentation | ICGEN-2026", org: "Enterprise AI Systems • USA" },
    { id: "tTCaw84jbwc", url: "https://youtu.be/tTCaw84jbwc", speaker: "Dr. Pallavi Omkar Sawant", role: "Assistant Professor", title: "Keynote Address | ICGEN-2026", org: "M. L. Dahanukar College of Commerce • India" },
    { id: "03Nk4tn9qhk", url: "https://youtu.be/03Nk4tn9qhk", speaker: "Dr. Ruth Abiola Adimula, Esq. fspsp", role: "Associate Professor", title: "Keynote Presentation | ICGEN-2026", org: "University of Ilorin • Nigeria" },
    { id: "WoBsAzssphg", url: "https://youtu.be/WoBsAzssphg", speaker: "Sanjay Kumar", role: "IT Operations & Digital Transformation Expert", title: "Keynote Presentation | ICGEN-2026", org: "Enterprise IT Systems • USA" },
    { id: "9kttwXlZAl4", url: "https://youtu.be/9kttwXlZAl4", speaker: "Dr Montsheng Letsoalo", role: "Founder & Social Neuroscientist", title: "Keynote Presentation | ICGEN-2026", org: "Trauma Neuro Institute • South Africa" },
    { id: "-xUL5rcEOiE", url: "https://youtu.be/-xUL5rcEOiE", speaker: "Suresh Srinivasan", role: "Enterprise Software & Big Data Engineering Expert", title: "Keynote Presentation | ICGEN-2026", org: "Enterprise Software & Big Data Systems • USA" },
    { id: "EF0-zz0ETwY", url: "https://youtu.be/EF0-zz0ETwY", speaker: "Dr. Marek Wasiluk", role: "Clinical Research Expert", title: "Keynote Presentation | ICGEN-2026", org: "Clinical Research • Poland" }
  ],

  glimpses: [
    { src: glimpse1, title: "Plenary Keynote Session", speaker: "Carolina Barandiaran", topic: "Distance Education AI Evaluation" },
    { src: glimpse2, title: "Clinical AI Keynote Address", speaker: "Dr. Marek Wasiluk", topic: "AI in Medical Science: Between Excitement & Caution" },
    { src: glimpse3, title: "Technical Paper Presentation", speaker: "Dr. Ruth Abiola Adimula", topic: "Strategic AI Applications" },
    { src: glimpse4, title: "Frontier Foundation Session", speaker: "Damodhara Reddy Palavali", topic: "Zero Trust & Identity Security Specialist" },
    { src: glimpse5, title: "International Delegate Defense", speaker: "Prof. Rehab Hegazy", topic: "Pharmacology & Bio-AI Systems" },
    { src: glimpse6, title: "Enterprise Generative AI Track", speaker: "Richard Afoakwah-Nti", topic: "IT Architecture & Cloud Infrastructure" },
    { src: glimpse7, title: "Global Technical Session", speaker: "Abhishek Sutar", topic: "Deep Learning Optimization" },
    { src: glimpse8, title: "Intelligent Autonomous Systems", speaker: "Vipin Das", topic: "DevOps & Cloud Architecture" },
    { src: glimpse9, title: "Frontier LLM Presentation", speaker: "Prathap Raghavan", topic: "Enterprise AI Products" },
    { src: glimpse10, title: "Agentic AI Orchestration", speaker: "FNU Lovleen Kaur", topic: "Multi-Agent Systems & Software Engineering" },
    { src: glimpse11, title: "Global Virtual Assembly", speaker: "Harshini Gadam", topic: "Generative AI Enterprise Scale" },
    { src: glimpse12, title: "International Research Forum", speaker: "Dr. Pallavi Omkar Sawant", topic: "Higher Education AI Impact" },
    { src: glimpse13, title: "Neuroscience & AI Dialogue", speaker: "Dr Montsheng Letsoalo", topic: "Social Neuroscience & AI" },
    { src: glimpse14, title: "Valedictory & Closing Plenary", speaker: "Suresh Srinivasan & Delegates", topic: "Global Research Confluence" }
  ],

  publication: [
    {
      title: "ISBN Conference Proceedings",
      img: "https://i.postimg.cc/VvnzKNKj/image.png",
      desc: "All accepted and registered papers will be published in the official conference proceedings with a valid ISBN Number (ISBN: 978-81-182375-1-8), ensuring global visibility, citation, and academic recognition."
    },
    {
      title: "Google Scholar Indexing",
      img: "/google-scholar.svg",
      desc: "All published papers will be indexed in Google Scholar, providing broad global accessibility, citation tracking, and enhanced author visibility."
    },
    {
      title: "Web of Science (Under Consideration)",
      img: "https://i.postimg.cc/0NX5QF6x/image.png",
      desc: "Selected papers may be considered for submission to journals indexed in Web of Science, based on quality, originality, and editorial evaluation."
    },
    {
      title: "DOI & Digital Access",
      img: "/doi-logo.svg",
      desc: "Each published paper may be assigned a Digital Object Identifier (DOI) to ensure permanent accessibility and citation tracking."
    }
  ],

  awards: [
    {
      title: "Best Research Paper Gold Award",
      desc: "Conferred upon the manuscript demonstrating outstanding scientific innovation, methodological excellence, and measurable impact in GenAI & Autonomous Systems.",
      badge: "Gold Award"
    },
    {
      title: "Best Student Presenter Award",
      desc: "Recognizes exceptional technical clarity, presentation mastery, and defense by early-career and postgraduate researchers.",
      badge: "Excellence"
    },
    {
      title: "Frontier AI Innovation Trophy",
      desc: "Honors pioneering research with breakthrough practical applicability in multi-agent systems and enterprise intelligence.",
      badge: "Deep-Tech Honor"
    }
  ],

  advisoryMembers: [
    {
      name: "Damodhara Reddy Palavali",
      designation: "IEEE Senior Member | Zero Trust & Identity Security Specialist",
      organization: "Sbase Technologies USA",
      country: "USA 🇺🇸",
      image: "/speakers/damodhara-reddy-palavali.jpg",
      category: "Advisory Member"
    },
    {
      name: "Heinz Dollberg",
      designation: "Executive Vice President (ret.), Allianz",
      organization: "Allianz",
      country: "Germany 🇩🇪",
      image: "/speakers/heinz-dollberg.jpg",
      category: "Advisory Member"
    },
    {
      name: "Peter Kasahara",
      designation: "CXO for AI & Data Leadership and Innovation / Fortune 200 Group Chief Data Officer",
      organization: "Zurich, Switzerland",
      country: "Switzerland 🇨🇭",
      image: "/speakers/peter-kasahara.jpg",
      category: "Advisory Member"
    },
    {
      name: "Ms. Fadwa Saad AlBawardi",
      designation: "Saudi Arabian Entrepreneur & Founder, FSAB Consultancy | Senior Consultant in Digital Transformation, AI & Data Strategies",
      organization: "UN ITU Speaker & UNITAR Trainer | Elsevier Reviewer for AI & Technical Research | USA Today Bestselling Author",
      country: "Saudi Arabia 🇸🇦",
      image: "/speakers/fadwa-saad-albawardi.jpg",
      category: "Advisory Member"
    },
    {
      name: "Pam Didner",
      designation: "AI Keynote Speaker | Making AI Make Sense for Business Professionals | 5x Author & Consultant | Inc Magazine Columnist",
      organization: "AI (Copilot & Claude) Workshops & Training | B2B Sales & Marketing",
      country: "Raleigh-Durham, Carolina, USA 🇺🇸",
      image: "/speakers/pam-didner.jpg",
      category: "Advisory Member"
    }
  ],

  speakers: [
    {
      name: "Harshini Gadam",
      designation: "Enterprise Generative AI & Autonomous Systems Expert",
      organization: "Enterprise AI & Autonomous Systems, USA",
      country: "USA 🇺🇸",
      image: "/speakers/harshini-gadam.png",
      category: "Keynote Speaker"
    },
    {
      name: "Dr Montsheng Letsoalo",
      designation: "Founder & Social Neuroscientist",
      organization: "Trauma Neuro Institute",
      country: "South Africa 🇿🇦",
      image: "/speakers/dr-montsheng-letsoalo.jpg",
      category: "Keynote Speaker"
    },
    {
      name: "Sanjay Kumar",
      designation: "IT Operations & Digital Transformation Expert",
      organization: "Enterprise IT & Digital Transformation, USA",
      country: "USA 🇺🇸",
      image: "/speakers/sanjay-kumar.png",
      category: "Keynote Speaker"
    },
    {
      name: "Shubh Chandra Roy",
      designation: "Technology & Engineering Leader",
      organization: "Enterprise Engineering & Cloud Systems, USA",
      country: "USA 🇺🇸",
      image: "/speakers/shubh-chandra-roy.jpg",
      category: "Keynote Speaker"
    },
    {
      name: "FNU Lovleen Kaur",
      designation: "Generative AI & Agentic AI Expert",
      organization: "Software Engineering, Full-Stack Development, Enterprise AI Solutions, USA",
      country: "USA 🇺🇸",
      image: "/speakers/fnu-lovleen-kaur.jpg",
      category: "Keynote Speaker"
    },
    {
      name: "Dr. Pallavi Omkar Sawant",
      designation: "Assistant Professor",
      organization: "M. L. Dahanukar College of Commerce (Autonomous), Mumbai",
      country: "India 🇮🇳",
      image: "/speakers/dr-pallavi-omkar-sawant.jpg",
      category: "Keynote Speaker"
    },
    {
      name: "Dr. Walida Ounruean",
      designation: "Faculty of Education, Curriculum & Instruction",
      organization: "Uttaradit Rajabhat University",
      country: "Thailand 🇹🇭",
      image: "/speakers/dr-walida-ounruean.png",
      category: "Keynote Speaker"
    },
    {
      name: "Prof. Rehab Hegazy, PhD",
      designation: "Professor of Pharmacology & Secretary-General",
      organization: "Medical Research and Clinical Studies Institute, National Research Centre (NRC)",
      country: "Egypt 🇪🇬",
      image: "/speakers/prof-rehab-hegazy.jpg",
      category: "Keynote Speaker"
    },
    {
      name: "Dr. Carolina Barandiaran",
      designation: "Academic Leader & Researcher",
      organization: "Academic Research & Innovation",
      country: "Argentina 🇦🇷",
      image: "/speakers/dr-carolina-barandiaran.png",
      category: "Keynote Speaker"
    },
    {
      name: "Richard Afoakwah-Nti",
      designation: "Founder & CEO, Rich Dream Consult | IT Expert & Entrepreneur",
      organization: "Rich Dream Consult (RDC) • Accra",
      country: "Ghana 🇬🇭",
      image: "/speakers/richard-afoakwah-nti.png",
      category: "Keynote Speaker"
    },
    {
      name: "Dr. Marek Wasiluk",
      designation: "Clinical Research Expert",
      organization: "Clinical Research, Poland",
      country: "Poland 🇵🇱",
      image: "/speakers/dr-marek-wasiluk.png",
      category: "Keynote Speaker"
    },
    {
      name: "Antara",
      designation: "Cloud & Data Architecture Expert",
      organization: "Enterprise Cloud & Data Architecture",
      country: "USA 🇺🇸",
      image: "/speakers/antara.png",
      category: "Keynote Speaker"
    },
    {
      name: "Prathap Raghavan",
      designation: "Director of Product Management & Technology Leader",
      organization: "Santander",
      country: "USA 🇺🇸",
      image: "/speakers/prathap-raghavan.png",
      category: "Keynote Speaker"
    },
    {
      name: "Vipin Das",
      designation: "Cloud Solution Architect | Platform, DevOps, Infrastructure, Security & FinOps",
      organization: "Centreville, Virginia, United States",
      country: "USA 🇺🇸",
      image: "/speakers/vipin-das.png",
      category: "Keynote Speaker"
    },
    {
      name: "Suresh Srinivasan",
      designation: "Enterprise Software & Big Data Engineering Expert",
      organization: "Enterprise Software & Big Data Systems, USA",
      country: "USA 🇺🇸",
      image: "/speakers/suresh-srinivasan.jpg",
      category: "Keynote Speaker"
    },
    {
      name: "Abhishek Sutar",
      designation: "Deep Learning & AI Optimization Expert",
      organization: "Deep Learning & AI Optimization, USA",
      country: "USA 🇺🇸",
      image: "/speakers/abhishek-sutar.png",
      category: "Keynote Speaker"
    },
    {
      name: "Dr. Ruth Abiola Adimula, Esq. fspsp",
      designation: "Associate Professor",
      organization: "Centre for Peace and Strategic Studies, University of Ilorin, Ilorin",
      country: "Nigeria 🇳🇬",
      image: "/speakers/dr-ruth-abiola-adimula.png",
      category: "Keynote Speaker"
    }
  ],

  faqs: [
    {
      q: "When is the final registration deadline?",
      a: "The final registration deadline is strictly 25 October 2026. All presenting authors and global delegates must complete their registration and final publication-ready upload by this date to be included in the official proceedings and presentation schedule."
    },
    {
      q: "What is the timeline between paper submission and registration?",
      a: "Paper and abstract submissions close on 23 October 2026. Final author registration and publication-ready uploads conclude on 23 October 2026, before the International Conference convenes on 25 October 2026."
    },
    {
      q: "Can international researchers, NRIs, and authors present virtually without traveling?",
      a: "Yes, absolutely. ICGEN-2026 is conducted in a full Dual-Stage Hybrid format. International delegates, NRIs, and scholars can present remotely from anywhere in the world through our high-definition interactive conference platform with dedicated live Q&A. Remote presentations carry identical academic validity, and official ISBN proceedings and presentation certificates are issued with full verification."
    },
    {
      q: "Do registered attendees receive official institutional invitation letters?",
      a: "Yes. All registered authors, keynote delegates, and co-authors receive an official institutional Letter of Invitation formatted to international academic standards to facilitate institutional, academic, and travel clearances."
    },
    {
      q: "How are the conference proceedings published and indexed?",
      a: "All accepted, registered, and presented manuscripts are published in the official Conference Proceedings with assigned ISBN 978-81-182375-1-8. The proceedings are submitted for comprehensive indexing across Google Scholar, research repositories, and assigned persistent DOIs for global scholarly citations."
    },
    {
      q: "What is the procedure for Scopus and Web of Science (WoS) journal recommendations?",
      a: "The top 15% of submissions evaluated by our double-blind international scientific review committee will be invited to submit an extended version of their manuscript for publication in partner Scopus (Q1/Q2) and Web of Science (ESCI/SCIE) indexed special issues, subject to respective journal editorial processes."
    },
    {
      q: "What formatting guidelines should authors follow?",
      a: "Authors must prepare manuscripts using standard IEEE or Springer two-column conference template (typically 6 to 8 pages including figures, tables, and references). Submissions must be entirely anonymized for double-blind review, with author names and institutional affiliations omitted from initial drafts."
    },
    {
      q: "What is the policy regarding academic integrity and plagiarism screening?",
      a: "Strict scientific ethics are enforced. All submitted manuscripts are screened using automated plagiarism detection software (Turnitin/iThenticate). Manuscripts displaying uncredited similarity exceeding 15% (excluding standard bibliography) will be automatically disqualified."
    }
  ]
};

const Icgen2026 = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedGlimpse, setSelectedGlimpse] = useState<number | null>(null);
  const [isAwardModalOpen, setIsAwardModalOpen] = useState(false);
  const regCountdown = useCountdown(REGISTRATION_DEADLINE_DATE);

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <SEOHead
        title="ICGEN-2026 | International Conference on Generative AI, Frontier Tech & Autonomous Systems"
        description="Official International Conference website for ICGEN-2026 on 25 October 2026. Paper submission & final registration deadline: 23 October 2026. Convening global researchers, Silicon Valley architects, and NRI tech leaders in Generative AI, Agentic Workflows, and Frontier Deep-Tech."
        canonical="https://www.eminsphere.com/icgen-2026"
        schema={{
          "@context": "https://schema.org",
          "@type": "EducationEvent",
          "name": conferenceData.fullTitle,
          "alternateName": conferenceData.shortTitle,
          "startDate": "2026-10-25T09:00:00+08:00",
          "endDate": "2026-10-25T18:00:00+08:00",
          "eventAttendanceMode": "https://schema.org/MixedEventAttendanceMode",
          "eventStatus": "https://schema.org/EventCompleted",
          "location": {
            "@type": "VirtualLocation",
            "name": "Worldwide Virtual Presentation & Global Broadcast",
            "url": "https://www.eminsphere.com/icgen-2026"
          },
          "description": conferenceData.about[0],
          "organizer": {
            "@type": "Organization",
            "name": "Eminsphere",
            "url": "https://www.eminsphere.com"
          }
        }}
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-32 border-b border-border/40">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] sm:w-[1100px] h-[500px] bg-gradient-to-tr from-primary/25 via-accent/20 to-transparent blur-[150px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0c_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />

        <div className="container relative z-10 max-w-6xl px-4">
          <div className="max-w-5xl mx-auto text-center">
            
            {/* Live Flagship Conference Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs sm:text-sm font-bold mb-6 shadow-sm backdrop-blur-md">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>{conferenceData.shortTitle} • Successfully Concluded • Proceedings & Memories Live</span>
            </div>

            {/* Main Conference Title */}
            <h1 className="font-serif font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight leading-[1.08] mb-5">
              {conferenceData.fullTitle}
            </h1>

            {/* Trending Master Theme */}
            <p className="text-base sm:text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-accent via-primary to-accent font-black mb-4 max-w-4xl mx-auto leading-snug">
              "{conferenceData.theme}"
            </p>

            {/* Global Slogan */}
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground font-medium mb-8 max-w-3xl mx-auto leading-relaxed">
              {conferenceData.tagline}
            </p>

            {/* CONFERENCE CONCLUDED CELEBRATORY BANNER */}
            <div className="mb-10 max-w-3xl mx-auto bg-gradient-to-r from-emerald-500/10 via-card to-primary/10 backdrop-blur-md border border-emerald-500/30 p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-[0_0_50px_rgba(16,185,129,0.15)] text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Conference Successfully Concluded • 25 October 2026
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-white mb-3">
                ICGEN-2026 Concluded with Global Acclaim
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-6">
                Thank you to our distinguished plenary chairs, keynote speakers, research presenters, and global delegates across 50+ nations. Official proceedings, recorded presentations, and photo memories are published below.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-xl sm:text-2xl font-serif font-bold text-emerald-400">15</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Video Sessions</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-xl sm:text-2xl font-serif font-bold text-primary">14</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Live Glimpses</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-xl sm:text-2xl font-serif font-bold text-accent">50+</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Nations Reached</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-xl sm:text-2xl font-serif font-bold text-amber-300">Award</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Evaluation Criteria</div>
                </div>
              </div>
            </div>

            {/* Key Metadata Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-white/90 font-medium mb-10">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-sm">
                <Calendar className="h-4 w-4 text-primary" />
                <span>Conference: {conferenceData.date}</span>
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
                <Award className="h-4 w-4 text-accent" />
                <span>Scopus & WoS Track</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
              <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-black h-12 sm:h-14 px-8 rounded-full shadow-gold hover:-translate-y-0.5 transition-all text-sm sm:text-base">
                <a href="#glimpses" className="flex items-center justify-center gap-2">
                  <Camera className="h-4 w-4" /> View Glimpses (14)
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto bg-primary/10 hover:bg-primary/20 border-primary/30 text-primary font-bold h-12 sm:h-14 px-8 rounded-full shadow-md hover:-translate-y-0.5 transition-all text-sm sm:text-base">
                <a href="#proceedings" className="flex items-center justify-center gap-2">
                  <PlayCircle className="h-4 w-4 text-accent" /> Watch Proceedings (15)
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto bg-accent/15 hover:bg-accent/25 border-accent/40 text-accent font-bold h-12 sm:h-14 px-8 rounded-full shadow-md hover:-translate-y-0.5 transition-all text-sm sm:text-base">
                <Link to="/recent-proceedings/icgen-2026" className="flex items-center justify-center gap-2">
                  <BookOpen className="h-4 w-4" /> Digital Proceedings
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border-white/20 text-white font-bold h-12 sm:h-14 px-7 rounded-full transition-all text-sm sm:text-base">
                <a href="https://cmt3.research.microsoft.com/ICGEN2026" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                  CMT Portal <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAST FACTS BAR */}
      <section className="container max-w-6xl relative z-20 -mt-8 sm:-mt-10 mb-16 sm:mb-24 px-4">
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

      {/* GLOBAL DIASPORA & SILICON VALLEY LEADERSHIP BANNER */}
      <section className="container max-w-6xl mb-16 sm:mb-20 px-4">
        <div className="relative rounded-3xl p-6 sm:p-10 bg-gradient-to-r from-primary/15 via-card to-accent/15 border border-white/10 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="h-3.5 w-3.5" /> Silicon Valley & Global NRI Tech Network
              </div>
              <h3 className="text-xl sm:text-3xl font-serif font-bold text-white mb-2 leading-snug">
                Accelerating the Next Frontier of Generative AI & Autonomous Intelligence
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                ICGEN-2026 provides a high-status international platform connecting prominent Non-Resident Indian (NRI) engineering executives from Tier-1 US tech firms, European university chairs, Asian AI researchers, and startup founders. Whether presenting virtually or in person, participants gain high-level peer feedback, international citation recognition, and direct access to global AI leadership circles.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-3">
                <Globe className="h-6 w-6 text-accent shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">50+ Nations Participating</div>
                  <div className="text-[10px] text-muted-foreground">USA, UK, Germany, Canada, Australia & more</div>
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-3">
                <Building2 className="h-6 w-6 text-primary shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Silicon Valley & Enterprise AI</div>
                  <div className="text-[10px] text-muted-foreground">Architects from global cloud & AI enterprises</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY ATTEND / VALUE PILLARS */}
      <section className="py-12 sm:py-20 bg-card/20 border-y border-border/40">
        <div className="container max-w-6xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-3">
              <BadgeCheck className="h-4 w-4" /> Global Value Proposition
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Why Global Delegates, NRIs & Scholars Choose ICGEN-2026
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Engineered to meet the highest international standards of scholarly rigor, career impact, and global networking.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {conferenceData.pillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <Card key={idx} className="p-6 sm:p-7 rounded-2xl sm:rounded-3xl glass border-white/10 hover:border-primary/40 transition-all duration-300 flex flex-col hover:-translate-y-1">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    <IconComp className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-white mb-2">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{pillar.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* THEMATIC RESEARCH TRACKS (TRENDING GENAI & AGENTIC AI) */}
      <section id="tracks" className="py-16 sm:py-24 container max-w-6xl px-4">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-accent mb-3">
            <Presentation className="h-4 w-4" /> Comprehensive Call for Papers
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Six Vanguard AI & Deep-Tech Tracks
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
            Authors and research teams are invited to submit original, unpublished manuscripts across these high-impact trending domains.
          </p>
          <div className="flex justify-center">
            <Button asChild size="lg" className="rounded-full bg-accent hover:bg-accent/90 text-accent-foreground font-black px-8 h-12 shadow-lg hover:-translate-y-0.5 transition-all text-sm">
              <a href={conferenceData.cmtLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                Submit via CMT <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {conferenceData.tracks.map((track) => {
            const IconComponent = track.icon;
            return (
              <Card key={track.id} className="p-6 rounded-2xl sm:rounded-3xl glass border-white/10 hover:border-primary/40 transition-all duration-300 flex flex-col group hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-xs font-bold text-muted-foreground tracking-widest">
                    TRACK {track.number}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-lg sm:text-xl text-white mb-3 group-hover:text-primary transition-colors">
                  {track.title}
                </h3>

                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground mb-6 flex-grow">
                  {track.topics.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-white/5 mt-auto">
                  <a href={conferenceData.registrationLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-xs font-bold text-accent hover:text-white transition-colors">
                    Submit Paper to Track {track.number} <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* IMPORTANT DATES / TIMELINE WITH 25 OCT REGISTRATION DEADLINE */}
      <section className="py-16 sm:py-24 bg-card/25 border-y border-border/40">
        <div className="container max-w-6xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-3">
              <Clock className="h-4 w-4" /> Timelines & Milestones
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
              Important Conference Dates
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Please note the adjusted timeline leading up to the final registration closing on 25 October 2026.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {conferenceData.milestones.map((m, i) => (
              <Card
                key={i}
                className={`p-5 rounded-2xl flex flex-col justify-between transition-all duration-300 ${
                  i === 2
                    ? "bg-accent/15 border-accent/60 shadow-[0_0_30px_rgba(28,231,212,0.2)]"
                    : i === 3
                    ? "bg-primary/15 border-primary/50 shadow-gold"
                    : "bg-card/40 border-white/10 hover:border-white/20"
                }`}
              >
                <div>
                  <div className="font-mono text-xs text-primary font-bold mb-2">STEP {m.step}</div>
                  <h4 className="font-bold text-white text-sm sm:text-base mb-1">{m.title}</h4>
                  <p className="text-xs text-muted-foreground mb-4">{m.desc}</p>
                </div>
                <div className={`pt-3 border-t border-white/10 font-mono text-xs sm:text-sm font-bold ${
                  i === 2 ? "text-accent text-sm font-black" : "text-primary"
                }`}>
                  {m.date}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* DISTINGUISHED PLENARY & KEYNOTE SPEAKERS (OFFICIAL LINEUP UPDATE ANNOUNCEMENT) */}
      <section id="speakers" className="py-16 sm:py-24 container max-w-6xl px-4">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-3">
            <Users className="h-4 w-4" /> World-Class Keynote Faculty
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Distinguished Plenary & Keynote Speakers
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            World-renowned international corporate executives, enterprise leaders, and frontier AI practitioners delivering keynote addresses at ICGEN-2026.
          </p>
        </div>

        {/* KEYNOTE SPEAKERS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto mb-12">
          {conferenceData.speakers.map((s, idx) => (
            <Card
              key={idx}
              className="group relative overflow-hidden rounded-3xl bg-card/60 border border-white/10 hover:border-primary/40 backdrop-blur-md p-6 sm:p-8 flex flex-col items-center text-center shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Subtle Ambient Glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/20 transition-all" />

              {/* Role Badge */}
              <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/30 mb-5 shadow-sm uppercase tracking-wider">
                <Sparkles className="h-3 w-3" />
                <span>{s.category}</span>
              </div>

              {/* Headshot Portrait Frame - Carefully proportioned with object-top to prevent face cropping */}
              <div className="relative w-48 h-56 sm:w-56 sm:h-64 mb-5 overflow-hidden rounded-2xl border-2 border-primary/30 bg-[#030914] shadow-md group-hover:border-primary group-hover:shadow-primary/20 transition-all">
                <img
                  src={s.image}
                  alt={s.name}
                  className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              {/* Country Badge */}
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/25 mb-3.5 shadow-sm">
                <span>{s.country}</span>
              </div>

              {/* Speaker Name */}
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white mb-2 group-hover:text-primary transition-colors leading-snug">
                {s.name}
              </h3>

              {/* Designation */}
              <p className="text-xs sm:text-sm font-semibold text-accent mb-2 leading-relaxed">
                {s.designation}
              </p>

              {/* Affiliation / Organization */}
              {s.organization && (
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {s.organization}
                </p>
              )}

              {/* Bio summary */}
              {"bio" in s && s.bio && (
                <p className="text-xs text-muted-foreground/80 mt-3 pt-3 border-t border-white/10 leading-relaxed text-center">
                  {s.bio}
                </p>
              )}
            </Card>
          ))}
        </div>

        {/* Additional Speakers & Call for Invited Chairs */}
        <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-card/80 via-card/50 to-primary/10 border border-white/10 shadow-lg text-center max-w-4xl mx-auto backdrop-blur-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wider mb-3">
            <Clock className="h-3.5 w-3.5" /> Additional Invited Speakers & Chairs
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6 max-w-2xl mx-auto">
            The International Academic Advisory Committee of <strong className="text-white">ICGEN-2026</strong> is currently finalizing confirmations for additional invited plenary chairs and industry research leaders across the United States, Europe, and Asia-Pacific.
          </p>

          {/* Action Buttons & Contact */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mx-auto mb-6">
            <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-black px-8 py-6 rounded-full shadow-gold hover:-translate-y-0.5 transition-all text-sm">
              <a href={conferenceData.registrationLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                Register Online (Before 25 Oct) <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border-white/20 text-white font-bold px-8 py-6 rounded-full transition-all text-sm">
              <a href="#tracks" className="flex items-center gap-2">
                Explore Research Tracks
              </a>
            </Button>
          </div>

          <div className="pt-4 border-t border-white/10 text-xs text-muted-foreground flex flex-wrap items-center justify-center gap-2">
            <span>Are you a senior researcher or tech leader interested in delivering an Invited Session?</span>
            <a href="mailto:info@eminsphere.com" className="text-primary font-bold hover:underline inline-flex items-center gap-1">
              Contact Program Secretariat <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL ADVISORY COMMITTEE / MEMBERS */}
      <section id="advisory" className="py-16 sm:py-24 bg-card/25 border-t border-border/40">
        <div className="container max-w-6xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary mb-3">
              <Sparkles className="h-4 w-4" /> Strategic Leadership & Advisory
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              International Advisory Board Members
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Distinguished global industry executives, enterprise leaders, and thought leaders guiding the academic governance, vision, and strategic direction of ICGEN-2026.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {conferenceData.advisoryMembers.map((m, idx) => (
              <Card
                key={idx}
                className="group relative overflow-hidden rounded-3xl bg-card/60 border border-white/10 hover:border-primary/40 backdrop-blur-md p-6 flex flex-col items-center text-center shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-36 h-36 bg-primary/10 rounded-full blur-2xl pointer-events-none group-hover:bg-primary/20 transition-all" />

                <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-accent/15 text-accent border border-accent/30 mb-4 shadow-sm uppercase tracking-wider">
                  <Sparkles className="h-3 w-3" />
                  <span>{m.category}</span>
                </div>

                <div className="relative w-40 h-48 sm:w-44 sm:h-52 mb-4 overflow-hidden rounded-2xl border-2 border-primary/30 bg-[#030914] shadow-md group-hover:border-primary group-hover:shadow-primary/20 transition-all">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3.5 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/25 mb-3 shadow-sm">
                  <span>{m.country}</span>
                </div>

                <h3 className="font-serif font-bold text-xl text-white mb-2 group-hover:text-primary transition-colors leading-snug">
                  {m.name}
                </h3>

                <p className="text-xs font-semibold text-accent mb-2 leading-relaxed">
                  {m.designation}
                </p>

                {m.organization && (
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {m.organization}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICATION & INDEXING */}
      <section className="py-16 sm:py-24 bg-card/30 border-y border-border/40">
        <div className="container max-w-6xl px-4">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Publication & Indexing
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              All accepted and registered papers will be published in official proceedings with comprehensive global indexing, ISBN registration, and dissemination opportunities.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {conferenceData.publication.map((item, idx) => (
              <Card
                key={idx}
                className="p-6 rounded-2xl bg-card hover:-translate-y-1 transition-all duration-300 border-t-4 border-t-primary border-white/10 shadow-lg text-center flex flex-col items-center justify-between group"
              >
                <div className="w-full flex flex-col items-center">
                  <div className="h-16 w-full flex items-center justify-center mb-5">
                    {item.img ? (
                      <img
                        src={item.img}
                        alt={item.title}
                        className="h-14 max-w-[150px] object-contain mx-auto filter brightness-95 group-hover:brightness-110 transition-all"
                      />
                    ) : (
                      <BookOpen className="h-12 w-12 text-primary mb-5 mx-auto" />
                    )}
                  </div>
                  <h3 className="font-serif font-bold text-base sm:text-lg mb-2.5 text-white group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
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
        </div>
      </section>

            {/* CONFERENCE HONORS & LEADERSHIP AWARDS */}
      <section className="py-16 sm:py-24 container max-w-6xl px-4" id="conference-award">
        <div className="flex items-center gap-3 mb-6 sm:mb-8 pb-4 border-b border-border/50">
          <Award className="h-6 w-6 text-amber-400" />
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-primary">
            Conference Honors &amp; Leadership Awards
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-card/95 via-card/75 to-amber-950/25 shadow-2xl p-6 sm:p-10 md:p-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-[110px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            
            {/* Poster / Certificate Preview */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div 
                onClick={() => setIsAwardModalOpen(true)}
                className="cursor-pointer group relative rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-[0_12px_45px_-10px_rgba(245,158,11,0.35)] bg-black/70 max-w-sm sm:max-w-md w-full transition-all duration-500 hover:scale-[1.02] hover:border-amber-400 hover:shadow-[0_18px_60px_rgba(245,158,11,0.45)]"
              >
                <img 
                  src="/conferences/icgen-2026-leadership-award-sanjay-kumar.jpg" 
                  alt="Leadership Excellence Award - Sanjay Kumar" 
                  className="w-full h-auto object-cover block"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-bold text-sm bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                  <ExternalLink className="h-5 w-5 text-amber-400" />
                  <span>Click to Enlarge Official Award Poster</span>
                </div>
              </div>
              <div className="mt-3 text-center">
                <span className="text-[11px] sm:text-xs text-muted-foreground font-mono">
                  Official Citation Award Certificate • ICGEN 2026
                </span>
              </div>
            </div>

            {/* Award Details */}
            <div className="lg:col-span-7 flex flex-col">
              {/* Trademark / Conferral Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4 w-fit shadow-sm">
                <Sparkles className="h-4 w-4 text-amber-400" />
                EMINSPHERE® Registered Trademark (No. 13012880)
              </div>

              <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-2 leading-tight">
                Leadership Excellence Award
              </h3>

              <p className="text-sm sm:text-base font-semibold text-amber-400 uppercase tracking-wider mb-6">
                Presented in Recognition of Outstanding Leadership
              </p>

              {/* Recipient Profile Card */}
              <div className="bg-black/50 border border-amber-500/20 rounded-2xl p-5 sm:p-6 mb-6 backdrop-blur-md shadow-inner">
                <div className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-foreground font-bold mb-1">
                  Distinguished Honoree
                </div>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white mb-1.5 text-gradient">
                  Sanjay Kumar
                </div>
                <div className="text-sm sm:text-base font-semibold text-amber-300/90 mb-1">
                  IT Operations &amp; Digital Transformation Expert
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>Enterprise IT &amp; Digital Transformation, USA</span>
                </div>
              </div>

              {/* Citation Statement */}
              <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-6">
                In recognition of distinguished enterprise leadership, pioneering advancements in large-scale IT operations, cloud architectures, and transformative contributions to modern digital ecosystems, the ICGEN-2026 International Conference proudly presents the Leadership Excellence Award to Sanjay Kumar.
              </p>

              {/* Highlights Bullet List */}
              <div className="space-y-2.5 mb-8">
                <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Leadership &amp; Contribution Citations:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    "Architecting resilient multi-cloud infrastructures and mission-critical enterprise platforms.",
                    "Spearheading strategic IT operations and intelligent automation workflows across distributed global organizations.",
                    "Guiding digital transformation initiatives that bridge traditional infrastructure with cutting-edge AI and data analytics.",
                    "Demonstrating exceptional global leadership and mentorship across international technology communities."
                  ].map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90 bg-white/5 border border-white/5 p-3 rounded-xl hover:border-amber-500/20 transition-colors">
                      <span className="text-amber-400 font-bold text-sm shrink-0">✦</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                <a
                  href="/conferences/icgen-2026-leadership-award-sanjay-kumar.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs sm:text-sm transition-all shadow-lg hover:shadow-amber-500/30"
                >
                  <ExternalLink className="h-4 w-4" />
                  View High-Res Award Poster
                </a>
                <Link
                  to="/recent-proceedings/icgen-2026"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm border border-white/10 transition-colors"
                >
                  <BookOpen className="h-4 w-4 text-primary" />
                  View Digital Proceedings
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* MODAL LIGHTBOX FOR AWARD POSTER */}
      {isAwardModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setIsAwardModalOpen(false)}
        >
          <div 
            className="relative max-w-3xl w-full max-h-[92vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setIsAwardModalOpen(false)}
              className="absolute -top-12 right-0 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors flex items-center gap-1.5 text-sm font-semibold"
            >
              <X className="h-5 w-5" /> Close
            </button>
            <img 
              src="/conferences/icgen-2026-leadership-award-sanjay-kumar.jpg" 
              alt="Leadership Excellence Award - Sanjay Kumar" 
              className="max-h-[85vh] w-auto rounded-2xl shadow-2xl border-2 border-amber-500/50 object-contain"
            />
            <div className="mt-3 flex items-center justify-between w-full text-xs text-muted-foreground px-2">
              <span>Leadership Excellence Award • Sanjay Kumar</span>
              <a 
                href="/conferences/icgen-2026-leadership-award-sanjay-kumar.jpg" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-amber-400 hover:underline inline-flex items-center gap-1"
              >
                Open in New Tab <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

{/* KEYNOTE CONTRIBUTION & AWARD EVALUATION FRAMEWORK */}
      <section className="py-16 sm:py-24 container max-w-6xl px-4" id="award-framework">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs font-bold uppercase tracking-widest mb-3">
            <Award className="h-4 w-4 text-amber-400" /> EMINSPHERE™ • OFFICIAL RECOGNITION
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-3 tracking-tight">
            Keynote Contribution &amp; Award Evaluation Framework
          </h2>
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-amber-400">
            OFFICIAL CONFERENCE RECOGNITION CRITERIA
          </p>
        </div>

        {/* Evaluation Framework Card Container */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-amber-400/10 via-card/90 to-primary/10 border border-amber-400/30 shadow-[0_0_80px_rgba(251,191,36,0.12)] p-6 sm:p-10 md:p-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/8 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-10">
            {/* Basis of Evaluation */}
            <div className="rounded-2xl bg-black/40 border border-amber-400/20 p-6 sm:p-8 backdrop-blur-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10 mb-5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-400/15 border border-amber-400/30 shrink-0">
                    <Sparkles className="h-6 w-6 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold tracking-widest text-amber-300 uppercase">
                      EMINSPHERE™
                    </div>
                    <div className="text-xl sm:text-2xl font-serif font-bold text-white">
                      Basis of Evaluation
                    </div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground text-xs font-mono">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent" /> Official Evaluation Standard
                </div>
              </div>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                EminSphere™ Awards recognize outstanding keynote contributions based on the technical depth, professional relevance, innovation and practical significance demonstrated through the speaker&apos;s keynote presentation.
              </p>
            </div>

            {/* Key Evaluation Parameters */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <BadgeCheck className="h-5 w-5 text-amber-400" />
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  Key Evaluation Parameters
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {[
                  {
                    num: "01",
                    title: "Technical Significance",
                    desc: "Depth, relevance and importance of the subject addressed in the keynote.",
                    icon: Cpu,
                  },
                  {
                    num: "02",
                    title: "Innovation & Emerging Technologies",
                    desc: "Coverage of innovative approaches, technological advancements and emerging technology trends.",
                    icon: Zap,
                  },
                  {
                    num: "03",
                    title: "Industry Relevance",
                    desc: "Addressing contemporary industry, enterprise and real-world technological challenges.",
                    icon: Globe,
                  },
                  {
                    num: "04",
                    title: "Practical Applicability",
                    desc: "Engineering implementation, deployment potential, scalability and operational relevance.",
                    icon: Network,
                  },
                  {
                    num: "05",
                    title: "Professional & Technical Expertise",
                    desc: "Demonstration of specialized knowledge and subject-matter expertise through the presentation.",
                    icon: BadgeCheck,
                  },
                  {
                    num: "06",
                    title: "Conference Alignment",
                    desc: "Contribution to the central themes and technical objectives of the conference.",
                    icon: Award,
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="group relative flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-amber-400/15 hover:border-amber-400/40 transition-all duration-300"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/25 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="text-xs font-mono font-bold text-amber-400/60">
                            {item.num}
                          </span>
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selection Process & Recognition Principle */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {/* Selection Process */}
              <div className="p-6 sm:p-7 rounded-2xl bg-black/35 border border-white/10 backdrop-blur-sm flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent mb-3">
                    <FileCheck2 className="h-4 w-4" /> Advisory Committee Review
                  </div>
                  <h4 className="text-lg sm:text-xl font-serif font-bold text-white mb-3">
                    Selection Process
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Keynote contributions presented during the official conference programme are considered by the designated Advisory and Organizing Committee through a merit-based evaluation against the above parameters.
                  </p>
                </div>
              </div>

              {/* Recognition Principle */}
              <div className="p-6 sm:p-7 rounded-2xl bg-amber-400/[0.06] border border-amber-400/25 backdrop-blur-sm flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300 mb-3">
                    <ShieldCheck className="h-4 w-4" /> Merit-Based Conferral
                  </div>
                  <h4 className="text-lg sm:text-xl font-serif font-bold text-white mb-3">
                    Recognition Principle
                  </h4>
                  <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                    Awards are conferred based on the merit and significance of the keynote contribution. Keynote participation or attendance alone does not guarantee award selection.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Footer Banner & Proceedings CTA */}
            <div className="rounded-2xl bg-gradient-to-r from-amber-400/15 via-primary/20 to-accent/15 border border-amber-400/30 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div>
                <div className="text-xs sm:text-sm font-black tracking-widest uppercase text-amber-300 mb-1">
                  RECOGNIZING TECHNICAL EXCELLENCE | INNOVATION | INDUSTRY IMPACT
                </div>
                <div className="text-xs sm:text-sm text-white/80 font-medium">
                  EminSphere™ | Advancing Knowledge, Research &amp; Global Collaboration
                </div>
              </div>
              <Button
                asChild
                size="lg"
                className="shrink-0 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-black px-6 h-12 shadow-gold hover:-translate-y-0.5 transition-all text-xs sm:text-sm flex items-center gap-2"
              >
                <Link to="/recent-proceedings/icgen-2026">
                  <BookOpen className="h-4 w-4" /> View Digital Proceedings <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-16 sm:py-24 bg-card/20 border-y border-border/40">
        <div className="container max-w-4xl px-4">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-accent mb-3">
              <HelpCircle className="h-4 w-4" /> Delegate Information
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Essential guidance for international participants, NRI delegates, authors, and attendees.
            </p>
          </div>

          <div className="space-y-4">
            {conferenceData.faqs.map((faq, idx) => (
              <Card
                key={idx}
                className="overflow-hidden border-white/10 bg-card/40 transition-colors cursor-pointer"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
                  <h4 className="font-semibold text-white text-sm sm:text-base">{faq.q}</h4>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground transition-transform duration-300 shrink-0 ${
                      openFaq === idx ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </div>
                {openFaq === idx && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-white/5 pt-3">
                    {faq.a}
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 sm:py-28 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent pointer-events-none" />
        <div className="container max-w-3xl relative z-10 px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 text-accent text-xs font-bold uppercase tracking-wider mb-4 border border-accent/25">
            <Flame className="h-4 w-4" /> Registration Closes: 23 October 2026 • Conference: 25 October 2026
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-6 text-balance">
            Be Part of the International Conference on Generative AI & Autonomous Systems
          </h2>
          <p className="text-sm sm:text-lg text-muted-foreground mb-10 leading-relaxed">
            Submit your manuscript today to present before world-renowned academicians, Silicon Valley architects, and global NRI pioneers. Achieve international recognition with ISBN proceedings and Scopus/WoS publication recommendations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-black h-12 sm:h-14 px-8 rounded-full shadow-gold hover:-translate-y-1 transition-all text-sm sm:text-base w-full sm:w-auto">
              <a href={conferenceData.registrationLink} target="_blank" rel="noopener noreferrer">
                Register Online (Before 25 Oct)
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-accent/40 bg-accent/15 hover:bg-accent/25 text-accent font-bold h-12 sm:h-14 px-8 rounded-full shadow-md hover:-translate-y-1 transition-all text-sm sm:text-base w-full sm:w-auto">
              <a href={conferenceData.cmtLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                Submit via CMT <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/20 hover:bg-white/10 text-white font-semibold h-12 sm:h-14 px-8 rounded-full transition-all text-sm sm:text-base w-full sm:w-auto">
              <Link to="/upcoming-conferences">View All Upcoming Conferences</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* GLIMPSES OF ICGEN-2026 CONFERENCE */}
      <section id="glimpses" className="py-20 sm:py-28 bg-[#000d14] border-t border-border/40 relative overflow-hidden scroll-mt-16">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-primary/5 rounded-full blur-[180px] pointer-events-none" />

        <div className="container max-w-7xl px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 text-accent border border-accent/25 text-xs font-bold uppercase tracking-widest mb-4">
                <Camera className="h-4 w-4" /> Official Event Gallery • 14 Live Glimpses
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-3">
                Glimpses of ICGEN-2026 Conference
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base max-w-2xl leading-relaxed">
                Highlights, keynote presentations, plenary sessions, and live interactive moments captured on 25 October 2026 during the International Conference on Generative AI, Frontier Technologies & Intelligent Autonomous Systems.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono text-white/60 bg-white/5 border border-white/10 px-4 py-2 rounded-full flex items-center gap-1.5">
                <ZoomIn className="h-3.5 w-3.5 text-accent" /> Click any photo to enlarge in HD
              </span>
            </div>
          </div>

          {/* Glimpses Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {conferenceData.glimpses.map((glimpse, idx) => (
              <Card
                key={idx}
                onClick={() => setSelectedGlimpse(idx)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-card/40 hover:bg-card/80 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1.5 shadow-lg flex flex-col relative"
              >
                <div className="relative aspect-video w-full bg-black/60 overflow-hidden">
                  <img
                    src={glimpse.src}
                    alt={glimpse.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-bold px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 flex items-center gap-1.5 shadow-lg">
                      <ZoomIn className="h-3.5 w-3.5 text-accent" /> Click to Expand
                    </span>
                  </div>
                  <div className="absolute top-2.5 left-2.5">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-white/90 border border-white/15">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between border-t border-white/5">
                  <div>
                    <h4 className="font-serif font-bold text-sm text-white group-hover:text-primary transition-colors leading-snug line-clamp-1 mb-1">
                      {glimpse.speaker}
                    </h4>
                    <p className="text-[11px] font-medium text-accent truncate">
                      {glimpse.title}
                    </p>
                  </div>
                  <div className="pt-2 mt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-muted-foreground">
                    <span>25 Oct 2026</span>
                    <span className="font-mono text-white/50">Live Zoom</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Lightbox Dialog */}
          <Dialog open={selectedGlimpse !== null} onOpenChange={(open) => !open && setSelectedGlimpse(null)}>
            <DialogContent className="max-w-5xl p-3 sm:p-5 bg-card/95 backdrop-blur-xl border-white/15 text-white">
              {selectedGlimpse !== null && conferenceData.glimpses[selectedGlimpse] && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between px-2 pt-1 pb-2 border-b border-white/10">
                    <div>
                      <DialogTitle className="text-base sm:text-lg font-serif font-bold text-white">
                        {conferenceData.glimpses[selectedGlimpse].speaker} — {conferenceData.glimpses[selectedGlimpse].title}
                      </DialogTitle>
                      <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                        {conferenceData.glimpses[selectedGlimpse].topic} • Glimpse {selectedGlimpse + 1} of {conferenceData.glimpses.length}
                      </DialogDescription>
                    </div>
                  </div>

                  <div className="relative rounded-xl overflow-hidden bg-black/80 flex items-center justify-center max-h-[75vh]">
                    <img
                      src={conferenceData.glimpses[selectedGlimpse].src}
                      alt={conferenceData.glimpses[selectedGlimpse].title}
                      className="w-full h-auto max-h-[75vh] object-contain"
                    />

                    {/* Prev button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedGlimpse((prev) => (prev !== null ? (prev - 1 + conferenceData.glimpses.length) % conferenceData.glimpses.length : 0));
                      }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/20 transition-all hover:scale-110"
                      aria-label="Previous glimpse"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    {/* Next button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedGlimpse((prev) => (prev !== null ? (prev + 1) % conferenceData.glimpses.length : 0));
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/20 transition-all hover:scale-110"
                      aria-label="Next glimpse"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between px-2 text-xs text-muted-foreground">
                    <span>ICGEN-2026 Virtual Stage • 25 October 2026</span>
                    <span className="font-mono">Use arrows to navigate • ESC to close</span>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* DIGITAL PROCEEDINGS & RECORDED SESSIONS */}
      <section id="proceedings" className="py-20 sm:py-28 bg-gradient-to-b from-card/40 via-background to-card/20 border-t border-border/40 relative overflow-hidden scroll-mt-16">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

        <div className="container max-w-6xl px-4 relative z-10">
          <div className="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-br from-primary/10 via-card/80 to-accent/10 border border-primary/30 backdrop-blur-md shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 text-accent border border-accent/25 text-xs font-bold uppercase tracking-widest mb-4">
                  <Video className="h-4 w-4" /> Official Digital Proceedings • 15 Presentations
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">
                  Keynote Sessions, Presentations & Digital Proceedings
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                  All 15 official keynote addresses, technical paper defense presentations, research manuscripts, and citations delivered at ICGEN-2026 are published in our Digital Proceedings portal under assigned ISBN 978-81-182375-1-8. Access the complete video sessions, full research papers, and leadership honors directly in the Proceeding section.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                    <div className="text-xl sm:text-2xl font-serif font-bold text-accent">15</div>
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">Keynote Videos</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                    <div className="text-xl sm:text-2xl font-serif font-bold text-primary font-mono text-base sm:text-lg">978-81-182375-1-8</div>
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">Official ISBN</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm col-span-2 sm:col-span-1">
                    <div className="text-xl sm:text-2xl font-serif font-bold text-amber-300">Award Framework</div>
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">Recognition Criteria</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-black px-8 h-12 sm:h-14 shadow-gold hover:-translate-y-0.5 transition-all text-sm sm:text-base">
                    <Link to="/recent-proceedings/icgen-2026" className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4" /> Go to Proceeding Section <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="rounded-full border-white/20 hover:bg-white/10 text-white font-semibold h-12 sm:h-14 px-6 transition-all text-sm sm:text-base">
                    <Link to="/recent-proceedings">
                      All Conference Proceedings
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="hidden lg:flex flex-col items-center justify-center p-8 rounded-2xl bg-black/40 border border-white/10 text-center shrink-0 w-72 backdrop-blur-md">
                <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-lg text-white mb-2">Digital Library</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-5">
                  Full proceedings archive with keynote videos, research tracks & publication records.
                </p>
                <Button asChild size="sm" className="w-full rounded-full bg-accent hover:bg-accent/90 text-black font-bold text-xs">
                  <Link to="/recent-proceedings/icgen-2026">
                    Open Proceedings <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Icgen2026;
