import { Project } from "./types";

/**
 * Projects data with image mappings
 *
 * Image Asset Mapping (public/assets/img/):
 * - AMS (featured): /assets/img/fujifilm/dev_work.jpeg (hero)
 * - EvaleBike: /assets/img/kdg/evalbike.jpeg
 * - Adullam: /assets/img/adullam/adullam_dev.jpeg (or design.jpeg)
 * - Other projects use placeholders until screenshots are added
 */

export const projects: Project[] = [
  {
    id: "asset-management-system",
    name: "Asset Management System (AMS)",
    slug: "asset-management-system",
    summary:
      "Asset lifecycle platform for Fujifilm Europe's IT inventory and infrastructure visibility.",
    role: "Full-stack Developer",
    status: "completed",
    tags: ["Featured", "Enterprise", "Internal"],
    stack: [".NET 9", "Blazor Server", "C#", "SQL Server", "Active Directory"],
    image: "/assets/img/fujifilm/dev_work.jpeg",
    imageAlt:
      "Asset Management System interface displaying hardware asset catalog with search and filter functionality",
    gallery: ["/assets/img/fujifilm/dev_work.jpeg"],
    featured: true,
    links: {
      // Internal project - no public demo
    },
    caseStudy: {
      problem:
        "Fujifilm Europe needed a centralized system to catalog and manage IT hardware assets across multiple locations, with unique serial tracking, automated discovery, and full transaction history.",
      constraints: [
        "Must integrate with existing Active Directory infrastructure",
        "Deploy within secure Fujifilm internal network",
        "Support role-based access for admins, engineers, and end users",
        "Handle large-scale asset inventory with performance requirements",
        "Maintain enterprise security standards and compliance",
      ],
      architecture:
        "Built with .NET 9.0 and Blazor Server for real-time updates and server-side rendering. SQL Server handles transactional data and asset relationships. Active Directory integration provides authentication and authorization. The system implements a layered architecture with clear separation between data access, business logic, and presentation layers.",
      results: [
        "Centralized visibility into IT infrastructure assets across Fujifilm Europe",
        "Automated asset discovery reduces manual data entry overhead",
        "Role-based access control ensures proper security boundaries",
        "Transaction history provides audit trail for compliance",
        "Shipped into Fujifilm Europe IT operations with role-based access and an audit trail",
      ],
    },
  },
  {
    id: "carecogni-platform",
    name: "Carecogni Platform",
    slug: "carecogni-platform",
    summary:
      "Healthcare data platform work: APIs, platform observability, website deploys, and React portals. Packaged with Poetry.",
    role: "Software Engineer",
    status: "in-progress",
    tags: ["APIs", "Observability", "Healthcare", "Full-time"],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "Pydantic",
      "Poetry",
      "React",
      "OpenTelemetry",
      "Grafana",
      "Terraform",
      "FHIR",
    ],
    image: "/assets/img/carecogni/logo.svg",
    imageAlt: "Carecogni logo",
    gallery: ["/assets/img/carecogni/logo.svg"],
    featured: false,
    links: {},
    caseStudy: {
      problem:
        "Healthcare organisations need dependable data platforms: typed APIs, clear production monitoring, and reliable deploys.",
      constraints: [
        "Python services packaged with Poetry",
        "SQLAlchemy and Alembic against PostgreSQL",
        "Observability with OpenTelemetry and Grafana SLIs",
        "CI/CD and Terraform on Azure",
        "React portals for customer-facing apps",
      ],
      architecture:
        "Backend services use FastAPI, SQLAlchemy, Alembic, and Pydantic. Telemetry flows through OpenTelemetry into Grafana for availability, capacity, latency, and error SLIs. Portals are React; deploys use CI/CD and Terraform.",
      results: [
        "Shipping API, observability, and deployment work as a full-time software engineer in Utrecht",
      ],
    },
  },
  {
    id: "fujifilm-onprem-ai",
    name: "On-premises AI Assistant",
    slug: "fujifilm-onprem-ai",
    summary:
      "Local RAG assistant for Fujifilm internal docs. Fully offline with Ollama, Qwen3, and Qdrant so nothing leaves the building.",
    role: "Software Engineer Intern",
    status: "completed",
    tags: ["AI", "RAG", "On-prem", "Qdrant"],
    stack: ["Ollama", "Qwen3", "Qdrant", "RAG", "Ubuntu", "IIS"],
    image: "/assets/img/fujifilm/dev_work2.jpeg",
    imageAlt:
      "Development workstation used while building Fujifilm on-premises AI assistant",
    gallery: [
      "/assets/img/fujifilm/dev_work2.jpeg",
      "/assets/img/fujifilm/dev_work3.jpeg",
    ],
    featured: false,
    links: {},
    caseStudy: {
      problem:
        "Internal documentation is hard to search, and cloud LLM tools are off-limits because company data cannot leave the building.",
      constraints: [
        "Fully on-premises: no cloud APIs, no data egress",
        "Must answer questions from existing internal documents",
        "Local inference with Ollama and Qwen3",
        "Qdrant as the vector store for retrieval",
      ],
      architecture:
        "Local inference with Ollama serving Qwen3. Documents are chunked and indexed in Qdrant for retrieval-augmented generation. Queries retrieve relevant passages, then the local model answers from that context only. Deployments automated via a git-to-IIS CI/CD pipeline on Ubuntu.",
      results: [
        "On-prem RAG assistant for internal Q&A over company docs",
        "Qdrant vector index for retrieval, nothing leaves the building",
        "CI/CD from git to IIS replaced manual deployments",
      ],
    },
  },
  {
    id: "utonomy-mcp-servers",
    name: "Utonomy MCP Servers",
    slug: "utonomy-mcp-servers",
    summary:
      "Two production MCP servers for Utonomy's Solid-based data platform: shared architectural context for AI agents, and privacy-first access to personal pod data.",
    role: "Software Engineer Intern",
    status: "completed",
    tags: ["MCP", "AI Tooling", "Solid/RDF", "Production"],
    stack: [
      "TypeScript",
      "Node.js",
      "Fastify",
      "MCP SDK",
      "Solid/RDF",
      "OAuth2/PKCE",
      "Docker",
      "Scaleway",
      "GitHub Actions",
      "Linear",
    ],
    image: "/assets/img/utonomy/utonomy_logo.jpeg",
    imageAlt: "Utonomy logo, Solid-based personal data platform",
    gallery: [
      "/assets/img/utonomy/utonomy_logo.jpeg",
      "/assets/img/utonomy/office_PC_coding.jpeg",
      "/assets/img/utonomy/utrecht_scenery.jpeg",
    ],
    featured: false,
    links: {},
    caseStudy: {
      problem:
        "Utonomy's monorepo lacked shared architectural context for AI coding agents, and their Solid-based user pods had no privacy-first interface for AI clients to read/write personal data.",
      constraints: [
        "Must run as remote MCP servers consumable by Cursor, Claude Code, and other MCP clients",
        "hive-mind: context must stay fresh via GitHub webhook-based refresh pipeline",
        "u-mind: all data access must be consent-aware with automatic audit logging via existing ACL infrastructure",
        "Deploy on Scaleway serverless containers with bearer auth middleware",
        "Integrate with Utonomy's existing OAuth2 + PKCE identity provider",
      ],
      architecture:
        "hive-mind is a remote MCP server built with Fastify and the MCP Streamable HTTP SDK, exposing service documentation lookup/search tools and a GitHub webhook pipeline for context refresh. u-mind is a privacy-first personal context server that proxies Solid/RDF pod data to AI clients, enforcing OAuth2 + PKCE auth and routing all reads/writes through idp-server's existing ACL and DataAccessLog infrastructure. Both servers are containerised with Docker and deployed on Scaleway serverless containers via GitHub Actions CI/CD.",
      results: [
        "AI coding agents (Cursor, Claude Code) gain shared monorepo context via hive-mind, reducing onboarding friction",
        "u-mind enables consent-aware AI access to personal data models (profile, shopping preferences) with full audit trail",
        "Both servers deployed to Scaleway serverless containers with automated CI/CD",
        "Bearer auth middleware and OAuth2/PKCE ensure secure, scoped access",
      ],
    },
  },
  {
    id: "bandit-games",
    name: "BanditGames",
    slug: "bandit-games",
    summary:
      "Microservices gaming platform with containerized services for gaming and AI.",
    role: "Full-stack Developer",
    status: "completed",
    tags: ["Microservices", "AI/ML", "Full-stack"],
    stack: [
      "Spring Boot",
      "React",
      "Docker",
      "MCTS/Minimax AI",
      "Microservices",
    ],
    image: "/assets/img/kdg/BanditGames.JPG",
    imageAlt:
      "BanditGames microservices architecture diagram showing backend, frontend, and AI services orchestration",
    gallery: ["/assets/img/kdg/BanditGames.JPG"],
    featured: false,
    affiliation: "Karel de Grote University College",
    links: {
      github: "https://github.com/ehis6k",
    },
  },
  {
    id: "adullam-bible-app",
    name: "Adullam - Bible Journal App",
    slug: "adullam-bible-app",
    summary:
      "React Native app for Bible journaling with AI insights and multi-language support.",
    role: "Mobile Developer",
    status: "in-progress",
    tags: ["Mobile", "React Native", "AI"],
    stack: [
      "React Native",
      "TypeScript",
      "Firebase",
      "OpenAI API",
      "i18next",
    ],
    image: "/assets/img/adullam/adullam_dev.jpeg",
    imageAlt:
      "Adullam mobile app interface showing Bible journal entries and AI-powered insights",
    gallery: ["/assets/img/adullam/adullam_dev.jpeg", "/assets/img/adullam/design.jpeg"],
    featured: false,
    links: {
      github: "https://github.com/ehis6k",
    },
  },
  {
    id: "multi-agent-dai6",
    name: "Multi-Agent AI Systems",
    slug: "multi-agent-dai6",
    summary:
      "Multi-agent systems and reinforcement learning project with a dedicated frontend.",
    role: "AI Engineer",
    status: "completed",
    tags: ["AI/ML", "Reinforcement Learning", "Research"],
    stack: ["Python", "Multi-Agent Systems", "Reinforcement Learning", "React"],
    image: "/assets/img/kdg/evalbike.jpeg", // Placeholder
    imageAlt:
      "Multi-agent system simulation interface showing agent interactions and learning progress",
    featured: false,
    affiliation: "Karel de Grote University College",
    links: {
      github: "https://github.com/ehis6k",
    },
  },
  {
    id: "programming-6-fullstack",
    name: "Enterprise Full-stack System",
    slug: "programming-6-fullstack",
    summary:
      "Spring Boot backend and React frontend with automated CI/CD pipelines.",
    role: "Full-stack Developer",
    status: "completed",
    tags: ["Full-stack", "CI/CD", "Enterprise"],
    stack: ["Spring Boot", "React", "CI/CD", "Automated Testing"],
    image: "/assets/img/kdg/evalbike.jpeg", // Placeholder
    imageAlt:
      "CI/CD pipeline dashboard and application interface showing automated deployment status",
    featured: false,
    affiliation: "Karel de Grote University College",
    links: {
      github: "https://github.com/ehis6k",
    },
  },
  {
    id: "evalbike",
    name: "EvaleBike",
    slug: "evalbike",
    summary:
      "Azure-native evaluation platform for electric bike test benches.",
    role: "Full-stack Developer",
    status: "completed",
    tags: ["Cloud", "Azure", "Enterprise"],
    stack: [
      "Spring Boot",
      "Azure Container Apps",
      "PostgreSQL",
      "Redis",
      "GitLab CI/CD",
    ],
    image: "/assets/img/kdg/evalbike.jpeg",
    imageAlt:
      "EvaleBike evaluation platform dashboard showing telemetry data from electric bike test benches",
    featured: false,
    affiliation: "Karel de Grote University College",
    links: {
      // Internal project
    },
  },
  {
    id: "deep-learning-rl",
    name: "Deep Learning & RL Research",
    slug: "deep-learning-rl",
    summary:
      "Deep learning and reinforcement learning implementations.",
    role: "ML Engineer",
    status: "completed",
    tags: ["AI/ML", "Deep Learning", "Research"],
    stack: ["Python", "PyTorch", "TensorFlow", "Neural Networks"],
    image: "/assets/img/kdg/evalbike.jpeg", // Placeholder
    imageAlt:
      "Neural network training curves and reinforcement learning agent performance metrics",
    featured: false,
    affiliation: "Karel de Grote University College",
    links: {
      github: "https://github.com/ehis6k",
    },
  },
];
