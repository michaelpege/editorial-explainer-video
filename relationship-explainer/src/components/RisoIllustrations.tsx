import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../theme";

/**
 * Shared SVG filter for authentic Editorial Ink & Wash line wobble.
 * Steps seed subtly every 6 frames (~5fps hand-drawn line boil) for organic analog warmth.
 */
const InkWobbleFilter: React.FC<{ readonly id: string; readonly scale?: number }> = ({
  id,
  scale = 2.5,
}) => {
  const frame = useCurrentFrame();
  const boilSeed = Math.floor(frame / 6) % 4;
  const freq = 0.042 + boilSeed * 0.002;

  return (
    <defs>
      <filter id={id} x="-12%" y="-12%" width="124%" height="124%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency={freq}
          numOctaves={3}
          seed={boilSeed + 1}
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale={scale}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  );
};

/**
 * 1. Editorial Ink & Wash 3-Couple Pictogram (Script B, Slide 1)
 */
export const CoupleSplitPictogram: React.FC<{
  readonly splitStartFrame: number;
  readonly width?: number;
}> = ({ splitStartFrame, width = 560 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const splitProgress = interpolate(
    frame,
    [splitStartFrame, splitStartFrame + Math.round(0.85 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );

  const drift = splitProgress * 16;

  const renderIntactCouple = (tx: number, appearStart: number) => {
    const alpha = interpolate(frame, [appearStart, appearStart + 16], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <g transform={`translate(${tx}, 24)`} opacity={alpha}>
        <ellipse cx="32" cy="74" rx="26" ry="30" fill={COLORS.teal} opacity="0.30" />
        <ellipse cx="70" cy="76" rx="26" ry="30" fill={COLORS.tealDeep} opacity="0.24" />
        <circle cx="50" cy="24" r="15" fill={COLORS.marigold} opacity="0.36" />

        <path
          d="M17,40 C17,24 41,24 41,40 C41,51 35,56 29,56 C23,56 17,51 17,40 Z"
          fill="none"
          stroke={COLORS.ink}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M6,104 C8,74 18,62 29,62 C40,62 49,74 51,104"
          fill="none"
          stroke={COLORS.ink}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path d="M27,40 Q31,43 35,40" fill="none" stroke={COLORS.ink} strokeWidth="1.8" strokeLinecap="round" />

        <path
          d="M57,40 C57,24 81,24 81,40 C81,51 75,56 69,56 C63,56 57,51 57,40 Z"
          fill="none"
          stroke={COLORS.ink}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M47,104 C49,74 58,62 69,62 C80,62 90,74 92,104"
          fill="none"
          stroke={COLORS.ink}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path d="M63,40 Q67,43 71,40" fill="none" stroke={COLORS.ink} strokeWidth="1.8" strokeLinecap="round" />

        <path
          d="M49,21 C46,14 38,16 40,23 C42,29 49,34 49,34 C49,34 56,29 58,23 C60,16 52,14 49,21 Z"
          fill="none"
          stroke={COLORS.marigoldDeep}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    );
  };

  return (
    <svg width={width} viewBox="0 0 430 185" style={{ overflow: "visible" }}>
      <InkWobbleFilter id="ink-couple-wobble" scale={2.3} />

      <g filter="url(#ink-couple-wobble)">
        {renderIntactCouple(16, 4)}
        {renderIntactCouple(156, 10)}

        <g
          transform="translate(298, 24)"
          opacity={interpolate(frame, [16, 32], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        >
          <g transform={`translate(${-drift}, 0)`}>
            <ellipse cx="29" cy="74" rx="25" ry="30" fill={COLORS.terracotta} opacity="0.34" />
            <path
              d="M17,40 C17,24 41,24 41,40 C41,51 35,56 29,56 C23,56 17,51 17,40 Z"
              fill="none"
              stroke={COLORS.ink}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M6,104 C8,74 18,62 29,62 C40,62 49,74 51,104"
              fill="none"
              stroke={COLORS.ink}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>

          <line
            x1="49"
            y1="8"
            x2="49"
            y2={8 + splitProgress * 108}
            stroke={COLORS.terracottaDeep}
            strokeWidth="2.6"
            strokeDasharray="6 6"
            strokeLinecap="round"
            opacity={splitProgress}
          />

          <g transform={`translate(${drift}, 0)`}>
            <ellipse cx="70" cy="74" rx="25" ry="30" fill={COLORS.terracotta} opacity="0.24" />
            <path
              d="M57,40 C57,24 81,24 81,40 C81,51 75,56 69,56 C63,56 57,51 57,40 Z"
              fill="none"
              stroke={COLORS.ink}
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M47,104 C49,74 58,62 69,62 C80,62 90,74 92,104"
              fill="none"
              stroke={COLORS.ink}
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.72"
            />
          </g>
        </g>
      </g>

      <text
        x="347"
        y="168"
        textAnchor="middle"
        fontFamily={FONTS.sans}
        fontSize="16"
        fontWeight="800"
        fill={COLORS.terracottaDeep}
        letterSpacing="0.06em"
        opacity={splitProgress}
      >
        1 IN 3 SPLIT
      </text>
    </svg>
  );
};

/**
 * 2. Editorial Ink & Wash Head Profile (Script B, Slide 2)
 */
export const PersonalityHeadSvg: React.FC<{ readonly size?: number }> = ({
  size = 330,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drift = interpolate(frame, [0, 10 * fps], [0, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatA = Math.sin((frame / fps) * 2.0) * 5;
  const floatB = Math.cos((frame / fps) * 1.6) * 5;

  return (
    <svg width={size} height={size} viewBox="0 0 260 260" style={{ overflow: "visible" }}>
      <InkWobbleFilter id="ink-head-wobble" scale={2.5} />

      <g filter="url(#ink-head-wobble)">
        <ellipse cx="122" cy="132" rx="84" ry="76" fill={COLORS.marigold} opacity="0.22" />
        <ellipse cx="108" cy="112" rx="46" ry="38" fill={COLORS.teal} opacity="0.18" />

        <path
          d="M84,222 L84,186 C64,174 52,152 52,126 C52,82 84,50 126,50 C162,50 186,72 190,104 L204,128 C207,133 204,139 197,140 L189,142 L187,164 C185,180 172,190 154,190 L144,190 L144,222"
          fill="none"
          stroke={COLORS.ink}
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <g stroke={COLORS.ink} strokeWidth="1.5" opacity="0.32" strokeLinecap="round">
          <line x1="94" y1="194" x2="112" y2="180" />
          <line x1="94" y1="205" x2="122" y2="182" />
          <line x1="96" y1="215" x2="132" y2="186" />
          <line x1="158" y1="168" x2="174" y2="154" />
          <line x1="164" y1="176" x2="180" y2="162" />
        </g>

        <rect x="82" y="92" width="28" height="28" rx="5" fill={COLORS.stone} opacity="0.45" stroke={COLORS.ink} strokeWidth="2.2" />
        <rect x="116" y="84" width="32" height="32" rx="5" fill={COLORS.marigold} opacity="0.45" stroke={COLORS.ink} strokeWidth="2.2" />
        <circle cx="102" cy="140" r="14" fill={COLORS.teal} opacity="0.34" stroke={COLORS.ink} strokeWidth="2.2" />
        <rect x="124" y="124" width="26" height="26" rx="4" fill={COLORS.stone} opacity="0.36" stroke={COLORS.ink} strokeWidth="2.2" />

        <g transform={`translate(${-drift * 0.8}, ${floatA - drift * 0.4})`} opacity="0.65">
          <rect x="30" y="62" width="20" height="20" rx="4" fill={COLORS.stone} opacity="0.5" stroke={COLORS.ink} strokeWidth="2" />
        </g>
        <g transform={`translate(${-drift * 1.1}, ${floatB})`} opacity="0.55">
          <circle cx="22" cy="108" r="10" fill={COLORS.marigold} opacity="0.55" stroke={COLORS.ink} strokeWidth="2" />
        </g>
        <g transform={`translate(${-drift * 0.6}, ${-floatA - 4})`} opacity="0.5">
          <rect x="44" y="30" width="15" height="15" rx="3" fill={COLORS.teal} opacity="0.4" stroke={COLORS.ink} strokeWidth="1.8" />
        </g>
      </g>
    </svg>
  );
};

/**
 * 3. Editorial Ink & Wash Rose-Colored Glasses (Script B, Slide 4)
 */
export const RoseGlassesSvg: React.FC<{
  readonly delayFrames: number;
  readonly width?: number;
}> = ({ delayFrames, width = 280 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = interpolate(
    frame,
    [delayFrames, delayFrames + Math.round(0.55 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );
  const tilt = Math.sin((frame / fps) * 1.8) * 2.2;

  return (
    <svg
      width={width}
      viewBox="0 0 280 125"
      style={{
        opacity: enter,
        scale: interpolate(enter, [0, 1], [0.88, 1]),
        rotate: `${tilt}deg`,
        overflow: "visible",
      }}
    >
      <InkWobbleFilter id="ink-glasses-wobble" scale={2.4} />

      <g filter="url(#ink-glasses-wobble)">
        <ellipse cx="86" cy="64" rx="44" ry="39" fill={COLORS.terracotta} opacity="0.34" />
        <ellipse cx="198" cy="62" rx="44" ry="39" fill={COLORS.terracotta} opacity="0.34" />
        <ellipse cx="140" cy="62" rx="115" ry="42" fill={COLORS.marigold} opacity="0.14" />

        <circle cx="84" cy="60" r="40" fill="none" stroke={COLORS.ink} strokeWidth="3.8" />
        <circle cx="196" cy="60" r="40" fill="none" stroke={COLORS.ink} strokeWidth="3.8" />
        <path d="M124,58 Q140,42 156,58" fill="none" stroke={COLORS.ink} strokeWidth="3.8" strokeLinecap="round" />
        <line x1="20" y1="54" x2="44" y2="58" stroke={COLORS.ink} strokeWidth="3.6" strokeLinecap="round" />
        <line x1="236" y1="58" x2="260" y2="54" stroke={COLORS.ink} strokeWidth="3.6" strokeLinecap="round" />

        <g stroke={COLORS.ink} strokeWidth="2" opacity="0.45" strokeLinecap="round">
          <line x1="62" y1="48" x2="76" y2="34" />
          <line x1="68" y1="55" x2="84" y2="39" />
          <line x1="174" y1="48" x2="188" y2="34" />
          <line x1="180" y1="55" x2="196" y2="39" />
        </g>
      </g>
    </svg>
  );
};

/**
 * 4. Editorial Ink & Wash IOS Self-Overlap Venn Diagram (Script B, Slide 4)
 */
export const IosVennRisoSvg: React.FC<{
  readonly mergeStartFrame: number;
  readonly width?: number;
}> = ({ mergeStartFrame, width = 320 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const merge = interpolate(
    frame,
    [mergeStartFrame, mergeStartFrame + Math.round(1.5 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );

  const leftCx = interpolate(merge, [0, 1], [82, 114]);
  const rightCx = interpolate(merge, [0, 1], [238, 206]);

  return (
    <svg width={width} viewBox="0 0 320 170" style={{ overflow: "visible" }}>
      <InkWobbleFilter id="ink-venn-wobble" scale={2.4} />

      <g filter="url(#ink-venn-wobble)">
        <ellipse cx={leftCx - 3} cy={88} rx={66} ry={62} fill={COLORS.teal} opacity="0.28" />
        <ellipse cx={rightCx + 3} cy={84} rx={66} ry={62} fill={COLORS.terracotta} opacity="0.26" />
        <circle cx={leftCx} cy={86} r={63} fill="none" stroke={COLORS.ink} strokeWidth="3.2" />
        <circle cx={rightCx} cy={86} r={63} fill="none" stroke={COLORS.ink} strokeWidth="3.2" />
      </g>

      <text x={leftCx - 18} y={92} textAnchor="middle" fontFamily={FONTS.sans} fontSize="20" fontWeight="800" fill={COLORS.ink}>
        Self
      </text>
      <text x={rightCx + 18} y={92} textAnchor="middle" fontFamily={FONTS.sans} fontSize="20" fontWeight="800" fill={COLORS.ink}>
        Other
      </text>
    </svg>
  );
};

/**
 * 5. Editorial Ink & Wash Social Circle Constellation (Script B, Slide 5)
 */
export const SocialCircleRisoSvg: React.FC<{
  readonly delayFrames: number;
  readonly size?: number;
}> = ({ delayFrames, size = 360 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nodes = [
    { angle: -90, color: COLORS.teal },
    { angle: -30, color: COLORS.marigold },
    { angle: 30, color: COLORS.terracotta },
    { angle: 90, color: COLORS.teal },
    { angle: 150, color: COLORS.marigold },
    { angle: 210, color: COLORS.terracotta },
  ];

  const gentleSpin = interpolate(frame, [0, 14 * fps], [0, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg width={size} height={size} viewBox="0 0 300 300" style={{ overflow: "visible" }}>
      <InkWobbleFilter id="ink-circle-wobble" scale={2.4} />

      <g filter="url(#ink-circle-wobble)">
        <circle
          cx="150"
          cy="150"
          r="112"
          fill="none"
          stroke={COLORS.ink}
          strokeOpacity="0.4"
          strokeWidth="2.2"
          strokeDasharray="7 7"
        />

        <g transform={`rotate(${gentleSpin} 150 150)`}>
          {nodes.map((node, i) => {
            const rad = (node.angle * Math.PI) / 180;
            const nx = 150 + Math.cos(rad) * 112;
            const ny = 150 + Math.sin(rad) * 112;
            const nodeStart = delayFrames + i * 4;
            const p = interpolate(frame, [nodeStart, nodeStart + 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            });
            return (
              <g key={node.angle} opacity={p}>
                <line
                  x1="150"
                  y1="150"
                  x2={150 + (nx - 150) * p}
                  y2={150 + (ny - 150) * p}
                  stroke={COLORS.ink}
                  strokeWidth="1.8"
                  strokeDasharray="4 5"
                  opacity="0.45"
                />
                <circle cx={nx + 2} cy={ny + 2} r={24} fill={node.color} opacity="0.38" />
                <circle cx={nx} cy={ny} r={21} fill="none" stroke={COLORS.ink} strokeWidth="2.8" />
                <circle cx={nx} cy={ny - 5} r="5.5" fill="none" stroke={COLORS.ink} strokeWidth="2.2" />
                <path
                  d={`M${nx - 10},${ny + 12} C${nx - 10},${ny + 3} ${nx + 10},${ny + 3} ${nx + 10},${ny + 12}`}
                  fill="none"
                  stroke={COLORS.ink}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </g>

        <circle cx="152" cy="152" r="54" fill={COLORS.marigold} opacity="0.22" />
        <circle cx="150" cy="150" r="50" fill={COLORS.paperCard} stroke={COLORS.ink} strokeWidth="3.4" />
        <ellipse cx="136" cy="156" rx="16" ry="20" fill={COLORS.teal} opacity="0.34" />
        <ellipse cx="164" cy="156" rx="16" ry="20" fill={COLORS.terracotta} opacity="0.34" />
        <circle cx="136" cy="142" r="10" fill="none" stroke={COLORS.ink} strokeWidth="2.6" />
        <path d="M121,173 C122,156 150,156 151,173" fill="none" stroke={COLORS.ink} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="164" cy="142" r="10" fill="none" stroke={COLORS.ink} strokeWidth="2.6" />
        <path d="M149,173 C150,156 178,156 179,173" fill="none" stroke={COLORS.ink} strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * 6. Editorial Ink & Wash Leaver Asymmetry Illustration (Script B, Slide 6)
 */
export const LeaverAsymmetrySvg: React.FC<{
  readonly dropStartFrame: number;
  readonly width?: number;
}> = ({ dropStartFrame, width = 880 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = interpolate(frame, [6, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const drop = interpolate(
    frame,
    [dropStartFrame, dropStartFrame + Math.round(1.0 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );

  const leaverBarH = interpolate(drop, [0, 1], [155, 52]);
  const leaverShiftX = drop * 26;

  return (
    <svg width={width} viewBox="0 0 760 330" style={{ overflow: "visible" }}>
      <InkWobbleFilter id="ink-leaver-wobble" scale={2.4} />

      <g filter="url(#ink-leaver-wobble)" opacity={intro}>
        <line x1="30" y1="268" x2="730" y2="268" stroke={COLORS.ink} strokeWidth="3" strokeLinecap="round" />

        {/* Group 1: Stayers */}
        <g transform="translate(80, 0)">
          <rect x="24" y={268 - 160 * intro} width="112" height={160 * intro} rx="10" fill={COLORS.teal} opacity="0.34" />
          <rect x="20" y={268 - 160 * intro} width="112" height={160 * intro} rx="10" fill="none" stroke={COLORS.ink} strokeWidth="3.2" />
          <circle cx="56" cy="54" r="14" fill="none" stroke={COLORS.ink} strokeWidth="2.8" />
          <path d="M36,104 C38,78 74,78 76,104" fill="none" stroke={COLORS.ink} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="96" cy="54" r="14" fill="none" stroke={COLORS.ink} strokeWidth="2.8" />
          <path d="M76,104 C78,78 114,78 116,104" fill="none" stroke={COLORS.ink} strokeWidth="2.8" strokeLinecap="round" />
        </g>

        <text x="284" y="196" textAnchor="middle" fontFamily={FONTS.display} fontSize="46" fontWeight="700" fill={COLORS.tealDeep}>
          ≈
        </text>

        {/* Group 2: Left Behind */}
        <g transform="translate(334, 0)">
          <rect x="24" y={268 - 154 * intro} width="112" height={154 * intro} rx="10" fill={COLORS.teal} opacity="0.30" />
          <rect x="20" y={268 - 154 * intro} width="112" height={154 * intro} rx="10" fill="none" stroke={COLORS.ink} strokeWidth="3.2" />
          <circle cx="76" cy="58" r="15" fill="none" stroke={COLORS.ink} strokeWidth="2.8" />
          <path d="M52,110 C54,82 98,82 100,110" fill="none" stroke={COLORS.ink} strokeWidth="2.8" strokeLinecap="round" />
        </g>

        <line x1="528" y1="36" x2="528" y2="262" stroke={COLORS.terracottaDeep} strokeWidth="2.6" strokeDasharray="7 7" opacity={drop} />

        {/* Group 3: The Leaver */}
        <g transform={`translate(${560 + leaverShiftX}, 0)`}>
          <rect x="24" y={268 - leaverBarH} width="112" height={leaverBarH} rx="10" fill={COLORS.terracotta} opacity={0.28 + drop * 0.28} />
          <rect x="20" y={268 - leaverBarH} width="112" height={leaverBarH} rx="10" fill="none" stroke={COLORS.terracottaDeep} strokeWidth="3.2" />
          <path
            d="M76,78 L76,138 M64,124 L76,140 L88,124"
            fill="none"
            stroke={COLORS.terracottaDeep}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={drop}
          />
          <circle cx="76" cy={268 - leaverBarH - 52} r="15" fill="none" stroke={COLORS.terracottaDeep} strokeWidth="2.8" />
          <path
            d={`M52,${268 - leaverBarH - 4} C54,${268 - leaverBarH - 30} 98,${268 - leaverBarH - 30} 100,${268 - leaverBarH - 4}`}
            fill="none"
            stroke={COLORS.terracottaDeep}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>
      </g>

      <text x="156" y="302" textAnchor="middle" fontFamily={FONTS.sans} fontSize="22" fontWeight="800" fill={COLORS.tealDeep}>
        STAYED TOGETHER
      </text>
      <text x="410" y="302" textAnchor="middle" fontFamily={FONTS.sans} fontSize="22" fontWeight="800" fill={COLORS.tealDeep}>
        LEFT BEHIND
      </text>
      <text x={636 + leaverShiftX} y="302" textAnchor="middle" fontFamily={FONTS.sans} fontSize="22" fontWeight="800" fill={COLORS.terracottaDeep}>
        THE LEAVER
      </text>
    </svg>
  );
};
