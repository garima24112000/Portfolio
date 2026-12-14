import asa from "../assets/logos/asa.png";
import grantThornton from "../assets/logos/grant-thornton.png";
import razorpay from "../assets/logos/razorpay.png";
import sbMedicine from "../assets/logos/stony-brook-medicine.png";
import spotline from "../assets/logos/spotline.png";
import type { Metric, Picture } from "./types";

export interface Role {
  title: string;
  start: string;
  end: string;
  /** Who confirmed the title and dates. */
  source: string;
  /** True once Garima has confirmed the title and dates. */
  verified: boolean;
}

export interface Experience {
  id: string;
  /** The name used in `usedIn` in skills.ts. */
  shortName: string;
  company: string;
  /** Lab, department, or parent organization. */
  unit?: string;
  location: string;
  /** Shown next to the title. */
  employmentType?: string;
  client?: string;
  project?: string;
  supervisor?: string;
  /** More than one when titles overlapped at the same company. */
  roles: Role[];
  /** One line for the timeline. Wording supplied by Garima. */
  impact: string;
  summary: string;
  bullets: string[];
  /** A metric with `verified: false` is kept here only. Do not state it in `impact`, `summary`, or `bullets`. */
  metrics: Metric[];
  toolsLabel: "Tools" | "Tools in use" | "Focus areas";
  tools: string[];
  /** The symbol only, cropped from the full logo. */
  logo: Picture;
}

export const experienceSection = { label: "Journey", heading: "Where I've made an impact." };

/** Newest first. */
export const experience: Experience[] = [
  {
    id: "spotline",
    shortName: "Spotline",
    company: "Spotline, Inc.",
    location: "Remote",
    employmentType: "Full-time internship",
    client: "Guidewire",
    project: "Retrieval Strategy Evaluation",
    roles: [
      {
        title: "AI Infrastructure & Platform Engineer Intern",
        start: "October 2026",
        end: "Present",
        source: "Garima, first-hand",
        verified: true,
      },
    ],
    impact: "Built the evaluation harness for a retrieval-strategy study for Guidewire: 729 documents, 6,863 chunks, 329 labeled queries.",
    summary:
      "Building the evaluation infrastructure for an applied AI study that will identify which retrieval strategy best answers everyday IT and HR questions from an enterprise knowledge base, comparing methods on retrieval quality, answer accuracy, latency, and cost.",
    bullets: [
      "Built a reproducible knowledge-base pipeline that collects, cleans, deduplicates, and chunks public and synthetic documents: 729 documents across 196 topics, loaded into PostgreSQL as 6,863 heading-aware chunks in three sizes.",
      "Created a retrieval evaluation dataset of 329 labeled human-written and synthetic queries with ground-truth relevance judgments, topic-disjoint splits, and a hash-guarded frozen test set.",
      "Engineered a config-driven experiment harness with a pluggable retriever interface, Hit@K, Recall@K, MRR, and nDCG metrics, per-stage latency and cost logging, fingerprinted runs, and reports with confidence intervals and paired significance tests.",
      "Evaluating retrieval strategies including BM25, semantic search with open-source embedding models and pgvector, query expansion, doc2query, summary-based retrieval, HyDE, hybrid search with Reciprocal Rank Fusion, and reranking.",
      "Scoring LLM-generated answers that cite retrieved excerpts with an LLM answer judge calibrated against blind human labels.",
      "Set up the engineering foundation: Dockerized PostgreSQL with pgvector, a Claude API client with a spending guard, GitHub Actions CI, secret scanning, and unit and integration tests.",
    ],
    metrics: [
      {
        value: "729",
        label: "documents in the knowledge base, across 196 topics",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "6,863",
        label: "heading-aware chunks in three sizes",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "329",
        label: "labeled human-written and synthetic queries",
        source: "Garima, first-hand",
        verified: true,
      },
    ],
    toolsLabel: "Tools in use",
    tools: ["Python", "PostgreSQL", "pgvector", "Docker", "Claude API", "pytest", "GitHub Actions"],
    logo: { src: spotline, alt: "Spotline, Inc." },
  },
  {
    id: "cubit-lab",
    shortName: "Stony Brook CUBIT Lab",
    company: "Stony Brook University School of Medicine",
    unit: "CUBIT Lab",
    location: "Remote, USA",
    employmentType: "Full-time",
    supervisor: "Professor Christine DeLorenzo",
    roles: [{ title: "Data Analyst - Research Assistant", start: "October 2026", end: "Present", source: "Garima, first-hand", verified: true }],
    impact: "Helping build automated quality-control workflows for an NIMH-funded study of sleep and activity.",
    summary:
      "Supporting a study of sleep and activity patterns funded by the National Institute of Mental Health, turning high-resolution, longitudinal actigraphy data into validated, research-ready datasets for analysis of participants’ circadian rhythms.",
    bullets: [
      "Helping develop automated quality-control workflows that identify and document missing, noisy, or unreliable data segments.",
      "Cleaning and preprocessing sleep and physical-activity records, with validation and consistency checks that surface missing, inconsistent, or anomalous data.",
      "Building tools that compare human quality-control ratings and flag reviewer disagreement.",
      "Creating quality-control visualizations and developing dashboards and interactive review tools that summarize participant-level sleep, activity, wake-time, variability, and missingness patterns.",
      "Preparing cleaned datasets and summary outputs for scientific manuscripts and presentations through reproducible research workflows.",
    ],
    metrics: [],
    toolsLabel: "Focus areas",
    tools: [
      "Research Data Engineering",
      "Data Quality",
      "Validation",
      "Automation",
      "Visualization",
      "Dashboards",
      "Reproducibility",
    ],
    logo: { src: sbMedicine, alt: "Stony Brook Medicine" },
  },
  {
    id: "asa",
    shortName: "Auxiliary Services Association",
    company: "Auxiliary Services Association (ASA)",
    unit: "Stony Brook University",
    location: "Stony Brook, NY",
    roles: [
      { title: "Data Analyst", start: "November 2025", end: "May 2026", source: "Garima, first-hand", verified: true },
      { title: "Lead Sales Representative", start: "February 2025", end: "May 2026", source: "Garima, first-hand", verified: true },
    ],
    impact: "Cut manual reporting effort by 95% across 2,000+ SKUs with SQL and Excel VBA automation.",
    summary:
      "Turned campus-store sales and finance data into forecasts, dashboards, and automated reporting for purchasing and inventory planning.",
    bullets: [
      "Built inventory and budget forecasting pipelines from Square POS data spanning 75 vendors and 7 service lines to estimate semester purchasing needs, category demand, and reorder patterns.",
      "Delivered 4 Power BI dashboards with dynamic KPI views of daily, weekly, and monthly revenue and inventory, identifying sales spikes, peak-demand periods, and slow-moving stock.",
      "Automated inventory categorization, reconciliation, and reporting across 2,000+ SKUs using SQL and Excel VBA, cutting manual reporting effort by 95% while working with finance, operations, and IT teams.",
      "Conducted Oracle ERP Cash Management reconciliation audits, tracing unreconciled checks, variance patterns, and rule-matching gaps.",
      "Supported daily campus-store operations and customers as a Lead Sales Representative, building communication, leadership, and practical retail knowledge.",
    ],
    metrics: [
      {
        value: "95%",
        label: "cut in manual reporting effort",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "2,000+",
        label: "SKUs covered by automated categorization, reconciliation, and reporting",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "75",
        label: "vendors in the forecasting data, across 7 service lines",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "4",
        label: "Power BI dashboards delivered",
        source: "Garima, first-hand",
        verified: true,
      },
    ],
    toolsLabel: "Tools",
    tools: [
      "Power BI (DAX, Power Query)",
      "Excel (VBA, PivotTables)",
      "Oracle ERP Cash Management",
      "Square POS",
      "SQL",
    ],
    logo: { src: asa, alt: "Auxiliary Services Association at Stony Brook University" },
  },
  {
    id: "grant-thornton",
    shortName: "Grant Thornton",
    company: "Grant Thornton Bharat LLP",
    location: "Noida, India",
    roles: [{ title: "AI Engineer Intern", start: "June 2025", end: "August 2025", source: "Garima, first-hand", verified: true }],
    impact: "Reduced estimated manual processing effort by 85%, to under 5 minutes per case, with a multi-agent GenAI proof of concept.",
    summary:
      "Built a Generative AI proof of concept for a maritime client to automate laytime and demurrage/despatch calculations from contractual documents and vessel-event records.",
    bullets: [
      "Automated document interpretation and laytime calculation, reducing estimated manual processing effort by 85%, to under 5 minutes per case.",
      "Orchestrated specialized Google ADK agents through LangGraph, using stateful nodes and conditional routing for extraction, clause interpretation, calculation, validation, OCR retries, and human review.",
      "Exposed extraction, interpretation, calculation, and validation capabilities as MCP-based tools with Pydantic-validated schemas, so each agent could invoke the capability it needed.",
      "Combined Vertex AI Gemini 1.5 Flash with PyMuPDF, pdfplumber, and Tesseract OCR fallbacks to extract structured data from complex maritime documents with approximately 90% accuracy.",
      "Built clause-to-remark retrieval using Vertex AI embeddings and LanceDB hybrid search, grounding interpretations and calculation rules in document evidence.",
      "Developed a human-in-the-loop Streamlit workflow for reviewing extracted fields, resolving validation issues, approving results, and generating audit-traceable Excel reports backed by AWS S3.",
    ],
    metrics: [
      {
        value: "85%",
        label: "reduction in estimated manual processing effort",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "under 5 minutes",
        label: "per case",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "approximately 90%",
        label: "extraction accuracy on complex maritime documents",
        source: "Garima, first-hand",
        verified: true,
      },
    ],
    toolsLabel: "Tools",
    tools: [
      "Python",
      "LangGraph",
      "Google ADK",
      "MCP",
      "Vertex AI (Gemini, Embeddings)",
      "LanceDB",
      "Pydantic",
      "OCR",
      "Streamlit",
      "AWS S3",
      "Pandas",
      "openpyxl",
    ],
    logo: { src: grantThornton, alt: "Grant Thornton Bharat" },
  },
  {
    id: "razorpay",
    shortName: "Razorpay",
    company: "Razorpay Software Pvt. Ltd.",
    location: "Bengaluru, India",
    employmentType: "Internship",
    roles: [{ title: "Software Engineer", start: "May 2022", end: "July 2023", source: "Garima, first-hand", verified: true }],
    impact: "Resolved 50+ production issues and took plugin test coverage from 0% to 80%. Received a Spot Award.",
    summary:
      "Contributed to backend systems and payment checkout plugins supporting merchant transaction workflows across Razorpay’s ecosystem.",
    bullets: [
      "Resolved 50+ production issues and optimized SQL queries for high-volume payment workflows, reducing query runtime by 35% across affected merchant integrations.",
      "Established automated unit testing with PHPUnit for the WooCommerce plugin, increasing test coverage from 0% to 80% and reducing regression issues by 30%; helped set up SonarQube code analysis.",
      "Implemented transaction-monitoring instrumentation, improving monitoring coverage by 40% across more than 1,000 daily transactions.",
      "Developed and maintained PHP backend services and REST API integrations across 3+ payment plugins, supporting reliable transaction processing and platform compatibility.",
      "Streamlined API testing with Postman and supported containerized development and deployment workflows using Docker.",
      "Received a Spot Award for contributions to backend optimization, production troubleshooting, and merchant support.",
    ],
    metrics: [
      {
        value: "50+",
        label: "production issues resolved",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "35%",
        label: "reduction in SQL query runtime across affected merchant integrations",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "0% to 80%",
        label: "WooCommerce plugin test coverage",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "30%",
        label: "reduction in regression issues",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "40%",
        label: "improvement in monitoring coverage across more than 1,000 daily transactions",
        source: "Garima, first-hand",
        verified: true,
      },
      {
        value: "3+",
        label: "payment plugins developed and maintained",
        source: "Garima, first-hand",
        verified: true,
      },
    ],
    toolsLabel: "Tools",
    tools: [
      "PHP",
      "PHPUnit",
      "MySQL",
      "REST APIs",
      "WooCommerce",
      "Postman",
      "Docker",
      "SonarQube",
      "Spinnaker",
      "Git",
      "JIRA",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    logo: { src: razorpay, alt: "Razorpay" },
  },
];
