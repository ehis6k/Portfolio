"use client";

import React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { heroContent, HeroContent } from "@/data/hero-content";
import StatusBadge from "./StatusBadge";
import HeroVisual from "./HeroVisual";
import { Button } from "@/components/ui/button";
import TechTicker from "@/components/shared/TechTicker";

export interface HeroSectionProps {
  content?: HeroContent;
  className?: string;
}

export default function HeroSection({
  content = heroContent,
  className,
}: HeroSectionProps) {
  return (
    <section className={`lg:flex lg:flex-col lg:min-h-screen-under-nav ${className || ""}`}>
      <div className="on-night relative flex flex-col-reverse lg:flex-row lg:flex-1 lg:items-center">
        <div className="container py-10">
          <div className="lg:w-[56%]">
            <h1>{content.headline}</h1>
            <p className="lead mt-6 text-ink-2">
              {content.subheadline.replace(/\*\*/g, "")}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {content.ctas.map((cta, index) => (
                <Button
                  key={index}
                  asChild
                  variant={cta.variant || "primary"}
                  size="lg"
                >
                  <Link href={cta.href}>{cta.label}</Link>
                </Button>
              ))}
            </div>

            <StatusBadge status={content.status} className="mt-10" />
          </div>
        </div>

        <HeroVisual
          profileImage={content.profileImage}
          className="lg:absolute lg:inset-y-0 lg:right-0 lg:left-[60%]"
        />

        {/* A notch of the night ground in the portrait's lower corner */}
        <button
          type="button"
          onClick={() => {
            const nextSection = document.getElementById('projects') || document.querySelector('section:not(:first-of-type)');
            nextSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="absolute bottom-0 left-[60%] z-2 hidden size-14 cursor-pointer items-center justify-center bg-paper text-ink transition-colors duration-200 hover:text-accent focus-visible:-outline-offset-4 active:text-accent lg:flex"
          aria-label="Scroll to next section"
        >
          <ChevronDown className="size-6" aria-hidden="true" />
        </button>
      </div>

      <TechTicker />
    </section>
  );
}
