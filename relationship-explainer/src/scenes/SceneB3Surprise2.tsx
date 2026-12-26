import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  EditorialFooter,
  RisoHeadline,
  RisoPaperBackdrop,
  VoxHeaderBar,
} from "../components/EditorialPrimitives";
import {
  COLORS,
  FONTS,
  colorByMagnitude,
  getLayoutMetrics,
  sizeByMagnitude,
} from "../theme";

const RatioCallout: React.FC<{
  readonly delayFrames: number;
  readonly isPortrait: boolean;
}> = ({ delayFrames, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = interpolate(
    frame,
    [delayFrames, delayFrames + Math.round(0.55 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isPortrait ? "center" : "flex-start",
        gap: 6,
        paddingLeft: isPortrait ? 0 : 48,
        borderLeft: isPortrait ? "none" : `2px solid ${COLORS.hairlineStrong}`,
        opacity: p,
        translate: `0px ${interpolate(p, [0, 1], [18, 0])}px`,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.display,
          fontSize: isPortrait ? 120 : 140,
          fontWeight: 700,
          lineHeight: 0.9,
          color: COLORS.terracottaDeep,
          letterSpacing: "-0.04em",
        }}
      >
        4.2×
      </span>
      <span
        style={{
          fontFamily: FONTS.sans,
          fontSize: isPortrait ? 24 : 26,
          fontWeight: 800,
          color: COLORS.ink,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          textAlign: isPortrait ? "center" : "left",
        }}
      >
        Stronger Than Conflict
      </span>
      <span
        style={{
          fontFamily: FONTS.sans,
          fontSize: 21,
          fontWeight: 600,
          color: COLORS.inkMuted,
        }}
      >
        Ambivalence (+0.67) vs. Conflict (+0.16)
      </span>
    </div>
  );
};

export const SceneB3Surprise2: React.FC = () => {
  const { width, height, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const layout = getLayoutMetrics(width, height);

  // b3_surprise2 beats: [0.0s ("What pushes apart?"), 1.71s ("Ambivalence & alternatives"), 5.75s ("4x stronger than conflict")]
  const items = [
    { label: "Ambivalence", sub: "Feeling torn", d: 0.674, delay: 1.8 },
    { label: "Alternatives", sub: "Grass is greener", d: 0.573, delay: 3.4 },
    { label: "Conflict", sub: "Everyday fights", d: 0.161, delay: 5.8 },
  ];

  const maxH = layout.isPortrait ? 380 : 410;

  return (
    <AbsoluteFill>
      <Audio from={8} src={staticFile("audio/b3_surprise2.mp3")} />
      <RisoPaperBackdrop accentColor={COLORS.terracotta} sceneIndex={2} totalScenes={7} />

      <AbsoluteFill
        style={{
          padding: `${layout.padY}px ${layout.padX}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: layout.isPortrait ? 28 : 20,
        }}
      >
        <VoxHeaderBar
          indexLabel="03"
          topic="Surprise 02 · Top Breakup Drivers (+d)"
          rightTag="Height & Saturation = Risk"
          accent={COLORS.terracottaDeep}
        />

        <RisoHeadline fontSize={layout.isPortrait ? 72 : 80} delayFrames={4}>
          <span
            style={{
              fontFamily: FONTS.displayItalic,
              fontStyle: "italic",
              color: COLORS.terracottaDeep,
            }}
          >
            Doubt
          </span>{" "}
          is 4× stronger than fights.
        </RisoHeadline>

        <div
          style={{
            display: "flex",
            flexDirection: layout.isPortrait ? "column" : "row",
            alignItems: layout.isPortrait ? "stretch" : "center",
            justifyContent: layout.isPortrait ? "center" : "space-between",
            gap: layout.isPortrait ? 52 : 60,
            flex: 1,
          }}
        >
          {/* Proportional Risograph Columns */}
          <div style={{ flex: layout.isPortrait ? undefined : 1.3 }}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: layout.isPortrait ? 24 : 36,
                height: maxH + 90,
                paddingBottom: 14,
                borderBottom: `3px solid ${COLORS.ink}`,
              }}
            >
              {items.map((item) => {
                const start = Math.round(item.delay * fps);
                const p = interpolate(
                  frame,
                  [start, start + Math.round(0.75 * fps)],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.bezier(0.16, 1, 0.3, 1),
                  },
                );

                const intensity = Math.min(1, item.d / 0.7);
                const fill = colorByMagnitude("terracotta", intensity);
                const barH = Math.max(14, intensity * maxH * p);
                const numSize = Math.round(sizeByMagnitude(30, 56, intensity));

                return (
                  <div
                    key={item.label}
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 10,
                      opacity: Math.min(1, p * 1.6),
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: numSize,
                        fontWeight: 800,
                        color: intensity > 0.35 ? fill : COLORS.inkMuted,
                        fontVariantNumeric: "tabular-nums",
                        lineHeight: 1,
                      }}
                    >
                      +{(item.d * p).toFixed(2)}
                    </span>
                    <div
                      style={{
                        width: "100%",
                        height: barH,
                        backgroundColor: fill,
                        borderRadius: "16px 16px 4px 4px",
                        border: `3px solid ${COLORS.ink}`,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", gap: layout.isPortrait ? 24 : 36, marginTop: 14 }}>
              {items.map((item) => {
                const isSmall = item.d < 0.25;
                return (
                  <div key={item.label} style={{ flex: 1, textAlign: "center" }}>
                    <div
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: layout.isPortrait ? 24 : 26,
                        fontWeight: isSmall ? 600 : 800,
                        color: isSmall ? COLORS.inkMuted : COLORS.ink,
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 18,
                        fontWeight: 600,
                        color: COLORS.inkSubtle,
                      }}
                    >
                      {item.sub}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ flex: layout.isPortrait ? undefined : 0.7 }}>
            <RatioCallout delayFrames={Math.round(5.9 * fps)} isPortrait={layout.isPortrait} />
          </div>
        </div>

        <EditorialFooter text="Fixed-effects weighted mean d (Table 1) · Ambivalence (+0.67, k=7) · Alternatives (+0.57, k=30) · Conflict (+0.16, k=14)" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
