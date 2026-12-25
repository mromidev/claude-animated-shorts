// "alto-nivel-ingles" - SFC English Short: Alan claims a "high" English level in a formal job interview.
// Post chain: lens blur -> bloom (emissive bulbs only) -> NEUTRAL tone mapping -> soft vignette. No film grain.
// Cards are DOM layers above the canvas (NOINK), so light, fog and blur never touch them.
import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode, VignetteEffect } from "postprocessing";
import { World } from "./world";
import { PAL } from "./kit";
import { LensBlur } from "./lensblur";
import { Cards } from "./Cards";
import { CUE } from "./timeline";
import { MUTES } from "./voice";

type Toggles = { lens: boolean; bloom: boolean; audio: boolean; cards: boolean; guides: boolean };
const toggles = (): Toggles => ({ lens: true, bloom: true, audio: true, cards: true, guides: false, ...((getInputProps() as { post?: Partial<Toggles> }).post ?? {}) });
const fwd = new THREE.Vector3(), tp = new THREE.Vector3();

const Inner: React.FC = () => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const on = useMemo(toggles, []);
  const world = useMemo(() => new World(), []);
  const fx = useMemo(() => ({
    lens: new LensBlur({ maxCoC: 38, nearScale: 1.2 }),
    bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.55, luminanceThreshold: 1.0, luminanceSmoothing: 0.25, mipmapBlur: true, radius: 0.6 }),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    vig: new VignetteEffect({ offset: 0.32, darkness: 0.4 }),
  }), []);
  useMemo(() => { scene.background = new THREE.Color(PAL.plumDeep); scene.fog = new THREE.Fog(PAL.navy, 16, 52); }, [scene]);
  const cam = camera as THREE.PerspectiveCamera;
  const pose = world.update(f, cam);
  cam.getWorldDirection(fwd); tp.set(...pose.t);
  fx.lens.focus = Math.max(0.3, tp.sub(cam.position).dot(fwd));
  fx.lens.cInf = on.lens ? pose.cInf : 0;
  return (
    <>
      <primitive object={world.root} dispose={null} />
      <EffectComposer multisampling={4}>
        <primitive object={fx.lens.pre} dispose={null} />
        <primitive object={fx.lens.main} dispose={null} />
        {on.bloom ? <primitive object={fx.bloom} dispose={null} /> : <></>}
        <primitive object={fx.tone} dispose={null} />
        <primitive object={fx.vig} dispose={null} />
      </EffectComposer>
    </>
  );
};

const dpr = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;

export const ShortVideo: React.FC = () => {
  const on = useMemo(toggles, []), f = useCurrentFrame(), past = f >= CUE.past && f < CUE.back;
  return (
    <AbsoluteFill style={{ background: PAL.plumDeep }}>
      {/* memory tone: soft sepia on the 3D only, cards stay clean */}
      <AbsoluteFill style={{ filter: past ? "sepia(0.28) saturate(0.88) brightness(1.03)" : "none" }}>
      <ThreeCanvas width={1080} height={1920} {...(dpr() ? { dpr: dpr() } : {})} shadows flat
        gl={{ antialias: false, stencil: false, powerPreference: "high-performance" }} camera={{ fov: 40, near: 0.1, far: 1200 }}>
        <Inner />
      </ThreeCanvas>
      </AbsoluteFill>
      {on.cards && <Cards />}
      {on.guides && <div style={{ position: "absolute", left: 80, top: 300, width: 820, height: 1120, boxSizing: "border-box", border: "3px dashed #ffe600" }} />}
      {on.audio && <Audio src={staticFile("voz.mp3")} volume={(q) => (MUTES.some(([a, b]) => q >= a && q < b) ? 0 : 1)} />}
    </AbsoluteFill>
  );
};
