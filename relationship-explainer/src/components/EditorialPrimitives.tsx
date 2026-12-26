import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS, colorByMagnitude, sizeByMagnitude } from "../theme";

/**
 * Tactile Mid-Century Risograph sandstone paper backdrop with subtle halftone dots
 * and a razor-thin Vox editorial top progress bar.
 */
export const RisoPaperBackdrop: React.FC<{
  readonly accentColor?: string;
  readonly sceneIndex: number;
  readonly totalScenes: number;
}> = ({ accentColor = COLORS.teal, sceneIndex, totalScenes }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();

  const progressFraction =
    (sceneIndex + Math.min(1, frame / Math.max(1, durationInFrames))) /
    totalScenes;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.paper,
        overflow: "hidden",
      }}
    >
      {/* Subtle warm editorial paper vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 42%, rgba(255,252,244,0.45) 0%, rgba(226,213,187,0.32) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Tactile Risograph micro-dot print grain */}
      <svg
        width={width}
        height={height}
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.14,
          pointerEvents: "none",
        }}
      >
        <defs>
          <pattern
            id={`riso-dots-${sceneIndex}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.15" fill={COLORS.ink} />
          </pattern>
        </defs>
        <rect
          width={width}
          height={height}
          fill={`url(#riso-dots-${sceneIndex})`}
        />
      </svg>

      {/* Top razor-thin progress rail */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: "rgba(30, 36, 43, 0.08)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${Math.min(100, progressFraction * 100)}%`,
            backgroundColor: accentColor,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * Vox-style crisp hairline section header bar (no rounded pill boxes).
 */
export const VoxHeaderBar: React.FC<{
  readonly indexLabel: string;
  readonly topic: string;
  readonly rightTag?: string;
  readonly accent?: string;
}> = ({ indexLabel, topic, rightTag = "Le et al., 2010", accent = COLORS.inkMuted }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const end = Math.round(0.35 * fps);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingBottom: 14,
        borderBottom: `1.5px solid ${COLORS.hairlineStrong}`,
        opacity: interpolate(frame, [0, end], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 20,
            fontWeight: 800,
            color: accent,
            letterSpacing: "0.14em",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {indexLabel}
        </span>
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 19,
            fontWeight: 700,
            color: COLORS.inkMuted,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          / {topic}
        </span>
      </div>
      <span
        style={{
          fontFamily: FONTS.sans,
          fontSize: 18,
          fontWeight: 600,
          color: COLORS.inkSubtle,
          letterSpacing: "0.04em",
        }}
      >
        {rightTag}
      </span>
    </div>
  );
};

/**
 * Concise Fraunces editorial headline with smooth spring-like upward reveal.
 */
export const RisoHeadline: React.FC<{
  readonly children: React.ReactNode;
  readonly fontSize: number;
  readonly delayFrames?: number;
  readonly align?: "left" | "center";
}> = ({ children, fontSize, delayFrames = 4, align = "left" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const end = delayFrames + Math.round(0.45 * fps);

  return (
    <div
      style={{
        fontFamily: FONTS.display,
        fontSize,
        fontWeight: 700,
        lineHeight: 1.02,
        letterSpacing: "-0.025em",
        color: COLORS.ink,
        textAlign: align,
        opacity: interpolate(frame, [delayFrames, end], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: `0px ${interpolate(frame, [delayFrames, end], [24, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })}px`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Seamlessly blended Risograph illustration on warm sandstone paper.
 * Uses `mixBlendMode: "multiply"` so light sandstone pixels melt invisibly into the paper!
 */
export const RisoIllustration: React.FC<{
  readonly src: string;
  readonly size: number;
  readonly delayFrames?: number;
}> = ({ src, size, delayFrames = 6 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const end = delayFrames + Math.round(0.55 * fps);
  const floatY = Math.sin((frame / fps) * 1.6) * 5;

  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: interpolate(frame, [delayFrames, end], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        scale: interpolate(
          frame,
          [delayFrames, end, durationInFrames],
          [0.92, 1, 1.03],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
        translate: `0px ${floatY}px`,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          mixBlendMode: "multiply",
          WebkitMaskImage:
            "radial-gradient(circle, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 96%)",
          maskImage:
            "radial-gradient(circle, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 96%)",
        }}
      />
    </div>
  );
};

/**
 * Vox Magnitude-Scaled Bar Row:
 * Larger |value| => thicker bar, deeper color saturation, larger display numeral!
 */
export const MagnitudeBarRow: React.FC<{
  readonly label: string;
  readonly value: number;
  readonly maxAbs: number;
  readonly palette: "teal" | "terracotta" | "marigold";
  readonly delayFrames: number;
  readonly prefix?: string;
  readonly tag?: string;
  readonly compact?: boolean;
}> = ({
  label,
  value,
  maxAbs,
  palette,
  delayFrames,
  prefix = "",
  tag,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterEnd = delayFrames + Math.round(0.32 * fps);
  const growEnd = delayFrames + Math.round(0.75 * fps);

  const absVal = Math.abs(value);
  const intensity = Math.min(1, absVal / maxAbs);
  const fillColor = colorByMagnitude(palette, intensity);

  // Height of bar & size of number scale physically with magnitude!
  const barHeight = Math.round(
    sizeByMagnitude(compact ? 11 : 13, compact ? 26 : 30, intensity),
  );
  const numberSize = Math.round(
    sizeByMagnitude(compact ? 22 : 24, compact ? 34 : 38, intensity),
  );
  const labelSize = Math.round(
    sizeByMagnitude(compact ? 21 : 23, compact ? 27 : 29, intensity),
  );

  const grow = interpolate(frame, [delayFrames, growEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const widthPct = Math.max(2, intensity * 100 * grow);
  const sign = value > 0 ? "+" : "−";
  const animatedVal = (absVal * grow).toFixed(2);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
        opacity: interpolate(frame, [delayFrames, enterEnd], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: `${interpolate(frame, [delayFrames, enterEnd], [-16, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })}px 0px`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: labelSize,
              fontWeight: intensity > 0.65 ? 800 : 600,
              color: intensity > 0.35 ? COLORS.ink : COLORS.inkMuted,
            }}
          >
            {label}
          </span>
          {tag && (
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 16,
                fontWeight: 700,
                color: fillColor,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {tag}
            </span>
          )}
        </div>

        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: numberSize,
            fontWeight: 800,
            color: fillColor,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1,
          }}
        >
          {prefix}
          {sign}
          {animatedVal}
        </span>
      </div>

      {/* Unboxed Vox paper track */}
      <div
        style={{
          width: "100%",
          height: barHeight,
          backgroundColor: "rgba(30, 36, 43, 0.08)",
          borderRadius: 6,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${widthPct}%`,
            backgroundColor: fillColor,
            borderRadius: 6,
          }}
        />
      </div>
    </div>
  );
};

/**
 * Clean minimal editorial citation line.
 */
export const EditorialFooter: React.FC<{ readonly text?: string }> = ({
  text = "Le, Dove, Agnew, Korn, & Mutso (2010) · Personal Relationships · N = 37,761",
}) => (
  <div
    style={{
      paddingTop: 12,
      borderTop: `1px solid ${COLORS.hairline}`,
      fontFamily: FONTS.sans,
      fontSize: 17,
      fontWeight: 600,
      color: COLORS.inkSubtle,
      letterSpacing: "0.02em",
    }}
  >
    {text}
  </div>
);
