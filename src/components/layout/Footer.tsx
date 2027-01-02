import Image from "next/image";
import { profile } from "@/data/profile";
import { Github, Linkedin, Mail } from "lucide-react";
import logo from "@/assets/img/Logo_Gabriel.png";

const now = [
  { label: "Building", text: profile.now },
  { label: "Next", text: profile.next },
  { label: "Learning", text: profile.learning },
];

const linkClass =
  "inline-flex min-h-11 items-center gap-2 text-ink-2 transition-colors duration-200 hover:text-ink active:text-accent";

export function Footer() {
  return (
    <footer className="on-night border-t border-rule pt-16 pb-10">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
          <div className="flex items-center gap-4">
            <Image
              src={logo}
              alt="Gabriel Uwaila Logo"
              sizes="72px"
              className="-ml-2.5 size-18 invert"
            />
            <span className="font-display text-2xl sm:text-3xl leading-tight">Gabriel Uwaila</span>
          </div>

          <div>
            <p className="sr-only">Connect</p>
            <div className="flex flex-wrap gap-x-8">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
                aria-label="GitHub profile"
              >
                <Github className="size-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
                aria-label="LinkedIn profile"
              >
                <Linkedin className="size-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a href={profile.links.email} className={linkClass} aria-label="Send email">
                <Mail className="size-4" aria-hidden="true" />
                Email
              </a>
            </div>
          </div>
        </div>

        <dl className="mt-10 grid gap-x-(--gap-columns) gap-y-8 border-t border-rule pt-8 md:grid-cols-3">
          {now.map(({ label, text }) => (
            <div key={label}>
              <dt className="font-medium">{label}</dt>
              <dd className="mt-2 max-w-[45ch] text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. {profile.role}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
