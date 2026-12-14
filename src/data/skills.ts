export interface SkillGroup {
  name: string;
  items: string[];
  /** Kept for reference. Never shown on the site. */
  limitedUse: string[];
  /** Retrieval methods being evaluated at Spotline. Never shown on the site. */
  beingEvaluatedAtSpotline?: string[];
  usedIn: string[];
}

export const skillsIntro =
  "Listed skills are backed by my professional work or projects, and each group names where it was used. Items under “Limited use” are ones I have worked with only in a narrow part of a project.";

export const skillGroups: SkillGroup[] = [
  {
    name: "AI Engineering & Generative AI",
    items: [
      "Python",
      "LLM Application Development",
      "Agentic AI",
      "LangGraph",
      "LangChain",
      "MCP",
      "FastMCP",
      "Google ADK",
      "Multi-Agent Orchestration",
      "Tool & Function Calling",
      "Structured Outputs (Pydantic)",
      "Prompt Engineering",
      "Grounding",
      "Human-in-the-Loop Workflows",
      "Multi-Provider LLM Routing",
      "LLM Evaluation",
      "Claude API",
      "Gemini & Vertex AI",
      "OpenAI & Azure OpenAI",
      "Groq",
      "Ollama",
    ],
    limitedUse: ["CopilotKit"],
    usedIn: [
      "Spotline",
      "Grant Thornton",
      "Ops Copilot",
      "TravelObligator",
      "Aalekh",
      "Diagnostic Copilot",
      "AI Dungeon Master",
    ],
  },
  {
    name: "Retrieval & RAG",
    items: [
      "RAG",
      "Hybrid Retrieval",
      "Reciprocal Rank Fusion",
      "BM25",
      "Semantic Search",
      "Vector Search",
      "Embeddings",
      "ELSER",
      "LLM Reranking",
      "Chunking",
      "Retrieval Evaluation (Hit@K, Recall@K, MRR, nDCG)",
      "Evaluation Dataset Design",
    ],
    limitedUse: [],
    beingEvaluatedAtSpotline: [
      "HyDE",
      "query expansion",
      "doc2query",
      "summary-based retrieval",
      "pgvector semantic retrieval",
    ],
    usedIn: [
      "Spotline",
      "Grant Thornton",
      "Ops Copilot",
      "Scaling Retrieval Systems",
      "AI Dungeon Master",
      "Diagnostic Copilot",
    ],
  },
  {
    name: "Software & Backend Engineering",
    items: [
      "Java 21",
      "Python",
      "TypeScript",
      "JavaScript",
      "PHP",
      "SQL",
      "Bash",
      "FastAPI",
      "Spring Boot",
      "Next.js",
      "React",
      "REST APIs",
      "Microservices",
      "Distributed Systems",
      "Event-Driven Architecture",
      "Asynchronous Processing",
      "Concurrency & Idempotency",
      "Authentication & Authorization",
      "API Integration",
      "System Design",
      "Database Design",
      "Performance Optimization",
    ],
    limitedUse: [],
    usedIn: ["Razorpay", "LedgerLine", "TravelObligator", "Aalekh"],
  },
  {
    name: "Testing & Quality",
    items: [
      "Unit Testing",
      "Integration Testing",
      "pytest",
      "JUnit 5",
      "Mockito",
      "Testcontainers",
      "WireMock",
      "PHPUnit",
      "Playwright",
      "k6 Load Testing",
      "Postman",
    ],
    limitedUse: ["SonarQube"],
    usedIn: ["LedgerLine", "TravelObligator", "Spotline", "Razorpay", "Diagnostic Copilot"],
  },
  {
    name: "Cloud, DevOps & Observability",
    items: [
      "AWS EKS",
      "AWS RDS",
      "AWS Lambda",
      "AWS S3",
      "AWS ECR",
      "AWS IAM (OIDC Roles)",
      "Terraform",
      "Docker",
      "Kubernetes",
      "Helm",
      "GitHub Actions",
      "CI/CD",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
      "Elastic APM",
      "Kibana",
      "Git & GitHub",
    ],
    limitedUse: ["Spinnaker", "Vercel", "Render"],
    usedIn: ["LedgerLine", "Ops Copilot", "TravelObligator", "Spotline", "Razorpay"],
  },
  {
    name: "Databases, Search & Messaging",
    items: [
      "PostgreSQL",
      "pgvector",
      "MySQL",
      "MongoDB",
      "Redis",
      "Kafka",
      "Elasticsearch",
      "FAISS",
      "Chroma",
      "LanceDB",
      "Query Optimization",
      "Data Modeling",
    ],
    limitedUse: ["Supabase"],
    usedIn: [
      "Spotline",
      "LedgerLine",
      "Ops Copilot",
      "TravelObligator",
      "Razorpay",
      "Grant Thornton",
      "Diagnostic Copilot",
      "Scaling Retrieval Systems",
    ],
  },
  {
    name: "Machine Learning Engineering",
    items: [
      "PyTorch",
      "TensorFlow & Keras",
      "scikit-learn",
      "XGBoost",
      "Hugging Face",
      "Spark MLlib",
      "Feature Engineering",
      "Model Evaluation",
      "Embedding & LLM Fine-Tuning",
      "Recommender Systems",
      "Reproducible Experimentation",
    ],
    limitedUse: ["Weights & Biases", "SLURM (team HPC project)"],
    usedIn: [
      "Income Prediction",
      "Netflix Recommender System",
      "AI Dungeon Master",
      "Image Captioning Bot",
      "Spotline",
    ],
  },
  {
    name: "Data Engineering & Analytics",
    items: [
      "SQL",
      "Pandas",
      "NumPy",
      "Spark & PySpark",
      "Data Pipelines",
      "Data Preprocessing",
      "Data Quality & Validation",
      "Power BI",
      "DAX",
      "Power Query",
      "Excel VBA",
      "Forecasting",
      "Data Visualization",
      "Statistical Analysis",
      "R",
      "Jupyter",
      "Streamlit",
    ],
    limitedUse: [],
    usedIn: [
      "Auxiliary Services Association",
      "Stony Brook CUBIT Lab",
      "Spotline",
      "Grant Thornton",
      "Netflix Recommender System",
      "Decoding CO₂",
    ],
  },
];

/** Where specific skills were used, for skills whose source is not obvious. */
export const skillEvidence: { skill: string; usedIn: string }[] = [
  {
    skill: "Bash",
    usedIn:
      "SBU Medicine CUBIT Lab (automated actigraphy QC, nightly cron jobs, parallel file validation); LedgerLine (automation and system verification scripts); Netflix Recommender (SeaWulf HPC and SLURM job execution).",
  },
  {
    skill: "Mockito",
    usedIn:
      "LedgerLine (unit testing PaymentService, IdempotencyService, webhook HMAC validation, and bulkhead behavior).",
  },
  {
    skill: "WireMock",
    usedIn:
      "LedgerLine (mocking external payment gateway and merchant services for deterministic integration testing).",
  },
  {
    skill: "Jupyter",
    usedIn:
      "Netflix Recommender (data exploration, preprocessing, model development, and evaluation on SeaWulf HPC); Scaling Retrieval Systems (retrieval benchmarking and performance analysis).",
  },
  {
    skill: "LangChain",
    usedIn:
      "AI Dungeon Master (document ingestion, text chunking, FAISS and BM25 hybrid retrieval, prompt management, and RAG pipeline orchestration).",
  },
  {
    skill: "pgvector",
    usedIn:
      "Spotline/Guidewire Retrieval Strategy Evaluation (RSE) project. Used PostgreSQL with pgvector for vector embedding storage, semantic similarity search, hybrid retrieval, and benchmarking retrieval accuracy, latency, and cost across multiple RAG strategies.",
  },
];

export interface Capability {
  title: string;
  icon: "bot" | "server" | "shield-check" | "chart-line";
  description: string;
  /** Names of the skill groups merged into this card. */
  groups: string[];
  /** Replaces the ranked employers in "Proven in". Each must be in the groups' `usedIn`. */
  provenInEmployers?: string[];
}

export const capabilitiesSection = {
  label: "Capabilities",
  heading: "What I can build.",
  subheading: "Every skill here is backed by real work.",
};

export const capabilities: Capability[] = [
  {
    title: "Intelligent Systems",
    icon: "bot",
    description: "Agents, RAG, tool calling, and LLM evaluation, grounded and measured.",
    groups: ["AI Engineering & Generative AI", "Retrieval & RAG"],
  },
  {
    title: "Backend Engineering",
    icon: "server",
    description: "APIs, microservices, concurrency, and event-driven systems built for correctness.",
    groups: ["Software & Backend Engineering", "Databases, Search & Messaging"],
  },
  {
    title: "Infrastructure & Reliability",
    icon: "shield-check",
    description: "Cloud deployment, CI/CD, observability, and tests that cover the failure paths.",
    groups: ["Cloud, DevOps & Observability", "Testing & Quality"],
  },
  {
    title: "Data & ML Systems",
    icon: "chart-line",
    description: "Pipelines, modeling, experimentation, and dashboards from raw data to decisions.",
    groups: ["Machine Learning Engineering", "Data Engineering & Analytics"],
    provenInEmployers: ["Stony Brook CUBIT Lab", "Auxiliary Services Association"],
  },
];
