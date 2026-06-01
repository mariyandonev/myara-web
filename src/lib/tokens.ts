// Hand-ported from MyaraApp/theme/index.ts. The palette has changed ~twice ever;
// keep these values in sync manually when the in-app brand shifts.

export const colors = {
  bg: "#070F1F",
  bgAlt: "#0B1428",
  bgCard: "#101A30",
  border: "#1E2A44",

  accent: "#F5A623",
  accentHover: "#FFB938",
  accentText: "#070F1F",

  textPrimary: "#F8FAFC",
  textMuted: "#94A3B8",
  textSubtle: "#64748B",

  success: "#34D399",
  error: "#F87171",
  warning: "#FBBF24",
  info: "#60A5FA",
} as const;

export const radius = {
  button: 12,
  card: 16,
  phone: 40,
} as const;

export const fonts = {
  sans: "var(--font-inter)",
  mono: "var(--font-jetbrains-mono)",
} as const;
