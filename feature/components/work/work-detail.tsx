"use client";

import { useRef } from "react";
import Image from "next/image";
import { TransitionLink as Link } from "@/feature/components/loading/PageTransition";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import type { Work } from "./data/works";

export default function WorkDetail({
  work,
  previous,
  next,
}: {
  work: Work;
  previous: Work;
  next: Work;
}) {
  const root = useRef<HTMLElement>(null);
  const [width, height] = work.mainImageSize;
  const images = [
    { src: work.mainImage, width, height },
    ...(work.otherImage ?? []),
  ];

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to("[data-work-image]", {
          yPercent: -3,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-work-hero]",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        root.current
          ?.querySelectorAll("[data-work-gallery-frame]")
          .forEach((frame) => {
            const image = frame.querySelector("img");
            // Keep the frame covered as its image moves up by 3%.
            gsap.set(image, { scale: 1.03, transformOrigin: "center top" });
            gsap.to(image, {
              yPercent: -3,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          });
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <main ref={root} className="min-h-screen bg-[#F9F8F8] text-black">
      <section
        data-work-hero
        className="relative isolate flex h-svh min-h-[480px] items-center justify-center px-6 pt-20 pb-6 md:px-8"
      >
        <div className="absolute inset-2 -z-10 overflow-hidden rounded-xl">
          <div data-work-image className="absolute inset-x-0 top-0 h-[120%]">
            <Image
              src={work.mainImage}
              alt={work.alt}
              fill
              priority
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <Link
          href="/"
          className="compact-nav:top-8 absolute top-20 left-8 text-sm text-white/80 transition-colors hover:text-white focus-visible:outline-2"
        >
          ← Back to projects
        </Link>
        <h1 className="font-advercase max-w-[800px] text-center text-[clamp(40px,5.56vw,80px)] leading-[1.1] font-semibold tracking-tight text-white">
          {work.name}
        </h1>
      </section>
      <section className="mx-auto grid max-w-[1664px] gap-[60px] px-6 py-20 min-[810px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] min-[810px]:px-8">
        <div className="flex h-fit flex-col gap-[60px] min-[810px]:sticky min-[810px]:top-20 min-[810px]:min-h-[calc(100svh-10rem)] min-[810px]:gap-[120px] min-[810px]:pt-[34px]">
          <div className="flex flex-col gap-4 min-[810px]:flex-1">
            <Link
              href="/"
              className="self-start text-black/60 transition-colors hover:text-black"
            >
              ← BACK TO PROJECTS
            </Link>
            <div className="border-t border-black/15 pt-4">
              <h2 className="text-xl font-bold">{work.name}</h2>
              <span className="bg-primary mt-4 inline-block rounded-full px-4 py-1 text-xs font-bold text-black">
                {work.category}
              </span>
              {work.description && (
                <p className="pt-5 leading-relaxed whitespace-pre-line text-black/80">
                  {work.description
                    .split(/<b>([^<>]+)<\/b>/g)
                    .map((part, index) =>
                      index % 2 === 0 ? part : <b key={index}>{part}</b>,
                    )}
                </p>
              )}
            </div>
            {work.link && (
              <Link
                href={work.link}
                data-icon-svg
                target="_blank"
                className="bg-primary font-advercase mt-auto w-full rounded-xl py-2 text-center"
              >
                View Site
              </Link>
            )}
          </div>
          <nav
            aria-label="Project navigation"
            className="flex justify-between gap-4 border-t border-black/15 pt-6 text-sm"
          >
            <Link
              href={`/work/${previous.id}`}
              data-icon-svg
              className="flex items-center gap-3 hover:text-black/60"
            >
              <Image
                src={previous.mainImage}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 rounded object-cover"
              />
              ← PREVIOUS
            </Link>
            <Link
              href={`/work/${next.id}`}
              data-icon-svg
              className="flex items-center gap-3 hover:text-black/60"
            >
              NEXT →
              <Image
                src={next.mainImage}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 rounded object-cover"
              />
            </Link>
          </nav>
        </div>
        <div className="flex flex-col gap-4">
          {images.map(({ src, width, height }, index) => (
            <div
              key={`${src}-${index}`}
              data-work-gallery-frame
              className="overflow-hidden rounded-[6px]"
            >
              <Image
                src={src}
                alt={index === 0 ? work.alt : `${work.name} — ${index + 1}`}
                width={width}
                height={height}
                sizes="(min-width: 1664px) 856px, (min-width: 810px) calc((100vw - 124px) / 1.8), calc(100vw - 48px)"
                className="block h-auto w-full"
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
