import React from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const OutlineBox: React.FC<{
  position: [number, number, number];
  size: [number, number, number];
  color: string;
}> = ({ position, size, color }) => {
  const geometry = React.useMemo(() => new THREE.BoxGeometry(...size), [size]);
  const edges = React.useMemo(() => new THREE.EdgesGeometry(geometry), [geometry]);

  return (
    <group position={position}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.92} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#17131a" />
      </lineSegments>
    </group>
  );
};

const House: React.FC<{
  x: number;
  color: string;
  roof: string;
  scale: number;
}> = ({ x, color, roof, scale }) => (
  <group position={[x, 0, -2]} scale={scale}>
    <OutlineBox position={[0, 1.5, 0]} size={[2.3, 3, 1.6]} color={color} />
    <mesh position={[0, 3.55, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
      <coneGeometry args={[1.8, 1.55, 4]} />
      <meshStandardMaterial color={roof} roughness={0.9} />
    </mesh>
    <mesh position={[0, 0.85, 0.82]}>
      <boxGeometry args={[0.54, 1.45, 0.08]} />
      <meshStandardMaterial color="#665044" />
    </mesh>
    <mesh position={[-0.65, 1.9, 0.83]}>
      <boxGeometry args={[0.48, 0.58, 0.08]} />
      <meshStandardMaterial color="#b4d7de" />
    </mesh>
    <mesh position={[0.65, 1.9, 0.83]}>
      <boxGeometry args={[0.48, 0.58, 0.08]} />
      <meshStandardMaterial color="#b4d7de" />
    </mesh>
  </group>
);

const World: React.FC = () => {
  const frame = useCurrentFrame();
  const wind = interpolate(frame, [0, 55, 105, 165, 230, 299], [0, 0, 1, 1, 0.3, 0]);

  return (
    <>
      <ambientLight intensity={1.7} color="#dce8ff" />
      <directionalLight position={[-5, 10, 8]} intensity={3} color="#fff0d4" castShadow />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
        <planeGeometry args={[32, 32]} />
        <meshStandardMaterial color="#77a85b" roughness={1} />
      </mesh>
      <House x={-4.3} color="#d48669" roof="#844d54" scale={1.15} />
      <House x={0} color="#edc77d" roof="#8e5449" scale={0.85} />
      <House x={4.5} color="#83a6a0" roof="#554965" scale={1.2} />
      {[-5.7, 5.8].map((x) => (
        <group key={x} position={[x, 1.9, -1.2]}>
          <mesh position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.16, 0.22, 1.8, 6]} />
            <meshStandardMaterial color="#76503b" />
          </mesh>
          <mesh position={[0, 2.15 + wind * 0.1, 0]}>
            <icosahedronGeometry args={[1.15, 1]} />
            <meshStandardMaterial color="#4d8a52" roughness={1} flatShading />
          </mesh>
        </group>
      ))}
      <group position={[0, 2.3, -0.6]} rotation={[0, Math.sin(frame / 70) * 0.07, 0]}>
        <mesh position={[0, 4.2 + wind * 0.65, 0]}>
          <sphereGeometry args={[0.55, 12, 8]} />
          <meshStandardMaterial color="#fff3d4" roughness={1} />
        </mesh>
      </group>
    </>
  );
};

const Kid: React.FC<{ frame: number }> = ({ frame }) => {
  const hop = Math.abs(Math.sin(frame / 8)) * 20;
  const arm = Math.sin(frame / 5) * 12;

  return (
    <svg
      viewBox="0 0 360 520"
      aria-hidden="true"
      style={{
        position: "absolute",
        width: 420,
        height: 610,
        left: "50%",
        bottom: -34,
        transform: `translateX(-50%) translateY(${-hop}px)`,
        overflow: "visible",
      }}
    >
      <ellipse cx="180" cy="485" rx="100" ry="17" fill="#26353b" opacity=".22" />
      <path d="M142 335 Q181 310 220 335 L239 448 L204 448 L184 381 L161 448 L124 448Z" fill="#4a536b" stroke="#241726" strokeWidth="9" strokeLinejoin="round" />
      <path d="M128 367 Q88 347 75 311" fill="none" stroke="#241726" strokeWidth="17" strokeLinecap="round" />
      <path d="M229 363 Q271 340 293 294" fill="none" stroke="#241726" strokeWidth="17" strokeLinecap="round" transform={`rotate(${arm} 229 363)`} />
      <path d="M75 311 Q68 292 78 280" fill="none" stroke="#e9b18a" strokeWidth="14" strokeLinecap="round" />
      <path d="M293 294 Q303 277 317 279" fill="none" stroke="#e9b18a" strokeWidth="14" strokeLinecap="round" />
      <path d="M122 207 Q119 125 177 112 Q236 119 238 206 L229 267 Q181 300 130 265Z" fill="#e9b18a" stroke="#241726" strokeWidth="9" strokeLinejoin="round" />
      <path d="M120 189 Q116 126 168 111 Q225 98 243 161 Q220 147 204 133 Q182 161 120 165Z" fill="#49373a" stroke="#241726" strokeWidth="9" strokeLinejoin="round" />
      <ellipse cx="157" cy="202" rx="7" ry="11" fill="#211a20" />
      <ellipse cx="204" cy="202" rx="7" ry="11" fill="#211a20" />
      <path d="M165 233 Q180 246 196 231" fill="none" stroke="#70444a" strokeWidth="5" strokeLinecap="round" />
      <path d="M137 290 Q181 313 224 290 L232 342 Q180 360 130 339Z" fill="#e06e52" stroke="#241726" strokeWidth="8" strokeLinejoin="round" />
    </svg>
  );
};

const Kite: React.FC<{ frame: number }> = ({ frame }) => {
  const lift = interpolate(frame, [0, 55, 110, 175, 240, 299], [60, 25, -190, -270, -140, -40]);
  const sway = Math.sin(frame / 8) * 35;
  const x = 550 + sway + interpolate(frame, [0, 160, 299], [0, 150, -190]);

  return (
    <svg
      viewBox="0 0 180 260"
      aria-hidden="true"
      style={{
        position: "absolute",
        width: 190,
        height: 275,
        left: x,
        top: 740 + lift,
        transform: `rotate(${Math.sin(frame / 7) * 11}deg)`,
        overflow: "visible",
      }}
    >
      <path d="M90 100 Q75 170 125 205 Q83 222 103 258" fill="none" stroke="#352a35" strokeWidth="5" />
      <path d="M90 5 L170 78 L90 148 L10 78Z" fill="#e87558" stroke="#241726" strokeWidth="8" strokeLinejoin="round" />
      <path d="M90 5 L90 148 M10 78 L170 78" stroke="#f4d28c" strokeWidth="5" />
      <path d="M90 5 L90 148 L10 78Z" fill="#f3bd6f" opacity=".8" />
    </svg>
  );
};

export const StoryShort: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#69a9e3 0%, #b4d9e7 56%, #f5d28f 100%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 75% 14%, #fff7c0 0 4%, transparent 14%)" }} />
      <ThreeCanvas
        width={1080}
        height={1920}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 5, 16], fov: 40, near: 0.1, far: 100 }}
      >
        <World />
      </ThreeCanvas>
      <Kite frame={frame} />
      <Kid frame={frame} />
    </AbsoluteFill>
  );
};
