import decodingCo2 from "../assets/projects/c02.png";
import diagnosticCopilot from "../assets/projects/HackRare.png";
import dungeonMaster from "../assets/projects/DMRAG.png";
import imageCaptioning from "../assets/projects/icb.png";
import incomePrediction from "../assets/projects/mlpredict.png";
import travelobligator from "../assets/projects/travelobligator.png";
import type { Metric, Picture, SourcedFact } from "./types";

export const projectTags = [
  "Agentic AI",
  "LLM Applications",
  "Retrieval & RAG",
  "Backend & Distributed Systems",
  "Machine Learning",
  "Data & Analytics",
] as const;
export type ProjectTag = (typeof projectTags)[number];
export type ProjectTier = "flagship" | "featured" | "archive";
export type ProjectStatus =
  | "Live · invite-only beta"
  | "Deployed & verified, then torn down"
  | "Hackathon prototype"
  | "Completed";

export interface ProjectSection {
  heading: string;
  paragraphs: string[];
  bullets: string[];
}

export interface Project {
  id: string;
  name: string;
  subtitle: string | null;
  category: string;
  tier: ProjectTier;
  status: ProjectStatus;
  type: "personal" | "hackathon" | "academic";
  team: boolean;
  /** Event or course the project was made for. */
  context?: string;
  /** One sentence for cards. Wording supplied by Garima. */
  hook: string;
  /** Up to 5 short tags for cards. `stack` has the full list. */
  cardTags: string[];
  /** 3 to 6 short stages for the card diagram. Required for featured projects. Only stages stated in this file. */
  pipeline?: string[];
  /** One string per paragraph. */
  description: string[];
  sections?: ProjectSection[];
  /** Empty when the project is solo, or when contributions are not confirmed. */
  myContributions: string[];
  metrics: Metric[];
  stack: string[];
  tags: ProjectTag[];
  /** Null means: show a clean placeholder. */
  image: Picture | null;
  github: string;
  liveUrl: string | null;
  liveLabel?: string;
  /** Path of the case study, "/projects/<id>/". Also needs an entry in case-studies.ts and an MDX file. */
  caseStudy?: string;
  /** How the system fits together, in order. Shown as the text version of the architecture diagram. */
  architecture?: SourcedFact[];
  /** Sources for other case study statements that are not in content-inventory.md's original text. */
  caseStudyFacts?: SourcedFact[];
  /** Shown in the case study when set. */
  grafanaScreenshot?: Picture;
}

export const workSection = {
  label: "Selected work",
  heading: "Things I've built.",
  subheading: "From intelligent agents to distributed infrastructure.",
};

export const projectsIntro =
  "AI, agentic, retrieval, backend, and machine learning systems I have built, with the architecture and evaluation results of each. Employer work is described under Experience.";

export const tierIntros: Record<ProjectTier, string> = {
  flagship: "Deployed in a restricted release, with a final itinerary-quality phase still open.",
  featured:
    "Applied AI, agentic systems, retrieval infrastructure, distributed backends, and machine learning.",
  archive: "Explore additional projects",
};

/** Live projects get a mint status dot. Everything else gets a neutral one. */
export const isLive = (project: Project) => project.status.startsWith("Live");

export const projects: Project[] = [
  {
    id: "travelobligator",
    name: "TravelObligator",
    subtitle: "Explainable Travel Decision Engine",
    category: "Travel AI",
    tier: "flagship",
    status: "Live · invite-only beta",
    type: "personal",
    team: false,
    hook: "An AI travel planner where LLMs suggest, real data providers confirm, and deterministic code decides what's feasible.",
    cardTags: ["LangGraph", "FastAPI", "PostgreSQL", "Redis", "Next.js"],
    description: [
      "Not a public launch: a final itinerary-quality acceptance phase is still open. LLMs propose and reason, real data providers establish the facts, and deterministic code decides what is feasible.",
    ],
    sections: [
      {
        heading: "Implemented",
        paragraphs: [],
        bullets: [
          "Built a FastAPI and Next.js planner with LangGraph orchestration of staged planning, session authentication with private per-user trips, background generation jobs, and feedback-driven partial regeneration with versions.",
          "Integrated Geoapify, Open-Meteo, Nager.Date, and Frankfurter through a cached provider layer, with Groq and Gemini behind a circuit breaker and a deterministic fallback planner.",
          "Added grounding and deterministic validation: AI suggestions are scheduled only after a provider confirms the place, routes come from a routing provider, and plans report as ready, needs review, or blocked with reasons.",
          "Persisted plans in PostgreSQL, with Redis as a disposable provider cache, on free-tier Vercel, Render, Neon, and Upstash hosting.",
        ],
      },
      {
        heading: "Evaluation and testing",
        paragraphs: [],
        bullets: [
          "The V1 factual-safety benchmark passed 15 of 18 tuning cities, 9 of 10 unseen holdout cities, and 8 of 8 stress scenarios, with 0 fabricated place identities. Stricter itinerary-quality acceptance is a separate, open gate.",
          "CI on the main branch runs 6,000+ backend tests and 183 browser end-to-end tests, plus container and security checks.",
        ],
      },
      {
        heading: "Future Scope",
        paragraphs: [
          "Multi-city planning, approved live booking integrations, collaborative planning, disruption-aware replanning, personalization, and mobile or offline itinerary access.",
        ],
        bullets: [],
      },
    ],
    myContributions: [],
    metrics: [
      {
        value: "0",
        label: "fabricated places in the factual-safety benchmark",
        source: "content-inventory.md, Projects, TravelObligator: V1 factual-safety benchmark",
        verified: true,
        highlight: true,
      },
      {
        value: "15 of 18",
        label: "tuning cities passed",
        source: "content-inventory.md, Projects, TravelObligator: V1 factual-safety benchmark",
        verified: true,
      },
      {
        value: "9 of 10",
        label: "unseen holdout cities passed",
        source: "content-inventory.md, Projects, TravelObligator: V1 factual-safety benchmark",
        verified: true,
      },
      {
        value: "8 of 8",
        label: "stress scenarios passed",
        source: "content-inventory.md, Projects, TravelObligator: V1 factual-safety benchmark",
        verified: true,
      },
      {
        value: "6,000+",
        label: "backend tests",
        source: "content-inventory.md, Projects, TravelObligator: CI on the main branch",
        verified: true,
      },
      {
        value: "183",
        label: "browser E2E tests",
        source: "content-inventory.md, Projects, TravelObligator: CI on the main branch",
        verified: true,
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "LangGraph",
      "Groq",
      "Gemini",
      "PostgreSQL",
      "Redis",
      "Next.js",
      "React",
      "TypeScript",
      "Leaflet",
      "Docker",
      "GitHub Actions",
      "Playwright",
    ],
    tags: ["Agentic AI", "LLM Applications", "Backend & Distributed Systems"],
    image: { src: travelobligator, alt: "Neon map and globe with travel icons" },
    github: "https://github.com/garima24112000/travelobligator",
    liveUrl: "https://travelobligator.vercel.app",
    liveLabel: "Open the app (sign-up is invite-only)",
  },
  {
    id: "ops-copilot",
    name: "Ops Copilot",
    subtitle: "Autonomous Incident Triage Agent",
    category: "Agentic AI + Ops",
    tier: "featured",
    status: "Completed",
    type: "personal",
    team: false,
    hook: "An incident-triage agent that pulls runbooks, past incidents, and live telemetry, then waits for human approval before acting.",
    cardTags: ["LangGraph", "MCP", "Elasticsearch", "OpenTelemetry"],
    pipeline: ["Triage", "Grounding", "Diagnosis", "Approval", "Action", "Recording"],
    description: [
      "Built an autonomous IT incident-triage agent that investigates service alerts by retrieving relevant runbooks, finding similar past incidents, querying live telemetry, proposing remediation, and recording postmortems while requiring human approval before side-effecting actions.",
      "Orchestrated a six-stage LangGraph workflow across triage, grounding, diagnosis, approval, action, and recording, backed by a standalone FastMCP server exposing five operational tools. Developed a rate-limit-aware multi-provider LLM router across Gemini, Groq, and local Ollama with disk caching, automatic failover, and record/replay support for zero-live-call CI.",
      "Benchmarked four retrieval strategies over 147 synthetic alert-runbook pairs with LLM-generated queries. Hybrid BM25 + ELSER retrieval with reciprocal rank fusion reached the best ranking at 0.791 nDCG@10. End-to-end agent evals, reported separately for generated and human-curated alerts, are documented in the GitHub repository.",
      "Instrumented LLM and tool execution with OpenTelemetry and Elastic APM, added Kibana observability dashboards, and enforced per-user retrieval access through Elasticsearch document-level security.",
    ],
    myContributions: [],
    metrics: [
      {
        value: "0.791",
        label: "nDCG@10 with hybrid BM25 + ELSER retrieval and reciprocal rank fusion",
        source:
          "content-inventory.md, Projects, Ops Copilot: retrieval benchmark over 147 alert-runbook pairs",
        verified: true,
        highlight: true,
      },
      // Not shown on the site until Garima reruns the benchmark on a cold cache. See TODO.md.
      {
        value: "19.7 ms",
        label: "p95 latency with hybrid retrieval",
        source:
          "content-inventory.md, Projects, Ops Copilot: retrieval benchmark over 147 alert-runbook pairs",
        verified: false,
      },
      {
        value: "about 34x",
        label: "faster than ELSER alone (663 ms)",
        source:
          "content-inventory.md, Projects, Ops Copilot: retrieval benchmark over 147 alert-runbook pairs",
        verified: false,
      },
    ],
    stack: [
      "Python",
      "LangGraph",
      "FastMCP",
      "Elasticsearch",
      "ELSER",
      "ES|QL",
      "OpenTelemetry",
      "Elastic APM",
      "Kibana",
      "Gemini",
      "Groq",
      "Ollama",
      "Docker",
      "GitHub Actions",
    ],
    tags: ["Agentic AI", "LLM Applications", "Retrieval & RAG"],
    image: null,
    github: "https://github.com/garima24112000/ops-copilot",
    liveUrl: null,
  },
  {
    id: "ledgerline",
    name: "LedgerLine",
    subtitle: "Distributed Payment & Ledger Platform",
    category: "Distributed Systems",
    tier: "featured",
    status: "Deployed & verified, then torn down",
    type: "personal",
    team: false,
    hook: "A payment gateway built for financial correctness: idempotent payments, a double-entry ledger, and a transactional outbox to Kafka.",
    cardTags: ["Java", "Spring Boot", "PostgreSQL", "Kafka", "AWS EKS"],
    pipeline: [
      "Request",
      "Idempotency key",
      "Double-entry ledger",
      "Transactional outbox",
      "Kafka",
      "Signed webhooks",
    ],
    description: [
      "Built a production-style payment gateway of four Java 21 and Spring Boot services, focused on financial correctness, concurrency safety, and reliable event delivery. Implemented a PostgreSQL-backed double-entry ledger with database-enforced balance invariants, append-only journal entries, idempotent payments, refunds through reversing entries, and reconciliation for uncertain payment states.",
      "Designed an event-driven architecture using a transactional outbox and Kafka so ledger updates and payment events commit atomically. Added HMAC-signed webhooks with retry topics, dead-letter recovery, merchant isolation, and Redis token-bucket rate limiting shared across service replicas.",
      "Deployed to AWS EKS and RDS using Docker, Kubernetes, Helm, Terraform, Lambda, S3, ECR, and GitHub Actions with OIDC-based AWS authentication. The deployment was verified and then torn down with a scripted teardown; it is not kept running. Added Prometheus and Grafana observability, JUnit and Testcontainers integration tests, and k6 load tests that end with a ledger audit.",
      "A duplicate-request test of 600 keys with 10 concurrent requests each produced 600 payments and 0 duplicates. A single local run sustained 231 requests/second at 176 ms p99 with 0% errors before hitting a shared-ledger-row contention boundary. A separate diagnostic run on AWS at 50 requests/second missed its latency and error targets: 7,656 ms p99 against a target of under 300 ms, and 2.61% errors against a target of under 1%. Diagnosed the bottleneck on AWS through PostgreSQL lock inspection, Grafana latency metrics, and connection-pool telemetry while the ledger remained balanced with global net = 0.",
    ],
    myContributions: [],
    metrics: [
      {
        value: "600 payments and 0 duplicates",
        label: "from 600 keys with 10 concurrent requests each",
        source: "content-inventory.md, Projects, LedgerLine: duplicate-request test",
        verified: true,
        highlight: true,
      },
      {
        value: "231 requests/second",
        label: "sustained with 0% errors, single local run",
        source: "content-inventory.md, Projects, LedgerLine: local load testing",
        verified: true,
      },
      {
        value: "176 ms",
        label: "p99 latency at 231 requests/second",
        source: "content-inventory.md, Projects, LedgerLine: local load testing",
        verified: true,
      },
      {
        value: "global net = 0",
        label: "ledger remained balanced",
        source: "content-inventory.md, Projects, LedgerLine: AWS diagnostic run",
        verified: true,
      },
    ],
    stack: [
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "Kafka",
      "Redis",
      "Docker",
      "Kubernetes",
      "Helm",
      "AWS EKS",
      "RDS",
      "Lambda",
      "S3",
      "ECR",
      "Terraform",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
      "JUnit 5",
      "Testcontainers",
      "k6",
    ],
    tags: ["Backend & Distributed Systems"],
    image: null,
    github: "https://github.com/garima24112000/ledgerline",
    liveUrl: null,
    caseStudy: "/projects/ledgerline/",
    architecture: [
      {
        text: "A merchant backend sends each payment request with an Idempotency-Key header.",
        source: "ledgerline README",
      },
      {
        text: "gateway-api is the payments API. It handles idempotency, the double-entry ledger, reconciliation, and the outbox relay.",
        source: "ledgerline README",
      },
      {
        text: "gateway-api uses Redis for rate limits.",
        source: "ledgerline README",
      },
      {
        text: "mock-bank is a fake card processor. gateway-api calls it to authorize and capture payments.",
        source: "ledgerline README",
      },
      {
        text: "The ledger and the outbox are in the same PostgreSQL database, so a ledger entry and its event commit in one transaction.",
        source: "ledgerline README",
      },
      {
        text: "The outbox relay publishes payment events to Kafka.",
        source: "ledgerline README",
      },
      {
        text: "webhook-dispatcher reads the events from Kafka and delivers HMAC-signed webhooks.",
        source: "ledgerline README",
      },
      {
        text: "Failed deliveries go through retry topics, then to a dead-letter topic that can be replayed.",
        source: "ledgerline README",
      },
      {
        text: "demo-merchant receives the webhooks and verifies their signatures.",
        source: "ledgerline README",
      },
    ],
    caseStudyFacts: [
      {
        text: "In the local duplicate-request test, 5,380 of the 5,400 duplicate requests got 409 IDEMPOTENCY_KEY_IN_USE and 20 got the replayed response, with 0 duplicate payments.",
        source: "ledgerline infra/k6/results/duplicate_storm.md",
      },
      {
        text: "The local benchmark ran the whole stack and k6 on one machine.",
        source: "ledgerline README",
      },
      {
        text: "A load test at 50 req/s on AWS EKS and RDS is a diagnostic, not a benchmark.",
        source: "ledgerline README and infra/k6/results/aws-diagnostic-steady-50.md",
      },
      {
        text: "The AWS run had 7,656 ms p99 latency against a target of under 300 ms, and a 2.61% error rate against a target of under 1%.",
        source: "ledgerline README and infra/k6/results/aws-diagnostic-steady-50.md",
      },
      {
        text: "On AWS, payments queued for locks on the same shared platform account rows.",
        source: "ledgerline README and infra/k6/results/aws-diagnostic-steady-50.md",
      },
      {
        text: "Not built yet: split the shared platform accounts into sub-accounts, or keep their balances off the hot path.",
        source: "ledgerline README",
      },
      {
        text: "Not built yet: shorten the lock window by updating the shared balances at the end of the transaction.",
        source: "ledgerline README",
      },
      {
        text: "Not built yet: fail fast under overload, with a global concurrency limit and a short connection timeout.",
        source: "ledgerline README",
      },
    ],
  },
  {
    id: "diagnostic-copilot",
    name: "Diagnostic Copilot",
    subtitle: "Rare Disease Decision Support",
    category: "Healthcare AI",
    tier: "featured",
    status: "Hackathon prototype",
    type: "hackathon",
    team: true,
    context: "Harvard HackRare 2026",
    hook: "Turns unstructured patient narratives into structured phenotypes and ranked, evidence-backed rare-disease hypotheses.",
    cardTags: ["LLM Extraction", "HPO Matching", "MongoDB", "Redis"],
    pipeline: [
      "Patient narrative",
      "Phenotype extraction",
      "HPO matching",
      "Context reranking",
      "Ranked hypotheses",
    ],
    description: [
      "Built an AI-assisted clinical decision-support prototype that transforms unstructured patient narratives into structured phenotypes and evidence-backed rare-disease hypotheses.",
      "Combined LLM-based phenotype, negation, and onset extraction with information-content-weighted HPO similarity across 12,900+ disease profiles, followed by context-aware reranking using age, sex, family history, and clinical evidence.",
      "Developed a Chainlit clinical dashboard presenting phenotype matches, ranking evidence, confidence indicators, red flags, next steps, and uncertainty summaries. MongoDB stores biomedical reference data, while Redis manages session context and tool-call history.",
    ],
    myContributions: [
      "Developed the hybrid LLM and ontology-based diagnostic reasoning pipeline using Azure OpenAI, HPO, HPOA, and Orphanet.",
      "Implemented clinical phenotype extraction, HPO normalization, negation detection, and uncertainty handling.",
      "Implemented information-content-weighted semantic similarity ranking across 12,900+ disease profiles, followed by context-aware LLM reranking.",
      "Developed MongoDB and Redis-backed data and session management pipelines with Pydantic-validated data contracts.",
      "Evaluated the diagnostic reasoning pipeline on 15 test cases, with expert-coded symptoms as input rather than raw narratives, ranking the correct diagnosis #1 in 10 of 15 cases (66.7%) and in the top 5 in 13 of 15 (86.7%).",
    ],
    metrics: [
      {
        value: "10 / 15",
        label: "Correct diagnosis ranked #1 · 15 test cases, expert-coded symptoms",
        note: "Top-5: 13/15",
        source:
          "Diagnostic_Copilot data/raw/eval_results.json, counted by hand. One ambiguous case counts as incorrect",
        verified: true,
        highlight: true,
      },
      {
        value: "12,900+",
        label: "disease profiles",
        source: "content-inventory.md, Projects, Diagnostic Copilot",
        verified: true,
      },
    ],
    stack: [
      "Python",
      "Azure OpenAI",
      "HPO/HPOA",
      "Orphanet",
      "MongoDB",
      "Redis",
      "Pydantic",
      "Chainlit",
      "RapidFuzz",
      "Pytest",
    ],
    tags: ["LLM Applications", "Retrieval & RAG"],
    image: {
      src: diagnosticCopilot,
      alt: "Clinical notes flowing to phenotype extraction and HPO mapping",
    },
    github: "https://github.com/garima24112000/Diagnostic_Copilot",
    liveUrl: null,
  },
  {
    id: "aalekh",
    name: "Aalekh",
    subtitle: "Agentic AI Decision System",
    category: "Agentic AI",
    tier: "featured",
    status: "Hackathon prototype",
    type: "hackathon",
    team: true,
    context: "AI Tinkerers Hackathon",
    hook: "Instead of one static LLM answer, an agentic system that turns your constraints into solution maps you can expand, rewind, and fork.",
    cardTags: ["LangGraph", "Claude", "FastAPI", "Next.js", "Redis"],
    pipeline: ["Constraint interrogation", "Map generation", "Node expansion", "Fork regeneration"],
    description: [
      "Built an agentic AI decision-mapping system that interrogates user constraints and transforms them into stateful, explorable solution maps instead of static LLM responses.",
      "Orchestrated specialized LangGraph nodes for constraint interrogation, map generation, node expansion, and fork regeneration using Claude structured outputs, Pydantic-validated state, retries, fallbacks, and Redis-backed sessions and snapshots.",
      "Developed a FastAPI + Next.js/CopilotKit application supporting interactive map exploration, node expansion, timeline rewind, alternative-scenario forking, branch switching, and exploration history.",
    ],
    myContributions: [
      "Architected the LangGraph-based agentic decision-making system, including constraint extraction, decision-map generation, node expansion, and counterfactual branch regeneration.",
      "Implemented Claude-based structured generation with Pydantic validation, retry mechanisms, and fallback handling to ensure reliable LLM outputs.",
      "Implemented Redis-backed session persistence, state management, and decision-history tracking.",
      "Integrated the FastAPI backend with the Next.js/CopilotKit frontend for interactive decision exploration, timeline rewinding, and dynamic branch regeneration.",
    ],
    metrics: [],
    stack: [
      "Python",
      "LangGraph",
      "Claude API",
      "Pydantic",
      "FastAPI",
      "Redis",
      "AG-UI",
      "CopilotKit",
      "Next.js",
      "React",
      "TypeScript",
      "Docker Compose",
    ],
    tags: ["Agentic AI", "LLM Applications"],
    image: null,
    github: "https://github.com/garima24112000/Aalekh-Agentic_AI_Decision_System",
    liveUrl: null,
  },
  {
    id: "scaling-retrieval-systems",
    name: "Scaling Retrieval Systems",
    subtitle: null,
    category: "Retrieval Systems",
    tier: "featured",
    status: "Completed",
    type: "academic",
    team: true,
    context: "AMS 560, Big Data Systems",
    hook: "FAISS, Chroma, and Spark retrieval benchmarked side by side (single-node, sharded, and distributed) from 10K to 50K chunks.",
    cardTags: ["FAISS", "Chroma", "Spark", "Benchmarking"],
    pipeline: ["Embed", "Index", "Search (FAISS / Chroma / Spark)", "Global Top-K merge", "Benchmark"],
    description: [
      "Built a backend-agnostic retrieval and RAG benchmarking framework comparing FAISS, Chroma, and Spark across 10K, 30K, and 50K embedded chunks from single-domain and multi-domain datasets on CPU-constrained Google Colab hardware.",
      "Implemented an end-to-end pipeline covering text preprocessing, dense embedding generation, vector indexing, metadata-aware search, single-node and sharded FAISS retrieval, Chroma retrieval, and Spark-based distributed search with global Top-K merging.",
      "Created a configuration-driven benchmarking harness to measure p50 and p95 latency, throughput, index-build time, end-to-end inference latency, and run stability. Experiments showed that single-node FAISS offered the strongest overall balance, sharding improved tail latency at larger scales, and Chroma and Spark introduced additional storage and coordination overhead.",
    ],
    myContributions: [
      "Designed a unified retrieval backend interface to support multiple retrieval architectures.",
      "Implemented single-node FAISS, sharded FAISS, Spark-based distributed retrieval, and global Top-K result aggregation.",
      "Developed and benchmarked retrieval workflows across FAISS, ChromaDB, and Apache Spark using datasets of 10K, 30K, and 50K chunks.",
      "Evaluated retrieval latency, throughput, scalability, and distributed coordination overhead.",
      "Identified architectural trade-offs between centralized and distributed vector retrieval systems and determined the most efficient configuration for the evaluated workloads.",
    ],
    metrics: [
      {
        value: "10K, 30K, and 50K",
        label: "embedded chunks benchmarked",
        source: "content-inventory.md, Projects, Scaling Retrieval Systems: benchmark scale",
        verified: true,
      },
    ],
    stack: [
      "Python",
      "FAISS",
      "Chroma",
      "Spark",
      "PySpark",
      "Dense Embeddings",
      "Vector Search",
      "Parquet",
      "Retrieval-Augmented Generation",
    ],
    tags: ["Retrieval & RAG", "Backend & Distributed Systems"],
    image: null,
    github: "https://github.com/garima24112000/Scaling-Retrieval-System",
    liveUrl: null,
  },
  {
    id: "netflix-recommender",
    name: "Netflix Recommender System",
    subtitle: null,
    category: "Recommender Systems",
    tier: "featured",
    status: "Completed",
    type: "academic",
    team: true,
    context: "AMS 598",
    hook: "Team project: recommenders for 100M+ Netflix Prize ratings with Spark ALS, FunkSVD from scratch, and PyTorch NeuMF, with large-scale runs on an HPC cluster.",
    cardTags: ["PySpark", "PyTorch", "ALS", "NeuMF", "HPC"],
    pipeline: ["100M+ ratings", "PySpark preprocessing", "ALS / FunkSVD / NeuMF", "Evaluation"],
    description: [
      "Built an end-to-end recommendation system on the Netflix Prize dataset containing more than 100 million ratings, comparing distributed collaborative filtering, matrix factorization, and deep-learning approaches across accuracy and scalability.",
      "Implemented Spark MLlib ALS with data partitioning, memory tuning, and cold-start handling, and developed a biased FunkSVD pipeline from scratch using SGD, user and item biases, latent factors, early stopping, and Numba JIT acceleration.",
      "Developed NeuMF in PyTorch by combining GMF and MLP components with mixed-precision training, gradient accumulation, checkpointing, and experiment tracking. Executed large-scale workflows on the SeaWulf HPC cluster with SLURM. NeuMF achieved 0.9327 RMSE and 0.7256 MAE across 1,408,395 held-out predictions.",
    ],
    myContributions: [
      "Developed distributed data preprocessing pipelines using PySpark and Spark SQL for large-scale movie-rating data.",
      "Co-implemented collaborative filtering using Spark MLlib ALS and neural collaborative filtering using PyTorch NeuMF.",
      "Optimized reusable data pipelines through Parquet-based intermediate storage.",
      "Executed model training and evaluation in an HPC environment.",
      "Evaluated recommendation performance using approximately 1.4 million held-out predictions, with a reported project RMSE of 0.9327.",
    ],
    metrics: [
      {
        value: "0.9327",
        label: "team result: RMSE with NeuMF on 1,408,395 held-out predictions",
        source:
          "content-inventory.md, Projects, Netflix Recommender System: NeuMF in PyTorch, 1,408,395 held-out predictions",
        verified: true,
        highlight: true,
      },
      {
        value: "0.7256",
        label: "MAE with NeuMF",
        source:
          "content-inventory.md, Projects, Netflix Recommender System: NeuMF in PyTorch, 1,408,395 held-out predictions",
        verified: true,
      },
      {
        value: "1,408,395",
        label: "held-out predictions",
        source: "content-inventory.md, Projects, Netflix Recommender System",
        verified: true,
      },
      {
        value: "more than 100 million",
        label: "ratings in the Netflix Prize dataset",
        source: "content-inventory.md, Projects, Netflix Recommender System",
        verified: true,
      },
    ],
    stack: [
      "Python",
      "Pandas",
      "Parquet",
      "PySpark",
      "Spark MLlib",
      "PyTorch",
      "Numba",
      "SLURM",
      "SeaWulf HPC",
      "Weights & Biases",
    ],
    tags: ["Machine Learning", "Data & Analytics", "Backend & Distributed Systems"],
    image: null,
    github: "https://github.com/garima24112000/NetflixRecommenderSystem",
    liveUrl: null,
  },
  {
    id: "ai-dungeon-master",
    name: "AI Dungeon Master",
    subtitle: "Spartans",
    category: "RAG + GenAI",
    tier: "archive",
    status: "Completed",
    type: "academic",
    team: true,
    hook: "An AI Dungeon Master that grounds its storytelling in official D&D rules and campaigns with hybrid BM25 + FAISS retrieval.",
    cardTags: ["PyTorch", "FAISS", "FastAPI"],
    description: [
      "Built a full-stack AI Dungeon Master that generates context-aware Dungeons & Dragons narratives grounded in official rules, premade campaigns, gameplay transcripts, player actions, and the evolving state of each campaign.",
      "Developed a RAG pipeline that parses, cleans, chunks, and deduplicates D&D content; fine-tunes BAAI/bge-base embeddings; and combines BM25 with FAISS semantic search. Fine-tuned GPT-2 Medium for narrative generation, achieving 100% Recall@3 on curated retrieval cases and an average perplexity of 13.87.",
      "Integrated a FastAPI backend with a Next.js and Supabase application supporting authentication, character creation, campaign selection, persistent chat history, and interactive gameplay. OpenAI function calling maintains structured game state across dice rolls, HP, mana, inventory, weapons, and character updates.",
    ],
    myContributions: [
      "Developed a domain-specific RAG pipeline by processing game rulebooks and campaign documents into structured, retrievable chunks.",
      "Implemented hybrid retrieval combining BM25 keyword search with FAISS semantic search.",
      "Fine-tuned BGE-base embedding models using Multiple Negatives Ranking Loss to improve domain-specific retrieval.",
      "Implemented deterministic game-state management through explicit functions for player health and inventory, rather than relying entirely on LLM-generated state.",
    ],
    metrics: [
      {
        value: "100%",
        label: "Recall@3 on curated retrieval cases",
        source: "content-inventory.md, Projects, Spartans",
        verified: false,
      },
      {
        value: "13.87",
        label: "average perplexity",
        source: "content-inventory.md, Projects, Spartans: fine-tuned GPT-2 Medium",
        verified: false,
      },
    ],
    stack: [
      "Python",
      "PyTorch",
      "Hugging Face",
      "LangChain",
      "GPT-2 Medium",
      "BAAI/bge-base",
      "BM25",
      "FAISS",
      "OpenAI API",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Supabase",
    ],
    tags: ["LLM Applications", "Retrieval & RAG", "Machine Learning"],
    image: { src: dungeonMaster, alt: "Hooded figure with dice, a database, and documents" },
    github: "https://github.com/garima24112000/dnd-rag-assistant",
    liveUrl: null,
  },
  {
    id: "income-prediction",
    name: "Income Prediction Using Machine Learning",
    subtitle: null,
    category: "Predictive ML",
    tier: "archive",
    status: "Completed",
    type: "academic",
    team: false,
    hook: "Six models, from logistic regression to XGBoost, compared on predicting income from 48,842 raw census records (~41,500 after cleaning).",
    cardTags: ["scikit-learn", "XGBoost", "PyTorch"],
    description: [
      "Built an end-to-end supervised learning pipeline to predict whether an individual earns more than $50K annually using 48,842 raw census records (~41,500 after cleaning) from the 1994 U.S. Census Adult dataset.",
      "Cleaned missing and duplicate records, grouped rare categories, engineered a capital-gain-versus-loss feature, encoded categorical variables, scaled numerical features, and applied SMOTE for class balancing. Compared Logistic Regression, SVM, Decision Tree, Random Forest, a PyTorch neural network, and XGBoost using cross-validation and hyperparameter tuning.",
      "Evaluated models using accuracy, precision, recall, specificity, F1-score, confusion matrices, and ROC-AUC. XGBoost achieved the strongest overall result with 87.2% accuracy, 91.3% specificity, and 74.1% sensitivity, with feature importance highlighting education, capital gain, working hours, and age.",
    ],
    myContributions: [],
    metrics: [
      {
        value: "87.2%",
        label: "accuracy with XGBoost",
        source: "content-inventory.md, Projects, Income Prediction Using Machine Learning",
        verified: true,
      },
      {
        value: "91.3%",
        label: "specificity with XGBoost",
        source: "content-inventory.md, Projects, Income Prediction Using Machine Learning",
        verified: true,
      },
      {
        value: "74.1%",
        label: "sensitivity with XGBoost",
        source: "content-inventory.md, Projects, Income Prediction Using Machine Learning",
        verified: true,
      },
      {
        value: "48,842",
        label: "raw census records (~41,500 after cleaning) from the 1994 U.S. Census Adult dataset",
        source: "content-inventory.md, Projects, Income Prediction Using Machine Learning",
        verified: true,
      },
    ],
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "imbalanced-learn",
      "XGBoost",
      "PyTorch",
      "Matplotlib",
      "Seaborn",
    ],
    tags: ["Machine Learning", "Data & Analytics"],
    image: { src: incomePrediction, alt: "Bar chart and ROC curve beside the label $>50K" },
    github: "https://github.com/garima24112000/income-prediction-ml",
    liveUrl: null,
  },
  {
    id: "decoding-co2",
    name: "Decoding CO₂",
    subtitle: "Global Emissions Analysis",
    category: "Data Analytics",
    tier: "archive",
    status: "Completed",
    type: "academic",
    team: true,
    context: "AMS 597, Statistical Computing",
    hook: "How CO₂, energy, and population relate to GDP since 1982, using regression, clustering, and ARIMAX forecasting.",
    cardTags: ["R", "PCA", "ARIMAX"],
    description: [
      "Analyzed a country-level panel of global CO₂, economic, energy, and population data from 1982 onward to study how environmental and demographic factors relate to GDP and how those relationships changed over time.",
      "Built a reproducible R and RMarkdown pipeline for cleaning, regression-based imputation, feature transformation, and visualization. Applied stepwise multiple regression with diagnostics, K-means clustering with PCA, and ARIMAX forecasting with structural-break analysis to examine country groupings and changing CO₂–GDP dynamics.",
      "The country-level regression explained 69.2% of log-GDP variation, while the three-cluster solution achieved a 0.528 silhouette score. The aggregated model reached R² = 0.9956, and ARIMAX produced 0.24% test MAPE, identifying structural breaks in 1991, 2000, and 2009.",
    ],
    myContributions: [],
    metrics: [
      {
        value: "69.2%",
        label: "of log-GDP variation explained",
        source: "content-inventory.md, Projects, Decoding CO₂: country-level regression",
        verified: true,
      },
      {
        value: "0.528",
        label: "silhouette score",
        source: "content-inventory.md, Projects, Decoding CO₂: three-cluster solution",
        verified: true,
      },
      {
        value: "0.9956",
        label: "R²",
        source: "content-inventory.md, Projects, Decoding CO₂: aggregated model",
        verified: true,
      },
      {
        value: "0.24%",
        label: "test MAPE",
        source: "content-inventory.md, Projects, Decoding CO₂: ARIMAX",
        verified: true,
      },
    ],
    stack: [
      "R",
      "RMarkdown",
      "ggplot2",
      "dplyr",
      "caret",
      "forecast",
      "strucchange",
      "factoextra",
      "K-means",
      "PCA",
      "ARIMAX",
    ],
    tags: ["Data & Analytics"],
    image: { src: decodingCo2, alt: "Globe and rising bar chart under the label CO2" },
    github: "https://github.com/garima24112000/StatisticalComputingProject",
    liveUrl: null,
  },
  {
    id: "image-captioning-bot",
    name: "Image Captioning Bot",
    subtitle: null,
    category: "Vision + NLP",
    tier: "archive",
    status: "Completed",
    type: "personal",
    team: false,
    hook: "Generates natural-language captions for images with a ResNet50 encoder and an LSTM decoder, plus spoken output.",
    cardTags: ["TensorFlow", "ResNet50", "LSTM"],
    description: [
      "A multimodal computer vision and NLP system that converts input images into natural-language descriptions. The model was developed and tested using images and reference captions from the Flickr8k dataset.",
      "A pretrained ResNet50 encoder converts each image into a 2,048-dimensional feature representation, while an LSTM decoder combines the visual features with word embeddings to generate captions sequentially.",
      "The pipeline cleans and tokenizes captions, builds a filtered vocabulary, creates padded training sequences, caches extracted image features, and generates captions for unseen images using greedy decoding. Generated captions can also be spoken through a text-to-speech output.",
    ],
    myContributions: [],
    metrics: [],
    stack: [
      "Python",
      "TensorFlow",
      "Keras",
      "ResNet50",
      "LSTM",
      "GloVe Embeddings",
      "NumPy",
      "NLTK",
      "Flickr8k",
      "pyttsx3",
    ],
    tags: ["Machine Learning"],
    image: { src: imageCaptioning, alt: "Network-style brain linked to a camera" },
    github: "https://github.com/garima24112000/Image-Caption-Bot-Model",
    liveUrl: null,
  },
];
