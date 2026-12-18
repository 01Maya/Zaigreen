import Image from "next/image";
import { alts, imgSrc, type ImgName } from "@/lib/data";
import CountUp from "./CountUp";
import Reveal from "./Reveal";

type Props = {
  img: ImgName;
  /** mint: solid mint card (About) · glass: translucent white card over a photo (CTA) */
  variant?: "mint" | "glass";
};

/** "Projects — 440+" card. On phones it flips to a horizontal layout. */
export default function StatCard({ img, variant = "mint" }: Props) {
  const v =
    variant === "mint"
      ? "w-[170px] bg-m"
      : "ml-auto w-[200px] bg-white/[.92] lt-860:ml-0";
  return (
    <Reveal
      className={`rounded-[14px] p-2 text-g transition-transform duration-[250ms] ease-out hover:-translate-y-1 lt-520:grid lt-520:w-full lt-520:grid-cols-[112px_1fr] lt-520:items-center lt-520:gap-x-3.5 lt-520:p-2.5 ${v}`}
    >
      <em className="block px-0.5 pb-1.5 text-xs font-semibold not-italic leading-[normal] lt-520:col-[1/3]">
        Projects
      </em>
      <Image
        src={imgSrc(img)}
        alt={alts[img]}
        width={340}
        height={184}
        sizes="170px"
        className="h-[92px] w-full rounded-[10px] object-cover lt-520:row-[2/4] lt-520:h-28 lt-520:w-28"
      />
      <strong className="block px-0.5 pt-2 font-dm text-[38px] font-medium leading-[1.1] tracking-[-.04em] lt-520:col-start-2 lt-520:self-end lt-520:pt-0">
        <CountUp to={440} suffix="+" />
      </strong>
      <small className="block px-0.5 pb-1 text-xs leading-[1.35] opacity-70 lt-520:col-start-2 lt-520:self-start">
        Completed garden projects
      </small>
    </Reveal>
  );
}
