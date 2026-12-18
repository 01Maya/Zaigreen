"use client";

import { useState } from "react";
import { services } from "@/lib/data";
import Button from "./ui/Button";
import Icon from "./ui/Icon";
import Label from "./ui/Label";
import Photo from "./ui/Photo";
import Reveal from "./ui/Reveal";
import Words from "./ui/Words";

export default function Services() {
  const [active, setActive] = useState(1);

  return (
    <section
      id="services"
      className="scroll-mt-[72px] bg-s px-p py-[clamp(60px,8vw,120px)] lt-520:py-12"
    >
      <div className="grid grid-cols-2 items-end gap-[30px] lt-860:grid-cols-1 [&>*]:min-w-0">
        <div>
          <Label>Services</Label>
          <Words text="From Planning to Planting: We've Got You Covered." className="max-w-[600px]" />
        </div>
        <Reveal className="ml-auto max-w-[300px] lt-860:ml-0 lt-860:max-w-none">
          <p className="mb-4 text-sm opacity-70">
            We believe that gardening is more than just planting seeds. It&apos;s about nurturing
            life.
          </p>
          <Button variant="dark" href="#projects">
            Explore All Services
          </Button>
        </Reveal>
      </div>

      <div className="mt-[70px] grid grid-cols-[1fr_1.15fr_1fr] items-start gap-[34px] lt-1100:gap-5 lt-860:grid-cols-2 lt-860:gap-4 lt-520:mt-8 lt-520:grid-cols-1 [&>*]:min-w-0">
        <Photo
          name="water"
          position="50% 50%"
          sizes="(max-width: 860px) 50vw, 30vw"
          className="mt-5 h-[380px] lt-860:order-2 lt-860:mt-0 lt-860:h-[260px] lt-520:h-60"
        />

        <div className="flex flex-col gap-2 lt-860:order-1 lt-860:col-span-2 lt-520:col-auto">
          {services.map((s, i) => {
            const on = i === active;
            return (
              <Reveal
                key={s.title}
                delay={i * 90}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`rounded-2xl px-[26px] py-[22px] transition-[background-color,color] duration-500 lt-860:mx-auto lt-860:w-full lt-860:max-w-[560px] ${
                  on ? "grid grid-cols-[40px_1fr] gap-3.5 bg-t text-left text-white" : "text-center"
                }`}
              >
                <span
                  className={`col-start-1 row-[1/3] h-[38px] w-[38px] place-items-center rounded-[10px] bg-m/[.18] text-m ${
                    on ? "grid" : "hidden"
                  }`}
                >
                  <Icon name="sprout" size={20} />
                </span>
                <h3 className={`text-2xl ${on ? "col-start-2" : ""}`}>{s.title}</h3>
                <p
                  className={`max-w-[330px] text-sm ${
                    on ? "col-start-2 m-0 opacity-75" : "mx-auto mt-2 opacity-[.65]"
                  }`}
                >
                  {s.text}
                </p>
              </Reveal>
            );
          })}
        </div>

        <Photo
          name="tools"
          position="50% 60%"
          sizes="(max-width: 860px) 50vw, 30vw"
          className="mt-[130px] h-[360px] lt-860:order-3 lt-860:mt-0 lt-860:h-[260px] lt-520:h-60"
        />
      </div>
    </section>
  );
}
