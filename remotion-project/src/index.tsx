import React from "react";
import { Composition, registerRoot } from "remotion";
import { StoryShort } from "./story-short";

const Root: React.FC = () => (
  <Composition
    id="StoryShort"
    component={StoryShort}
    durationInFrames={300}
    fps={30}
    width={1080}
    height={1920}
  />
);

registerRoot(Root);
