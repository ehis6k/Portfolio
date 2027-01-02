import { profile } from "@/data/profile";
import { H2, Lead } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin } from "lucide-react";
import Link from "next/link";

const iconLink =
  "flex size-12 items-center justify-center rounded-card hover:bg-paper-2 active:translate-y-px";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="on-teal py-(--section-gap-s)">
      <div className="container grid items-end gap-x-(--gap-columns) gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <H2 id="contact-heading" className="text-display!">Get in touch</H2>
          <Lead className="mt-6">
            Want to collaborate or ask about a project? Reach out.
          </Lead>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
          <Button asChild size="lg" variant="primary">
            <Link href="/contact">
              <Mail aria-hidden="true" />
              Send Email
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={profile.links.resume} target="_blank" rel="noopener noreferrer">
              View Resume
            </Link>
          </Button>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={iconLink}
            aria-label="GitHub profile"
          >
            <Github className="size-6" aria-hidden="true" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={iconLink}
            aria-label="LinkedIn profile"
          >
            <Linkedin className="size-6" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
