export interface TechTickerProps {
  items?: string[];
  className?: string;
}

// Modern tech stack - showcasing key technologies and tools
const defaultTechStack = [
  'Python / FastAPI',
  'SQLAlchemy',
  'OpenTelemetry',
  'Grafana',
  'FHIR',
  'Pydantic',
  'Poetry',
  'React / Next.js',
  'C# / .NET',
  'TypeScript / Node.js',
  'Fastify',
  'MCP SDK',
  'Solid / RDF',
  'OAuth2 / PKCE',
  'RabbitMQ',
  'Docker',
  'Kubernetes',
  'Scaleway',
  'GitHub Actions',
  'PostgreSQL',
  'Redis',
  'MongoDB',
  'LangChain',
  'Ollama / Qwen3',
  'Qdrant',
  'RAG',
  'Zod',
  'pnpm / Turborepo',
  'REST APIs',
  'Git',
  'TypeScript',
];

/** Every tool at once; nothing moves or hides. */
export default function TechTicker({ items = defaultTechStack, className }: TechTickerProps) {
  return (
    <div className={`on-night border-t border-rule ${className || ""}`}>
      <ul
        aria-label="Tech stack"
        className="container flex flex-wrap gap-x-8 gap-y-2 py-8 text-ink-2"
      >
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
