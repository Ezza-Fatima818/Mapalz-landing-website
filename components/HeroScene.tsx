"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, Line, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type NodePosition = [number, number, number];

const brandOrange = "#F7941D";
const brandYellow = "#FBBF24";
const brandWarm = "#FFF7EF";
const brandWhite = "#FFFFFF";
const surfaceLight = "#F5F5F5";
const surfaceSoft = "#EAEAEA";

const sellerNodes: { position: NodePosition; accent: string }[] = [
  { position: [-1.85, 0.78, -0.3], accent: brandOrange },
  { position: [0.34, 1.08, 0.48], accent: brandYellow },
  { position: [1.7, 0.68, -0.38], accent: brandOrange },
];

const buyerNodes: { position: NodePosition; color: string }[] = [
  { position: [-1.18, -0.62, 1.4], color: brandWarm },
  { position: [0.92, -0.58, -1.02], color: surfaceLight },
  { position: [2.12, -0.92, 0.7], color: surfaceSoft },
  { position: [-2.05, -0.42, -0.98], color: surfaceLight },
];

const connections = [
  { seller: 0, buyer: 0 },
  { seller: 1, buyer: 1 },
  { seller: 2, buyer: 2 },
  { seller: 0, buyer: 3 },
];

function useLowPerformance() {
  const [low, setLow] = useState(false);
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const concurrency = navigator.hardwareConcurrency ?? 8;
    const memory = (navigator as any).deviceMemory ?? 8;
    setLow(prefersReduced || concurrency <= 4 || memory <= 4);
  }, []);
  return low;
}

function SellerNode({ position, accent }: { position: NodePosition; accent: string }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.55;
    ref.current.position.y = position[1] + Math.sin(t + position[0] * 0.85) * 0.06;
    ref.current.rotation.y = Math.sin(t * 0.4) * 0.12;
  });

  return (
    <Float floatIntensity={0.8} speed={1} rotationIntensity={0.18}>
      <group ref={ref} position={position}>
        <mesh position={[0, 0.26, 0]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color={accent} roughness={0.26} metalness={0.18} emissive={accent} emissiveIntensity={0.12} />
        </mesh>
        <RoundedBox args={[0.62, 0.24, 0.42]} radius={0.1} smoothness={5} position={[0, -0.16, 0]}>
          <meshStandardMaterial color={brandWhite} roughness={0.28} metalness={0.08} />
        </RoundedBox>
        <mesh position={[0, -0.08, 0.2]}>
          <boxGeometry args={[0.44, 0.12, 0.07]} />
          <meshStandardMaterial color={accent} roughness={0.24} metalness={0.22} />
        </mesh>
      </group>
    </Float>
  );
}

function BuyerNode({ position, color }: { position: NodePosition; color: string }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.72;
    ref.current.position.y = position[1] + Math.sin(t + position[0] * 0.62) * 0.05;
    ref.current.rotation.y = Math.cos(t * 0.48) * 0.1;
  });

  return (
    <Float floatIntensity={0.52} speed={1} rotationIntensity={0.14}>
      <group ref={ref} position={position}>
        <mesh position={[0, 0.12, 0]}>
          <sphereGeometry args={[0.24, 32, 32]} />
          <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.38, 0.44, 64]} />
          <meshStandardMaterial color={surfaceSoft} roughness={0.9} metalness={0.04} opacity={0.84} transparent />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingCard({ curve, offset }: { curve: THREE.CatmullRomCurve3; offset: number }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const t = ((state.clock.elapsedTime * 0.24 + offset) % 1) * 0.95;
    const point = curve.getPointAt(t);
    const next = curve.getPointAt(Math.min(t + 0.04, 1));
    ref.current.position.copy(point);
    ref.current.lookAt(next);
    ref.current.rotation.y += 0.002;
  });

  return (
    <group ref={ref}>
      <RoundedBox args={[0.28, 0.16, 0.04]} radius={0.04} smoothness={5}>
        <meshStandardMaterial color={brandWhite} roughness={0.28} metalness={0.1} transparent opacity={0.95} />
      </RoundedBox>
      <mesh position={[0, 0.04, 0.03]}>
        <boxGeometry args={[0.18, 0.02, 0.015]} />
        <meshStandardMaterial color={brandOrange} roughness={0.24} metalness={0.12} />
      </mesh>
    </group>
  );
}

function FlowParticle({ curve, offset }: { curve: THREE.CatmullRomCurve3; offset: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    const t = ((state.clock.elapsedTime * 0.95 + offset) % 1) * 0.95;
    const point = curve.getPointAt(t);
    ref.current.position.copy(point);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.045, 10, 10]} />
      <meshStandardMaterial emissive={brandOrange} emissiveIntensity={1.4} color={brandWhite} roughness={0.2} metalness={0.2} />
    </mesh>
  );
}

function ArcCurve({ points }: { points: THREE.Vector3[] }) {
  const curve = new THREE.CatmullRomCurve3(points);
  const linePoints = curve.getPoints(96);
  return (
    <>
      <Line points={linePoints} color={brandOrange} lineWidth={0.9} transparent opacity={0.32} />
      <Line points={linePoints} color={brandYellow} lineWidth={1.4} transparent opacity={0.16} dashed dashSize={0.06} gapSize={0.14} />
    </>
  );
}

function SceneContent({ pointer, connectionMeshes, lowPower }: { pointer: { x: number; y: number }; connectionMeshes: Array<{ curve: THREE.CatmullRomCurve3; index: number }>; lowPower: boolean }) {
  const cameraGroup = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.08;
    cameraGroup.current.rotation.x = THREE.MathUtils.lerp(cameraGroup.current.rotation.x, pointer.y * 0.08 + 0.08, 0.05);
    cameraGroup.current.rotation.y = THREE.MathUtils.lerp(cameraGroup.current.rotation.y, pointer.x * 0.1, 0.05);
    cameraGroup.current.position.y = Math.sin(t) * 0.06;
  });

  return (
    <group ref={cameraGroup}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.42, 0]}>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial color={surfaceLight} roughness={0.92} metalness={0.02} transparent opacity={0.74} />
      </mesh>
      {sellerNodes.map((seller, index) => (
        <SellerNode key={`seller-${index}`} position={seller.position} accent={seller.accent} />
      ))}
      {buyerNodes.map((buyer, index) => (
        <BuyerNode key={`buyer-${index}`} position={buyer.position} color={buyer.color} />
      ))}
      <group position={[-1.24, 0.18, 1.1]}>
        <RoundedBox args={[0.42, 0.18, 0.28]} radius={0.08} smoothness={4}>
          <meshStandardMaterial color={brandWhite} roughness={0.24} metalness={0.1} transparent opacity={0.92} />
        </RoundedBox>
        <mesh position={[0, 0.11, 0.04]}>
          <boxGeometry args={[0.48, 0.08, 0.03]} />
          <meshStandardMaterial color={brandOrange} roughness={0.2} metalness={0.25} />
        </mesh>
      </group>
      <group position={[1.7, 0.1, -0.7]}>
        <RoundedBox args={[0.38, 0.18, 0.22]} radius={0.08} smoothness={4}>
          <meshStandardMaterial color={brandWhite} roughness={0.24} metalness={0.1} transparent opacity={0.9} />
        </RoundedBox>
        <mesh position={[0, 0.1, 0.03]}>
          <boxGeometry args={[0.42, 0.06, 0.02]} />
          <meshStandardMaterial color={brandYellow} roughness={0.22} metalness={0.18} />
        </mesh>
      </group>
      <group position={[0.48, -0.42, -1.15]}>
        <mesh position={[0, 0.16, 0]}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial color={brandYellow} roughness={0.2} metalness={0.22} />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <coneGeometry args={[0.08, 0.22, 24]} />
          <meshStandardMaterial color={brandYellow} roughness={0.2} metalness={0.22} />
        </mesh>
      </group>
      {connectionMeshes.map(({ curve, index }) => (
        <group key={index}>
          <ArcCurve points={curve.getPoints(96)} />
          <FlowParticle curve={curve} offset={index * 0.18} />
          {!lowPower && <FloatingCard curve={curve} offset={index * 0.18} />}
        </group>
      ))}
    </group>
  );
}

function MarketplaceScene() {
  const lowPower = useLowPerformance();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const connectionMeshes = useMemo(() => {
    return connections.map((connection, index) => {
      const seller = new THREE.Vector3(...sellerNodes[connection.seller].position);
      const buyer = new THREE.Vector3(...buyerNodes[connection.buyer].position);
      const mid = new THREE.Vector3().addVectors(seller, buyer).multiplyScalar(0.52);
      mid.y += 0.8;
      const curve = new THREE.CatmullRomCurve3([seller, mid, buyer], false, "catmullrom", 0.9);
      return { curve, index };
    });
  }, []);

  return (
    <div className="absolute inset-0">
      <Canvas
        className="absolute inset-0"
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={lowPower ? 1 : [1, 1.5]}
        frameloop={lowPower ? "demand" : "always"}
        camera={{ position: [0, 0.95, 8.5], fov: 32 }}
        onPointerMove={(event) => {
          const x = (event.clientX / window.innerWidth) * 2 - 1;
          const y = (event.clientY / window.innerHeight) * 2 - 1;
          setPointer({ x, y });
        }}
        onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      >
        <color attach="background" args={["#FBF4EE"]} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[3.5, 4.6, 2.5]} intensity={1.05} />
        <SceneContent pointer={pointer} connectionMeshes={connectionMeshes} lowPower={lowPower} />
        <ContactShadows position={[0, -1.35, 0]} opacity={0.22} scale={9} blur={1.4} far={1.4} />
      </Canvas>
    </div>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#FBF4EE]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(247,148,29,0.14),transparent_18%),radial-gradient(circle_at_bottom_right,rgba(247,148,29,0.08),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.02))]" />
      <HeroSceneInner />
    </div>
  );
}

function HeroSceneInner() {
  return (
    <div className="absolute inset-0">
      <MarketplaceScene />
    </div>
  );
}
