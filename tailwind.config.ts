import type { Config } from "tailwindcss";

// The design uses its own CSS (app/globals.css). Tailwind is available for new
// components; preflight is off so it does not reset the prototype's styles.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  corePlugins: { preflight: false },
  theme: { extend: {} },
  plugins: [],
};
export default config;
