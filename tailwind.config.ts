import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#000000",
                surface: "#0A0A0A",
                primary: {
                    DEFAULT: "#F59E0B",
                    foreground: "#000000",
                },
                secondary: {
                    DEFAULT: "#10B981",
                    foreground: "#FFFFFF",
                },
                accent: {
                    DEFAULT: "#F59E0B",
                    foreground: "#000000",
                },
                destructive: {
                    DEFAULT: "#EF4444",
                    foreground: "#FFFFFF",
                },
                glass: "rgba(255, 255, 255, 0.03)",
                "glass-border": "rgba(255, 255, 255, 0.1)",
            },
            fontFamily: {
                sans: ["var(--font-sora)", "sans-serif"],
                mono: ["var(--font-jetbrains-mono)", "monospace"],
            },
            backgroundImage: {
                "dot-grid": "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
            },
            backdropBlur: {
                glass: "12px",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};
export default config;
