import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#b40000",
          cream: "#f6f4f0",
          dark: "#222222",
        },
      },
      fontFamily: {
        sans: ["var(--font-barlow)", "Barlow", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
