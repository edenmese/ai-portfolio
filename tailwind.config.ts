import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class", // harmless to keep; does nothing without toggle
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
export default config;
