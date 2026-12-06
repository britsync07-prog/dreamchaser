import Link from "next/link";
import { FOOTER_LINKS } from "./site-data";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-dc-primary">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
        <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-semibold uppercase tracking-[0.04em] text-white/90 transition-opacity hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-[12px] text-white/85">Copyright © 2025 Dream Chasers</p>
      </div>
    </footer>
  );
}
