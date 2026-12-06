import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#172C2B", moss: "#526B5B", sand: "#F4F1E9", clay: "#C77C55" }, fontFamily: { sans: ["Arial", "sans-serif"], serif: ["Georgia", "serif"] } } },
  plugins: []
};
export default config;