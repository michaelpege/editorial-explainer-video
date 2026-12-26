import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { SceneB1ColdOpen } from "./scenes/SceneB1ColdOpen";
import { SceneB2Surprise1 } from "./scenes/SceneB2Surprise1";
import { SceneB3Surprise2 } from "./scenes/SceneB3Surprise2";
import { SceneB4Surprise3 } from "./scenes/SceneB4Surprise3";
import { SceneB5Surprise4 } from "./scenes/SceneB5Surprise4";
import { SceneB6LeaverTwist } from "./scenes/SceneB6LeaverTwist";
import { SceneB7Closing } from "./scenes/SceneB7Closing";

// Script B ("The Counter-Intuitive Hook") synced to Voice [5] (65% am_fenrir + 35% am_puck)
export const SCENE_DURATIONS = {
  s1: 382, // 12.73s (audio 11.60s)
  s2: 372, // 12.40s (audio 11.27s)
  s3: 312, // 10.40s (audio 9.28s)
  s4: 336, // 11.20s (audio 10.08s)
  s5: 353, // 11.77s (audio 10.62s)
  s6: 302, // 10.07s (audio 8.93s)
  s7: 382, // 12.73s (audio 11.05s + closing hold)
} as const;

export const TRANSITION_FRAMES = 14;

// 382 + 372 + 312 + 336 + 353 + 302 + 382 - (6 * 14) = 2355 frames (~78.5s at 30fps)
export const TOTAL_DURATION_FRAMES =
  SCENE_DURATIONS.s1 +
  SCENE_DURATIONS.s2 +
  SCENE_DURATIONS.s3 +
  SCENE_DURATIONS.s4 +
  SCENE_DURATIONS.s5 +
  SCENE_DURATIONS.s6 +
  SCENE_DURATIONS.s7 -
  6 * TRANSITION_FRAMES;

export const RelationshipExplainer: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="01-Cold-Open" durationInFrames={SCENE_DURATIONS.s1}>
        <SceneB1ColdOpen />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence name="02-Surprise1-Personality" durationInFrames={SCENE_DURATIONS.s2}>
        <SceneB2Surprise1 />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence name="03-Surprise2-DoubtVsFights" durationInFrames={SCENE_DURATIONS.s3}>
        <SceneB3Surprise2 />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence name="04-Surprise3-BondVsSatisfaction" durationInFrames={SCENE_DURATIONS.s4}>
        <SceneB4Surprise3 />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence name="05-Surprise4-SocialCircle" durationInFrames={SCENE_DURATIONS.s5}>
        <SceneB5Surprise4 />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence name="06-Twist-TheLeaver" durationInFrames={SCENE_DURATIONS.s6}>
        <SceneB6LeaverTwist />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />

      <TransitionSeries.Sequence name="07-Closing-TimeAndPillars" durationInFrames={SCENE_DURATIONS.s7}>
        <SceneB7Closing />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
