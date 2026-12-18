"use client";

import { useEffect, useState } from "react";
import { useInView } from "./Reveal";

type Props = {
  to: number;
  suffix?: string;
  /** Zero-pad to this many digits */
  pad?: number;
  /** ms */
  duration?: number;
  className?: string;
};

/** Counts from 0 to `to` (ease-out cubic) the first time it scrolls into view. */
export default function CountUp({ to, suffix = "", pad = 0, duration = 1800, className }: Props) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [text, setText] = useState("0");
  const fmt = (v: number) => String(v).padStart(pad, "0") + suffix;

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(fmt(to));
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const r = Math.min((now - t0) / duration, 1);
      setText(fmt(Math.round(to * (1 - Math.pow(1 - r, 3)))));
      if (r < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, to, suffix, pad, duration]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{fmt(to)}</span>
    </span>
  );
}
