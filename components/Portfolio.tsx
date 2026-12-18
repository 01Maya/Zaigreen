"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { alts, imgSrc, projects } from "@/lib/data";
import Button from "./ui/Button";
import Icon from "./ui/Icon";
import Label from "./ui/Label";
import Reveal from "./ui/Reveal";
import Words from "./ui/Words";

export default function Portfolio() {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startLeft: 0 });

  // release the drag even if the pointer ends outside the track
  useEffect(() => {
    const up = () => (drag.current.down = false);
    window.addEventListener("pointerup", up);
    return () => window.removeEventListener("pointerup", up);
  }, []);

  return (
    <section
      id="projects"
      className="scroll-mt-[72px] bg-s px-p py-[clamp(60px,8vw,120px)] lt-520:py-12"
    >
      <div className="mx-auto max-w-[520px] text-center">
        <Label center>Recent Projects</Label>
        <Words text="Our Green Masterpieces: Gardens That Inspire." />
        <Reveal as="p" className="mt-3.5 text-sm opacity-70">
          Gardens have transformed into a leading company, dedicated to providing exclusive solutions
          for gardening.
        </Reveal>
      </div>

      {/* draggable cards */}
      <div
        ref={track}
        onPointerDown={(e) => {
          drag.current = {
            down: true,
            startX: e.clientX,
            startLeft: track.current?.scrollLeft ?? 0,
          };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d.down && track.current) track.current.scrollLeft = d.startLeft - (e.clientX - d.startX);
        }}
        className="-mx-p flex cursor-grab gap-[22px] overflow-x-auto px-p pb-5 pt-14 [scrollbar-width:none] active:cursor-grabbing lt-520:gap-3.5 lt-520:pt-9 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((p, i) => (
          <Reveal
            as="article"
            key={p.no}
            delay={i * 110}
            className="group w-[min(560px,86vw)] flex-none rounded-3xl bg-t p-[26px] text-white transition-transform duration-[250ms] ease-out [transform-style:preserve-3d] lt-520:p-5"
          >
            <small className="text-xs opacity-60">[{p.no}]</small>
            <div className="mt-2.5 flex items-start gap-[18px]">
              <h3 className="flex-1 text-[clamp(20px,2vw,28px)] lt-860:text-xl">{p.title}</h3>
              <div className="relative h-[130px] w-[110px] flex-none overflow-hidden rounded-[14px] lt-520:h-[100px] lt-520:w-[84px]">
                <Image
                  src={imgSrc(p.img)}
                  alt={alts[p.img]}
                  fill
                  sizes="110px"
                  draggable={false}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.2]"
                />
              </div>
            </div>
            <span className="relative -mt-[34px] grid h-11 w-11 place-items-center rounded-full bg-m text-g">
              <Icon name="sprout" size={20} />
            </span>
            <p className="mt-9 max-w-[420px] text-sm opacity-[.65]">{p.text}</p>
            <div className="mt-[26px] grid grid-cols-3 gap-2 border-t border-white/[.12] pt-4 text-xs opacity-95 lt-520:grid-cols-2">
              <div>
                Location<b className="mt-[3px] block text-base">{p.location}</b>
              </div>
              <div>
                Time Duration<b className="mt-[3px] block text-base">{p.duration}</b>
              </div>
              <div>
                Square Meters<b className="mt-[3px] block text-base">{p.area}</b>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 text-center">
        <Button variant="dark" href="#projects" block>
          Explore All Projects
        </Button>
      </div>
    </section>
  );
}
