import { post } from "@/lib/data";
import Button from "./ui/Button";
import Icon from "./ui/Icon";
import Label from "./ui/Label";
import Photo from "./ui/Photo";
import Reveal from "./ui/Reveal";
import Words from "./ui/Words";

export default function Blog() {
  return (
    <section
      id="blog"
      className="grid scroll-mt-[72px] grid-cols-[.9fr_1.1fr] items-center gap-[60px] px-p py-[clamp(60px,8vw,120px)] lt-860:grid-cols-1 lt-520:gap-8 lt-520:py-12 [&>*]:min-w-0"
    >
      <div>
        <Label>Our Insights</Label>
        <Words text="Read Our Articles Written By Professional." className="max-w-[500px]" />
        <Reveal>
          <p className="mb-[22px] mt-[18px] max-w-[280px] text-sm opacity-70">
            We believe that gardening is more than just planting seeds, it&apos;s about nurturing
            life, fostering connections.
          </p>
          <Button variant="dark" href="#blog">
            Explore All Blogs
          </Button>
        </Reveal>
      </div>

      <Reveal
        as="article"
        className="block cursor-pointer rounded-[26px] bg-m p-3.5 transition-transform duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 [&:hover_.arrow]:translate-x-0.5 [&:hover_.arrow]:-translate-y-0.5"
      >
        <Photo name={post.img} sizes="(max-width: 860px) 100vw, 55vw" className="aspect-[16/10]" />
        <div className="flex items-center justify-between px-2 pb-1.5 pt-4">
          <div>
            <small className="text-xs opacity-75">
              <b className="mr-2 rounded-md bg-white px-2 py-0.5 font-bold">{post.tag}</b>
              {post.date}
            </small>
            <h3 className="mt-2 text-xl tracking-[-.02em] lt-520:text-base">{post.title}</h3>
          </div>
          <span className="arrow grid h-10 w-10 flex-none place-items-center rounded-full bg-g text-m transition-transform duration-500">
            <Icon name="aur" size={20} />
          </span>
        </div>
      </Reveal>
    </section>
  );
}
