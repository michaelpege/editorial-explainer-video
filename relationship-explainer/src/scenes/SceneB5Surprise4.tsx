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
import { SocialCircleRisoSvg } from "../components/RisoIllustrations";
import { COLORS, FONTS, getLayoutMetrics } from "../theme";

export const SceneB5Surprise4: React.FC = () => {
  const { width, height, fps } = useVideoConfig();
  const layout = getLayoutMetrics(width, height);

  // b5_surprise4 beats: [0.0s ("Even outsiders"), 1.49s ("Friends & family vs satisfaction"), 6.77s ("Overlap not significant")]
  return (
    <AbsoluteFill>
      <Audio from={8} src={staticFile("audio/b5_surprise4.mp3")} />
      <RisoPaperBackdrop accentColor={COLORS.teal} sceneIndex={4} totalScenes={7} />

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
          indexLabel="05"
          topic="Surprise 04 · External Factors"
          rightTag="Support vs. Overlap"
          accent={COLORS.tealDeep}
        />

        <RisoHeadline fontSize={layout.isPortrait ? 70 : 78} delayFrames={4}>
          Your circle rivals{" "}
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
            alignItems: layout.isPortrait ? "stretch" : "center",
            justifyContent: layout.isPortrait ? "center" : "space-between",
            gap: layout.isPortrait ? 54 : 68,
            flex: 1,
          }}
        >
          {/* Editorial Ink & Wash Social Circle */}
          <div
            style={{
              flex: layout.isPortrait ? undefined : 0.85,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <SocialCircleRisoSvg
              delayFrames={Math.round(1.2 * fps)}
              size={layout.isPortrait ? 420 : 450}
            />
          </div>

          {/* Parity Comparison Bars (Magnitude-Scaled) */}
          <div
            style={{
              flex: layout.isPortrait ? undefined : 1.15,
              display: "flex",
              flexDirection: "column",
              gap: layout.isPortrait ? 26 : 32,
              borderLeft: layout.isPortrait ? "none" : `1.5px solid ${COLORS.hairline}`,
              paddingLeft: layout.isPortrait ? 0 : 56,
            }}
          >
            <MagnitudeBarRow
              label="Friends & Family Support"
              value={-0.501}
              maxAbs={0.62}
              palette="teal"
              delayFrames={Math.round(1.6 * fps)}
              prefix="d "
              tag="k = 11"
              compact={layout.isPortrait}
            />
            <MagnitudeBarRow
              label="Relationship Satisfaction"
              value={-0.523}
              maxAbs={0.62}
              palette="marigold"
              delayFrames={Math.round(3.8 * fps)}
              prefix="d "
              tag="Benchmark"
              compact={layout.isPortrait}
            />
            <MagnitudeBarRow
              label="Shared Friend Overlap"
              value={-0.152}
              maxAbs={0.62}
              palette="teal"
              delayFrames={Math.round(6.8 * fps)}
              prefix="d "
              tag="Not Significant"
              compact={layout.isPortrait}
            />
          </div>
        </div>

        <EditorialFooter text="Table 1 (p. 382) · Active approval protects (d = −0.50, p < .001); mere network overlap was non-significant (−0.15, ns)" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
