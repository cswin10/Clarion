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
        // Premium Clarion Design System — pure black/gray palette
        // Matches the landing page aesthetic
        surface: {
          primary: "#0a0a0a",    // Pure black background
          secondary: "#111111",  // Slightly elevated
          tertiary: "#1a1a1a",   // Card/panel surfaces
        },
        // Navy tokens mapped to landing page blacks
        navy: {
          DEFAULT: "#0a0a0a",
          light: "#111111",
        },
        charcoal: "#0f0f0f",

        // Neutral palette — pure grays (no blue tint)
        neutral: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#555555",
          700: "#404040",
          800: "#262626",
          900: "#171717",
        },
        slate: {
          DEFAULT: "#333333",
          light: "#444444",
        },

        // Accent colors — warm gold matching landing page
        accent: {
          DEFAULT: "#c9a66b",    // Landing page gold
          warm: "#b89b5d",       // Warm copper gold
          light: "#e5d4a8",      // Light champagne
          muted: "#8b7355",      // Muted bronze
        },
        // Gold mapping (matches landing page #c9a66b)
        gold: {
          DEFAULT: "#c9a66b",
          dark: "#8b7355",
          light: "#e5d4a8",
        },

        // Text colors — landing page values
        text: {
          primary: "#fafafa",
          secondary: "#888888",
          muted: "#666666",
        },

        // Semantic colors
        success: "#34D399",
        warning: "#FBBF24",
        danger: "#F87171",
        info: "#60A5FA",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "card": "12px",
        "button": "8px",
        "input": "6px",
      },
      boxShadow: {
        "card": "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.2)",
        "card-hover": "0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -4px rgba(0, 0, 0, 0.3)",
        "gold": "0 0 30px rgba(201, 166, 107, 0.2)",
        "gold-strong": "0 0 40px rgba(201, 166, 107, 0.35)",
        "accent": "0 0 40px rgba(201, 166, 107, 0.25)",
        "glow": "0 0 60px rgba(201, 166, 107, 0.15)",
      },
      letterSpacing: {
        "heading": "-0.02em",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 30px rgba(201, 166, 107, 0.15)" },
          "50%": { boxShadow: "0 0 50px rgba(201, 166, 107, 0.35)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "gradient-navy": "linear-gradient(135deg, #0a0a0a 0%, #111111 100%)",
        "gradient-card": "linear-gradient(180deg, #0f0f0f 0%, #111111 100%)",
        "gradient-premium": "linear-gradient(135deg, #c9a66b 0%, #8b7355 100%)",
        "gradient-radial": "radial-gradient(circle, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
