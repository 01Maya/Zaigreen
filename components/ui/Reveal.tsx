"use client";

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
} from "react";

/* ---- one shared IntersectionObserver (threshold .12, fires once) ---- */

const callbacks = new WeakMap<Element, () => void>();
let observer: IntersectionObserver | null = null;

function observe(el: Element, cb: () => void) {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // also reveal things that were scrolled past (e.g. jumped to via #anchor)
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
            callbacks.get(e.target)?.();
            callbacks.delete(e.target);
            observer?.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
  }
  callbacks.set(el, cb);
  observer.observe(el);
  return () => {
    callbacks.delete(el);
    observer?.unobserve(el);
  };
}

/** Returns a ref and a boolean that flips to true the first time the element scrolls into view. */
export function useInView<T extends HTMLElement>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observe(el, () => setInView(true));
  }, []);
  return [ref, inView];
}

/* ---- fade-up on scroll ---- */

type Props = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  /** animation delay in ms */
  delay?: number;
  children?: ReactNode;
};

export default function Reveal({
  as = "div",
  delay,
  className = "",
  style,
  children,
  ...rest
}: Props) {
  const [ref, inView] = useInView<HTMLElement>();
  const merged: CSSProperties | undefined = delay ? { ...style, animationDelay: `${delay}ms` } : style;
  return createElement(
    as,
    {
      ref,
      style: merged,
      className: `${inView ? "animate-up opacity-100 motion-reduce:animate-fade" : "opacity-0"} ${className}`,
      ...rest,
    },
    children,
  );
}
