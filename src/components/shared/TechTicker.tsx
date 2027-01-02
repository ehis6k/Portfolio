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

/** One row that scrolls by touch, wheel or arrow keys; nothing moves by itself. */
export default function TechTicker({ items = defaultTechStack, className }: TechTickerProps) {
  return (
    <div className={`on-night border-t border-rule ${className || ""}`}>
      <ul
        tabIndex={0}
        aria-label="Tech stack"
        className="flex gap-10 overflow-x-auto px-(--gutter) py-5 whitespace-nowrap text-ink-2 [scrollbar-width:none] focus-visible:-outline-offset-4"
      >
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
