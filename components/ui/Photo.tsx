"use client";

import Image from "next/image";
import { useEffect, type CSSProperties, type ReactNode, type RefObject } from "react";
import { alts, imgSrc, type ImgName } from "@/lib/data";
import { useInView } from "./Reveal";

/* ---- one shared, rAF-throttled scroll listener for all parallax hosts ---- */

const subs = new Set<() => void>();
let ticking = false;

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    subs.forEach((fn) => fn());
  });
}

/**
 * Writes a --y custom property (px) on `host` based on its position in the viewport.
 * Children use `translate: 0 var(--y)` to get the parallax drift.
 */
export function useParallax(host: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = host.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () => {
      const h = window.innerHeight;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > h) return;
      el.style.setProperty("--y", `${((r.top + r.height / 2 - h / 2) / h) * -36}px`);
    };
    if (subs.size === 0) window.addEventListener("scroll", onScroll, { passive: true });
    subs.add(update);
    update();
    return () => {
      subs.delete(update);
      if (subs.size === 0) window.removeEventListener("scroll", onScroll);
    };
  }, [host]);
}

type Props = {
  name: ImgName;
  /** CSS object-position */
  position?: string;
  sizes?: string;
  priority?: boolean;
  /** Fill the (positioned) parent instead of sizing itself */
  fill?: boolean;
  /** Hover zoom factor (resting scale is 1.15) */
  zoom?: number;
  /** Delay of the wipe reveal, ms */
  delay?: number;
  className?: string;
  children?: ReactNode;
};

/**
 * Rounded photo: wipes up into view, drifts with scroll, zooms on hover.
 * Corner radius comes from the --r custom property (default 24px) so it can be
 * overridden per breakpoint, e.g. className="[--r:20px] lt-860:[--r:16px]".
 */
export default function Photo({
  name,
  position,
  sizes = "(max-width: 860px) 100vw, 50vw",
  priority,
  fill,
  zoom = 1.26,
  delay = 0,
  className = "",
  children,
}: Props) {
  const [ref, inView] = useInView<HTMLDivElement>();
  useParallax(ref);

  const style = {
    "--zh": zoom,
    clipPath: inView ? "inset(0 0 0 0 round var(--r,24px))" : "inset(100% 0 0 0 round var(--r,24px))",
    transitionDelay: delay ? `${delay}ms` : undefined,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      className={`isolate overflow-hidden rounded-[var(--r,24px)] hover:[--z:var(--zh,1.26)] ${
        fill ? "absolute inset-0" : "relative"
      } ${className}`}
    >
      <div
        style={style}
        className="absolute inset-0 transition-[clip-path] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:duration-[10ms]"
      >
        <Image
          src={imgSrc(name)}
          alt={alts[name]}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectPosition: position }}
          className="object-cover transition-[scale] duration-1000 ease-[cubic-bezier(.22,1,.36,1)] [scale:var(--z,1.15)] [translate:0_var(--y,0px)]"
        />
        {children}
      </div>
    </div>
  );
}
