import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Page surfaces
        base: "#FAFBFD", // body bg — soft cool off-white
        surface: "#FFFFFF", // cards
        elevated: "#F5F7FB", // alternating section bg
        panel: "#EEF1F8",
        // Text scale
        ink: "#0A0E1A", // headlines / primary
        ink2: "#1E2536", // strong body
        silver: "#4F5566", // body text
        muted: "#6E7689", // secondary
        faint: "#9AA1B2", // decoration / counters / placeholders
        // Brand accents (Stripe-like, vibrant on white)
        accent: {
          DEFAULT: "#3B6BFF",
          blue: "#3B6BFF",
          indigo: "#5B5BFF",
          violet: "#7A5BFF",
          cyan: "#06B5C9",
          pink: "#FF6BB1",
        },
      },
      fontFamily: {
        sans: [
          '"SF Pro Display"',
          '"SF Pro Text"',
          "-apple-system",
          "BlinkMacSystemFont",
          "Inter",
          '"Segoe UI"',
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
        mono: [
          '"SF Mono"',
          "ui-monospace",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      letterSpacing: {
        tightest: "-0.045em",
        "snug-tight": "-0.02em",
        eyebrow: "0.18em",
      },
      fontSize: {
        "display-1": [
          "clamp(2.75rem, 7vw, 5.75rem)",
          { lineHeight: "1.02", letterSpacing: "-0.045em" },
        ],
        "display-2": [
          "clamp(2rem, 4.6vw, 3.75rem)",
          { lineHeight: "1.05", letterSpacing: "-0.035em" },
        ],
        "display-3": [
          "clamp(1.4rem, 2.4vw, 1.9rem)",
          { lineHeight: "1.2", letterSpacing: "-0.02em" },
        ],
      },
      backgroundImage: {
        // Stripe-inspired multi-color pastel mesh for the hero
        "mesh-hero":
          "radial-gradient(80% 60% at 50% -10%, rgba(122,162,255,0.55) 0%, rgba(122,162,255,0) 60%), radial-gradient(60% 50% at 88% 8%, rgba(186,167,255,0.50) 0%, rgba(186,167,255,0) 55%), radial-gradient(50% 50% at 12% 18%, rgba(96,211,224,0.45) 0%, rgba(96,211,224,0) 60%), radial-gradient(40% 30% at 70% 55%, rgba(255,168,209,0.28) 0%, rgba(255,168,209,0) 60%)",
        // Soft mesh used for accent bands in body sections
        "mesh-soft":
          "radial-gradient(60% 60% at 50% 0%, rgba(122,162,255,0.18) 0%, rgba(122,162,255,0) 65%), radial-gradient(40% 60% at 90% 50%, rgba(186,167,255,0.14) 0%, rgba(186,167,255,0) 65%)",
        // Brand line — used for K logo, gradients on key headlines
        "accent-line":
          "linear-gradient(135deg, #3B6BFF 0%, #7A5BFF 50%, #06B5C9 100%)",
        "accent-soft":
          "linear-gradient(180deg, rgba(59,107,255,0.06) 0%, rgba(122,90,255,0.04) 100%)",
        "card-veil":
          "linear-gradient(180deg, #FFFFFF 0%, #FBFCFE 100%)",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(15, 23, 42, 0.04)",
        "card-hover":
          "0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 20px 44px -16px rgba(59, 107, 255, 0.22)",
        elevated:
          "0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 12px 32px -10px rgba(15, 23, 42, 0.10)",
        btn:
          "0 1px 2px 0 rgba(15, 23, 42, 0.10), 0 10px 28px -8px rgba(15, 23, 42, 0.22)",
        "btn-primary":
          "0 1px 2px 0 rgba(15, 23, 42, 0.18), 0 12px 28px -8px rgba(59, 107, 255, 0.40)",
        glow:
          "0 0 80px -10px rgba(59, 107, 255, 0.45), 0 0 140px -30px rgba(122, 90, 255, 0.30)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fadeIn 0.7s ease-out both",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
