import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: "#6E8A6E",
          deep: "#4F6B4F",
          light: "#EAF0E6",
        },
        lav: {
          DEFAULT: "#9F8FBD",
          light: "#EFE8F2",
        },
        bg: "#F3F1EB",
        ink: {
          DEFAULT: "#2E332B",
          soft: "#6B7263",
        },
        line: "#E3DFD3",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl2: "18px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(46,51,43,0.04), 0 8px 24px rgba(46,51,43,0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
