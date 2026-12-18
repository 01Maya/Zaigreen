import { team, teamTitleIndex } from "@/lib/data";
import Button from "./ui/Button";
import Photo from "./ui/Photo";
import Reveal from "./ui/Reveal";
import Words from "./ui/Words";

export default function Team() {
  const cells: Array<(typeof team)[number] | "title"> = [...team];
  cells.splice(teamTitleIndex, 0, "title");

  return (
    <section
      id="team"
      className="scroll-mt-[72px] pb-[clamp(60px,8vw,120px)] pt-[clamp(48px,8vw,120px)] lt-520:pb-12 lt-520:pt-10"
    >
      <div className="grid auto-rows-[clamp(180px,21vw,300px)] grid-cols-[1fr_1.4fr_1fr] gap-3.5 px-p lt-860:auto-rows-auto lt-860:grid-cols-2 lt-520:gap-2.5 lt-360:gap-2">
        {cells.map((c, i) =>
          c === "title" ? (
            <div
              key="title"
              className="flex flex-col items-center justify-center gap-[22px] text-center lt-860:order-first lt-860:col-span-2 lt-860:pb-3"
            >
              <Words text="The Best Faces Behind The Flourish." className="max-w-[420px]" />
              <Reveal>
                <Button variant="dark" href="#team" block>
                  Explore All Members
                </Button>
              </Reveal>
            </div>
          ) : (
            <Photo
              key={c.img}
              name={c.img}
              position={c.pos}
              zoom={1.3}
              delay={i * 80}
              sizes="(max-width: 860px) 50vw, 30vw"
              className="[--r:20px] lt-860:aspect-[4/5] lt-860:[--r:16px]"
            >
              {c.tag && (
                <div className="absolute inset-x-2.5 bottom-2.5 z-[2] rounded-xl bg-[rgba(0,59,67,.92)] px-3 py-2 text-xs leading-[1.3] text-white">
                  {c.tag.name}
                  <br />
                  {c.tag.role}
                </div>
              )}
            </Photo>
          ),
        )}
      </div>
    </section>
  );
}
