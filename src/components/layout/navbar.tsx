"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import logo from "@/assets/img/Logo_Gabriel.png";

const sections = [
  { href: "#experience", label: "Experience", sectionId: "experience", isPage: false },
  { href: "#projects", label: "Projects", sectionId: "projects", isPage: false },
  { href: "/services", label: "Services", sectionId: null, isPage: true },
  { href: "/contact", label: "Contact", sectionId: null, isPage: true },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    // Scroll after the open menu has left the layout, or the target lands a menu-height too far.
    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleNavigation = (section: { href: string; sectionId: string | null; isPage: boolean; label: string }) => {
    setIsMobileMenuOpen(false);
    
    // If it's a page link (like /services or /contact), navigate directly
    if (section.isPage) {
      router.push(section.href);
      return;
    }
    
    // Otherwise, it's a section link - scroll or navigate to home page first
    if (!section.sectionId) return;
    
    // If we're on the home page, just scroll to the section
    if (pathname === "/") {
      scrollToSection(section.sectionId);
    } else {
      // If we're on a different page, navigate to home page with hash
      router.push(`/#${section.sectionId}`);
      // Scroll will happen after navigation via useEffect below
    }
  };

  // Handle scroll to section after navigation when URL has hash
  useEffect(() => {
    if (pathname === "/" && window.location.hash) {
      const hash = window.location.hash.substring(1); // Remove the #
      setTimeout(() => {
        scrollToSection(hash);
      }, 100);
    }
  }, [pathname]);

  // Handle escape key to close mobile menu
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isMobileMenuOpen]);

  const linkClass =
    "flex h-11 cursor-pointer items-center px-1 text-ink-2 transition-colors duration-200 hover:text-ink active:text-accent";
  const menuItemClass =
    "flex h-12 w-full cursor-pointer items-center border-b border-rule text-left text-lg text-ink active:text-accent";

  return (
    <header className="on-night sticky top-0 z-(--z-sticky-nav)">
      <nav
        className="container flex h-18 items-center justify-between gap-6"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-3 lg:flex-1"
          aria-label="Gabriel Uwaila - Back to home"
        >
          <Image
            src={logo}
            alt=""
            sizes="44px"
            className="-ml-1.5 size-11 invert"
          />
          <span className="leading-tight">
            <span className="block font-display text-lg text-ink">{profile.name}</span>
            <span className="block text-sm text-muted">{profile.role}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {sections.map((section) => (
            section.isPage ? (
              <Link key={section.href} href={section.href} className={linkClass}>
                {section.label}
              </Link>
            ) : (
              <button
                key={section.href}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation(section);
                }}
                className={linkClass}
              >
                {section.label}
              </button>
            )
          ))}
        </div>

        <div className="hidden justify-end md:flex lg:flex-1">
          <Button asChild size="sm" variant="outline">
            <Link href={profile.links.resume} target="_blank" rel="noopener noreferrer">
              View Resume
            </Link>
          </Button>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center rounded-card text-ink hover:bg-paper-2 active:text-accent md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? (
            <X className="size-6" aria-hidden="true" />
          ) : (
            <Menu className="size-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-rule md:hidden"
          role="menu"
          aria-label="Mobile navigation menu"
        >
          <div className="container pb-6">
            {sections.map((section) => (
              section.isPage ? (
                <Link
                  key={section.href}
                  href={section.href}
                  role="menuitem"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={menuItemClass}
                >
                  {section.label}
                </Link>
              ) : (
                <button
                  key={section.href}
                  type="button"
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation(section);
                  }}
                  className={menuItemClass}
                >
                  {section.label}
                </button>
              )
            ))}
            <Button
              asChild
              variant="outline"
              className="mt-6 w-full"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Link href={profile.links.resume} target="_blank" rel="noopener noreferrer">
                View Resume
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
