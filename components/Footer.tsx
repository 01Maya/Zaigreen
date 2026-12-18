import { contacts, footerLinks, socials } from "@/lib/data";
import Icon from "./ui/Icon";

export default function Footer() {
  return (
    <footer className="bg-g px-p pt-[70px] text-white lt-520:pt-12">
      <div className="grid grid-cols-[1.3fr_2fr] gap-[50px] lt-860:grid-cols-1 [&>*]:min-w-0">
        <div>
          <b className="text-xs">Newsletter</b>
          <div className="mt-3 flex max-w-[300px] rounded-full bg-white/10 py-[5px] pl-[18px] pr-[5px]">
            <input
              type="email"
              placeholder="Enter your email..."
              aria-label="Email address"
              className="min-w-0 flex-1 border-0 bg-transparent text-sm text-white outline-0 placeholder:text-white/50"
            />
            <button
              type="button"
              aria-label="Subscribe"
              className="grid h-[38px] w-[38px] place-items-center rounded-full bg-m text-g"
            >
              <Icon name="arr" />
            </button>
          </div>
          <small className="mt-2 block text-xs opacity-50">Seasonal planting tips, once a month.</small>
        </div>

        <div className="grid grid-cols-3 gap-6 text-sm text-white/60 lt-600:grid-cols-2">
          {footerLinks.map((col) => (
            <div key={col.title}>
              <b className="mb-3.5 block text-base text-white">{col.title}</b>
              {col.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="mb-[7px] block transition-all duration-300 hover:translate-x-[5px] hover:text-m"
                >
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[70px] grid grid-cols-3 gap-5 text-xs text-white/[.55] lt-860:grid-cols-2 lt-600:grid-cols-1 lt-520:mt-10">
        {contacts.map((c) => (
          <div key={c.label} className="grid grid-cols-[24px_1fr] gap-x-3">
            <Icon name={c.icon} className="row-[1/3] mt-1 text-m" />
            {c.label}
            <p className="m-0 text-base text-white [overflow-wrap:anywhere]">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="-mx-p mt-[50px] flex flex-wrap items-center justify-between gap-4 rounded-t-[28px] bg-m px-p py-6 text-g lt-860:rounded-t-[22px] lt-520:mt-8 lt-520:flex-col lt-520:items-start">
        <a
          href="#top"
          className="flex items-center gap-[7px] font-dm text-xl font-bold leading-[normal] tracking-[-.03em]"
        >
          <span className="grid h-[30px] w-[30px] place-items-center rounded-[10px_10px_10px_2px] bg-g text-xs text-m">
            <Icon name="leaf" size={17} />
          </span>
          Zaigreen
        </a>
        <div className="flex flex-wrap gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href="#"
              className="flex items-center gap-[7px] rounded-full bg-g px-4 py-2.5 text-xs font-semibold text-white transition-transform duration-300 hover:-translate-y-1"
            >
              <Icon name={s.icon} size={15} />
              {s.label}
            </a>
          ))}
        </div>
        <small className="m-0 text-xs opacity-70">© Copyright · Zaigreen. All rights reserved.</small>
      </div>
    </footer>
  );
}
