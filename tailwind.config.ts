import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#FAF9F6",
        ink: "#111111",
        muted: "#666666",
        line: "#CFCFCF",
        accent: "#B4C3B1",
      },
      borderRadius: { '2xl': '1.25rem' },
      boxShadow: { soft: "0 2px 10px rgba(0,0,0,0.06)" }
    },
  },
  plugins: [],
};
export default config;
