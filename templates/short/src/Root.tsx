import React from "react";
import { Composition } from "remotion";
import { ShortVideo } from "./Short";
import { TOTAL } from "./timeline";

export const Root: React.FC = () => (
  <Composition id="ShortVideo" component={ShortVideo} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
);
