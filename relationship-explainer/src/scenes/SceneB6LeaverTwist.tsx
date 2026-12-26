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
import { LeaverAsymmetrySvg } from "../components/RisoIllustrations";
import { COLORS, FONTS, getLayoutMetrics } from "../theme";

const TakeawayStrip: React.FC<{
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
        flexDirection: isPortrait ? "column" : "row",
        justifyContent: "space-between",
        alignItems: isPortrait ? "flex-start" : "center",
        gap: 16,
        paddingTop: 18,
        borderTop: `2px solid ${COLORS.ink}`,
        opacity: p,
        translate: `0px ${interpolate(p, [0, 1], [14, 0])}px`,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.sans,
          fontSize: isPortrait ? 24 : 26,
          fontWeight: 800,
          color: COLORS.tealDeep,
        }}
      >
        Initial Commitment: Stayers ≈ Left Behind
      </span>
      <span
        style={{
          fontFamily: FONTS.sans,
          fontSize: isPortrait ? 24 : 26,
          fontWeight: 800,
          color: COLORS.terracottaDeep,
        }}
      >
        Only the Instigator Drops First
      </span>
    </div>
  );
};

export const SceneB6LeaverTwist: React.FC = () => {
  const { width, height, fps } = useVideoConfig();
  const layout = getLayoutMetrics(width, height);

  // b6_leaver_twist beats: [0.0s ("One last twist"), 3.09s ("People who get left start just as committed... only leaver drops")]
  const dropBeat = Math.round(5.6 * fps);

  return (
    <AbsoluteFill>
      <Audio from={8} src={staticFile("audio/b6_leaver_twist.mp3")} />
      <RisoPaperBackdrop accentColor={COLORS.terracotta} sceneIndex={5} totalScenes={7} />

      <AbsoluteFill
        style={{
          padding: `${layout.padY}px ${layout.padX}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: layout.isPortrait ? 32 : 20,
        }}
      >
        <VoxHeaderBar
          indexLabel="06"
          topic="The Twist · Breakup Asymmetry"
          rightTag="Time 1 Commitment"
          accent={COLORS.terracottaDeep}
        />

        <RisoHeadline fontSize={layout.isPortrait ? 72 : 82} delayFrames={4}>
          Only the{" "}
          <span
            style={{
              fontFamily: FONTS.displayItalic,
              fontStyle: "italic",
              color: COLORS.terracottaDeep,
            }}
          >
            leaver
          </span>{" "}
          signals it.
        </RisoHeadline>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <LeaverAsymmetrySvg
            dropStartFrame={dropBeat}
            width={layout.isPortrait ? 900 : 1220}
          />
        </div>

        <TakeawayStrip delayFrames={dropBeat + 14} isPortrait={layout.isPortrait} />

        <EditorialFooter text="Le et al. (2010), pp. 387–388 · Citing Rusbult et al. (1998) & VanderDrift, Agnew, & Wilson (2009)" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
