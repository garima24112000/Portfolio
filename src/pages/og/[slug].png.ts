import type { APIRoute } from "astro";
import { caseStudies, caseStudyNumber, caseStudyProjects } from "../../data/case-studies";
import { profile } from "../../data/profile";
import { box, ogColors, ogResponse, wordmark } from "../../lib/og";

export const getStaticPaths = () =>
  caseStudyProjects.map((project) => ({ params: { slug: project.id }, props: { project } }));

export const GET: APIRoute = ({ props: { project } }) =>
  ogResponse(
    box(
      { flexDirection: "column", justifyContent: "space-between", width: "100%" },
      box(
        { fontFamily: "JetBrains Mono", fontSize: 24, letterSpacing: "0.1em", color: ogColors.muted },
        box({ marginRight: 14 }, "ENGINEERING CASE STUDY ·"),
        box({ color: ogColors.lavender }, caseStudyNumber(project)),
      ),
      box(
        { flexDirection: "column" },
        box({ fontSize: 104, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.05 }, project.name),
        box(
          { marginTop: 28, maxWidth: 900, fontSize: 46, fontWeight: 400, lineHeight: 1.25, color: ogColors.lavender },
          caseStudies[project.id].question,
        ),
      ),
      box({ alignItems: "center", justifyContent: "space-between" }, box({ fontSize: 30 }, profile.name), wordmark(40)),
    ),
  );
