"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { profile } from "@/content/site";
import { type NavId, navIdForPath, navItems } from "./nav-items";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [spyId, setSpyId] = useState<NavId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstMenuLink = useRef<HTMLAnchorElement>(null);

  const activeId = isHome ? spyId : navIdForPath(pathname);

  // Hairline under the header once the page has scrolled; clear the highlight near the top.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < window.innerHeight * 0.4) setSpyId(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: a section is "current" while it crosses a band just above mid-screen.
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSpyId(entry.target.id as NavId);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const item of navItems) {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [isHome]);

  // While the mobile menu is open: lock page scroll, close on Escape, focus the first link.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    firstMenuLink.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-paper transition-colors duration-300 ${
        scrolled || open ? "border-rule" : "border-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          id="site-logo"
          href="/"
          className="group flex items-baseline gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="font-serif text-[1.35rem] leading-none tracking-tight">{profile.name}</span>
          <span className="label hidden text-muted transition-colors group-hover:text-ink lg:inline">
            {profile.role} · {profile.institution}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center">
            {navItems.map((item) => {
              const active = item.id === activeId;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={active ? "true" : undefined}
                    className={`label relative block px-3 py-2 transition-colors hover:text-ink ${
                      active ? "text-ink" : "text-muted"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        aria-hidden
                        className="absolute inset-x-3 bottom-0.5 h-px bg-accent"
                        transition={{ type: "spring", stiffness: 420, damping: 38 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            className="grid size-9 place-items-center text-muted transition-colors hover:text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X aria-hidden className="size-5" strokeWidth={1.5} />
            ) : (
              <Menu aria-hidden className="size-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-paper md:hidden"
          >
            <Container className="pb-12 pt-4">
              <nav aria-label="Mobile">
                <ol className="border-b border-rule">
                  {navItems.map((item, index) => (
                    <li key={item.id} className="border-t border-rule">
                      <Link
                        ref={index === 0 ? firstMenuLink : undefined}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={item.id === activeId ? "true" : undefined}
                        className="flex items-baseline gap-5 py-4 font-serif text-[2rem] leading-tight aria-[current]:text-accent"
                      >
                        <span className="label w-6 text-muted">{String(index + 1).padStart(2, "0")}</span>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>
              <p className="label mt-8 text-muted">
                {profile.role} · {profile.institution}
              </p>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
