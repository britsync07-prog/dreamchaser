import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Full-bleed hero used by most interior pages.
 * A background photo with a dark veil and a centered Playfair title stack.
 */
type PageHeroProps = {
  image: string;
  title: ReactNode;
  subtitle?: ReactNode;
  eyebrow?: string;
  overlay?: number;
  className?: string;
  align?: "center" | "left";
};

export function PageHero({
  image,
  title,
  subtitle,
  eyebrow,
  overlay = 0.4,
  className,
  align = "center",
}: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black" style={{ opacity: overlay }} />
      <div
        className={cn(
          "relative mx-auto flex max-w-[1240px] flex-col px-6 py-20 text-center md:py-28",
          align === "center" ? "items-center text-center" : "items-start text-left"
        )}
      >
        {eyebrow && (
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-white/80">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-[40px] font-semibold leading-[1.1] text-white md:text-[64px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-[640px] text-[15px] leading-7 text-white/90 md:text-[17px]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
