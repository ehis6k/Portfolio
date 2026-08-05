import { Profile } from "./types";

export const profile: Profile = {
  name: "Gabriel Uwaila",
  role: "Full-stack / Backend Engineer",
  location: "Belgium",
  summary:
    "Applied Computer Science graduate (Cum Laude, KdG 2026) and Software Engineer Intern at Fujifilm and Utonomy. I build production backend systems, MCP tooling, and full-stack apps.",
  profileImage: "/assets/img/profile/new_profile_pic.jpeg",
  now: "Building an asset management platform at Fujifilm with .NET 9.",
  next: "Exploring distributed systems and cloud-native architectures.",
  learning: "Learning Rust, advanced Spring Boot, and DDD.",
  links: {
    github: "https://github.com/ehis6k",
    linkedin: "https://www.linkedin.com/in/gabriel-uwaila-183780242",
    email: "mailto:gabrieluwaila@gmail.com",
    resume: "/api/cv", // Using API route for CV download
  },
};

