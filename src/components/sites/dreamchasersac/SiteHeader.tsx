"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { ASSET, NAV, type NavGroup } from "./site-data";

function SocialIcon() {
  return (
    <a
      href="https://www.facebook.com/DreamChasersBook"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Facebook"
      className="text-white/90 transition-opacity hover:text-white"
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    </a>
  );
}

function NavItem({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false);
  const hasChildren = Boolean(group.children?.length);

  return (
    <li
      className="relative"
      onMouseEnter={() => hasChildren && setOpen(true)}
      onMouseLeave={() => hasChildren && setOpen(false)}
    >
      <Link
        href={group.href}
        className="flex items-center gap-1 px-3 py-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-dc-ink-dark transition-colors hover:text-dc-primary"
      >
        {group.label}
        {hasChildren && <ChevronDown className="h-3 w-3" strokeWidth={2.5} />}
      </Link>
      {hasChildren && open && (
        <div className="absolute left-0 top-full z-50 min-w-[240px] border-t-2 border-dc-primary bg-white py-1 shadow-xl">
          {group.children?.map((child) => (
            <Link
              key={child.href + child.label}
              href={child.href}
              className="block px-5 py-2.5 text-[13px] text-dc-ink transition-colors hover:bg-dc-blue hover:text-dc-primary"
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </li>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* thin top bar */}
      <div className="hidden bg-dc-primary md:block">
        <div className="mx-auto flex h-[42px] max-w-[1240px] items-center justify-end px-6">
          <div className="flex items-center gap-5">
            <SocialIcon />
            <a
              href={`mailto:info@dream-chasers.de`}
              className="text-[12px] text-white/90 transition-opacity hover:text-white"
            >
              info@dream-chasers.de
            </a>
          </div>
        </div>
      </div>

      {/* main bar */}
      <div className="bg-white">
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-4 md:h-[125px] md:px-6">
          <Link href="/" className="flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${ASSET}/2025/12/Dream-Chasers-Academy-200x85.png`}
              alt="Dream Chasers"
              width={200}
              height={85}
              className="h-[52px] w-auto md:h-[85px]"
            />
          </Link>

          <nav className="hidden lg:block" aria-label="Primary">
            <ul className="flex items-center">
              {NAV.map((group) => (
                <NavItem key={group.label} group={group} />
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 md:gap-3">
            <button
              type="button"
              aria-label="Search"
              className="hidden rounded-full p-2 text-dc-ink-dark transition-colors hover:bg-dc-blue hover:text-dc-primary md:inline-flex"
            >
              <Search className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              aria-label="Cart"
              className="relative inline-flex rounded-full p-2 text-dc-ink-dark transition-colors hover:bg-dc-blue hover:text-dc-primary"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Menu"
              className="hidden items-center gap-2 rounded bg-dc-primary px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-dc-primary-hover md:inline-flex"
            >
              MENU
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Menu"
              className="inline-flex p-2 text-dc-ink-dark lg:hidden"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* slide-out panel (MENU button + mobile) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="relative h-full w-[86%] max-w-[390px] overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-display text-xl font-semibold text-dc-ink-dark">Menu</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="rounded p-1 text-dc-ink-dark hover:text-dc-primary"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <ul className="space-y-1">
              {NAV.map((group) => (
                <li key={group.label} className="border-b border-border/60 py-1">
                  <Link
                    href={group.href}
                    className="block py-2 text-[15px] font-semibold text-dc-ink-dark hover:text-dc-primary"
                  >
                    {group.label}
                  </Link>
                  {group.children && (
                    <ul className="mb-2 ml-3 space-y-1 border-l border-border pl-3">
                      {group.children.map((child) => (
                        <li key={child.href + child.label}>
                          <Link
                            href={child.href}
                            className="block py-1.5 text-[13px] text-dc-ink hover:text-dc-primary"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${"info@dream-chasers.de"}`}
              className="mt-6 block text-[13px] text-dc-ink"
            >
              info@dream-chasers.de
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
