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
        background: "#050505",
        "background-secondary": "#0A0A0C",
        "accent-primary": "#0050FF",
        "accent-secondary": "#00D6FF",
      },
      backgroundImage: {
        "gradient-radial-subtle": "radial-gradient(circle, #050815 0%, #050505 100%)",
        "gradient-accent": "linear-gradient(to right, #0050FF, #00D6FF)",
      },
      fontFamily: {
        sans: [
          '"Inter"',
          '"SF Pro Display"',
          '"SF Pro Text"',
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tightest: "-.075em",
      },
    },
  },
  plugins: [],
};
export default config;
