import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useVideoConfig } from "remotion";
import {
  EditorialFooter,
  MagnitudeBarRow,
  RisoHeadline,
  RisoPaperBackdrop,
  VoxHeaderBar,
} from "../components/EditorialPrimitives";
import { IosVennRisoSvg, RoseGlassesSvg } from "../components/RisoIllustrations";
import { PROTECTIVE_FACTORS } from "../data/paperData";
import { COLORS, FONTS, getLayoutMetrics } from "../theme";

export const SceneB4Surprise3: React.FC = () => {
  const { width, height, fps } = useVideoConfig();
  const layout = getLayoutMetrics(width, height);

  // b4_surprise3 beats: [0.0s ("Not just satisfied"), 2.92s ("Commitment, love, shared identity, rose-colored glasses")]
  const rows = [
    { item: PROTECTIVE_FACTORS[0], palette: "marigold" as const, delay: 5.4, tag: "k = 5" },
    { item: PROTECTIVE_FACTORS[1], palette: "teal" as const, delay: 3.0 },
    { item: PROTECTIVE_FACTORS[2], palette: "teal" as const, delay: 3.7 },
    { item: PROTECTIVE_FACTORS[3], palette: "teal" as const, delay: 4.3 },
    { item: PROTECTIVE_FACTORS[5], palette: "teal" as const, delay: 4.9 },
    { item: PROTECTIVE_FACTORS[7], palette: "teal" as const, delay: 1.4, tag: "Lower" },
  ];

  return (
    <AbsoluteFill>
      <Audio from={8} src={staticFile("audio/b4_surprise3.mp3")} />
      <RisoPaperBackdrop accentColor={COLORS.teal} sceneIndex={3} totalScenes={7} />

      <AbsoluteFill
        style={{
          padding: `${layout.padY}px ${layout.padX}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: layout.isPortrait ? 24 : 20,
        }}
      >
        <VoxHeaderBar
          indexLabel="04"
          topic="Surprise 03 · Protective Bond (−d)"
          rightTag="Thicker & Deeper = Stronger"
          accent={COLORS.tealDeep}
        />

        <RisoHeadline fontSize={layout.isPortrait ? 70 : 78} delayFrames={4}>
          The bond beats{" "}
          <span
            style={{
              fontFamily: FONTS.displayItalic,
              fontStyle: "italic",
              color: COLORS.tealDeep,
            }}
          >
            satisfaction.
          </span>
        </RisoHeadline>

        <div
          style={{
            display: "flex",
            flexDirection: layout.isPortrait ? "column" : "row",
            gap: layout.isPortrait ? 52 : 64,
            alignItems: layout.isPortrait ? "stretch" : "center",
            justifyContent: layout.isPortrait ? "center" : "space-between",
            flex: 1,
          }}
        >
          <div
            style={{
              flex: layout.isPortrait ? undefined : 1.25,
              display: "flex",
              flexDirection: "column",
              gap: layout.isPortrait ? 18 : 22,
            }}
          >
            {rows.map(({ item, palette, delay, tag }) => (
              <MagnitudeBarRow
                key={item.label}
                label={item.label}
                value={item.d}
                maxAbs={1.0}
                palette={palette}
                delayFrames={Math.round(delay * fps)}
                prefix="d "
                tag={tag}
                compact={layout.isPortrait}
              />
            ))}
          </div>

          <div
            style={{
              flex: layout.isPortrait ? undefined : 0.75,
              display: "flex",
              flexDirection: layout.isPortrait ? "row" : "column",
              alignItems: "center",
              justifyContent: "space-around",
              gap: layout.isPortrait ? 24 : 36,
              borderLeft: layout.isPortrait ? "none" : `1.5px solid ${COLORS.hairline}`,
              borderTop: layout.isPortrait ? `1.5px solid ${COLORS.hairline}` : "none",
              paddingLeft: layout.isPortrait ? 0 : 48,
              paddingTop: layout.isPortrait ? 28 : 0,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <RoseGlassesSvg delayFrames={Math.round(5.2 * fps)} width={layout.isPortrait ? 260 : 290} />
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 20,
                  fontWeight: 800,
                  color: COLORS.marigoldDeep,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Positive Illusions · −0.99
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <IosVennRisoSvg mergeStartFrame={Math.round(4.1 * fps)} width={layout.isPortrait ? 280 : 320} />
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 20,
                  fontWeight: 800,
                  color: COLORS.tealDeep,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Shared Identity · −0.70
              </div>
            </div>
          </div>
        </div>

        <EditorialFooter text="Fixed-effects weighted mean d (Table 1) · Positive illusions based on 5 studies; Commitment tested across 58" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
