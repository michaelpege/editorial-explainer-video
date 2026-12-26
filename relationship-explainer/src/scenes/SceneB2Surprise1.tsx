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
import { PersonalityHeadSvg } from "../components/RisoIllustrations";
import {
  COLORS,
  FONTS,
  colorByMagnitude,
  getLayoutMetrics,
  sizeByMagnitude,
} from "../theme";

/**
 * Vox Zero-Axis Lollipop Plot combining Big Five + Self-Esteem (near zero)
 * alongside Anxious (+0.14), Conflict (+0.16), and Avoidant (+0.21) — all small!
 */
const Surprise1LollipopChart: React.FC<{ readonly isPortrait: boolean }> = ({
  isPortrait,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // b2_surprise1 beats: [0.0s ("Big Five & self-esteem near-zero"), 5.47s ("anxious, avoidant, conflict small")]
  const rows = [
    { label: "Extraversion", d: -0.008, delay: 1.4 },
    { label: "Neuroticism", d: 0.014, delay: 2.0 },
    { label: "Self-Esteem", d: 0.029, delay: 2.6 },
    { label: "Openness", d: 0.086, delay: 3.2 },
    { label: "Anxious Attachment", d: 0.142, delay: 5.7 },
    { label: "Everyday Conflict", d: 0.161, delay: 6.5 },
    { label: "Avoidant Attachment", d: 0.214, delay: 7.3 },
  ];

  const svgW = isPortrait ? 880 : 940;
  const rowH = isPortrait ? 86 : 74;
  const svgH = rows.length * rowH + 64;
  const zeroX = isPortrait ? 390 : 410;
  const maxTrack = isPortrait ? 390 : 420; // Represents d = +0.50 (Moderate)

  return (
    <svg width="100%" viewBox={`0 0 ${svgW} ${svgH}`} style={{ overflow: "visible" }}>
      <line x1={zeroX} y1={12} x2={zeroX} y2={svgH - 36} stroke={COLORS.ink} strokeWidth="3" />
      <text x={zeroX} y={svgH - 8} textAnchor="middle" fontFamily={FONTS.sans} fontSize={19} fontWeight="800" fill={COLORS.ink}>
        ZERO (d = 0.00)
      </text>

      <line
        x1={zeroX + maxTrack * 0.4}
        y1={18}
        x2={zeroX + maxTrack * 0.4}
        y2={svgH - 36}
        stroke={COLORS.hairlineStrong}
        strokeWidth="1.5"
        strokeDasharray="5 6"
      />
      <text x={zeroX + maxTrack * 0.4} y={svgH - 8} textAnchor="middle" fontFamily={FONTS.sans} fontSize={17} fontWeight="700" fill={COLORS.inkSubtle}>
        +0.20 (Small)
      </text>

      <line
        x1={zeroX + maxTrack}
        y1={18}
        x2={zeroX + maxTrack}
        y2={svgH - 36}
        stroke={COLORS.hairlineStrong}
        strokeWidth="1.5"
        strokeDasharray="5 6"
      />
      <text x={zeroX + maxTrack} y={svgH - 8} textAnchor="middle" fontFamily={FONTS.sans} fontSize={17} fontWeight="700" fill={COLORS.inkSubtle}>
        +0.50 (Mod)
      </text>

      {rows.map((item, idx) => {
        const y = 34 + idx * rowH;
        const startF = Math.round(item.delay * fps);
        const p = interpolate(frame, [startF, startF + Math.round(0.55 * fps)], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });

        const absD = Math.abs(item.d);
        const intensity = Math.min(1, absD / 0.24);
        const dotColor = colorByMagnitude("terracotta", intensity);
        const radius = sizeByMagnitude(9, 24, intensity);
        const numSize = Math.round(sizeByMagnitude(22, 32, intensity));
        const targetX = zeroX + (item.d / 0.5) * maxTrack * p;
        const sign = item.d >= 0 ? "+" : "−";

        return (
          <g key={item.label} opacity={Math.min(1, p * 1.4)}>
            <line x1={20} y1={y} x2={svgW - 10} y2={y} stroke={COLORS.hairline} strokeWidth="1" />
            <text
              x={zeroX - 24}
              y={y + 8}
              textAnchor="end"
              fontFamily={FONTS.sans}
              fontSize={intensity > 0.5 ? 25 : 23}
              fontWeight={intensity > 0.5 ? 800 : 600}
              fill={intensity > 0.5 ? COLORS.ink : COLORS.inkMuted}
            >
              {item.label}
            </text>
            <line
              x1={zeroX}
              y1={y}
              x2={targetX}
              y2={y}
              stroke={dotColor}
              strokeWidth={sizeByMagnitude(3, 8, intensity)}
              strokeLinecap="round"
            />
            <circle
              cx={targetX}
              cy={y}
              r={radius * p}
              fill={dotColor}
              stroke={COLORS.ink}
              strokeWidth={intensity > 0.5 ? 2.5 : 1.5}
            />
            <text
              x={Math.max(zeroX + 26, targetX + radius + 16)}
              y={y + numSize * 0.34}
              fontFamily={FONTS.sans}
              fontSize={numSize}
              fontWeight="800"
              fill={intensity > 0.45 ? dotColor : COLORS.inkSubtle}
            >
              {sign}
              {absD.toFixed(2)}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const SceneB2Surprise1: React.FC = () => {
  const { width, height } = useVideoConfig();
  const layout = getLayoutMetrics(width, height);

  return (
    <AbsoluteFill>
      <Audio from={8} src={staticFile("audio/b2_surprise1.mp3")} />
      <RisoPaperBackdrop accentColor={COLORS.marigold} sceneIndex={1} totalScenes={7} />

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
          indexLabel="02"
          topic="Surprise 01 · Near-Zero & Small Effects"
          rightTag="Cohen's d (Table 1)"
          accent={COLORS.marigoldDeep}
        />

        <div
          style={{
            display: "flex",
            flexDirection: layout.isPortrait ? "column" : "row",
            alignItems: layout.isPortrait ? "stretch" : "center",
            justifyContent: layout.isPortrait ? "center" : "space-between",
            gap: layout.isPortrait ? 38 : 52,
            flex: 1,
          }}
        >
          <div
            style={{
              flex: layout.isPortrait ? undefined : 0.78,
              display: "flex",
              flexDirection: "column",
              alignItems: layout.isPortrait ? "center" : "flex-start",
              gap: layout.isPortrait ? 20 : 28,
            }}
          >
            <RisoHeadline
              fontSize={layout.isPortrait ? 70 : 76}
              delayFrames={4}
              align={layout.isPortrait ? "center" : "left"}
            >
              Personality &amp; fights{" "}
              <span
                style={{
                  fontFamily: FONTS.displayItalic,
                  fontStyle: "italic",
                  color: COLORS.inkMuted,
                }}
              >
                barely register.
              </span>
            </RisoHeadline>

            <PersonalityHeadSvg size={layout.isPortrait ? 290 : 350} />
          </div>

          <div style={{ flex: layout.isPortrait ? undefined : 1.22 }}>
            <Surprise1LollipopChart isPortrait={layout.isPortrait} />
          </div>
        </div>

        <EditorialFooter text="Big Five traits & self-esteem: all non-significant (|d| ≤ 0.09) · Conflict: d = +0.16 (Table 1)" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
