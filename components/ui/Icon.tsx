import paths, { type IconName } from "./icons";

type Props = {
  name: IconName;
  /** Pixel size. Omit to use 1.2em (scales with the surrounding font size). */
  size?: number;
  /** Solid fill (stars, quote mark) */
  filled?: boolean;
  strokeWidth?: number;
  className?: string;
};

export default function Icon({ name, size, filled, strokeWidth, className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={strokeWidth ?? (filled ? 1 : 1.8)}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={size ? { width: size, height: size } : undefined}
      className={`flex-none ${size ? "" : "h-[1.2em] w-[1.2em]"} ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
