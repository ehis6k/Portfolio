/**
 * Hero content data structure
 * TypeScript interfaces for hero section content
 */

export interface CTA {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

export interface ProfileImage {
  src: string;
  alt: string;
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  status: string;
  ctas: CTA[];
  profileImage: ProfileImage;
}

// Hero content data from PRD - Dark IDE Precision Theme
export const heroContent: HeroContent = {
  headline: "Scalable backends and interactive systems.",
  subheadline:
    "CS graduate (Cum Laude) and Software Engineer at **Carecogni**. I work across API development, platform observability, and system design.",
  status: "Currently: Software Engineer @ Carecogni · APIs · Observability",
  ctas: [
    {
      label: "View Projects",
      href: "#projects",
      variant: "primary",
    },
    {
      label: "Download Resume",
      href: "/api/cv",
      variant: "secondary",
    },
  ],
  profileImage: {
    src: "/assets/img/profile/profile_portrait.jpeg",
    alt: "Portrait of Gabriel Uwaila, Software Engineer at Carecogni",
  },
};

