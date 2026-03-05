import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        telegramBg: "var(--tg-theme-bg-color)",
        telegramText: "var(--tg-theme-text-color)",
        telegramButton: "var(--tg-theme-button-color)",
        telegramButtonText: "var(--tg-theme-button-text-color)"
      }
    }
  },
  plugins: []
};

export default config;

