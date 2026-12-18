"use client";

import { useInView } from "./Reveal";

type Props = {
  /** Words separated by spaces. A lone "|" token inserts a line break. */
  text: string;
  as?: "h1" | "h2";
  className?: string;
  /** Classes for the <br> a "|" produces (e.g. hide it on phones) */
  brClassName?: string;
  /** ms between words */
  stagger?: number;
};

/** Masked word-by-word heading reveal. */
export default function Words({
  text,
  as: Tag = "h2",
  className = "",
  brClassName = "",
  stagger = 55,
}: Props) {
  const [ref, inView] = useInView<HTMLHeadingElement>();
  return (
    <Tag ref={ref} aria-label={text.replace(" | ", " ")} className={className}>
      {text.split(" ").map((word, i) =>
        word === "|" ? (
          <br key={i} aria-hidden="true" className={brClassName} />
        ) : (
          <span
            key={i}
            aria-hidden="true"
            className="-mb-[.14em] inline-block overflow-hidden pb-[.14em] align-bottom"
          >
            <i
              style={{ transitionDelay: `${i * stagger}ms` }}
              className={`inline-block not-italic transition-transform duration-[850ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:duration-[10ms] ${
                inView ? "translate-y-0 rotate-0" : "translate-y-[112%] rotate-[5deg]"
              }`}
            >
              {word}&nbsp;
            </i>
          </span>
        ),
      )}
    </Tag>
  );
}
