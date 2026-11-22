import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#0B1B2B", brand: "#0F766E", gold: "#E9B44C", mist: "#F4F7F6" },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        rise: { from: { opacity: "0", transform: "translateY(28px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { float: "float 6s ease-in-out infinite", marquee: "marquee 28s linear infinite", rise: "rise .8s ease both" },
    },
  },
  plugins: [],
};
export default config;
