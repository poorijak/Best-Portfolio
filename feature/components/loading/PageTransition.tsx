"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useTransition,
} from "react";
import type { ComponentProps, ReactNode } from "react";
import gsap from "@/lib/gsap";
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
  const tween = useRef<gsap.core.Tween>(null);
  const phase = useRef<"idle" | "covering" | "navigating">("idle");
  const [isPending, startTransition] = useTransition();

  useEffect(
    () => () => {
      tween.current?.kill();
    },
    [],
  );

  useLayoutEffect(() => {
    const pathChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;
    if (isPending || (!pathChanged && phase.current !== "navigating")) return;

    tween.current?.kill();
    phase.current = "idle";
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      overlay.style.visibility = "hidden";
      return;
    }

    const panels = Array.from(overlay.querySelectorAll("div"));
    gsap.set(panels, { yPercent: 0 });
    overlay.style.visibility = "visible";
    tween.current =
      staggeredSlideUp(panels, () => {
        overlay.style.visibility = "hidden";
      }) ?? null;
  }, [pathname, isPending]);

  function cover(navigate: () => void) {
    const overlay = overlayRef.current;
    if (
      !overlay ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return false;
    if (phase.current !== "idle") return true;

    phase.current = "covering";
    tween.current?.kill();
    overlay.style.visibility = "visible";
    tween.current = gsap.fromTo(
      overlay.children,
      { yPercent: 100 },
      {
        yPercent: 0,
        duration: 0.45,
        ease: "power4.inOut",
        stagger: 0.045,
        onComplete: () => {
          phase.current = "navigating";
          startTransition(navigate);
        },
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
          <div key={index} className="bg-primary h-full flex-1" />
        ))}
      </div>
    </NavigationTransition.Provider>
  );
}
