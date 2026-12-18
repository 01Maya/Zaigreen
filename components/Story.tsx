import { stats } from "@/lib/data";
import Button from "./ui/Button";
import CountUp from "./ui/CountUp";
import Icon from "./ui/Icon";
import Label from "./ui/Label";
import Photo from "./ui/Photo";
import Reveal from "./ui/Reveal";
import Words from "./ui/Words";

export default function Story() {
  return (
    <section className="px-p py-[clamp(60px,8vw,120px)] lt-520:py-12">
      <div className="text-center">
        <Label center>Why Choose Us</Label>
        <Words
          text="Rooted in Nature, Driven by Purpose: The Story of Our Gardening Adventure."
          className="mx-auto max-w-[680px]"
        />
      </div>

      <div className="mt-[60px] grid grid-cols-[.9fr_2fr_.75fr] gap-[22px] lt-1100:grid-cols-[1fr_1.6fr] lt-860:grid-cols-1 lt-520:mt-8 [&>*]:min-w-0">
        {/* left: copy + stats */}
        <div className="flex flex-col justify-between gap-10 lt-860:gap-7">
          <Reveal>
            <p className="mb-4 max-w-[220px] text-sm opacity-70">
              We&apos;re more than just a gardening resource. We&apos;re your partners in growth, our
              journey started with a passion for plants.
            </p>
            <Button variant="dark" href="#about">
              More About Us
            </Button>
          </Reveal>
          <div className="lt-860:grid lt-860:grid-cols-3 lt-860:gap-2 lt-520:gap-1">
            {stats.map((s) => (
              <Reveal
                key={s.label}
                className="flex items-baseline gap-2.5 border-b border-g/[.12] font-dm text-[clamp(44px,4.4vw,64px)] font-medium leading-[1.25] tracking-[-.05em] last:border-0 lt-860:flex-col lt-860:items-start lt-860:gap-0 lt-860:border-0 lt-860:text-[clamp(34px,8vw,52px)] lt-520:text-[clamp(30px,9.4vw,40px)] lt-360:text-[30px]"
              >
                <CountUp to={s.to} suffix={s.suffix} pad={s.pad} />
                <small className="font-sans text-sm font-medium leading-[normal] tracking-normal opacity-[.65]">
                  {s.label}
                </small>
              </Reveal>
            ))}
          </div>
        </div>

        {/* centre: big photo + estimate card */}
        <div className="relative min-h-[480px] lt-860:order-first lt-860:min-h-[360px] lt-520:min-h-80">
          <Photo fill name="planting" sizes="(max-width: 860px) 100vw, 55vw" />
          <div className="absolute bottom-[18px] right-[18px] z-[3] flex w-[min(300px,80%)] gap-3 rounded-2xl bg-white p-3.5 shadow-[0_20px_50px_#0003] transition-transform duration-500 hover:-translate-y-1.5 lt-520:bottom-3.5 lt-520:left-3.5 lt-520:right-3.5 lt-520:w-auto">
            <span className="grid h-10 w-10 flex-none place-items-center rounded-[10px] bg-m">
              <Icon name="file" size={20} />
            </span>
            <div>
              <h4 className="font-dm text-sm font-bold leading-[normal]">Detailed Estimate</h4>
              <p className="text-xs leading-[1.4] opacity-[.65]">
                Our services are designed to meet the needs of individuals, businesses, and
                communities.
              </p>
            </div>
          </div>
        </div>

        {/* right: tall photo (hidden on tablet/phone) */}
        <div className="flex flex-col justify-between gap-10 lt-1100:hidden">
          <Photo
            name="veg"
            sizes="25vw"
            className="h-[clamp(280px,28vw,400px)]"
          />
        </div>
      </div>
    </section>
  );
}
