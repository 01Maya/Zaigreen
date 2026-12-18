import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        g: "#003D36", // forest green (text, dark fills)
        t: "#003B43", // teal (dark buttons / cards)
        m: "#B5F5D5", // mint (accent)
        s: "#E8F1E9", // sage (soft surfaces)
        o: "#FAFAF7", // off-white (page)
      },
      spacing: {
        // Fluid page gutter, same value as --p in globals.css
        p: "var(--p)",
      },
      // Sizes only (no bundled line-height) so text inherits the design's 1.65 body leading.
      fontSize: {
        xs: "12px",
        sm: "14px",
        base: "16px",
        lg: "18px",
        xl: "20px",
        "2xl": "24px",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
        dm: ["var(--font-dm)", "sans-serif"],
      },
      // Desktop-first breakpoints used by the design (max-width, widest first
      // so later ones win in the cascade).
      screens: {
        "lt-1100": { max: "1100px" },
        "lt-1000": { max: "1000px" },
        "lt-860": { max: "860px" },
        "lt-600": { max: "600px" },
        "lt-520": { max: "520px" },
        "lt-360": { max: "360px" },
      },
      keyframes: {
        up: { from: { opacity: "0", transform: "translateY(40px)" } },
        fade: { from: { opacity: "0" } },
        marquee: { to: { transform: "translateX(-50%)" } },
      },
      animation: {
        up: "up .9s cubic-bezier(.22,1,.36,1) backwards",
        fade: "fade .4s cubic-bezier(.22,1,.36,1) backwards",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
