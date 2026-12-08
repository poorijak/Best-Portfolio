"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { TransitionLink as Link } from "@/feature/components/loading/PageTransition";
import gsap from "@/lib/gsap";
import { works } from "./data/works";
import { Crown } from "lucide-react";

// Negative speeds move cards up as scroll advances.
const columnSpeeds = [-2.0, 3.3, -1.25, 3.0];
const laps = [0, 1, 2, 3];
const mobileColumns = 2;
const desktopColumns = columnSpeeds.length;
const mobileLapSize = Math.ceil(works.length / mobileColumns) * mobileColumns;
// Fill the last row so each column has a card at the loop boundary.
const lapWorks = Array.from(
  { length: Math.ceil(works.length / desktopColumns) * desktopColumns },
  (_, index) => works[index % works.length],
);

interface WorksGalleryProps {
  embedded?: boolean;
}

export default function WorksGallery({ embedded = false }: WorksGalleryProps) {
  const gallery = useRef<HTMLElement>(null);
  const primaryLap = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const section = gallery.current;
      const list = primaryLap.current;
      if (!section || !list) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      );
      if (reducedMotion.matches) return;

      const wideQuery = window.matchMedia("(min-width: 1024px)");
      const cards = Array.from(
        section.querySelectorAll<HTMLElement>("[data-work-card]"),
      );
      const cardsPerLap = list.children.length;

      let lapHeight = list.offsetHeight;
      let infiniteTarget = 0;
      const playhead = { position: 0 };

      const paint = () => {
        if (!lapHeight) return;
        const columns = wideQuery.matches ? desktopColumns : mobileColumns;
        const totalPosition =
          (embedded ? window.scrollY : 0) + playhead.position;

        const shifts = columnSpeeds.map(
          (speed) =>
            -lapHeight +
            gsap.utils.wrap(
              -lapHeight / 2,
              lapHeight / 2,
              totalPosition * (speed * 0.28),
            ),
        );

        cards.forEach((card, index) => {
          const indexInLap = index % cardsPerLap;
          const shift = shifts[indexInLap % columns];
          card.style.transform = `translate3d(0, ${shift}px, 0)`;
        });
      };

      const smoothTo = gsap.quickTo(playhead, "position", {
        duration: 1.1,
        ease: "expo.out",
        onUpdate: paint,
      });

      const isLockedToGallery = () => {
        if (!embedded) return true;
        const prev = section.previousElementSibling;
        const bottom = prev
          ? prev.getBoundingClientRect().bottom
          : section.getBoundingClientRect().top;
        const atPageBottom =
          window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 4;
        return bottom <= 2 || atPageBottom;
      };

      const onWheel = (event: WheelEvent) => {
        let delta = event.deltaY;
        if (event.deltaMode === 1) delta *= 16;
        else if (event.deltaMode === 2) delta *= window.innerHeight;

        if (!isLockedToGallery()) return;
        if (embedded && delta < 0 && infiniteTarget <= 0) {
          infiniteTarget = 0;
          return;
        }

        if (event.cancelable) event.preventDefault();
        event.stopPropagation();
        infiniteTarget = embedded
          ? Math.max(0, infiniteTarget + delta)
          : infiniteTarget + delta;
        smoothTo(infiniteTarget);
      };

      let touchY = 0;
      const onTouchStart = (event: TouchEvent) => {
        touchY = event.touches[0].clientY;
      };

      const onTouchMove = (event: TouchEvent) => {
        const currentY = event.touches[0].clientY;
        const delta = touchY - currentY;
        touchY = currentY;

        if (!isLockedToGallery()) return;
        if (embedded && delta < 0 && infiniteTarget <= 0) {
          infiniteTarget = 0;
          return;
        }

        if (event.cancelable) event.preventDefault();
        event.stopPropagation();
        infiniteTarget = embedded
          ? Math.max(0, infiniteTarget + delta)
          : infiniteTarget + delta;
        smoothTo(infiniteTarget);
      };

      const onScroll = () => {
        if (embedded) paint();
      };

      const observer = new ResizeObserver(() => {
        lapHeight = list.offsetHeight;
        paint();
      });
      observer.observe(list);

      const targetEl: Window | HTMLElement = embedded ? window : section;
      targetEl.addEventListener("wheel", onWheel as EventListener, {
        passive: false,
        capture: true,
      });
      targetEl.addEventListener("touchstart", onTouchStart as EventListener, {
        passive: true,
      });
      targetEl.addEventListener("touchmove", onTouchMove as EventListener, {
        passive: false,
        capture: true,
      });
      if (embedded) {
        window.addEventListener("scroll", onScroll, { passive: true });
      }
      wideQuery.addEventListener("change", paint);
      paint();

      return () => {
        observer.disconnect();
        targetEl.removeEventListener("wheel", onWheel as EventListener, {
          capture: true,
        });
        targetEl.removeEventListener(
          "touchstart",
          onTouchStart as EventListener,
        );
        targetEl.removeEventListener(
          "touchmove",
          onTouchMove as EventListener,
          {
            capture: true,
          },
        );
        if (embedded) {
          window.removeEventListener("scroll", onScroll);
        }
        wideQuery.removeEventListener("change", paint);
      };
    },
    { scope: gallery, dependencies: [embedded] },
  );

  return (
    <section
      ref={gallery}
      data-works-gallery
      data-lenis-prevent={embedded ? undefined : true}
      className={`group/gallery overflow-x-clip overscroll-y-none px-3 motion-safe:h-dvh motion-safe:overflow-hidden lg:px-[2vw] ${
        embedded
          ? "sticky bottom-0 z-0 bg-[#F9F8F8] text-white"
          : "text-text-black min-h-dvh touch-none bg-[#F9F8F8]"
      }`}
    >
      {!embedded && (
        <header className="compact-nav:pt-3 sticky top-0 z-10 grid grid-cols-[1fr_auto_1fr] items-center gap-3 bg-[#F9F8F8] pt-20 pb-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm hover:underline"
          >
            Home
          </Link>
          <h1 className="font-advercase text-3xl sm:text-4xl">Works</h1>
          <nav
            aria-label="Works views"
            className="flex justify-end gap-3 sm:gap-5"
          >
            <Link
              href="/timeline"
              className="inline-flex min-h-11 items-center text-sm hover:underline"
            >
              Timeline
            </Link>
          </nav>
        </header>
      )}

      {laps.map((lap) => (
        <ul
          key={lap}
          ref={lap === 1 ? primaryLap : undefined}
          aria-hidden={lap !== 1 || undefined}
          className="grid grid-cols-2 gap-3 pb-3 lg:grid-cols-4 lg:gap-[1vw] lg:pb-[2vw]"
        >
          {lapWorks.map((work, index) => (
            <li
              key={index < works.length ? work.id : `repeat-${index}`}
              aria-hidden={index >= works.length || undefined}
              data-work-card={work.id}
              data-work-col={index % 4}
              className={`relative will-change-transform motion-safe:lg:nth-[4n+1]:top-[2vw] motion-safe:lg:nth-[4n+3]:top-[6vw] ${
                index >= mobileLapSize
                  ? "hidden motion-safe:lg:block"
                  : index >= works.length
                    ? "motion-reduce:hidden"
                    : ""
              }`}
            >
              <Link
                href={`/work/${work.id}`}
                data-icon-svg
                tabIndex={lap === 1 && index < works.length ? undefined : -1}
                className="focus-visible:outline-text-black flex flex-col gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <div className="relative isolate aspect-7/8 overflow-hidden rounded-xl bg-black/10">
                  <Image
                    src={work.mainImage}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 23vw, 48vw"
                    className="object-cover"
                  />
                  {work.recommendation && (
                    <div className="bg-primary absolute top-3 right-3 text-green-600 z-10 flex w-fit gap-2 rounded-full px-3 py-1">
                      <Crown size={13} />

                      <span className="text-xs font-medium text-green-600">
                        Featured
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1 pb-1 text-black">
                  <span className="font-advercase text-[11px] leading-tight font-medium opacity-75 lg:text-xs">
                    {work.category}
                  </span>
                  <span className="font-advercase line-clamp-2 text-sm leading-tight font-semibold lg:text-xl">
                    {work.name}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ))}
    </section>
  );
}
