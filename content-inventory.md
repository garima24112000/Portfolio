# Content inventory

The base is `index.html` on `main` at commit `58b412f`, copied as it appears. It has been updated with Garima's answers of 2026-12-13, so it now differs from the live page in places. Image descriptions and anything marked "Note" are added.

## Identity and page metadata

- Name: Garima Prachi
- Monogram: GP
- Page title (redesign): Garima Prachi — AI & Software Engineer
- Job title in structured data (redesign): AI & Software Engineer
- Hero line 1: AI Engineering • Software Engineering • Machine Learning • Data Systems
- Hero line 2: Building AI applications, retrieval and agentic systems, and the reliable backends and data pipelines behind them.
- Meta description: AI and software engineer building RAG, agentic AI, and distributed backend systems, with ML and data experience. M.S. Data Science, Stony Brook University.
- Open Graph description: Retrieval systems, agentic AI, distributed backends, machine learning, and data systems: the portfolio of Garima Prachi.
- Twitter description: Retrieval systems, agentic AI, distributed backends, machine learning, and data systems.
- Structured data (JSON-LD) description: AI and software engineer building retrieval systems, agentic AI, and distributed backend systems, with machine learning and data experience.
- Structured data "knowsAbout": AI Engineering, Software Engineering, Retrieval-Augmented Generation, Agentic AI, Distributed Systems, Machine Learning, Data Engineering, Data Analytics
- Meta keywords: Garima Prachi, AI Engineer, Software Engineer, Applied AI Engineer, Generative AI Engineer, Agentic AI, RAG Engineer, LLM Engineer, AI Platform Engineer, Backend Engineer, Machine Learning Engineer, Data Engineer, Data Analyst, Data Scientist
- Canonical URL: https://garima24112000.github.io/Portfolio/
- Social share images (redesign): made at build time from `src/pages/og/`
- Navigation: About, Experience, Projects, Skills, Writing, Resume, Contact
- Footer: © 2026 Garima Prachi

## Hero (redesign)

Supplied by Garima on 2026-12-13 for the new homepage.

- Badge, shown while `openToWork` is true: Open to full-time AI & software engineering roles
- Greeting: Hey, I'm Garima Prachi.
- Heading: Beyond the prototype. / Engineering AI that works.
- Intro: AI and software engineer. I build agentic and retrieval systems, and the evaluation, backends, and data pipelines that make them reliable.

## About

Strength badges:

- LLM Applications
- Agentic AI & RAG
- Python & Java
- Distributed Systems
- Machine Learning
- SQL & Data Systems

Image: `images/pic06.png` (alt: "Professional portrait of Garima Prachi")

I am **Garima Prachi**, an **AI and software engineer** with an **M.S. in Data Science** from Stony Brook University (**GPA: 3.70/4.0**) and a B.Tech. in **Computer Science and Systems Engineering**. I build AI-powered applications and intelligent systems, along with the backend and data infrastructure they depend on.

My professional work spans **retrieval evaluation** at Spotline, **agentic document automation** at Grant Thornton, **payment backends** at Razorpay, and **analytics and research data quality** at Stony Brook. My own projects cover incident-triage agents, grounded AI planning, machine learning, and a double-entry payment ledger deployed on AWS. I care about reliability, correctness, evaluation, and scalability: measuring retrieval instead of assuming it works, keeping LLM output behind deterministic checks, testing failure paths, and judging the work by whether it solves the real problem.

Beyond code and data, I am a curious and creative person who enjoys exploring different ways of thinking. **Dancing is my therapy**, and reading **Indian mythology and literature** keeps me connected to stories, culture, and imagination. I also enjoy traveling, discovering new perspectives, watching thought-provoking movies and series, and playing games that challenge how I think. These interests keep me observant, open-minded, and enthusiastic - qualities I bring to both collaboration and problem-solving.

### About section (redesign)

- Heading: The person behind the systems.
- Intro: I'm an AI and software engineer with an M.S. in Data Science from Stony Brook University. I've worked on retrieval evaluation at Spotline, agentic document automation at Grant Thornton, payment backends at Razorpay, and research data quality at Stony Brook. Whatever I build, I want to know it's reliable, correct, and measured, not just that it runs.
- How I work: Measure retrieval instead of assuming it works. / Keep LLM output behind deterministic checks. / Test the failure paths, not just the happy path. / Judge the work by whether it solves the real problem.
- Off the clock: Dancing is my therapy / Indian mythology and literature / Traveling / Thought-provoking movies and series / Games that challenge how I think
- Recognition: Spot Award · Razorpay

## Education

| Degree | Field | School | Dates | Location | GPA |
|---|---|---|---|---|---|
| M.S. | Data Science | Stony Brook University | 2024 - 2026 | Stony Brook, NY | 3.70/4.0 |
| B.Tech. | Computer Science and Systems Engineering | KIIT University | 2019 - 2023 | Bhubaneswar, Odisha, India | 9.35/10 |

Course codes named in projects: AMS 560, Big Data Systems; AMS 597, Statistical Computing; AMS 598 (no course name given).

## Experience

Image: `images/spotline.png` (alt: "Spotline, Inc.")

### Spotline, Inc.

Impact line (redesign): Built the evaluation harness for a retrieval-strategy study for Guidewire.

AI Infrastructure & Platform Engineer Intern | October 2026 - Present  
Full-time internship | Remote  
Client: Guidewire | Project: Retrieval Strategy Evaluation

Building the **evaluation infrastructure for an applied AI study** that will identify which retrieval strategy best answers everyday IT and HR questions from an enterprise knowledge base, comparing methods on retrieval quality, answer accuracy, latency, and cost.

- Built a reproducible **knowledge-base pipeline** that collects, cleans, deduplicates, and chunks public and synthetic documents, loaded into PostgreSQL as heading-aware chunks.
- Created a **retrieval evaluation dataset** of labeled human-written and synthetic queries with ground-truth relevance judgments, topic-disjoint splits, and a hash-guarded frozen test set.
- Engineered a **config-driven experiment harness** with a pluggable retriever interface, Hit@K, Recall@K, MRR, and nDCG metrics, per-stage latency and cost logging, fingerprinted runs, and reports with confidence intervals and paired significance tests.
- Evaluating **retrieval strategies** including BM25, semantic search with open-source embedding models and pgvector, query expansion, doc2query, summary-based retrieval, HyDE, hybrid search with Reciprocal Rank Fusion, and reranking.
- Scoring LLM-generated answers that cite retrieved excerpts with an **LLM answer judge** calibrated against blind human labels.
- Set up the **engineering foundation**: Dockerized PostgreSQL with pgvector, a Claude API client with a spending guard, GitHub Actions CI, secret scanning, and unit and integration tests.

Not shown until verified: 729 documents across 196 topics; 6,863 heading-aware chunks in three sizes; 329 labeled queries

**Tools in use:** Python | PostgreSQL | pgvector | Docker | Claude API | pytest | GitHub Actions

Image: `images/sb-medicine.jpg` (alt: "Stony Brook Medicine")

### Stony Brook University School of Medicine

Impact line (redesign): Helping build automated quality-control workflows for an NIMH-funded study of sleep and activity.

**CUBIT Lab**  
Volunteer Research Assistant | October 2026 - Present  
Remote, USA  
Research Supervisor: Professor Christine DeLorenzo

Supporting a study of sleep and activity patterns funded by the National Institute of Mental Health, turning high-resolution, longitudinal **actigraphy data** into validated, research-ready datasets for analysis of participants’ circadian rhythms.

- Helping develop **automated quality-control workflows** that identify and document missing, noisy, or unreliable data segments.
- Cleaning and preprocessing sleep and physical-activity records, with **validation and consistency checks** that surface missing, inconsistent, or anomalous data.
- Building tools that compare human quality-control ratings and **flag reviewer disagreement**.
- Creating **quality-control visualizations** and developing dashboards and interactive review tools that summarize participant-level sleep, activity, wake-time, variability, and missingness patterns.
- Preparing cleaned datasets and summary outputs for scientific manuscripts and presentations through **reproducible research workflows**.

**Focus areas:** Research Data Engineering | Data Quality | Validation | Automation | Visualization | Dashboards | Reproducibility

Image: `images/ASA.png` (alt: "Auxiliary Services Association at Stony Brook University")

### Auxiliary Services Association (ASA)

Impact line (redesign): Cut manual reporting effort with SQL and Excel VBA automation.

**Stony Brook University**  
Data Analyst | November 2025 - May 2026  
Lead Sales Representative | February 2025 - May 2026  
Stony Brook, NY

Turned campus-store sales and finance data into forecasts, dashboards, and automated reporting for purchasing and inventory planning.

- Built **inventory and budget forecasting pipelines** from Square POS data to estimate semester purchasing needs, category demand, and reorder patterns.
- Delivered **Power BI dashboards** with dynamic KPI views of daily, weekly, and monthly revenue and inventory, identifying sales spikes, peak-demand periods, and slow-moving stock.
- Automated **inventory categorization, reconciliation, and reporting** using SQL and Excel VBA, cutting manual reporting effort while working with finance, operations, and IT teams.
- Conducted **Oracle ERP Cash Management reconciliation audits**, tracing unreconciled checks, variance patterns, and rule-matching gaps.
- Supported daily campus-store operations and customers as a **Lead Sales Representative**, building communication, leadership, and practical retail knowledge.

Not shown until verified: manual reporting effort cut by 95% across 2,000+ SKUs; 75 vendors and 7 service lines in the Square POS data; 4 Power BI dashboards

**Tools:** Power BI (DAX, Power Query) | Excel (VBA, PivotTables) | Oracle ERP Cash Management | Square POS | SQL

Image: `images/GT.png` (alt: "Grant Thornton Bharat")

### Grant Thornton Bharat LLP

Impact line (redesign): Reduced estimated manual processing effort with a multi-agent GenAI proof of concept.

AI Engineer Intern | June 2025 - August 2025  
Noida, India

Built a Generative AI proof of concept for a maritime client to automate **laytime and demurrage/despatch calculations** from contractual documents and vessel-event records.

- Automated document interpretation and laytime calculation, reducing estimated manual processing effort.
- Orchestrated specialized **Google ADK agents** through **LangGraph**, using stateful nodes and conditional routing for extraction, clause interpretation, calculation, validation, OCR retries, and human review.
- Exposed extraction, interpretation, calculation, and validation capabilities as **MCP-based tools** with Pydantic-validated schemas, so each agent could invoke the capability it needed.
- Combined **Vertex AI Gemini 1.5 Flash** with PyMuPDF, pdfplumber, and Tesseract OCR fallbacks to extract structured data from complex maritime documents.
- Built clause-to-remark retrieval using **Vertex AI embeddings and LanceDB hybrid search**, grounding interpretations and calculation rules in document evidence.
- Developed a **human-in-the-loop Streamlit workflow** for reviewing extracted fields, resolving validation issues, approving results, and generating audit-traceable Excel reports backed by AWS S3.

Not shown until verified: estimated manual processing effort reduced by 85%, to under 5 minutes per case; approximately 90% extraction accuracy

**Tools:** Python | LangGraph | Google ADK | MCP | Vertex AI (Gemini, Embeddings) | LanceDB | Pydantic | OCR | Streamlit | AWS S3 | Pandas | openpyxl

Image: `images/Razorpay.png` (alt: "Razorpay")

### Razorpay Software Pvt. Ltd.

Impact line (redesign): Resolved production issues and increased plugin test coverage. Received a Spot Award.

Software Development Intern | May 2022 - July 2023  
Bengaluru, India

Contributed to **backend systems and payment checkout plugins** supporting merchant transaction workflows across Razorpay’s ecosystem.

- Resolved **production issues** and optimized SQL queries for high-volume payment workflows, improving query performance across affected merchant integrations.
- Established automated unit testing with PHPUnit for the **WooCommerce plugin**, increasing test coverage and reducing regression issues; helped set up SonarQube code analysis.
- Implemented transaction-monitoring instrumentation, improving monitoring coverage.
- Developed and maintained **PHP backend services and REST API integrations** across payment plugins, supporting reliable transaction processing and platform compatibility.
- Streamlined API testing with **Postman** and supported containerized development and deployment workflows using **Docker**.
- Received a **Spot Award** for contributions to backend optimization, production troubleshooting, and merchant support.

Not shown until verified: 50+ production issues; query performance improved by 35%; WooCommerce plugin test coverage from 0% to 80%; regression issues reduced by 30%; monitoring coverage improved by 40% across more than 1,000 daily transactions; 3+ payment plugins

**Tools:** PHP | PHPUnit | MySQL | REST APIs | WooCommerce | Postman | Docker | SonarQube | Spinnaker | Git | JIRA | HTML | CSS | JavaScript

## Projects

Section intro: AI, agentic, retrieval, backend, and machine learning systems I have built, with the architecture and evaluation results of each. Employer work is described under Experience.

## Projects: Currently Building

Subtext: Deployed in a restricted release, with a final itinerary-quality phase still open.

### TravelObligator — Explainable Travel Decision Engine

- Card title: TravelObligator - Explainable Travel Decision Engine
- Hook (redesign): An AI travel planner where LLMs suggest, real data providers confirm, and deterministic code decides what's feasible.
- Status: Live · invite-only beta
- Card badges: Ongoing Project | Personal | Travel AI
- Card stack line: LangGraph · FastAPI · PostgreSQL · Redis · Next.js

Not a public launch: a final itinerary-quality acceptance phase is still open. LLMs propose and reason, real data providers establish the facts, and deterministic code decides what is feasible.

#### Implemented

- Built a **FastAPI and Next.js planner** with **LangGraph** orchestration of staged planning, session authentication with private per-user trips, background generation jobs, and feedback-driven partial regeneration with versions.
- Integrated **Geoapify, Open-Meteo, Nager.Date, and Frankfurter** through a cached provider layer, with Groq and Gemini behind a circuit breaker and a deterministic fallback planner.
- Added **grounding and deterministic validation**: AI suggestions are scheduled only after a provider confirms the place, routes come from a routing provider, and plans report as ready, needs review, or blocked with reasons.
- Persisted plans in **PostgreSQL**, with **Redis** as a disposable provider cache, on free-tier Vercel, Render, Neon, and Upstash hosting.

#### Evaluation and testing

- The V1 factual-safety benchmark passed 15 of 18 tuning cities, 9 of 10 unseen holdout cities, and 8 of 8 stress scenarios, with **0 fabricated place identities**. Stricter itinerary-quality acceptance is a separate, open gate.
- CI on the main branch runs **6,000+ backend tests** and **183 browser end-to-end tests**, plus container and security checks.

#### Future Scope

Multi-city planning, approved live booking integrations, collaborative planning, disruption-aware replanning, personalization, and mobile or offline itinerary access.

**Core Stack:** Python | FastAPI | Pydantic | LangGraph | Groq | Gemini | PostgreSQL | Redis | Next.js | React | TypeScript | Leaflet | Docker | GitHub Actions | Playwright

[Open the app (sign-up is invite-only)](https://travelobligator.vercel.app)  
[View on GitHub](https://github.com/garima24112000/travelobligator)

## Projects: Featured

Subtext: Applied AI, agentic systems, retrieval infrastructure, distributed backends, and machine learning.

### Ops Copilot — Autonomous Incident Triage Agent

- Card title: Ops Copilot - Autonomous Incident Triage Agent
- Hook (redesign): An incident-triage agent that pulls runbooks, past incidents, and live telemetry, then waits for human approval before acting.
- Pipeline (redesign): Triage → Grounding → Diagnosis → Approval → Action → Recording
- Status: Completed
- Card badges: Personal | Agentic AI + Ops
- Card stack line: LangGraph · MCP · Elasticsearch · OpenTelemetry

Built an **autonomous IT incident-triage agent** that investigates service alerts by retrieving relevant runbooks, finding similar past incidents, querying live telemetry, proposing remediation, and recording postmortems while requiring **human approval before side-effecting actions**.

Orchestrated a six-stage **LangGraph workflow** across triage, grounding, diagnosis, approval, action, and recording, backed by a standalone **FastMCP server** exposing five operational tools. Developed a **rate-limit-aware multi-provider LLM router** across Gemini, Groq, and local Ollama with disk caching, automatic failover, and record/replay support for zero-live-call CI.

Benchmarked four retrieval strategies over 147 synthetic alert-runbook pairs with LLM-generated queries. **Hybrid BM25 + ELSER retrieval with reciprocal rank fusion** reached the best ranking at **0.791 nDCG@10**. End-to-end agent evals, reported separately for generated and human-curated alerts, are documented in the GitHub repository.

Instrumented LLM and tool execution with **OpenTelemetry and Elastic APM**, added Kibana observability dashboards, and enforced per-user retrieval access through Elasticsearch document-level security.

**Tech Stack:** Python | LangGraph | FastMCP | Elasticsearch | ELSER | ES|QL | OpenTelemetry | Elastic APM | Kibana | Gemini | Groq | Ollama | Docker | GitHub Actions

**Project Type:** Personal AI Engineering Project

- Impact strip label (redesign): nDCG@10 · hybrid BM25 + ELSER on 147 synthetic alert–runbook pairs
- Not shown until Garima reruns the benchmark on a cold cache: 19.7 ms p95 latency with hybrid retrieval, about 34x faster than ELSER alone (663 ms)

[View on GitHub](https://github.com/garima24112000/ops-copilot)

### LedgerLine — Distributed Payment & Ledger Platform

- Card title: LedgerLine - Distributed Payment & Ledger Platform
- Hook (redesign): A payment gateway built for financial correctness: idempotent payments, a double-entry ledger, and a transactional outbox to Kafka.
- Pipeline (redesign): Request → Idempotency key → Double-entry ledger → Transactional outbox → Kafka → Signed webhooks
- Status: Deployed & verified, then torn down
- Card badges: Personal | Distributed Systems
- Card stack line: Java · Spring Boot · PostgreSQL · Kafka · AWS EKS

Built a **production-style payment gateway** of four Java 21 and Spring Boot services, focused on financial correctness, concurrency safety, and reliable event delivery. Implemented a **PostgreSQL-backed double-entry ledger** with database-enforced balance invariants, append-only journal entries, idempotent payments, refunds through reversing entries, and reconciliation for uncertain payment states.

Designed an event-driven architecture using a **transactional outbox and Kafka** so ledger updates and payment events commit atomically. Added **HMAC-signed webhooks** with retry topics, dead-letter recovery, merchant isolation, and **Redis token-bucket rate limiting** shared across service replicas.

Deployed to **AWS EKS and RDS** using Docker, Kubernetes, Helm, Terraform, Lambda, S3, ECR, and GitHub Actions with **OIDC-based AWS authentication**. The deployment was verified and then torn down with a scripted teardown; it is not kept running. Added Prometheus and Grafana observability, JUnit and Testcontainers integration tests, and k6 load tests that end with a ledger audit.

A duplicate-request test of 600 keys with 10 concurrent requests each produced **600 payments and 0 duplicates**. A single local run sustained **231 requests/second at 176 ms p99** with 0% errors before hitting a shared-ledger-row contention boundary. A separate diagnostic run on AWS at 50 requests/second missed its latency and error targets: **7,656 ms p99** against a target of under 300 ms, and **2.61% errors** against a target of under 1%. Diagnosed the bottleneck on AWS through PostgreSQL lock inspection, Grafana latency metrics, and connection-pool telemetry while the ledger remained balanced with **global net = 0**.

**Tech Stack:** Java 21 | Spring Boot | PostgreSQL | Kafka | Redis | Docker | Kubernetes | Helm | AWS EKS | RDS | Lambda | S3 | ECR | Terraform | GitHub Actions | Prometheus | Grafana | JUnit 5 | Testcontainers | k6

**Project Type:** Personal Backend / Distributed Systems Project

[View on GitHub](https://github.com/garima24112000/ledgerline)

#### LedgerLine case study (redesign)

- Question: What happens when the same payment request arrives ten times at once?
- Text: `src/content/case-studies/ledgerline.mdx`, using only the facts above and below.
- Architecture facts, from the ledgerline README. Garima to verify:
  - A merchant backend sends each payment request with an Idempotency-Key header.
  - gateway-api is the payments API. It handles idempotency, the double-entry ledger, reconciliation, and the outbox relay.
  - gateway-api uses Redis for rate limits.
  - mock-bank is a fake card processor. gateway-api calls it to authorize and capture payments.
  - The ledger and the outbox are in the same PostgreSQL database, so a ledger entry and its event commit in one transaction.
  - The outbox relay publishes payment events to Kafka.
  - webhook-dispatcher reads the events from Kafka and delivers HMAC-signed webhooks.
  - Failed deliveries go through retry topics, then to a dead-letter topic that can be replayed.
  - demo-merchant receives the webhooks and verifies their signatures.
- Duplicate-request fact, from `infra/k6/results/duplicate_storm.md` in the ledgerline repo: in the local duplicate-request test, 5,380 of the 5,400 duplicate requests got 409 IDEMPOTENCY_KEY_IN_USE and 20 got the replayed response, with 0 duplicate payments.
- Load-test facts and next steps, from the ledgerline README and `infra/k6/results/aws-diagnostic-steady-50.md`:
  - The local benchmark ran the whole stack and k6 on one machine.
  - A load test at 50 req/s on AWS EKS and RDS is a diagnostic, not a benchmark.
  - The AWS run had 7,656 ms p99 latency against a target of under 300 ms, and a 2.61% error rate against a target of under 1%.
  - On AWS, payments queued for locks on the same shared platform account rows.
  - Not built yet: split the shared platform accounts into sub-accounts, or keep their balances off the hot path.
  - Not built yet: shorten the lock window by updating the shared balances at the end of the transaction.
  - Not built yet: fail fast under overload, with a global concurrency limit and a short connection timeout.

### Aalekh - Agentic AI Decision System

- Card title: Aalekh - Agentic AI Decision System
- Hook (redesign): Instead of one static LLM answer, an agentic system that turns your constraints into solution maps you can expand, rewind, and fork.
- Pipeline (redesign): Constraint interrogation → Map generation → Node expansion → Fork regeneration
- Status: Hackathon prototype
- Card badges: Hackathon | Agentic AI
- Card stack line: LangGraph · Claude · FastAPI · Next.js · Redis

Team Project

Built an **agentic AI decision-mapping system** that interrogates user constraints and transforms them into stateful, explorable solution maps instead of static LLM responses.

Orchestrated specialized **LangGraph nodes** for constraint interrogation, map generation, node expansion, and fork regeneration using Claude structured outputs, Pydantic-validated state, retries, fallbacks, and Redis-backed sessions and snapshots.

Developed a **FastAPI + Next.js/CopilotKit application** supporting interactive map exploration, node expansion, timeline rewind, alternative-scenario forking, branch switching, and exploration history.

#### My contributions

- Architected the LangGraph-based agentic decision-making system, including constraint extraction, decision-map generation, node expansion, and counterfactual branch regeneration.
- Implemented Claude-based structured generation with Pydantic validation, retry mechanisms, and fallback handling to ensure reliable LLM outputs.
- Implemented Redis-backed session persistence, state management, and decision-history tracking.
- Integrated the FastAPI backend with the Next.js/CopilotKit frontend for interactive decision exploration, timeline rewinding, and dynamic branch regeneration.

**Tech Stack:** Python | LangGraph | Claude API | Pydantic | FastAPI | Redis | AG-UI | CopilotKit | Next.js | React | TypeScript | Docker Compose

**Project Type:** Team Project | AI Tinkerers Hackathon

[View on GitHub](https://github.com/garima24112000/Aalekh-Agentic_AI_Decision_System)

### Diagnostic Copilot — Rare Disease Decision Support

- Card title: Diagnostic Copilot - Rare Disease Decision Support
- Hook (redesign): Turns unstructured patient narratives into structured phenotypes and ranked, evidence-backed rare-disease hypotheses.
- Pipeline (redesign): Patient narrative → Phenotype extraction → HPO matching → Context reranking → Ranked hypotheses
- Status: Hackathon prototype
- Highlighted metric: 11 / 15, Correct diagnosis ranked in top 5 · 15 clinical test cases, expert-coded symptoms
- Card badges: Hackathon | Healthcare AI
- Card stack line: LLM Extraction · HPO Matching · MongoDB · Redis

Team Project

Built an **AI-assisted clinical decision-support prototype** that transforms unstructured patient narratives into structured phenotypes and evidence-backed rare-disease hypotheses.

Combined LLM-based phenotype, negation, and onset extraction with **information-content-weighted HPO similarity** across 12,900+ disease profiles, followed by context-aware reranking using age, sex, family history, and clinical evidence.

Developed a **Chainlit clinical dashboard** presenting phenotype matches, ranking evidence, confidence indicators, red flags, next steps, and uncertainty summaries. MongoDB stores biomedical reference data, while Redis manages session context and tool-call history.

#### My contributions

- Developed the hybrid LLM and ontology-based diagnostic reasoning pipeline using Azure OpenAI, HPO, HPOA, and Orphanet.
- Implemented clinical phenotype extraction, HPO normalization, negation detection, and uncertainty handling.
- Implemented information-content-weighted semantic similarity ranking across 12,900+ disease profiles, followed by context-aware LLM reranking.
- Developed MongoDB and Redis-backed data and session management pipelines with Pydantic-validated data contracts.
- Evaluated the diagnostic reasoning pipeline on 15 clinical test cases, with expert-coded symptoms as input rather than raw narratives, ranking the correct diagnosis in the top 5 in 11 of 15 cases (73.3%).

**Tech Stack:** Python | Azure OpenAI | HPO/HPOA | Orphanet | MongoDB | Redis | Pydantic | Chainlit | RapidFuzz | Pytest

**Project Type:** Group Hackathon Project | Harvard HackRare 2026

[View on GitHub](https://github.com/garima24112000/Diagnostic_Copilot)

### Scaling Retrieval Systems

- Card title: Scaling Retrieval Systems
- Hook (redesign): FAISS, Chroma, and Spark retrieval benchmarked side by side (single-node, sharded, and distributed) from 10K to 50K chunks.
- Pipeline (redesign): Embed → Index → Search (FAISS / Chroma / Spark) → Global Top-K merge → Benchmark
- Status: Completed
- Card badges: Academic | Retrieval Systems
- Card stack line: FAISS · Chroma · Spark · Benchmarking

Team Project

Built a **backend-agnostic retrieval and RAG benchmarking framework** comparing FAISS, Chroma, and Spark across **10K, 30K, and 50K embedded chunks** from single-domain and multi-domain datasets on CPU-constrained Google Colab hardware.

Implemented an end-to-end pipeline covering text preprocessing, dense embedding generation, vector indexing, metadata-aware search, **single-node and sharded FAISS retrieval**, Chroma retrieval, and **Spark-based distributed search with global Top-K merging**.

Created a **configuration-driven benchmarking harness** to measure p50 and p95 latency, throughput, index-build time, end-to-end inference latency, and run stability. Experiments showed that single-node FAISS offered the strongest overall balance, sharding improved tail latency at larger scales, and Chroma and Spark introduced additional storage and coordination overhead.

#### My contributions

- Designed a unified retrieval backend interface to support multiple retrieval architectures.
- Implemented single-node FAISS, sharded FAISS, Spark-based distributed retrieval, and global Top-K result aggregation.
- Developed and benchmarked retrieval workflows across FAISS, ChromaDB, and Apache Spark using datasets of 10K, 30K, and 50K chunks.
- Evaluated retrieval latency, throughput, scalability, and distributed coordination overhead.
- Identified architectural trade-offs between centralized and distributed vector retrieval systems and determined the most efficient configuration for the evaluated workloads.

**Tech Stack:** Python | FAISS | Chroma | Spark | PySpark | Dense Embeddings | Vector Search | Parquet | Retrieval-Augmented Generation

**Project Type:** Academic Group Project | AMS 560, Big Data Systems

[View on GitHub](https://github.com/garima24112000/Scaling-Retrieval-System)

### Netflix Recommender System

- Card title: Netflix Recommender System
- Hook (redesign): Team project: recommenders for 100M+ Netflix Prize ratings with Spark ALS, FunkSVD from scratch, and PyTorch NeuMF, with large-scale runs on an HPC cluster.
- Highlighted metric: 0.9327, team result: RMSE with NeuMF on 1,408,395 held-out predictions
- Pipeline (redesign): 100M+ ratings → PySpark preprocessing → ALS / FunkSVD / NeuMF → Evaluation
- Status: Completed
- Card badges: Academic | Recommender Systems
- Card stack line: PySpark · PyTorch · ALS · NeuMF · HPC

Team Project

Built an end-to-end recommendation system on the **Netflix Prize dataset** containing more than **100 million ratings**, comparing distributed collaborative filtering, matrix factorization, and deep-learning approaches across accuracy and scalability.

Implemented **Spark MLlib ALS** with data partitioning, memory tuning, and cold-start handling, and developed a biased **FunkSVD** pipeline from scratch using SGD, user and item biases, latent factors, early stopping, and **Numba JIT acceleration**.

Developed **NeuMF in PyTorch** by combining GMF and MLP components with mixed-precision training, gradient accumulation, checkpointing, and experiment tracking. Executed large-scale workflows on the **SeaWulf HPC cluster with SLURM**. NeuMF achieved **0.9327 RMSE** and **0.7256 MAE** across **1,408,395 held-out predictions**.

#### My contributions

- Developed distributed data preprocessing pipelines using PySpark and Spark SQL for large-scale movie-rating data.
- Co-implemented collaborative filtering using Spark MLlib ALS and neural collaborative filtering using PyTorch NeuMF.
- Optimized reusable data pipelines through Parquet-based intermediate storage.
- Executed model training and evaluation in an HPC environment.
- Evaluated recommendation performance using approximately 1.4 million held-out predictions, with a reported project RMSE of 0.9327.

**Tech Stack:** Python | Pandas | Parquet | PySpark | Spark MLlib | PyTorch | Numba | SLURM | SeaWulf HPC | Weights & Biases

**Project Type:** Academic Group Project | AMS 598

[View on GitHub](https://github.com/garima24112000/NetflixRecommenderSystem)

## Projects: More Projects

Subtext: Explore additional projects

### Spartans — AI Dungeon Master

- Card title: Spartans - AI Dungeon Master
- Hook (redesign): An AI Dungeon Master that grounds its storytelling in official D&D rules and campaigns with hybrid BM25 + FAISS retrieval.
- Status: Completed
- Card badges: Academic | RAG + GenAI
- Card stack line: (none on card)

Team Project

Built a full-stack **AI Dungeon Master** that generates context-aware Dungeons & Dragons narratives grounded in official rules, premade campaigns, gameplay transcripts, player actions, and the evolving state of each campaign.

Developed a RAG pipeline that parses, cleans, chunks, and deduplicates D&D content; fine-tunes **BAAI/bge-base embeddings**; and combines **BM25 with FAISS semantic search**. Fine-tuned GPT-2 Medium for narrative generation, achieving **100% Recall@3** on curated retrieval cases and an average perplexity of **13.87**.

Integrated a **FastAPI backend** with a **Next.js and Supabase application** supporting authentication, character creation, campaign selection, persistent chat history, and interactive gameplay. OpenAI function calling maintains structured game state across dice rolls, HP, mana, inventory, weapons, and character updates.

#### My contributions

- Developed a domain-specific RAG pipeline by processing game rulebooks and campaign documents into structured, retrievable chunks.
- Implemented hybrid retrieval combining BM25 keyword search with FAISS semantic search.
- Fine-tuned BGE-base embedding models using Multiple Negatives Ranking Loss to improve domain-specific retrieval.
- Implemented deterministic game-state management through explicit functions for player health and inventory, rather than relying entirely on LLM-generated state.

**Tech Stack:** Python | PyTorch | Hugging Face | LangChain | GPT-2 Medium | BAAI/bge-base | BM25 | FAISS | OpenAI API | FastAPI | Next.js | TypeScript | Supabase

**Project Type:** Academic Group Project

[View on GitHub](https://github.com/garima24112000/dnd-rag-assistant)

### Income Prediction Using Machine Learning

- Card title: Income Prediction using Machine Learning
- Hook (redesign): Six models, from logistic regression to XGBoost, compared on predicting income from 48,842 raw census records (~41,500 after cleaning).
- Status: Completed
- Card badges: Academic | Predictive ML
- Card stack line: (none on card)

Built an end-to-end supervised learning pipeline to predict whether an individual earns more than **$50K annually** using **48,842 raw census records (~41,500 after cleaning)** from the 1994 U.S. Census Adult dataset.

Cleaned missing and duplicate records, grouped rare categories, engineered a capital-gain-versus-loss feature, encoded categorical variables, scaled numerical features, and applied **SMOTE** for class balancing. Compared Logistic Regression, SVM, Decision Tree, Random Forest, a **PyTorch neural network**, and XGBoost using cross-validation and hyperparameter tuning.

Evaluated models using accuracy, precision, recall, specificity, F1-score, confusion matrices, and ROC-AUC. **XGBoost achieved the strongest overall result** with **87.2% accuracy**, **91.3% specificity**, and **74.1% sensitivity**, with feature importance highlighting education, capital gain, working hours, and age.

**Tech Stack:** Python | Pandas | NumPy | scikit-learn | imbalanced-learn | XGBoost | PyTorch | Matplotlib | Seaborn

**Project Type:** Academic Project

[View on GitHub](https://github.com/garima24112000/income-prediction-ml)

### Decoding CO₂ - Global Emissions Analysis

- Card title: Decoding CO₂ - Global Emissions Analysis
- Hook (redesign): How CO₂, energy, and population relate to GDP since 1982, using regression, clustering, and ARIMAX forecasting.
- Status: Completed
- Card badges: Academic | Data Analytics
- Card stack line: (none on card)

Team Project

Analyzed a country-level panel of **global CO₂, economic, energy, and population data** from 1982 onward to study how environmental and demographic factors relate to GDP and how those relationships changed over time.

Built a reproducible **R and RMarkdown pipeline** for cleaning, regression-based imputation, feature transformation, and visualization. Applied stepwise multiple regression with diagnostics, **K-means clustering with PCA**, and **ARIMAX forecasting with structural-break analysis** to examine country groupings and changing CO₂–GDP dynamics.

The country-level regression explained **69.2%** of log-GDP variation, while the three-cluster solution achieved a **0.528 silhouette score**. The aggregated model reached **R² = 0.9956**, and ARIMAX produced **0.24% test MAPE**, identifying structural breaks in **1991, 2000, and 2009**.

**Tech Stack:** R | RMarkdown | ggplot2 | dplyr | caret | forecast | strucchange | factoextra | K-means | PCA | ARIMAX

**Project Type:** Academic Group Project | AMS 597, Statistical Computing

[View on GitHub](https://github.com/garima24112000/StatisticalComputingProject)

### Image Captioning Bot

- Card title: Image Captioning Bot
- Hook (redesign): Generates natural-language captions for images with a ResNet50 encoder and an LSTM decoder, plus spoken output.
- Status: Completed
- Card badges: Personal | Vision + NLP
- Card stack line: (none on card)

A multimodal **computer vision and NLP system** that converts input images into natural-language descriptions. The model was developed and tested using images and reference captions from the **Flickr8k dataset**.

A pretrained **ResNet50 encoder** converts each image into a 2,048-dimensional feature representation, while an **LSTM decoder** combines the visual features with word embeddings to generate captions sequentially.

The pipeline cleans and tokenizes captions, builds a filtered vocabulary, creates padded training sequences, caches extracted image features, and generates captions for unseen images using greedy decoding. Generated captions can also be spoken through a **text-to-speech output**.

**Tech Stack:** Python | TensorFlow | Keras | ResNet50 | LSTM | GloVe Embeddings | NumPy | NLTK | Flickr8k | pyttsx3

**Project Type:** Personal Project

[View on GitHub](https://github.com/garima24112000/Image-Caption-Bot-Model)

## Skills

Listed skills are backed by my professional work or projects, and each group names where it was used. Items under “Limited use” are ones I have worked with only in a narrow part of a project.

### AI Engineering & Generative AI

- Python
- LLM Application Development
- Agentic AI
- LangGraph
- LangChain
- MCP
- FastMCP
- Google ADK
- Multi-Agent Orchestration
- Tool & Function Calling
- Structured Outputs (Pydantic)
- Prompt Engineering
- Grounding
- Human-in-the-Loop Workflows
- Multi-Provider LLM Routing
- LLM Evaluation
- Claude API
- Gemini & Vertex AI
- OpenAI & Azure OpenAI
- Groq
- Ollama

**Limited use:** CopilotKit

**Used in:** Spotline, Grant Thornton, Ops Copilot, TravelObligator, Aalekh, Diagnostic Copilot, AI Dungeon Master

### Retrieval & RAG

- RAG
- Hybrid Retrieval
- Reciprocal Rank Fusion
- BM25
- Semantic Search
- Vector Search
- Embeddings
- ELSER
- LLM Reranking
- Chunking
- Retrieval Evaluation (Hit@K, Recall@K, MRR, nDCG)
- Evaluation Dataset Design

**Being evaluated at Spotline:** HyDE, query expansion, doc2query, summary-based retrieval, and pgvector semantic retrieval

**Used in:** Spotline, Grant Thornton, Ops Copilot, Scaling Retrieval Systems, AI Dungeon Master, Diagnostic Copilot

### Software & Backend Engineering

- Java 21
- Python
- TypeScript
- JavaScript
- PHP
- SQL
- Bash
- FastAPI
- Spring Boot
- Next.js
- React
- REST APIs
- Microservices
- Distributed Systems
- Event-Driven Architecture
- Asynchronous Processing
- Concurrency & Idempotency
- Authentication & Authorization
- API Integration
- System Design
- Database Design
- Performance Optimization

**Used in:** Razorpay, LedgerLine, TravelObligator, Aalekh

### Testing & Quality

- Unit Testing
- Integration Testing
- pytest
- JUnit 5
- Mockito
- Testcontainers
- WireMock
- PHPUnit
- Playwright
- k6 Load Testing
- Postman

**Limited use:** SonarQube

**Used in:** LedgerLine, TravelObligator, Spotline, Razorpay, Diagnostic Copilot

### Cloud, DevOps & Observability

- AWS EKS
- AWS RDS
- AWS Lambda
- AWS S3
- AWS ECR
- AWS IAM (OIDC Roles)
- Terraform
- Docker
- Kubernetes
- Helm
- GitHub Actions
- CI/CD
- OpenTelemetry
- Prometheus
- Grafana
- Elastic APM
- Kibana
- Git & GitHub

**Limited use:** Spinnaker, Vercel, Render

**Used in:** LedgerLine, Ops Copilot, TravelObligator, Spotline, Razorpay

### Databases, Search & Messaging

- PostgreSQL
- pgvector
- MySQL
- MongoDB
- Redis
- Kafka
- Elasticsearch
- FAISS
- Chroma
- LanceDB
- Query Optimization
- Data Modeling

**Limited use:** Supabase

**Used in:** Spotline, LedgerLine, Ops Copilot, TravelObligator, Razorpay, Grant Thornton, Diagnostic Copilot, Scaling Retrieval Systems

### Machine Learning Engineering

- PyTorch
- TensorFlow & Keras
- scikit-learn
- XGBoost
- Hugging Face
- Spark MLlib
- Feature Engineering
- Model Evaluation
- Embedding & LLM Fine-Tuning
- Recommender Systems
- Reproducible Experimentation

**Limited use:** Weights & Biases, SLURM (team HPC project)

**Used in:** Income Prediction, Netflix Recommender System, AI Dungeon Master, Image Captioning Bot, Spotline

### Data Engineering & Analytics

- SQL
- Pandas
- NumPy
- Spark & PySpark
- Data Pipelines
- Data Preprocessing
- Data Quality & Validation
- Power BI
- DAX
- Power Query
- Excel VBA
- Forecasting
- Data Visualization
- Statistical Analysis
- R
- Jupyter
- Streamlit

**Used in:** Auxiliary Services Association, Stony Brook CUBIT Lab, Spotline, Grant Thornton, Netflix Recommender System, Decoding CO₂

### Capabilities section (redesign)

- Heading: What I can build. Subheading: Every skill here is backed by real work.
- Intelligent Systems (AI Engineering & Generative AI, Retrieval & RAG): Agents, RAG, tool calling, and LLM evaluation, grounded and measured.
- Backend Engineering (Software & Backend Engineering, Databases, Search & Messaging): APIs, microservices, concurrency, and event-driven systems built for correctness.
- Infrastructure & Reliability (Cloud, DevOps & Observability, Testing & Quality): Cloud deployment, CI/CD, observability, and tests that cover the failure paths.
- Data & ML Systems (Machine Learning Engineering, Data Engineering & Analytics): Pipelines, modeling, experimentation, and dashboards from raw data to decisions.
- "Limited use" and "Being evaluated at Spotline" items stay off the site.

### Where specific skills were used

- **Bash:** SBU Medicine CUBIT Lab (automated actigraphy QC, nightly cron jobs, parallel file validation); LedgerLine (automation and system verification scripts); Netflix Recommender (SeaWulf HPC and SLURM job execution).
- **Mockito:** LedgerLine (unit testing PaymentService, IdempotencyService, webhook HMAC validation, and bulkhead behavior).
- **WireMock:** LedgerLine (mocking external payment gateway and merchant services for deterministic integration testing).
- **Jupyter:** Netflix Recommender (data exploration, preprocessing, model development, and evaluation on SeaWulf HPC); Scaling Retrieval Systems (retrieval benchmarking and performance analysis).
- **LangChain:** AI Dungeon Master (document ingestion, text chunking, FAISS and BM25 hybrid retrieval, prompt management, and RAG pipeline orchestration).
- **pgvector:** Spotline/Guidewire Retrieval Strategy Evaluation (RSE) project. Used PostgreSQL with pgvector for vector embedding storage, semantic similarity search, hybrid retrieval, and benchmarking retrieval accuracy, latency, and cost across multiple RAG strategies.

## Writing

| Title | Published | Link |
|---|---|---|
| The Invisible Parts of AI Projects That Took Me the Longest to Understand | 2026-07-01 | https://medium.com/@garimaprachi2411/the-invisible-parts-of-ai-projects-that-took-me-the-longest-to-understand-d573c3b756c0 |
| The Relentless Horizon: Graduating into the Era of Vibe Coding | 2026-03-15 | https://medium.com/@garimaprachi2411/the-relentless-horizon-graduating-into-the-era-of-vibe-coding-7e74b02175b9 |
| My GHC25 Experience: Lessons, Momentum & A Reality Check as a Young Woman in AI | 2025-11-15 | https://medium.com/@garimaprachi2411/my-ghc25-experience-lessons-momentum-a-reality-check-as-a-young-woman-in-ai-4b27df2fbed2 |

Note: titles and dates (UTC) come from the Medium RSS feed. The live page uses shorter titles and no dates.

### Writing section (redesign)

- Heading: Things I've learned, written down.

## Contact

### Contact section and footer (redesign)

- Heading: Let's build something that works.
- While `openToWork` is true: I'm looking for full-time AI and software engineering roles. If you're hiring or want to talk shop, my inbox is open.
- Otherwise: Want to talk shop? My inbox is open.
- Footer: © 2026 Garima Prachi / Designed & built by me with Astro.

### Contact details

Section heading: Contact Information

- E-mail: garimaprachi2411@gmail.com
- LinkedIn: https://www.linkedin.com/in/garimaprachi
- GitHub: https://github.com/garima24112000
- Medium: https://medium.com/@garimaprachi2411

## Resume

https://drive.google.com/file/d/1ZTghieYNwI33HZI2N71A6Na6RRbrrMy7

Note: the link opens publicly as `Garima_Prachi_Resume.pdf`. Garima will upload a new version later.

## Images

All 22 image files in `images/` are used by the current site. Five are dropped from the redesign; the files stay in the folder for now. Those projects get clean placeholders until Garima supplies real screenshots or diagrams. The folder also holds an untracked macOS `.DS_Store`.

| File | Type | What it appears to be | Pixels | Redesign |
|---|---|---|---|---|
| `pic06.png` | Portrait | Professional headshot, dark blazer, gray background | 1254 x 1254 | Available |
| `spotline.png` | Company logo | Spotline, on white | 300 x 300 | Available |
| `sb-medicine.jpg` | Company logo | Stony Brook Medicine, on light gray | 600 x 600 | Available |
| `ASA.png` | Company logo | Stony Brook University Auxiliary Services Association, on white | 1492 x 492 | Available |
| `GT.png` | Company logo | Grant Thornton, on purple | 1492 x 470 | Available |
| `Razorpay.png` | Company logo | Razorpay, on navy | 1492 x 492 | Available |
| `travelobligator.png` | Project image | TravelObligator: neon map, globe, and travel icons | 1254 x 1254 | Available |
| `ops_copilot.png` | Project image | Ops Copilot: architecture-style infographic | 1254 x 1254 | Dropped |
| `ledgerline.png` | Project image | LedgerLine: real Grafana dashboard screenshot | 1106 x 759 | Dropped |
| `Aalekh.png` | Project image | Aalekh: architecture-style infographic, some garbled text | 1024 x 1024 | Dropped |
| `HackRare.png` | Project image | Diagnostic Copilot: clinical notes to phenotype extraction to HPO mapping | 768 x 618 | Available |
| `Scaling.png` | Project image | Scaling Retrieval Systems: architecture-style infographic, some garbled text | 1024 x 1024 | Dropped |
| `netflix.png` | Project image | Netflix Recommender System: pipeline infographic with metrics | 1024 x 1024 | Dropped |
| `DMRAG.png` | Project image | AI Dungeon Master: hooded figure, dice, database, documents | 1024 x 1024 | Available |
| `mlpredict.png` | Project image | Income Prediction: "$>50K", bars, ROC curve | 1024 x 1024 | Available |
| `c02.png` | Project image | Decoding CO₂: globe and rising bar chart | 1024 x 1024 | Available |
| `icb.png` | Project image | Image Captioning Bot: network-style brain linked to a camera | 1342 x 1336 | Available |
| `InvisibleAI.png` | Article image | "The Invisible Parts of AI Projects" illustration: person at a desk with a laptop | 1672 x 941 | Available |
| `AIThroughAges.png` | Article image | The Relentless Horizon: figure walking a glowing road toward a horizon | 2700 x 1480 | Available |
| `GHC.png` | Article image | GHC '25: illustrated person in front of a conference crowd | 1536 x 1024 | Available |
| `bg2.png` | Background | Blurred blue light circles, the site background | 1326 x 1608 | Available |
| `overlay.png` | Background | Subtle noise texture laid over images and the background | 512 x 512 | Available |
