"use client";

import React from "react";

export interface TechTickerProps {
  items?: string[];
  className?: string;
}

// Modern tech stack - showcasing key technologies and tools
const defaultTechStack = [
  'Python / FastAPI',
  'Dagster',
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

export default function TechTicker({ items = defaultTechStack, className }: TechTickerProps) {
  // Create enough duplicates for truly seamless infinite scroll
  // We create 4 sets total to ensure continuous scrolling on wide viewports
  // Animation will move exactly 25% (one set) and loop seamlessly
  const duplicatedItems = [...items, ...items, ...items, ...items];
  
  return (
    <div 
      className={`w-full border-y border-white/5 bg-white/[0.02] py-4 font-mono text-sm overflow-hidden relative ${className || ""}`}
      style={{ color: '#CBD5E1' }}
    >
      {/* Infinite scrolling marquee from right to left - works on all viewports */}
      <div className="flex overflow-hidden whitespace-nowrap">
        <div className="flex animate-marquee items-center">
          {duplicatedItems.map((item, index) => (
            <span key={index} className="mx-12 whitespace-nowrap flex-shrink-0">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

