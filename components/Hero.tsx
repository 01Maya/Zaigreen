"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { alts, heroSteps, imgSrc, logos } from "@/lib/data";
import Button from "./ui/Button";
import CountUp from "./ui/CountUp";
import Icon from "./ui/Icon";
import Reveal from "./ui/Reveal";
import Words from "./ui/Words";

const marqueeItem =
  "mr-[clamp(44px,6vw,96px)] flex items-center gap-[7px] whitespace-nowrap font-dm text-xl font-bold leading-[normal] opacity-[.85] transition-transform duration-[400ms] hover:-translate-y-1 hover:scale-[1.08]";

export default function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);

  // slow zoom + lift of the hero photo while the page scrolls
  useEffect(() => {
    const el = imgRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () => {
      const y = window.scrollY;
      el.style.transform = `translateY(${-Math.min(y, 600) * 0.1}px) scale(${1 + Math.min(y / 3500, 0.12)})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // 4 copies of the logo row; the track slides by 50% so the loop is seamless
  const track = [...logos, ...logos, ...logos, ...logos];

  return (
    <>
      {/* heading */}
      <div
        id="top"
        className="grid scroll-mt-[72px] grid-cols-[1.5fr_1fr] items-start gap-[30px] px-p pt-[30px] lt-860:grid-cols-1 lt-520:pt-3.5 [&>*]:min-w-0"
      >
        <Words
          as="h1"
          text="Where Green Thumbs | Begin & Gardens Flourish."
          brClassName="lt-600:hidden"
          className="lt-600:text-[clamp(34px,10.5vw,44px)]"
        />
        <Reveal className="max-w-[300px] justify-self-end lt-860:justify-self-start">
          <p className="mb-[18px] pt-1.5 text-sm opacity-70">
            Imagine stepping into your perfect garden, full of vibrant flowers, thriving vegetables,
            and a sense of greenery with our expert advice.
          </p>
          <Button href="#about">Discover More</Button>
        </Reveal>
      </div>

      {/* 4 steps */}
      <div className="grid grid-cols-4 gap-4 px-p pb-9 pt-[50px] lt-860:grid-cols-2 lt-860:gap-y-7 lt-520:pt-[34px]">
        {heroSteps.map((s) => (
          <Reveal
            key={s.label}
            className="flex flex-col items-center gap-3 text-center text-sm font-semibold lt-360:text-xs"
          >
            <Icon name={s.icon} size={28} strokeWidth={1.5} />
            {s.label}
          </Reveal>
        ))}
      </div>

      {/* photo + stat card */}
      <div className="relative isolate mx-p h-[clamp(340px,40vw,580px)] overflow-hidden rounded-[26px] lt-860:rounded-[20px] lt-520:h-[400px]">
        <div ref={imgRef} className="relative h-[115%] w-full will-change-transform">
          <Image
            src={imgSrc("mower")}
            alt={alts.mower}
            fill
            priority
            sizes="(min-width: 1360px) 1248px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute bottom-[18px] left-[18px] w-[min(300px,70%)] rounded-2xl bg-white/[.92] p-2.5 backdrop-blur-[8px] transition-transform duration-500 hover:-translate-y-1.5 lt-520:bottom-3.5 lt-520:left-3.5 lt-520:right-3.5 lt-520:w-auto lt-520:p-2">
          <div className="flex gap-2.5 lt-520:items-center">
            <Image
              src={imgSrc("p1")}
              alt={alts.p1}
              width={192}
              height={144}
              sizes="96px"
              className="h-[72px] w-24 rounded-[10px] object-cover lt-520:h-16 lt-520:w-16"
            />
            <p className="text-xs leading-[1.4] opacity-70">
              Over 100 hours of hands-on fieldwork behind every garden we plan.
            </p>
          </div>
          <strong className="mt-2 block font-dm text-[52px] font-medium leading-[normal] tracking-[-.04em] lt-520:mt-1 lt-520:text-[38px]">
            <CountUp to={80} suffix="K+" />
            <small className="ml-1 text-md font-semibold">Gardens</small>
          </strong>
        </div>
      </div>

      {/* commitment + logo marquee */}
      <div className="px-p pt-[90px] text-center lt-520:pt-12">
        <Reveal
          as="p"
          className="mx-auto mb-8 max-w-[340px] text-base font-semibold"
        >
          Our Commitment to Collaboration for a Greener Tomorrow with gardening.
        </Reveal>
        <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] motion-reduce:overflow-x-auto">
          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] lt-520:[animation-duration:22s] motion-reduce:animate-none">
            {track.map((l, i) => (
              <span key={i} className={marqueeItem} aria-hidden={i >= logos.length ? true : undefined}>
                <Icon name={l.icon} size={22} />
                {l.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
