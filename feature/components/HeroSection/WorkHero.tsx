"use client";

import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/all";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { TransitionLink } from "@/feature/components/loading/PageTransition";
import gsap from "@/lib/gsap";

const cards = [
  {
    placement:
      "top-[27.7%] left-[11.06%] w-[20.5%] aspect-[198/251] md:top-[28.6%] md:left-[15.02%] md:w-[13.75%]",
    x: 251,
    y: 110,
    angle: -25,
    start: 0.868,
    duration: 1.42,
    speed: 6.55,
  },
  {
    placement:
      "top-[66%] left-[6.44%] w-[18.5%] aspect-[188/128] md:top-[78.5%] md:left-[27.89%] md:w-[13.05%]",
    x: 200,
    y: -100,
    angle: -19,
    start: 1.07,
    duration: 1.32,
    speed: 7.1,
  },
  {
    placement:
      "top-[66%] left-[92.9%] w-[18.5%] aspect-[142/101] md:top-[77.6%] md:left-[70.9%] md:w-[9.86%]",
    x: -200,
    y: -100,
    angle: 12,
    start: 1.17,
    duration: 1.4,
    speed: 6.6,
  },
  {
    placement:
      "top-[27.5%] left-[89.71%] w-[19.5%] aspect-[180/205] md:top-[29.7%] md:left-[84.32%] md:w-[12.5%]",
    x: -200,
    y: 200,
    angle: 32,
    start: 1.07,
    duration: 1.22,
    speed: 7.7,
  },
  {
    placement:
      "z-20 top-[90%] left-1/4 w-[min(19%,90px)] aspect-[180/190] md:top-[62%] md:left-[7.1%] md:w-[12.5%]",
    x: 200,
    y: -120,
    angle: -18,
    start: 0.98,
    duration: 1.35,
    speed: 6.8,
  },
  {
    placement:
      "z-20 top-[90%] left-3/4 w-[min(19%,90px)] aspect-[180/190] md:top-[64%] md:left-[88.5%] md:w-[12.5%]",
    x: -200,
    y: -120,
    angle: 20,
    start: 1.12,
    duration: 1.32,
    speed: 7.0,
  },
];

const subtitle = "Building products for the web";

// The reference follows a critically damped spring without overshoot.
function spring(duration: number, speed: number) {
  const curve = (time: number) => 1 - (1 + time) * Math.exp(-time);
  const end = duration * speed;
  return (progress: number) => curve(progress * end) / curve(end);
}

export default function WorkHero({ images }: { images: string[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;

      const media = gsap.matchMedia();
      media.add(
        {
          desktop: "(min-width: 768px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        ({ conditions }) => {
          if (!conditions?.motion) return;

          const artwork =
            section.querySelectorAll<HTMLElement>("[data-hero-card]");
          const dragTargets =
            section.querySelectorAll<HTMLElement>("[data-hero-drag]");
          const draggables = Array.from(
            dragTargets,
            (target, index) =>
              Draggable.create(target, {
                type: "x,y",
                onPress() {
                  gsap.killTweensOf(target);
                },
                onDragStart() {
                  gsap.to(target, {
                    rotation: -cards[index].angle * 0.3,
                    scale: 0.9,
                    duration: 0.24,
                  });
                },
                onRelease() {
                  gsap.to(target, {
                    x: 0,
                    y: 0,
                    duration: 0.4,
                    ease: "power2.out",
                    overwrite: "auto",
                  });
                  gsap.to(target, {
                    rotation: 0,
                    scale: 1,
                    delay: 0.78,
                    duration: 0.85,
                    ease: spring(0.85, 6.6),
                    overwrite: "auto",
                  });
                },
              })[0],
          );

          const widthScale = Math.min(section.clientWidth, 1440) / 1440;
          const scrollCards =
            section.querySelectorAll<HTMLElement>("[data-hero-scroll]");
          scrollCards.forEach((scrollCard, index) => {
            const { x, y, angle } = cards[index];
            gsap.to(scrollCard, {
              x: -x * widthScale * 2.1,
              y: -y * widthScale * 2.1,
              rotation: angle * 0.35,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
          });

          let observer: MutationObserver | undefined;
          if (conditions.desktop) {
            const intro = gsap.timeline({ paused: true });

            intro
              .from(
                "[data-hero-name]",
                { opacity: 0, duration: 0.6, ease: "power2.out" },
                0.05,
              )
              .from(
                "[data-hero-word]",
                {
                  y: 10,
                  opacity: 0,
                  duration: 0.82,
                  stagger: 0.16,
                  ease: spring(0.82, 11.55),
                },
                0.45,
              )
              .from(
                "[data-hero-letter]",
                {
                  y: -10,
                  opacity: 0,
                  duration: 1.25,
                  stagger: 0.012,
                  ease: spring(1.25, 7.7),
                },
                1.05,
              )
              .from(
                "[data-hero-cta]",
                {
                  y: -20,
                  scale: 0.9,
                  opacity: 0,
                  duration: 1.44,
                  ease: spring(1.44, 6.6),
                },
                1.27,
              );

            artwork.forEach((card, index) => {
              const { x, y, angle, start, duration, speed } = cards[index];
              intro.fromTo(
                card,
                {
                  x: x * widthScale,
                  y: y * widthScale,
                  scale: 0.5,
                  rotation: 25,
                  opacity: 0,
                },
                {
                  x: 0,
                  y: 0,
                  scale: 1,
                  rotation: angle,
                  opacity: 1,
                  duration,
                  ease: spring(duration, speed),
                },
                start,
              );
            });

            const transition = document.querySelector<HTMLElement>(
              "[data-page-transition]",
            );
            const page = section.closest("main");
            const play = () => {
              if (
                page?.querySelector("[data-home-preloader]") ||
                (transition &&
                  getComputedStyle(transition).visibility === "visible")
              )
                return;

              observer?.disconnect();
              intro.play();
            };
            observer = new MutationObserver(play);
            if (page) observer.observe(page, { childList: true });
            if (transition)
              observer.observe(transition, {
                attributes: true,
                attributeFilter: ["style"],
              });
            play();
          }

          return () => {
            observer?.disconnect();
            gsap.killTweensOf(dragTargets);
            draggables.forEach((draggable) => draggable.kill());
          };
        },
        section,
      );

      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="hero"
      ref={root}
      aria-labelledby="work-hero-title"
      className="bg-dot-grid relative isolate h-[clamp(620px,85svh,840px)] overflow-hidden md:h-screen"
    >
      <div className="relative mx-auto size-full max-w-[1440px]">
        <div className="text-text-black absolute inset-x-0 top-[33.7%] z-10 flex flex-col items-center px-4 text-center md:top-[30.8%]">
          <p data-hero-name className="text-sm font-medium md:text-base">
            Poorijak Rusamee
          </p>
          <h1
            id="work-hero-title"
            className="font-advercase mt-7 text-[clamp(2.5rem,11vw,3.25rem)] leading-[0.96] tracking-[-0.045em] md:mt-12 md:text-[clamp(4.5rem,7vw,6rem)]"
          >
            <span className="block" data-hero-word>
              Software
            </span>
            <div className="animate-item relative mx-auto my-4 aspect-square size-17 md:size-25">
              <Image
                src="/me/me.webp"
                fill
                alt="me"
                className="rounded-2xl border-3 border-white object-cover shadow-[0_0_7px_rgba(0,0,0,0.2)]"
              />
            </div>
            <span className="block" data-hero-word>
              Engineer
            </span>
          </h1>
          <p
            aria-label={subtitle}
            className="mt-4 text-sm md:mt-5 md:text-base"
          >
            <span aria-hidden="true">
              {Array.from(subtitle, (letter, index) => (
                <span
                  className="inline-block whitespace-pre"
                  data-hero-letter
                  key={index}
                >
                  {letter}
                </span>
              ))}
            </span>
          </p>
        </div>

        {images.slice(0, cards.length).map((src, index) => {
          const { angle, placement } = cards[index];
          return (
            <div key={src} className={`absolute -translate-1/2 ${placement}`}>
              <div data-hero-scroll={index} className="size-full">
                <div
                  data-hero-card={index}
                  className="size-full"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  <div
                    data-hero-drag
                    data-icon-svg
                    className="bg-background relative size-full overflow-hidden rounded-xl border border-black/10 shadow-sm select-none motion-safe:cursor-grab motion-safe:active:cursor-grabbing"
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      loading="eager"
                      draggable={false}
                      sizes="(max-width: 767px) 21vw, (max-width: 1440px) 14vw, 202px"
                      className="pointer-events-none object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
