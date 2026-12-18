import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** mint = light fill that wipes to forest green; dark = teal that wipes to mint */
  variant?: "mint" | "dark";
  href?: string;
  /** Stretch to full width on phones (<= 520px) */
  block?: boolean;
  className?: string;
  onClick?: () => void;
};

const base =
  "relative isolate inline-flex min-h-[46px] items-center justify-center overflow-hidden rounded-full px-[26px] py-3 " +
  "text-sm font-semibold transition-[color,transform] duration-500 lt-360:px-[18px] " +
  // fill-wipe layer
  "before:absolute before:inset-0 before:-z-10 before:translate-y-[101%] before:rounded-[50%_50%_0_0] " +
  "before:transition-transform before:duration-[550ms] before:ease-[cubic-bezier(.22,1,.36,1)] " +
  "before:content-[''] hover:before:translate-y-0";

const variants = {
  mint: "bg-m text-g before:bg-g hover:text-white",
  dark: "bg-t text-white before:bg-m hover:text-g",
};

export default function Button({
  children,
  variant = "mint",
  href,
  block,
  className = "",
  onClick,
}: Props) {
  const cls = `${base} ${variants[variant]} ${block ? "lt-520:w-full" : ""} ${className}`;
  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      {children}
    </button>
  );
}
