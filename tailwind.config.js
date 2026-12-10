/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
      },
      colors: {
        base: "#0A0A0F",
        panel: "#12121A",
        raise: "#171722",
        line: "#242434",
        ink: { 100: "#F1F5F9", 300: "#CBD5E1", 400: "#94A3B8", 500: "#64748B", 600: "#475569" },
        accent: "#00D4FF",
        amber: { DEFAULT: "#F59E0B" },
        good: "#10B981",
        bad: "#EF4444",
        slate2: "#64748B",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0, transform: "translateY(6px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        slideIn: { "0%": { transform: "translateX(24px)", opacity: 0 }, "100%": { transform: "translateX(0)", opacity: 1 } },
        grow: { "0%": { transform: "scaleX(0)" }, "100%": { transform: "scaleX(1)" } },
      },
      animation: { "fade-in": "fadeIn .35s ease-out both", "slide-in": "slideIn .25s ease-out both", grow: "grow .8s ease-out both" },
    },
  },
  plugins: [],
};
