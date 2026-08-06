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
    "CS graduate and Software Engineer Intern at **Utonomy**. I work across backend architecture and responsive frontends.",
  status: "Currently: BASc Cum Laude · Software Engineer Intern @ Fujifilm & Utonomy",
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
    src: "/assets/img/profile/new_profile_pic.jpeg",
    alt: "Portrait of Gabriel Uwaila, Backend Engineer and Applied Computer Science graduate",
  },
};

