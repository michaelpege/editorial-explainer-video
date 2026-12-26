import React from "react";
import { Composition, Folder } from "remotion";
import {
  RelationshipExplainer,
  SCENE_DURATIONS,
  TOTAL_DURATION_FRAMES,
} from "./RelationshipExplainer";
import { SceneB1ColdOpen } from "./scenes/SceneB1ColdOpen";
import { SceneB2Surprise1 } from "./scenes/SceneB2Surprise1";
import { SceneB3Surprise2 } from "./scenes/SceneB3Surprise2";
import { SceneB4Surprise3 } from "./scenes/SceneB4Surprise3";
import { SceneB5Surprise4 } from "./scenes/SceneB5Surprise4";
import { SceneB6LeaverTwist } from "./scenes/SceneB6LeaverTwist";
import { SceneB7Closing } from "./scenes/SceneB7Closing";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Full-Explainer">
        <Composition
          id="RelationshipExplainer-16x9"
          component={RelationshipExplainer}
          durationInFrames={TOTAL_DURATION_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="RelationshipExplainer-9x16"
          component={RelationshipExplainer}
          durationInFrames={TOTAL_DURATION_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>

      <Folder name="Scenes-16x9">
        <Composition id="B1-ColdOpen" component={SceneB1ColdOpen} durationInFrames={SCENE_DURATIONS.s1} fps={30} width={1920} height={1080} />
        <Composition id="B2-Surprise1" component={SceneB2Surprise1} durationInFrames={SCENE_DURATIONS.s2} fps={30} width={1920} height={1080} />
        <Composition id="B3-Surprise2" component={SceneB3Surprise2} durationInFrames={SCENE_DURATIONS.s3} fps={30} width={1920} height={1080} />
        <Composition id="B4-Surprise3" component={SceneB4Surprise3} durationInFrames={SCENE_DURATIONS.s4} fps={30} width={1920} height={1080} />
        <Composition id="B5-Surprise4" component={SceneB5Surprise4} durationInFrames={SCENE_DURATIONS.s5} fps={30} width={1920} height={1080} />
        <Composition id="B6-LeaverTwist" component={SceneB6LeaverTwist} durationInFrames={SCENE_DURATIONS.s6} fps={30} width={1920} height={1080} />
        <Composition id="B7-Closing" component={SceneB7Closing} durationInFrames={SCENE_DURATIONS.s7} fps={30} width={1920} height={1080} />
      </Folder>
    </>
  );
};
