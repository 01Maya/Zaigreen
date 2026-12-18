import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  children: ReactNode;
  /** Centre inside a centred header block */
  center?: boolean;
  /** Variant used on the dark photo CTA */
  onDark?: boolean;
};

/** Small leaf-bulleted section label ("About Us", "Services", …). */
export default function Label({ children, center, onDark }: Props) {
  return (
    <Reveal
      as="p"
      className={`mb-[18px] flex items-center gap-1.5 font-semibold before:h-[9px] before:w-[9px] before:rounded-[50%_0_50%_0] before:border-[1.5px] before:border-current before:content-[''] ${
        center ? "justify-center" : ""
      } ${onDark ? "mb-[18px] max-w-[330px] text-sm text-white opacity-80" : "text-xs opacity-75"}`}
    >
      {children}
    </Reveal>
  );
}
