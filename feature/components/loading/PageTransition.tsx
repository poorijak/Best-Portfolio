"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useTransition,
} from "react";
import type { ComponentProps, ReactNode } from "react";
import gsap from "@/lib/gsap";
import Logo from "@/public/icon/logo.svg";
import { staggeredSlideUp } from "./anim/animate";

const NavigationTransition = createContext<
  ((navigate: () => void) => boolean) | null
>(null);

type TransitionLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "as" | "onNavigate"
> & {
  href: string;
};

export function TransitionLink({
  href,
  replace,
  scroll,
  ...props
}: TransitionLinkProps) {
  const router = useRouter();
  const cover = useContext(NavigationTransition);

  return (
    <Link
      {...props}
      href={href}
      replace={replace}
      scroll={scroll}
      onNavigate={(event) => {
        if (
          new URL(href, window.location.href).pathname ===
          window.location.pathname
        )
          return;

        if (
          cover?.(() => {
            if (replace) router.replace(href, { scroll });
            else router.push(href, { scroll });
          })
        ) {
          event.preventDefault();
        }
      }}
    />
  );
}

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  const logoMaskId = useId();
  const animation = useRef<gsap.core.Timeline>(null);
  const phase = useRef<"idle" | "covering" | "navigating">("idle");
  const [isPending, startTransition] = useTransition();

  useEffect(
    () => () => {
      animation.current?.kill();
    },
    [],
  );

  useLayoutEffect(() => {
    const pathChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;
    if (isPending || (!pathChanged && phase.current !== "navigating")) return;

    animation.current?.kill();
    phase.current = "idle";
    const overlay = overlayRef.current;
    const logo = logoRef.current;
    if (!overlay || !logo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      overlay.style.visibility = "hidden";
      return;
    }

    const panels = Array.from(
      overlay.querySelectorAll<HTMLElement>("[data-transition-panel]"),
    );
    gsap.set(panels, { yPercent: 0 });
    overlay.style.visibility = "visible";
    const reveal = gsap.timeline().to(logo, { autoAlpha: 0, duration: 0.16 });
    const slideUp = staggeredSlideUp(panels, () => {
      overlay.style.visibility = "hidden";
    });
    if (slideUp) reveal.add(slideUp, 0);
    animation.current = reveal;
  }, [pathname, isPending]);

  function cover(navigate: () => void) {
    const overlay = overlayRef.current;
    const logo = logoRef.current;
    if (
      !overlay ||
      !logo ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return false;
    if (phase.current !== "idle") return true;

    phase.current = "covering";
    animation.current?.kill();
    overlay.style.visibility = "visible";
    gsap.set(logo, { autoAlpha: 0 });
    animation.current = gsap
      .timeline({
        onComplete: () => {
          phase.current = "navigating";
          startTransition(navigate);
        },
      })
      .fromTo(
        overlay.querySelectorAll("[data-transition-panel]"),
        { yPercent: 100 },
        { yPercent: 0, duration: 0.45, ease: "power4.inOut", stagger: 0.045 },
      )
      .set(logo, { autoAlpha: 1 })
      .fromTo(
        logo.querySelectorAll("mask path"),
        { attr: { "stroke-dashoffset": 1 } },
        {
          attr: { "stroke-dashoffset": 0 },
          duration: 0.42,
          ease: "power2.inOut",
          stagger: 0.16,
        },
      );
    return true;
  }

  return (
    <NavigationTransition.Provider value={cover}>
      {children}
      <div
        ref={overlayRef}
        data-page-transition
        aria-hidden="true"
        className="pointer-events-none invisible fixed inset-0 z-1000 flex overflow-hidden motion-reduce:hidden"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            data-transition-panel
            className="bg-primary h-full flex-1"
          />
        ))}
        <svg
          ref={logoRef}
          viewBox="0 0 77 71"
          className="text-text-black invisible absolute top-1/2 left-1/2 size-20 -translate-1/2 md:size-24"
        >
          <mask
            id={logoMaskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="77"
            height="71"
          >
            {/* Trace the centerlines to reveal the original filled silhouette. */}
            <g
              fill="none"
              stroke="white"
              strokeWidth="14"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1 1"
              strokeDashoffset="1"
            >
              <path pathLength="1" d="M5.15 38.15 38.14 5.15 71.13 38.15" />
              <path
                pathLength="1"
                d="M38.14 5.15V64.56C45.4 66 60.15 66 60.15 52.48S46 38.35 38.14 39.66C25.93 43.74 8.68 46.1 5.15 38.15"
              />
            </g>
          </mask>
          <g mask={`url(#${logoMaskId})`}>
            <Logo width={77} height={71} className="[&_path]:fill-current" />
          </g>
        </svg>
      </div>
    </NavigationTransition.Provider>
  );
}
