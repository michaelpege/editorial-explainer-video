import { loadFont as loadDisplay } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadSans } from "@remotion/google-fonts/PlusJakartaSans";

// Strictly 2 fonts across the entire video:
// 1. Fraunces (warm, expressive editorial display serif)
// 2. Plus Jakarta Sans (crisp geometric sans + tabular numerals for all data/labels)
const display = loadDisplay("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const displayItalic = loadDisplay("italic", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const sans = loadSans("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const FONTS = {
  display: display.fontFamily,
  displayItalic: displayItalic.fontFamily,
  sans: sans.fontFamily,
} as const;

export const COLORS = {
  paper: "#F3EAD8",
  paperDeep: "#E9DEC7",
  paperCard: "#FAF5EA",
  ink: "#1E242B",
  inkMuted: "#5E6266",
  inkSubtle: "#8B877E",
  hairline: "rgba(30, 36, 43, 0.16)",
  hairlineStrong: "rgba(30, 36, 43, 0.34)",
  terracotta: "#E05A47",
  terracottaDeep: "#C43E2B",
  teal: "#2A8C82",
  tealDeep: "#1B6B63",
  marigold: "#E8A838",
  marigoldDeep: "#C98512",
  stone: "#B9B1A1",
} as const;

type RGB = [number, number, number];

const hexToRgb = (hex: string): RGB => {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
};

const rgbToHex = ([r, g, b]: RGB): string =>
  `#${[r, g, b]
    .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
    .join("")}`;

const lerpColor = (hexA: string, hexB: string, t: number): string => {
  const clamped = Math.max(0, Math.min(1, t));
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex([
    a[0] + (b[0] - a[0]) * clamped,
    a[1] + (b[1] - a[1]) * clamped,
    a[2] + (b[2] - a[2]) * clamped,
  ]);
};

/**
 * Data-driven saturation scaling:
 * Larger magnitude (intensity 0 -> 1) yields richer, deeper Risograph ink saturation;
 * near-zero values automatically fade toward muted warm stone.
 */
export const colorByMagnitude = (
  palette: "teal" | "terracotta" | "marigold",
  intensity01: number,
): string => {
  const t = Math.max(0, Math.min(1, intensity01));
  const paleStone = "#CEC6B6";
  if (palette === "teal") {
    return t < 0.65
      ? lerpColor(paleStone, COLORS.teal, t / 0.65)
      : lerpColor(COLORS.teal, COLORS.tealDeep, (t - 0.65) / 0.35);
  }
  if (palette === "terracotta") {
    return t < 0.65
      ? lerpColor(paleStone, COLORS.terracotta, t / 0.65)
      : lerpColor(COLORS.terracotta, COLORS.terracottaDeep, (t - 0.65) / 0.35);
  }
  return t < 0.65
    ? lerpColor(paleStone, COLORS.marigold, t / 0.65)
    : lerpColor(COLORS.marigold, COLORS.marigoldDeep, (t - 0.65) / 0.35);
};

export const sizeByMagnitude = (
  minVal: number,
  maxVal: number,
  intensity01: number,
): number => {
  const t = Math.max(0, Math.min(1, intensity01));
  return minVal + (maxVal - minVal) * t;
};

export type LayoutMetrics = {
  isPortrait: boolean;
  padX: number;
  padY: number;
  headlineSize: number;
  subheadSize: number;
  labelSize: number;
};

export const getLayoutMetrics = (
  width: number,
  height: number,
): LayoutMetrics => {
  const isPortrait = height > width;
  if (isPortrait) {
    return {
      isPortrait: true,
      padX: 72,
      padY: 96,
      headlineSize: 78,
      subheadSize: 32,
      labelSize: 24,
    };
  }
  return {
    isPortrait: false,
    padX: 112,
    padY: 72,
    headlineSize: 82,
    subheadSize: 30,
    labelSize: 24,
  };
};
