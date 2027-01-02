import Image from "next/image";
import { ProfileImage } from "@/data/hero-content";

export interface HeroVisualProps {
  profileImage: ProfileImage;
  className?: string;
}

/** The portrait, cut flush to the edge. It is the page's LCP image, hence `priority`. */
export default function HeroVisual({ profileImage, className }: HeroVisualProps) {
  return (
    <div
      data-slot="hero"
      data-alt={profileImage.alt}
      className={`max-lg:aspect-[4/3] max-lg:w-full ${className || ""}`}
    >
      <Image
        src={profileImage.src}
        alt={profileImage.alt}
        fill
        sizes="(min-width: 64rem) 40vw, 100vw"
        className="object-cover object-top"
        priority
        quality={90}
      />
    </div>
  );
}
