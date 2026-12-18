"use client";

import Image from "next/image";
import { useRef } from "react";
import { alts, imgSrc } from "@/lib/data";
import Button from "./ui/Button";
import Label from "./ui/Label";
import { useParallax } from "./ui/Photo";
import StatCard from "./ui/StatCard";
import Words from "./ui/Words";

export default function Cta() {
  const host = useRef<HTMLElement>(null);
  useParallax(host);

  return (
    <section
      id="cta"
      ref={host}
      data-dark
      className="relative isolate grid min-h-[560px] scroll-mt-[72px] grid-cols-[1.3fr_1fr] items-center gap-[30px] overflow-hidden px-p py-[70px] text-white before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(90deg,rgba(0,61,54,.92),rgba(0,61,54,.55)_55%,rgba(0,61,54,.2))] before:content-[''] lt-860:min-h-0 lt-860:grid-cols-1 lt-520:py-14 [&>*]:min-w-0"
    >
      {/* parallax background */}
      <div className="absolute left-0 top-0 -z-20 h-[120%] w-full [translate:0_var(--y,0px)]">
        <Image
          src={imgSrc("aerial")}
          alt={alts.aerial}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div>
        <Label onDark>Get Started Now</Label>
        <Words
          text="Bring Your Green Dreams To Life—Contact Us Now."
          className="mb-[60px] max-w-[520px] lt-520:mb-7"
        />
        <p className="mb-[18px] max-w-[330px] text-sm opacity-80">
          Your perfect garden awaits—join our growing community of passionate gardeners and watch
          everything you&apos;ve planted succeed.
        </p>
        <Button href="#cta" block>
          Get A Quote Now
        </Button>
      </div>

      <StatCard img="glass" variant="glass" />
    </section>
  );
}
