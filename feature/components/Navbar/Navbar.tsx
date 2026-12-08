"use client";

import { Download, House } from "lucide-react";
import { useLenis } from "lenis/react";
import type { MouseEvent } from "react";
import { TransitionLink as Link } from "@/feature/components/loading/PageTransition";
import { cn } from "@/lib/utils";

function ResumeButton({
  href,
  className,
}: {
  href: string | null;
  className: string;
}) {
  const contents = (
    <>
      Resume <Download aria-hidden="true" size={15} />
    </>
  );
  return href ? (
    <a href={href} download className={className}>
      {contents}
    </a>
  ) : (
    <button
      type="button"
      disabled
      title="Resume PDF not available yet"
      className={cn(className, "cursor-not-allowed opacity-60")}
    >
      {contents}
    </button>
  );
}

export default function Navbar({ resumeHref }: { resumeHref: string | null }) {
  const lenis = useLenis();

  function gotoTop(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      window.location.pathname !== "/" ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (lenis) {
      lenis.scrollTo(0, { immediate: reduceMotion });
    } else {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    }
  }

  return (
    <header
      data-portfolio-navbar
      className="text-text-black pointer-events-none fixed inset-x-0 top-0 z-100"
    >
      <div className="compact-nav:fixed compact-nav:top-auto compact-nav:right-4 compact-nav:bottom-[max(16px,env(safe-area-inset-bottom))] pointer-events-auto absolute top-3.5 right-5 isolate flex items-center gap-1.5">
        <Link
          href="/"
          aria-label="Home"
          onClick={gotoTop}
          className="grid size-9 place-items-center rounded-full border border-black/10 bg-white shadow-xs hover:bg-neutral-100 pointer-coarse:size-11"
        >
          <House aria-hidden="true" size={16} />
        </Link>
        <ResumeButton
          href={resumeHref}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 text-[13px] font-medium shadow-xs hover:bg-neutral-50 pointer-coarse:h-11"
        />
      </div>
    </header>
  );
}
