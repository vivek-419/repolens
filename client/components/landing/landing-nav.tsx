"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, List, X } from "@phosphor-icons/react";

import { BrandMark } from "@/components/layout/app-shell";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { getGithubLoginUrl } from "@/lib/api";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Benefits", href: "#benefits" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
  { label: "Sign in", href: "/login" },
];

export function LandingNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="sticky top-4 z-40 mx-auto flex w-full max-w-7xl justify-center px-4 md:px-6">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between gap-4 rounded-2xl border bg-background/80 px-4 py-2 backdrop-blur-md transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] w-full md:w-auto md:gap-8"
        >
          <Link
            href="/"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrandMark />
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="title-4 text-muted-foreground transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 py-0.5"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ModeToggle />
            <a
              href={getGithubLoginUrl()}
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden sm:inline-flex items-center gap-2 px-3 py-2 button-sm transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
              )}
            >
              Connect GitHub
              <ArrowRight className="size-4" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              className="relative flex size-9 items-center justify-center rounded-lg border bg-background text-foreground transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted active:scale-[0.98] md:hidden"
            >
              <List
                className={cn(
                  "size-4 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open ? "scale-75 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"
                )}
              />
              <X
                className={cn(
                  "absolute size-4 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  open ? "scale-100 rotate-0 opacity-100" : "scale-75 -rotate-90 opacity-0"
                )}
              />
            </button>
          </div>
        </nav>
      </div>

      {/* Full-height mobile menu */}
      <div
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-30 flex flex-col justify-between bg-background/95 px-6 pt-24 pb-8 backdrop-blur-xl transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden",
          open
            ? "pointer-events-auto opacity-100 translate-y-0"
            : "pointer-events-none opacity-0 -translate-y-4"
        )}
      >
        <div className="flex flex-col gap-6">
          {navLinks.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{
                transitionDelay: open ? `${Math.min(idx * 60, 400)}ms` : "0ms",
              }}
              className={cn(
                "heading-5 text-foreground transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <a
          href={getGithubLoginUrl()}
          onClick={() => setOpen(false)}
          className={cn(
            buttonVariants({ size: "lg" }),
            "inline-flex w-full items-center justify-center gap-2 px-4 py-3 button-md"
          )}
        >
          Connect GitHub
          <ArrowRight className="size-4" />
        </a>
      </div>
    </>
  );
}
