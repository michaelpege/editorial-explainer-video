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
import { BREAKUP_CURVE_SAMPLES, STUDY_OVERVIEW } from "../data/paperData";
import {
  COLORS,
  FONTS,
  colorByMagnitude,
  getLayoutMetrics,
  sizeByMagnitude,
} from "../theme";

const VoxDecaySlopeChart: React.FC<{
  readonly delayFrames: number;
  readonly isPortrait: boolean;
}> = ({ delayFrames, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = interpolate(
    frame,
    [delayFrames, delayFrames + Math.round(2.0 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );

  const svgW = isPortrait ? 880 : 1540;
  const svgH = isPortrait ? 370 : 280;
  const padL = 82;
  const padR = 72;
  const padT = 44;
  const padB = 54;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const xFor = (weeks: number) => padL + (weeks / 160) * plotW;
  const yFor = (pct: number) => padT + ((50 - pct) / 30) * plotH;

  const pts2 = BREAKUP_CURVE_SAMPLES.map((s) => `${xFor(s.weeks)},${yFor(s.lag2Yr)}`).join(" ");
  const pts1 = BREAKUP_CURVE_SAMPLES.map((s) => `${xFor(s.weeks)},${yFor(s.lag1Yr)}`).join(" ");
  const dashLen = 1700;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          <span style={{ fontFamily: FONTS.sans, fontSize: 20, fontWeight: 800, color: COLORS.terracottaDeep }}>
            ● 2-Year Follow-Up
          </span>
          <span style={{ fontFamily: FONTS.sans, fontSize: 20, fontWeight: 800, color: COLORS.tealDeep }}>
            ● 1-Year Follow-Up
          </span>
        </div>

        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 20,
            fontWeight: 700,
            color: COLORS.inkMuted,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          Ŷ = 0.079·lag − 0.101·duration + 37.53 · <strong style={{ color: COLORS.ink }}>R² = 0.59</strong>
        </span>
      </div>

      <svg
        width="100%"
        height={isPortrait ? 350 : 270}
        viewBox={`0 0 ${svgW} ${svgH}`}
        preserveAspectRatio="xMidYMid meet"
        style={{ overflow: "visible" }}
      >
        {[20, 30, 40, 50].map((pct) => {
          const y = yFor(pct);
          return (
            <g key={pct}>
              <line x1={padL} y1={y} x2={svgW - padR} y2={y} stroke={COLORS.hairline} strokeWidth="1.5" strokeDasharray="6 6" />
              <text x={padL - 16} y={y + 7} textAnchor="end" fontFamily={FONTS.sans} fontSize={19} fontWeight="700" fill={COLORS.inkSubtle}>
                {pct}%
              </text>
            </g>
          );
        })}

        <polyline
          points={pts2}
          fill="none"
          stroke={COLORS.terracotta}
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeDasharray={dashLen}
          strokeDashoffset={dashLen * (1 - p)}
        />
        <polyline
          points={pts1}
          fill="none"
          stroke={COLORS.teal}
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeDasharray={dashLen}
          strokeDashoffset={dashLen * (1 - p)}
        />

        {BREAKUP_CURVE_SAMPLES.map((pt, idx) => {
          const cx = xFor(pt.weeks);
          const cy2 = yFor(pt.lag2Yr);
          const cy1 = yFor(pt.lag1Yr);
          const nodeAlpha = interpolate(p, [idx * 0.16, idx * 0.16 + 0.25], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const risk2 = (pt.lag2Yr - 20) / 30;
          const risk1 = (pt.lag1Yr - 20) / 30;
          const r2 = sizeByMagnitude(8, 17, risk2);
          const r1 = sizeByMagnitude(8, 15, risk1);

          return (
            <g key={pt.durationLabel}>
              <text x={cx} y={svgH - 12} textAnchor="middle" fontFamily={FONTS.sans} fontSize={20} fontWeight="700" fill={COLORS.ink}>
                {pt.durationLabel}
              </text>

              <circle cx={cx} cy={cy2} r={r2} fill={colorByMagnitude("terracotta", risk2)} stroke={COLORS.ink} strokeWidth={2.5} opacity={nodeAlpha} />
              {(idx === 0 || idx === BREAKUP_CURVE_SAMPLES.length - 1) && (
                <text x={cx} y={cy2 - r2 - 10} textAnchor="middle" fontFamily={FONTS.sans} fontSize={idx === 0 ? 26 : 22} fontWeight="800" fill={COLORS.terracottaDeep} opacity={nodeAlpha}>
                  {pt.lag2Yr.toFixed(1)}%
                </text>
              )}

              <circle cx={cx} cy={cy1} r={r1} fill={colorByMagnitude("teal", 1 - risk1 * 0.4)} stroke={COLORS.ink} strokeWidth={2.5} opacity={nodeAlpha} />
              {(idx === 0 || idx === BREAKUP_CURVE_SAMPLES.length - 1) && (
                <text x={cx} y={cy1 + r1 + 26} textAnchor="middle" fontFamily={FONTS.sans} fontSize={idx === 0 ? 23 : 25} fontWeight="800" fill={COLORS.tealDeep} opacity={nodeAlpha}>
                  {pt.lag1Yr.toFixed(1)}%
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const ScaledPillarBlock: React.FC<{
  readonly title: string;
  readonly d: number;
  readonly bg: string;
  readonly textColor: string;
  readonly flexWeight: number;
  readonly delayFrames: number;
  readonly isPortrait: boolean;
}> = ({ title, d, bg, textColor, flexWeight, delayFrames, isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = interpolate(
    frame,
    [delayFrames, delayFrames + Math.round(0.45 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );

  const intensity = Math.abs(d);
  const numSize = Math.round(sizeByMagnitude(36, 52, (intensity - 0.4) / 0.45));

  return (
    <div
      style={{
        flex: isPortrait ? undefined : flexWeight,
        backgroundColor: bg,
        color: textColor,
        border: `2.5px solid ${COLORS.ink}`,
        borderRadius: 18,
        padding: isPortrait ? "20px 26px" : "22px 26px",
        display: "flex",
        flexDirection: isPortrait ? "row" : "column",
        justifyContent: "space-between",
        alignItems: isPortrait ? "center" : "flex-start",
        gap: 6,
        opacity: p,
        translate: `0px ${interpolate(p, [0, 1], [22, 0])}px`,
      }}
    >
      <span style={{ fontFamily: FONTS.display, fontSize: isPortrait ? 34 : 32, fontWeight: 700, lineHeight: 1.05 }}>
        {title}
      </span>
      <span style={{ fontFamily: FONTS.sans, fontSize: numSize, fontWeight: 800, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
        d = −{Math.abs(d).toFixed(2)}
      </span>
    </div>
  );
};

export const SceneB7Closing: React.FC = () => {
  const { width, height, fps } = useVideoConfig();
  const layout = getLayoutMetrics(width, height);

  // b7_closing beats: [0.0s ("45% down to 26%"), 6.48s ("commitment, shared identity, people in your corner")]
  return (
    <AbsoluteFill>
      <Audio from={8} src={staticFile("audio/b7_closing.mp3")} />
      <RisoPaperBackdrop accentColor={COLORS.teal} sceneIndex={6} totalScenes={7} />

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
          indexLabel="07"
          topic="Time & Takeaway"
          rightTag="Table 4 · What Endures"
          accent={COLORS.tealDeep}
        />

        <RisoHeadline fontSize={layout.isPortrait ? 70 : 76} delayFrames={4}>
          What makes love{" "}
          <span
            style={{
              fontFamily: FONTS.displayItalic,
              fontStyle: "italic",
              color: COLORS.tealDeep,
            }}
          >
            endure.
          </span>
        </RisoHeadline>

        <VoxDecaySlopeChart delayFrames={Math.round(0.4 * fps)} isPortrait={layout.isPortrait} />

        <div
          style={{
            display: "flex",
            flexDirection: layout.isPortrait ? "column" : "row",
            gap: layout.isPortrait ? 14 : 20,
          }}
        >
          <ScaledPillarBlock
            title="Commitment"
            d={-0.8}
            bg={COLORS.teal}
            textColor={COLORS.paperCard}
            flexWeight={1.22}
            delayFrames={Math.round(7.4 * fps)}
            isPortrait={layout.isPortrait}
          />
          <ScaledPillarBlock
            title="Shared Identity"
            d={-0.7}
            bg={COLORS.marigold}
            textColor={COLORS.ink}
            flexWeight={1.06}
            delayFrames={Math.round(8.3 * fps)}
            isPortrait={layout.isPortrait}
          />
          <ScaledPillarBlock
            title="Your Circle"
            d={-0.5}
            bg={COLORS.terracotta}
            textColor={COLORS.paperCard}
            flexWeight={0.86}
            delayFrames={Math.round(9.2 * fps)}
            isPortrait={layout.isPortrait}
          />
        </div>

        <EditorialFooter
          text={`${STUDY_OVERVIEW.citation}, 17, 377–390 · DOI: 10.1111/j.1475-6811.2010.01285.x`}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
