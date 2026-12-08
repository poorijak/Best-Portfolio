"use client";

import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import gsap from "@/lib/gsap";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const dot = dotRef.current;
    const follower = followerRef.current;
    const icon = iconRef.current;
    if (!dot || !follower || !icon) return;

    gsap.set(dot, { xPercent: -50, yPercent: -50 });
    const moveDotX = gsap.quickTo(dot, "x", { duration: 0.3, ease: "power3" });
    const moveDotY = gsap.quickTo(dot, "y", { duration: 0.3, ease: "power3" });

    const media = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const position = { x: 0, y: 0 };
    const distortion = { amount: 0 };
    const pointer = { x: 0, y: 0 };
    const setTransform = gsap.quickSetter(follower, "css");
    const rotateIcon = gsap.quickSetter(icon, "rotation", "deg");
    let hasPointer = false;
    let active = false;

    function render() {
      const dx = pointer.x - position.x;
      const dy = pointer.y - position.y;
      const stretch =
        Math.min(Math.hypot(dx, dy) * 0.001, 0.15) * distortion.amount;
      const rotation = stretch ? (Math.atan2(dy, dx) * 180) / Math.PI : 0;
      setTransform({
        x: position.x,
        y: position.y,
        rotation,
        scaleX: 1 + stretch,
        scaleY: 1 - stretch,
      });
      rotateIcon(-rotation);
    }

    function updateHover() {
      const target =
        hasPointer && media.matches
          ? document.elementFromPoint(pointer.x, pointer.y)
          : null;
      const overWork = Boolean(target?.closest("[data-icon-svg]"));
      if (overWork === active) return;

      active = overWork;
      follower?.toggleAttribute("data-active", active);
      dot?.toggleAttribute("data-active", active);
      gsap.to(distortion, {
        amount: active ? 1.8 : 0,
        duration: 0.5,
        ease: "power1.out",
        overwrite: true,
        onUpdate: render,
      });
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;

      pointer.x = event.clientX;
      pointer.y = event.clientY;
      moveDotX(pointer.x);
      moveDotY(pointer.y);

      if (!hasPointer) {
        hasPointer = true;
        position.x = pointer.x;
        position.y = pointer.y;
        render();
      }
      updateHover();

      if (media.matches) {
        gsap.to(position, {
          x: pointer.x,
          y: pointer.y,
          duration: 0.5,
          ease: "expo.out",
          overwrite: true,
          onUpdate: render,
        });
      }
    }

    function reset() {
      hasPointer = false;
      updateHover();
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) reset();
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", updateHover, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("scroll", updateHover, { passive: true });
    window.addEventListener("blur", reset);
    media.addEventListener("change", reset);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", updateHover);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("scroll", updateHover);
      window.removeEventListener("blur", reset);
      media.removeEventListener("change", reset);
      gsap.killTweensOf([position, distortion]);
    };
  });

  return (
    <>
      <div
        ref={dotRef}
        id="cursor"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-999 hidden size-5 rounded-full bg-white mix-blend-difference transition-opacity delay-200 duration-150 ease-[ease] data-active:opacity-0 data-active:delay-0 md:block"
      />
      <div
        ref={followerRef}
        aria-hidden="true"
        data-work-cursor
        className="group pointer-events-none fixed top-0 left-0 z-999 motion-reduce:hidden"
      >
        <div
          data-work-cursor-disc
          className="bg-primary absolute -top-[40.5px] -left-[40.5px] size-[81px] rounded-full opacity-0 [transform:scale(0.133333)] [transition:transform_250ms_ease-in-out,opacity_100ms_ease_200ms] group-data-active:opacity-100 group-data-active:delay-0 group-data-active:[transform:scale(1)]"
        />
        <div
          ref={iconRef}
          className="absolute -top-4.5 -left-4.5 grid size-9 place-items-center text-[#171b0d]"
        >
          <ArrowUpRight
            data-work-cursor-arrow
            className="opacity-0 [transform:scale(0)_rotate(10deg)] [transition:transform_300ms_ease,opacity_400ms_ease] group-data-active:opacity-100 group-data-active:[transform:scale(1)]"
            size={25}
            strokeWidth={1.8}
          />
        </div>
      </div>
    </>
  );
}
