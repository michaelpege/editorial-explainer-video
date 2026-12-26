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
import { CoupleSplitPictogram } from "../components/RisoIllustrations";
import { STUDY_OVERVIEW } from "../data/paperData";
import { COLORS, FONTS, getLayoutMetrics } from "../theme";

const InlineStatMetric: React.FC<{
  readonly target: number;
  readonly suffix?: string;
  readonly label: string;
  readonly accent: string;
  readonly delayFrames: number;
  readonly isPortrait: boolean;
}> = ({ target, suffix = "", label, accent, delayFrames, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = interpolate(
    frame,
    [delayFrames, delayFrames + Math.round(0.85 * fps)],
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
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 4,
        borderTop: `3.5px solid ${accent}`,
        paddingTop: 14,
        opacity: interpolate(frame, [delayFrames, delayFrames + 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: isPortrait ? 46 : 56,
          fontWeight: 800,
          color: COLORS.ink,
          lineHeight: 1,
          letterSpacing: "-0.03em",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {Math.round(target * p).toLocaleString("en-US")}
        {suffix}
      </div>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: isPortrait ? 19 : 21,
          fontWeight: 700,
          color: COLORS.inkMuted,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
        }}
      >
        {label}
      </div>
    </div>
  );
};

const HeroBreakupStat: React.FC<{
  readonly startFrame: number;
  readonly isPortrait: boolean;
}> = ({ startFrame, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = interpolate(
    frame,
    [startFrame, startFrame + Math.round(0.85 * fps)],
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
        alignItems: "baseline",
        gap: 18,
        opacity: interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: `0px ${interpolate(frame, [startFrame, startFrame + 14], [18, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })}px`,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.display,
          fontSize: isPortrait ? 126 : 144,
          fontWeight: 700,
          lineHeight: 0.9,
          color: COLORS.terracottaDeep,
          letterSpacing: "-0.04em",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {Math.round(STUDY_OVERVIEW.breakupRatePercent * p)}%
      </span>
      <span
        style={{
          fontFamily: FONTS.sans,
          fontSize: isPortrait ? 28 : 32,
          fontWeight: 800,
          color: COLORS.ink,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        Broke Up
      </span>
    </div>
  );
};

export const SceneB1ColdOpen: React.FC = () => {
  const { width, height, fps } = useVideoConfig();
  const layout = getLayoutMetrics(width, height);

  // b1_cold_open beats: [0.0s, 2.84s ("33 years, 37,761 people"), 8.60s ("34% broke up")]
  const statsBeat = Math.round(2.9 * fps);
  const splitBeat = Math.round(8.6 * fps);

  return (
    <AbsoluteFill>
      <Audio from={8} src={staticFile("audio/b1_cold_open.mp3")} />
      <RisoPaperBackdrop accentColor={COLORS.terracotta} sceneIndex={0} totalScenes={7} />

      <AbsoluteFill
        style={{
          padding: `${layout.padY}px ${layout.padX}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <VoxHeaderBar
          indexLabel="01"
          topic="Meta-Analysis · 1973–2006"
          accent={COLORS.terracottaDeep}
        />

        <div
          style={{
            display: "flex",
            flexDirection: layout.isPortrait ? "column" : "row",
            alignItems: layout.isPortrait ? "stretch" : "center",
            justifyContent: layout.isPortrait ? "center" : "space-between",
            gap: layout.isPortrait ? 90 : 72,
            flex: 1,
          }}
        >
          <div
            style={{
              flex: layout.isPortrait ? undefined : 1.08,
              display: "flex",
              flexDirection: "column",
              gap: layout.isPortrait ? 34 : 44,
            }}
          >
            <RisoHeadline fontSize={layout.isPortrait ? 86 : 100} delayFrames={4}>
              It&apos;s not{" "}
              <span
                style={{
                  fontFamily: FONTS.displayItalic,
                  fontStyle: "italic",
                  color: COLORS.terracottaDeep,
                }}
              >
                what you think.
              </span>
            </RisoHeadline>

            <div style={{ display: "flex", flexDirection: "row", gap: layout.isPortrait ? 20 : 32 }}>
              <InlineStatMetric
                target={STUDY_OVERVIEW.yearsSpan}
                suffix=" yrs"
                label="Tracked"
                accent={COLORS.terracotta}
                delayFrames={statsBeat}
                isPortrait={layout.isPortrait}
              />
              <InlineStatMetric
                target={STUDY_OVERVIEW.participants}
                label="People"
                accent={COLORS.marigoldDeep}
                delayFrames={statsBeat + Math.round(0.9 * fps)}
                isPortrait={layout.isPortrait}
              />
              <InlineStatMetric
                target={STUDY_OVERVIEW.studies}
                label="Studies"
                accent={COLORS.teal}
                delayFrames={statsBeat + Math.round(1.9 * fps)}
                isPortrait={layout.isPortrait}
              />
            </div>
          </div>

          <div
            style={{
              flex: layout.isPortrait ? undefined : 0.92,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: layout.isPortrait ? 28 : 24,
            }}
          >
            <CoupleSplitPictogram
              splitStartFrame={splitBeat}
              width={layout.isPortrait ? 650 : 620}
            />
            <HeroBreakupStat startFrame={splitBeat} isPortrait={layout.isPortrait} />
          </div>
        </div>

        <EditorialFooter />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
