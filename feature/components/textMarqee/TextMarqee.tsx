"use client";

import React, { useRef } from "react";
import Star from "@/public/icon/Star.svg";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";
import { ScrollTrigger } from "gsap/all";
import { cn } from "@/lib/utils";

const list = [
  "Software Engineer",
  "Creative Frontend Developer",
  "Product Builder",
  "Ux & ui Desginer",
];

interface TextMarqeeProps {
  children?: React.ReactNode;
  className?: string;
  reverse?: boolean;
  fadeToWhite?: boolean;
  enterFrom?: "left" | "right";
  repeat?: number;
  speed?: number;
}

const TextMarqee = ({
  children,
  className,
  reverse = false,
  fadeToWhite = false,
  enterFrom,
  repeat = 4,
  speed = 40,
}: TextMarqeeProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const movieContentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const trigger = enterFrom
        ? containerRef.current?.parentElement
        : containerRef.current;
      const media = gsap.matchMedia();
      if (enterFrom) {
        media.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.fromTo(containerRef.current, {
            xPercent: enterFrom === "left" ? -110 : 110,
          }, {
            xPercent: 0,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger,
              start: "top bottom",
              end: "bottom center",
              scrub: 0.8,
            },
          });
        });
      }

      if (fadeToWhite) {
        gsap.fromTo(containerRef.current, { backgroundColor: "#b8fb00" }, {
          backgroundColor: "#111111",
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top bottom",
            end: "bottom center",
            scrub: true,
          },
        });
      }

      gsap.set(movieContentRef.current, { xPercent: -50 });

      const tween = gsap.to(movieContentRef.current, {
        xPercent: 0,
        duration: speed,
        ease: "none",
        repeat: -1,
      });

      ScrollTrigger.create({
        trigger,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity() / 300);
          const baseDirection = reverse ? -1 : 1;
          const newScale = baseDirection + (reverse ? -velocity : velocity);

          gsap.to(tween, {
            timeScale: newScale,
            duration: 0.1,
            ease: "power2.out",
            overwrite: true,
          });
        },

        onToggle: (self) => {
          if (!self.isActive) {
            gsap.to(tween, { timeScale: reverse ? -1 : 1, duration: 1 });
          }
        },
      });

      if (reverse) tween.timeScale(-1);
      return () => media.revert();
    },
    { scope: containerRef },
  );

  const defaultContent = (
    <>
      {list.map((item, i) => (
        <div key={i} className="flex items-center gap-4 pr-4">
          <span className={cn("text-xl font-bold uppercase", fadeToWhite ? "text-white" : "text-[#3AA700]")}>
            {item}
          </span>
          <div className="flex size-5 items-center justify-center">
            <Star className={fadeToWhite ? "text-white" : "text-[#3AA700]"} />
          </div>
        </div>
      ))}
    </>
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative z-50 h-12 w-full overflow-hidden py-2",
        !children && "bg-primary",
        className,
      )}
    >
      <div ref={movieContentRef} className="flex w-max items-center">
        {Array.from({ length: repeat }).map((_, i) => (
          <div key={i} className="flex items-center">
            {children || defaultContent}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TextMarqee;
