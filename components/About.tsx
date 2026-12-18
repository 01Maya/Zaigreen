import Button from "./ui/Button";
import Label from "./ui/Label";
import Photo from "./ui/Photo";
import Reveal from "./ui/Reveal";
import StatCard from "./ui/StatCard";
import Words from "./ui/Words";

export default function About() {
  return (
    <section
      id="about"
      className="grid scroll-mt-[72px] grid-cols-[1.15fr_.85fr] items-center gap-[60px] px-p py-[clamp(60px,8vw,120px)] lt-1100:gap-9 lt-860:grid-cols-1 lt-520:gap-8 lt-520:py-12 [&>*]:min-w-0"
    >
      <div>
        <Label>About Us</Label>
        <Words
          text="Our Main Goal is Grow | The Gardening Journey."
          className="mb-11 max-w-[560px] lt-520:mb-7"
        />
        <div className="flex flex-wrap items-start gap-7 lt-860:gap-5 lt-520:flex-col">
          <StatCard img="planting" />
          <Reveal className="max-w-[270px] lt-520:max-w-none">
            <p className="mb-[18px] text-sm opacity-70">
              We believe that gardening is more than just planting seeds. It&apos;s about nurturing
              life, fostering connections, and creating spaces that inspire. From small urban
              balconies to sprawling backyard oases, we are here to help you succeed.
            </p>
            <Button variant="dark" href="#services">
              More About Us
            </Button>
          </Reveal>
        </div>
      </div>

      <div className="relative ml-auto aspect-[.9] w-full max-w-[520px] before:absolute before:-left-7 before:-top-7 before:h-1/2 before:w-[55%] before:rounded-3xl before:bg-s before:content-[''] lt-860:aspect-[4/3] lt-860:max-w-none lt-860:before:-left-2.5 lt-860:before:-top-2.5 lt-520:before:hidden">
        <Photo fill name="greenhouse" position="72% 50%" sizes="(max-width: 860px) 100vw, 520px" />
      </div>
    </section>
  );
}
