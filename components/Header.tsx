"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/data";
import Button from "./ui/Button";
import Icon from "./ui/Icon";

// Stagger for the mobile links (Home, About, Services, Projects, Team, Reviews, Blog)
const delays = [0, 100, 150, 200, 250, 300, 0];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("top");
  const [open, setOpen] = useState(false);

  // sticky background + scroll-spy
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current: string = nav[0].id;
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 160) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // mobile menu: lock scroll, Esc to close, close when widening past the breakpoint
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 1000 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const barState = open
    ? "bg-transparent text-white"
    : scrolled
      ? "bg-[rgba(250,250,247,.88)] shadow-[0_1px_0_rgba(0,61,54,.08)] backdrop-blur-[14px]"
      : "";

  return (
    <>
      <header
        className={`sticky top-0 z-[60] transition-[background-color,box-shadow] duration-[400ms] ${barState}`}
      >
        <nav
          aria-label="Main"
          className="grid grid-cols-[1fr_auto_1fr] items-center px-p py-3 text-sm font-semibold lt-1000:flex lt-1000:justify-between"
        >
          <a
            href="#top"
            className="flex items-center gap-[7px] justify-self-start font-dm text-xl font-bold leading-[normal] tracking-[-.03em]"
          >
            <span
              className={`grid h-[30px] w-[30px] place-items-center rounded-[10px_10px_10px_2px] text-xs ${
                open ? "bg-m text-g" : "bg-g text-m"
              }`}
            >
              <Icon name="leaf" size={17} />
            </span>
            Zaigreen
          </a>

          <ul className="flex list-none gap-0.5 lt-1000:hidden">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className={`inline-flex items-center gap-1 rounded-full px-[13px] py-[9px] font-medium transition-colors duration-300 hover:bg-s ${
                    active === id ? "bg-s" : ""
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5 justify-self-end">
            <div className="lt-1000:hidden">
              <Button variant="dark" href="#cta">
                Get a Quote
              </Button>
            </div>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className={`hidden h-[46px] w-[46px] place-items-center rounded-full lt-1000:grid ${
                open ? "bg-m text-g" : "bg-t text-white"
              }`}
            >
              <Icon name={open ? "x" : "menu"} />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        data-dark
        className="fixed inset-0 z-[55] flex flex-col gap-1 overflow-auto bg-g px-p pb-10 pt-[110px] text-white"
        style={{
          clipPath: open
            ? "circle(150% at calc(100% - 40px) 36px)"
            : "circle(0 at calc(100% - 40px) 36px)",
          visibility: open ? "visible" : "hidden",
          transition: open
            ? "clip-path .7s cubic-bezier(.22,1,.36,1)"
            : "clip-path .7s cubic-bezier(.22,1,.36,1), visibility 0s .7s",
        }}
      >
        {nav.map(({ id, label }, i) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
            style={{ transitionDelay: `${delays[i]}ms` }}
            className={`border-b border-white/[.12] py-2.5 font-dm text-[clamp(30px,8vw,44px)] font-medium leading-[normal] tracking-[-.03em] transition-all duration-[600ms] ${
              open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
          >
            {label}
          </a>
        ))}
        <Button href="#cta" block className="mt-6 self-start" onClick={() => setOpen(false)}>
          Get a Quote
        </Button>
      </div>
    </>
  );
}
