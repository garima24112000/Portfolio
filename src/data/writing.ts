import relentlessHorizon from "../assets/writing/AIThroughAges.png";
import ghc from "../assets/writing/GHC.png";
import invisibleAi from "../assets/writing/InvisibleAI.png";
import type { Picture } from "./types";

export interface Article {
  title: string;
  /** ISO date, UTC. */
  date: string;
  /** False until the date is checked against Garima's Medium profile. */
  dateVerified: boolean;
  url: string;
  image: Picture;
}

export const writingSection = {
  label: "Writing",
  heading: "Things I've learned, written down.",
};

/** Newest first. */
export const writing: Article[] = [
  {
    title: "The Invisible Parts of AI Projects That Took Me the Longest to Understand",
    date: "2026-07-01",
    dateVerified: false,
    url: "https://medium.com/@garimaprachi2411/the-invisible-parts-of-ai-projects-that-took-me-the-longest-to-understand-d573c3b756c0",
    image: {
      src: invisibleAi,
      alt: "Illustration of a person at a desk with a laptop, surrounded by the stages of an AI project",
    },
  },
  {
    title: "The Relentless Horizon: Graduating into the Era of Vibe Coding",
    date: "2026-03-15",
    dateVerified: false,
    url: "https://medium.com/@garimaprachi2411/the-relentless-horizon-graduating-into-the-era-of-vibe-coding-7e74b02175b9",
    image: { src: relentlessHorizon, alt: "Figure walking a glowing road toward a horizon" },
  },
  {
    title: "My GHC25 Experience: Lessons, Momentum & A Reality Check as a Young Woman in AI",
    date: "2025-11-15",
    dateVerified: false,
    url: "https://medium.com/@garimaprachi2411/my-ghc25-experience-lessons-momentum-a-reality-check-as-a-young-woman-in-ai-4b27df2fbed2",
    image: { src: ghc, alt: "Illustrated person in front of a conference crowd" },
  },
];
