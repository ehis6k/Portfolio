import type { Metadata } from "next";
import { Hanken_Grotesk, Solway } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/Footer";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const solway = Solway({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-solway",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gabriel Uwaila - Software Engineer",
  description:
    "Applied Computer Science graduate (Cum Laude) and Software Engineer at Carecogni. APIs, platform observability, and system design on a healthcare data platform.",
  keywords: [
    "Gabriel Uwaila",
    "Software Engineer",
    "Carecogni",
    "Full-stack Developer",
    "Backend Engineer",
    "Python",
    "SQLAlchemy",
    "React",
    "Spring Boot",
    ".NET 9",
    "Blazor Server",
    "Fujifilm",
    "Utonomy",
    "MCP",
    "Ollama",
    "Qdrant",
    "Portfolio",
    "Netherlands",
  ],
  authors: [{ name: "Gabriel Uwaila" }],
  creator: "Gabriel Uwaila",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gabrieluwaila.com",
    title: "Gabriel Uwaila - Software Engineer",
    description:
      "Applied Computer Science graduate (Cum Laude) and Software Engineer at Carecogni. APIs, platform observability, and system design.",
    siteName: "Gabriel Uwaila Portfolio",
    images: [
      {
        url: "/assets/img/profile/og_portrait.jpeg",
        width: 1200,
        height: 630,
        alt: "Gabriel Uwaila - Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel Uwaila - Software Engineer",
    description:
      "Applied Computer Science graduate (Cum Laude) and Software Engineer at Carecogni. APIs, platform observability, and system design.",
    images: ["/assets/img/profile/og_portrait.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/assets/img/Logo_Gabriel.png",
    shortcut: "/assets/img/Logo_Gabriel.png",
    apple: "/assets/img/Logo_Gabriel.png",
  },
  metadataBase: new URL("https://gabrieluwaila.com"),
  alternates: {
    canonical: "/",
  },
};

// JSON-LD structured data for Person
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: "https://gabrieluwaila.com",
  sameAs: [
    profile.links.github,
    profile.links.linkedin,
  ],
  image: `https://gabrieluwaila.com${profile.profileImage}`,
  description: profile.summary,
  address: {
    "@type": "PostalAddress",
    addressCountry: "BE",
  },
};

// JSON-LD structured data for featured CreativeWork (Asset Management System)
const featuredProject = projects.find((p) => p.featured);
const creativeWorkSchema = featuredProject
  ? {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: featuredProject.name,
      description: featuredProject.summary,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      creator: {
        "@type": "Person",
        name: profile.name,
      },
      codeRepository: featuredProject.links.github || undefined,
      url: featuredProject.links.demo || undefined,
    }
  : null;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${solway.variable} ${hanken.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* JSON-LD structured data for Person */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        {/* JSON-LD structured data for featured CreativeWork */}
        {creativeWorkSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(creativeWorkSchema),
            }}
          />
        )}
      </head>
      <body>
        <ThemeProvider>
          {/* Skip to content link for accessibility */}
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-(--z-toast) focus:rounded-card focus:bg-accent focus:px-4 focus:py-2 focus:font-medium focus:text-accent-ink"
          >
            Skip to content
          </a>

          <Navbar />
          <main id="main">
            {children}
          </main>
          <Footer />
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
