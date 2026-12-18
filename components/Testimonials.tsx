"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { alts, imgSrc, reviews } from "@/lib/data";
import Icon from "./ui/Icon";
import Label from "./ui/Label";
import Reveal from "./ui/Reveal";
import Words from "./ui/Words";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Testimonials() {
  const n = reviews.length;
  const [k, setK] = useState(1); // start on the 2nd card, like the design
  const [x, setX] = useState(0);
  const [ready, setReady] = useState(false); // no slide animation on first placement
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // centre the active card in the viewport
  const place = useCallback(() => {
    const vp = viewport.current;
    const card = track.current?.children[k] as HTMLElement | undefined;
    if (!vp || !card) return;
    setX(vp.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2));
  }, [k]);

  useIsoLayoutEffect(() => {
    place();
  }, [place]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    window.addEventListener("resize", place);
    window.addEventListener("load", place);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", place);
      window.removeEventListener("load", place);
    };
  }, [place]);

  const pad = (v: number) => "0" + v;

  return (
    <section id="reviews" className="scroll-mt-[72px] overflow-hidden px-p pb-[clamp(60px,8vw,120px)] lt-520:pb-12">
      <div className="grid grid-cols-2 items-end gap-[30px] lt-860:grid-cols-1 [&>*]:min-w-0">
        <div>
          <Label>Customers Review</Label>
          <Words text="From Happy Customers to Thriving Gardens." className="max-w-[520px]" />
        </div>
        <Reveal
          as="p"
          className="ml-auto max-w-[250px] text-sm opacity-[.65] lt-860:ml-0 lt-860:max-w-[420px]"
        >
          From blooming backyards to flourishing vegetable patches, we have been helping our
          customers achieve their garden dreams.
        </Reveal>
      </div>

      <div ref={viewport} className="-mx-p mt-14 overflow-hidden lt-520:mt-8">
        <div
          ref={track}
          style={{ transform: `translateX(${x}px)` }}
          className={`relative flex gap-[26px] py-1.5 ${
            ready ? "transition-transform duration-[800ms] ease-[cubic-bezier(.22,1,.36,1)]" : ""
          }`}
        >
          {reviews.map((r, i) => (
            <figure
              key={r.name}
              aria-hidden={i !== k ? true : undefined}
              className={`grid w-[min(820px,80vw)] flex-none grid-cols-[110px_1fr] gap-7 rounded-[22px] border border-g/10 bg-white p-[34px] transition-all duration-[800ms] ease-[cubic-bezier(.22,1,.36,1)] lt-860:p-[22px] lt-520:w-[min(820px,88vw)] lt-520:grid-cols-1 lt-520:gap-4 lt-520:p-5 ${
                i === k ? "opacity-100" : "scale-[.94] opacity-[.45]"
              }`}
            >
              <Image
                src={imgSrc(r.img)}
                alt={`Portrait of ${r.name}`}
                width={220}
                height={220}
                sizes="110px"
                style={{ objectPosition: "50% 22%" }}
                className="h-[110px] w-[110px] rounded-full object-cover lt-520:h-[60px] lt-520:w-[60px]"
              />
              <div>
                <div className="flex gap-[3px] text-g" role="img" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Icon key={s} name="star" filled size={16} />
                  ))}
                </div>
                <q className="mb-[22px] mt-3.5 block font-dm text-[clamp(17px,1.7vw,23px)] font-medium leading-[1.35] tracking-[-.02em] [quotes:none] lt-520:mb-4">
                  {r.quote}
                </q>
                <div className="flex items-end justify-between">
                  <div>
                    <b className="block text-base">{r.name}</b>
                    <span className="text-sm opacity-60">{r.role}</span>
                  </div>
                  <Icon name="quote" filled size={46} className="fill-m stroke-m" />
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-[30px] flex items-center gap-[18px] lt-520:mt-5 lt-520:gap-2.5">
        <button
          type="button"
          aria-label="Previous review"
          onClick={() => setK((k + n - 1) % n)}
          className="grid h-[46px] w-[46px] place-items-center rounded-full border border-g/20 transition-all duration-300 hover:scale-110 hover:bg-g hover:text-white"
        >
          <Icon name="arl" />
        </button>
        <div
          aria-live="polite"
          className="relative grid h-10 flex-1 place-items-center overflow-hidden rounded-full border border-g/10 bg-white text-xs font-bold"
        >
          <i
            style={{ width: `${((k + 1) / n) * 100}%` }}
            className="absolute inset-y-0 left-0 rounded-full bg-m transition-[width] duration-700"
          />
          <span className="relative">
            {pad(k + 1)} / {pad(n)}
          </span>
        </div>
        <button
          type="button"
          aria-label="Next review"
          onClick={() => setK((k + 1) % n)}
          className="grid h-[46px] w-[46px] place-items-center rounded-full border border-g/20 transition-all duration-300 hover:scale-110 hover:bg-g hover:text-white"
        >
          <Icon name="arr" />
        </button>
      </div>
    </section>
  );
}
