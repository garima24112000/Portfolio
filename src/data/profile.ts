import portrait from "../assets/profile/pic06.png";
import type { Picture } from "./types";

export interface Education {
  degree: string;
  field: string;
  school: string;
  start: string;
  end: string;
  location: string;
  gpa: string;
  /** True once Garima has confirmed the dates and the GPA. */
  verified: boolean;
}

export interface Profile {
  name: string;
  headline: string;
  focusAreas: string[];
  tagline: string;
  strengths: string[];
  /** Shows the "open to work" badge in the hero. */
  openToWork: boolean;
  hero: { openToWorkLabel: string; greeting: string; heading: [string, string]; intro: string };
  /** One string per paragraph. */
  about: string[];
  portrait: Picture;
  education: Education[];
  contact: { email: string; linkedin: string; github: string; medium: string };
  resumeUrl: string;
  /** False until Garima uploads the new resume and resumeUrl points to it. */
  resumeIsCurrent: boolean;
  seo: { jobTitle: string; description: string; socialDescription: string; knowsAbout: string[] };
}

export const profile: Profile = {
  name: "Garima Prachi",
  headline: "AI Engineer & Software Engineer",
  focusAreas: ["AI Engineering", "Software Engineering", "Machine Learning", "Data Systems"],
  tagline:
    "Building AI applications, retrieval and agentic systems, and the reliable backends and data pipelines behind them.",
  strengths: [
    "LLM Applications",
    "Agentic AI & RAG",
    "Python & Java",
    "Distributed Systems",
    "Machine Learning",
    "SQL & Data Systems",
  ],
  openToWork: true,
  hero: {
    openToWorkLabel: "Open to full-time AI & software engineering roles",
    greeting: "Hey, I'm Garima Prachi.",
    heading: ["Beyond the prototype.", "Engineering AI that works."],
    intro:
      "AI and software engineer. I build agentic and retrieval systems, and the evaluation, backends, and data pipelines that make them reliable.",
  },
  about: [
    "I am Garima Prachi, an AI and software engineer with an M.S. in Data Science from Stony Brook University (GPA: 3.70/4.0) and a B.Tech. in Computer Science and Systems Engineering. I build AI-powered applications and intelligent systems, along with the backend and data infrastructure they depend on.",
    "My professional work spans retrieval evaluation at Spotline, agentic document automation at Grant Thornton, payment backends at Razorpay, and analytics and research data quality at Stony Brook. My own projects cover incident-triage agents, grounded AI planning, machine learning, and a double-entry payment ledger deployed on AWS. I care about reliability, correctness, evaluation, and scalability: measuring retrieval instead of assuming it works, keeping LLM output behind deterministic checks, testing failure paths, and judging the work by whether it solves the real problem.",
    "Beyond code and data, I am a curious and creative person who enjoys exploring different ways of thinking. Dancing is my therapy, and reading Indian mythology and literature keeps me connected to stories, culture, and imagination. I also enjoy traveling, discovering new perspectives, watching thought-provoking movies and series, and playing games that challenge how I think. These interests keep me observant, open-minded, and enthusiastic - qualities I bring to both collaboration and problem-solving.",
  ],
  portrait: { src: portrait, alt: "Professional portrait of Garima Prachi" },
  education: [
    {
      degree: "M.S.",
      field: "Data Science",
      school: "Stony Brook University",
      start: "2024",
      end: "2026",
      location: "Stony Brook, NY",
      gpa: "3.70/4.0",
      verified: true,
    },
    {
      degree: "B.Tech.",
      field: "Computer Science and Systems Engineering",
      school: "KIIT University",
      start: "2019",
      end: "2023",
      location: "Bhubaneswar, Odisha, India",
      gpa: "9.35/10",
      verified: true,
    },
  ],
  contact: {
    email: "garimaprachi2411@gmail.com",
    linkedin: "https://www.linkedin.com/in/garimaprachi",
    github: "https://github.com/garima24112000",
    medium: "https://medium.com/@garimaprachi2411",
  },
  resumeUrl: "https://drive.google.com/file/d/1ZTghieYNwI33HZI2N71A6Na6RRbrrMy7",
  resumeIsCurrent: false,
  seo: {
    jobTitle: "AI & Software Engineer",
    description:
      "AI and software engineer building RAG, agentic AI, and distributed backend systems, with ML and data experience. M.S. Data Science, Stony Brook University.",
    socialDescription:
      "Retrieval systems, agentic AI, distributed backends, machine learning, and data systems: the portfolio of Garima Prachi.",
    knowsAbout: [
      "AI Engineering",
      "Software Engineering",
      "Retrieval-Augmented Generation",
      "Agentic AI",
      "Distributed Systems",
      "Machine Learning",
      "Data Engineering",
      "Data Analytics",
    ],
  },
};

export const aboutSection = {
  label: "About",
  heading: "The person behind the systems.",
  intro:
    "I'm an AI and software engineer with an M.S. in Data Science from Stony Brook University. I've worked on retrieval evaluation at Spotline, agentic document automation at Grant Thornton, payment backends at Razorpay, and research data quality at Stony Brook. Whatever I build, I want to know it's reliable, correct, and measured, not just that it runs.",
  principles: [
    "Measure retrieval instead of assuming it works.",
    "Keep LLM output behind deterministic checks.",
    "Test the failure paths, not just the happy path.",
    "Judge the work by whether it solves the real problem.",
  ],
  interests: [
    { icon: "music", label: "Dancing is my therapy" },
    { icon: "book-open", label: "Indian mythology and literature" },
    { icon: "plane", label: "Traveling" },
    { icon: "clapperboard", label: "Thought-provoking movies and series" },
    { icon: "gamepad-2", label: "Games that challenge how I think" },
  ],
  recognition: "Spot Award · Razorpay",
} as const;

export const contactSection = {
  label: "Contact",
  heading: "Let's build something that works.",
  /** Shown while `openToWork` is true. */
  openLine:
    "I'm looking for full-time AI and software engineering roles. If you're hiring or want to talk shop, my inbox is open.",
  closedLine: "Want to talk shop? My inbox is open.",
};

export const footer = {
  copyright: "© 2026 Garima Prachi",
  credit: "Designed & built by me with Astro.",
};
