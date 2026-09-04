import { Suspense, useState, useRef, useMemo } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { useMission } from "../../context/MissionContext";
import { ANATOMY_POINTS, type AnatomyPoint } from "./vesselAnatomyConfig";
import {
  RotateCw,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Layers,
} from "lucide-react";

// ============================================================================
// 1. SMOOTH CINEMATIC CAMERA DIRECTOR
// ============================================================================
function CameraDirector({
  targetPos,
  camPos,
  zoomFactor,
  autoRotate,
}: {
  targetPos: [number, number, number];
  camPos: [number, number, number];
  zoomFactor: number;
  autoRotate: boolean;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);

  const desiredCam = useMemo(() => {
    return new THREE.Vector3(
      camPos[0] * zoomFactor,
      camPos[1] * zoomFactor,
      camPos[2] * zoomFactor
    );
  }, [camPos, zoomFactor]);

  const desiredTarget = useMemo(() => {
    return new THREE.Vector3(targetPos[0], targetPos[1], targetPos[2]);
  }, [targetPos]);

  useFrame((_, delta) => {
    const t = Math.min(1, delta * 3.8);
    camera.position.lerp(desiredCam, t);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget, t);
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      autoRotate={autoRotate}
      autoRotateSpeed={1.2}
      enablePan={false}
      minDistance={3.5}
      maxDistance={48}
      target={targetPos}
    />
  );
}

// ============================================================================
// 2. CONTINUOUSLY SPINNING RADAR SCANNERS
// ============================================================================
function SpinningRadars() {
  const xBandRef = useRef<THREE.Group>(null);
  const sBandRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (xBandRef.current) xBandRef.current.rotation.y += delta * 4.2;
    if (sBandRef.current) sBandRef.current.rotation.y += delta * 2.6;
  });

  return (
    <group position={[0, 4.3, -1.5]}>
      {/* Upper X-Band High-Speed Scanner */}
      <group ref={xBandRef} position={[0, 0.45, 0]}>
        <mesh>
          <boxGeometry args={[1.2, 0.08, 0.12]} />
          <meshStandardMaterial color="#FFFFFF" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.07, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.14, 8]} />
          <meshStandardMaterial color="#64748B" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Lower S-Band Ice-Penetrating Scanner */}
      <group ref={sBandRef} position={[0, -0.15, 0]}>
        <mesh>
          <boxGeometry args={[1.6, 0.12, 0.15]} />
          <meshStandardMaterial color="#F8FAFC" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.16, 8]} />
          <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

// ============================================================================
// 3. ANIMATED ICEBREAKER PROPELLERS
// ============================================================================
function SpinningPropellers({ isStructural }: { isStructural: boolean }) {
  const portRef = useRef<THREE.Group>(null);
  const stbdRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (portRef.current) portRef.current.rotation.z += delta * 7.0;
    if (stbdRef.current) stbdRef.current.rotation.z -= delta * 7.0;
  });

  const propMat = isStructural ? (
    <meshStandardMaterial color="#38BDF8" wireframe opacity={0.8} transparent />
  ) : (
    <meshStandardMaterial color="#F59E0B" metalness={0.95} roughness={0.15} />
  );

  const nozzleMat = isStructural ? (
    <meshStandardMaterial color="#38BDF8" wireframe opacity={0.6} transparent />
  ) : (
    <meshStandardMaterial color="#1E293B" metalness={0.7} roughness={0.3} />
  );

  return (
    <group position={[0, -1.2, 5.8]}>
      {/* Port Propeller in Kort Nozzle */}
      <group position={[-1.1, 0, 0]}>
        {/* Kort Nozzle Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.45, 16, 1, true]} />
          {nozzleMat}
        </mesh>
        {/* Hub & 4 Blades */}
        <group ref={portRef}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.35, 12]} />
            {propMat}
          </mesh>
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
              <boxGeometry args={[0.9, 0.18, 0.03]} />
              {propMat}
            </mesh>
          ))}
        </group>
      </group>

      {/* Starboard Propeller in Kort Nozzle */}
      <group position={[1.1, 0, 0]}>
        {/* Kort Nozzle Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.45, 16, 1, true]} />
          {nozzleMat}
        </mesh>
        {/* Hub & 4 Blades */}
        <group ref={stbdRef}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.35, 12]} />
            {propMat}
          </mesh>
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
              <boxGeometry args={[0.9, 0.18, 0.03]} />
              {propMat}
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

// ============================================================================
// 4. ARCTIC POLAR ENVIRONMENT (SURROUNDING SEA-ICE & TABULAR BERGS)
// ============================================================================
function AntarcticEnvironment() {
  return (
    <group position={[0, -1.8, 0]}>
      {/* Deep Ocean Surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[140, 140]} />
        <meshStandardMaterial
          color="#061828"
          roughness={0.18}
          metalness={0.8}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Floating Ice Floes Around Vessel */}
      {[
        { pos: [-12, 0.06, -8], scale: [5.2, 0.25, 4.4], rot: 0.3 },
        { pos: [14, 0.06, -10], scale: [6.0, 0.25, 4.8], rot: -0.5 },
        { pos: [-16, 0.06, 8], scale: [7.5, 0.28, 5.8], rot: 0.8 },
        { pos: [15, 0.06, 12], scale: [5.8, 0.24, 4.2], rot: 0.2 },
        { pos: [2, 0.06, -16], scale: [4.8, 0.22, 3.8], rot: 0.4 },
        { pos: [-5, 0.06, 17], scale: [6.4, 0.26, 4.6], rot: -0.7 },
      ].map((floe, idx) => (
        <group key={`floe-${idx}`} position={floe.pos as [number, number, number]} rotation={[0, floe.rot, 0]}>
          {/* Surface Snowy Ice */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[floe.scale[0] / 2, (floe.scale[0] / 2) * 1.05, floe.scale[1], 7]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.65} metalness={0.05} />
          </mesh>
          {/* Submerged Cyan Shelf */}
          <mesh position={[0, -0.22, 0]}>
            <cylinderGeometry args={[(floe.scale[0] / 2) * 1.15, (floe.scale[0] / 2) * 1.25, 0.35, 7]} />
            <meshStandardMaterial color="#38BDF8" roughness={0.3} metalness={0.2} transparent opacity={0.65} />
          </mesh>
        </group>
      ))}

      {/* Realistic Sculpted Tabular Iceberg Off Port Quarter */}
      <group position={[-24, 0.6, -14]} rotation={[0, 0.4, 0]}>
        {/* Main Tabular Shelf */}
        <mesh position={[0, 1.2, 0]}>
          <boxGeometry args={[16, 3.2, 10]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.7} metalness={0.05} />
        </mesh>
        {/* Sculpted Summit */}
        <mesh position={[-2, 3.2, 0]}>
          <boxGeometry args={[11, 1.6, 7]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.6} metalness={0.05} />
        </mesh>
        {/* Submerged Cyan Skirt */}
        <mesh position={[0, -0.6, 0]}>
          <boxGeometry args={[19, 2.0, 13]} />
          <meshStandardMaterial color="#0284C7" roughness={0.2} transparent opacity={0.7} />
        </mesh>
      </group>

      {/* Small Pinnacled Iceberg Off Starboard Bow */}
      <group position={[25, 0.5, -12]} rotation={[0, -0.6, 0]}>
        <mesh position={[0, 1.8, 0]}>
          <coneGeometry args={[4.2, 4.8, 6]} />
          <meshStandardMaterial color="#F1F5F9" roughness={0.5} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <cylinderGeometry args={[5.2, 6.0, 1.6, 6]} />
          <meshStandardMaterial color="#38BDF8" roughness={0.2} transparent opacity={0.65} />
        </mesh>
      </group>
    </group>
  );
}

// ============================================================================
// 5. DETAILED ARCTIC RESEARCH VESSEL MESH (SKETCHFAB ARCTIC SHIP CONCEPT QUALITY)
// ============================================================================
function ArcticVesselModel({
  isStructural,
  activeId,
  onSelectAnatomy,
}: {
  isStructural: boolean;
  activeId: string | null;
  onSelectAnatomy: (pt: AnatomyPoint) => void;
}) {
  // Material Palette: Realistic White / Slate / Orange Polar Ship Styling
  const hullWhite = isStructural ? (
    <meshStandardMaterial color="#38BDF8" wireframe opacity={0.7} transparent />
  ) : (
    <meshStandardMaterial color="#F8FAFC" metalness={0.3} roughness={0.35} />
  );

  const hullUnderbody = isStructural ? (
    <meshStandardMaterial color="#38BDF8" wireframe opacity={0.5} transparent />
  ) : (
    <meshStandardMaterial color="#881337" metalness={0.4} roughness={0.45} />
  );

  const icebeltMat = isStructural ? (
    <meshStandardMaterial color="#38BDF8" wireframe opacity={0.6} transparent />
  ) : (
    <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
  );

  const orangeLivery = isStructural ? (
    <meshStandardMaterial color="#F7931A" wireframe opacity={0.9} transparent />
  ) : (
    <meshStandardMaterial color="#EA580C" metalness={0.4} roughness={0.3} />
  );

  const deckMat = isStructural ? (
    <meshStandardMaterial color="#38BDF8" wireframe opacity={0.4} transparent />
  ) : (
    <meshStandardMaterial color="#1E293B" metalness={0.2} roughness={0.7} />
  );

  const bridgeGlass = isStructural ? (
    <meshStandardMaterial color="#38BDF8" wireframe opacity={0.9} transparent />
  ) : (
    <meshStandardMaterial color="#0A111E" metalness={0.95} roughness={0.08} />
  );

  const metalPipes = isStructural ? (
    <meshStandardMaterial color="#38BDF8" wireframe opacity={0.6} transparent />
  ) : (
    <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.2} />
  );

  return (
    <group position={[0, 0, 0]}>
      {/* ------------------------------------------------------------- */}
      {/* 1. HULL: ICEBREAKER UNDERWATER HULL (ANTIFOULING RED)         */}
      {/* ------------------------------------------------------------- */}
      <mesh position={[0, -0.9, 0]}>
        <boxGeometry args={[3.2, 0.8, 13.5]} />
        {hullUnderbody}
      </mesh>
      {/* Bow Icebreaker Spoon Incline */}
      <mesh position={[0, -0.6, -7.2]} rotation={[0.42, 0, 0]}>
        <boxGeometry args={[2.8, 0.8, 2.4]} />
        {hullUnderbody}
      </mesh>
      {/* Forward Ice Knife Stem */}
      <mesh position={[0, -0.3, -7.8]} rotation={[0.45, 0, 0]}>
        <boxGeometry args={[0.3, 1.2, 2.0]} />
        {hullUnderbody}
      </mesh>

      {/* ------------------------------------------------------------- */}
      {/* 2. WATERLINE ICEBELT & REINFORCED CHINE                       */}
      {/* ------------------------------------------------------------- */}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[3.45, 0.45, 14.2]} />
        {icebeltMat}
      </mesh>

      {/* ------------------------------------------------------------- */}
      {/* 3. MAIN TOPSIDE HULL (CLEAN ARCTIC RESEARCH WHITE)            */}
      {/* ------------------------------------------------------------- */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[3.4, 0.85, 14.0]} />
        {hullWhite}
      </mesh>
      {/* Flare on Forecastle Bow */}
      <mesh position={[0, 0.45, -6.2]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[3.2, 0.85, 2.2]} />
        {hullWhite}
      </mesh>

      {/* ------------------------------------------------------------- */}
      {/* 4. MARITIME SAFETY ORANGE OPERATIONAL ACCENT STRIPE           */}
      {/* ------------------------------------------------------------- */}
      <mesh position={[0, 0.62, 0]}>
        <boxGeometry args={[3.44, 0.16, 14.1]} />
        {orangeLivery}
      </mesh>
      {/* Forward Orange Ice-Rake Bow Chevron */}
      <mesh position={[0, 0.82, -6.4]} rotation={[0.25, 0, 0]}>
        <boxGeometry args={[3.25, 0.2, 1.8]} />
        {orangeLivery}
      </mesh>

      {/* ------------------------------------------------------------- */}
      {/* 5. WEATHER DECK (TEAK & NON-SKID MARINE DECK)                 */}
      {/* ------------------------------------------------------------- */}
      <mesh position={[0, 0.72, 0]}>
        <boxGeometry args={[3.3, 0.08, 13.8]} />
        {deckMat}
      </mesh>
      {/* Foredeck Anchor Windlass & Winch Drums */}
      <group position={[0, 0.9, -5.8]}>
        <mesh position={[-0.7, 0.12, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.35, 12]} />
          {metalPipes}
        </mesh>
        <mesh position={[0.7, 0.12, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.35, 12]} />
          {metalPipes}
        </mesh>
        <mesh position={[0, 0.08, -0.4]}>
          <boxGeometry args={[1.8, 0.18, 0.4]} />
          {metalPipes}
        </mesh>
      </group>

      {/* ------------------------------------------------------------- */}
      {/* 6. SUPERSTRUCTURE: TIER 1 & TIER 2 DECKHOUSES                 */}
      {/* ------------------------------------------------------------- */}
      {/* Tier 1 Accommodation / Lab Deckhouse */}
      <mesh position={[0, 1.25, -1.0]}>
        <boxGeometry args={[3.0, 0.95, 7.2]} />
        {hullWhite}
      </mesh>
      {/* Port & Starboard Porthole rows */}
      {[-2.8, -1.4, 0.0, 1.4].map((z, idx) => (
        <group key={`portholes-${idx}`}>
          <mesh position={[1.52, 1.35, z]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            {bridgeGlass}
          </mesh>
          <mesh position={[-1.52, 1.35, z]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            {bridgeGlass}
          </mesh>
        </group>
      ))}

      {/* ------------------------------------------------------------- */}
      {/* 7. INTEGRATED NAVIGATION BRIDGE (DARK WRAPAROUND WINDOWS)     */}
      {/* ------------------------------------------------------------- */}
      <group position={[0, 2.2, -2.4]}>
        {/* Main Bridge House Structure */}
        <mesh>
          <boxGeometry args={[2.8, 0.95, 2.4]} />
          {hullWhite}
        </mesh>
        {/* Extended Bridge Wings (Port & Starboard) for Ice Pilotage */}
        <mesh position={[0, 0.05, 0.2]}>
          <boxGeometry args={[4.2, 0.85, 1.1]} />
          {hullWhite}
        </mesh>
        {/* Wraparound Tinted Solar Glass Windows */}
        {/* Forward Facet */}
        <mesh position={[0, 0.12, -1.22]}>
          <boxGeometry args={[2.6, 0.45, 0.06]} />
          {bridgeGlass}
        </mesh>
        {/* Starboard Wing Windows */}
        <mesh position={[1.8, 0.12, 0.2]}>
          <boxGeometry args={[0.7, 0.42, 0.9]} />
          {bridgeGlass}
        </mesh>
        {/* Port Wing Windows */}
        <mesh position={[-1.8, 0.12, 0.2]}>
          <boxGeometry args={[0.7, 0.42, 0.9]} />
          {bridgeGlass}
        </mesh>
        {/* Bridge Wing Observation Pelorus Consoles */}
        <mesh position={[2.0, 0.6, 0.2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.3, 8]} />
          {metalPipes}
        </mesh>
        <mesh position={[-2.0, 0.6, 0.2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.3, 8]} />
          {metalPipes}
        </mesh>
      </group>

      {/* ------------------------------------------------------------- */}
      {/* 8. MAIN MAST, RADAR TOWER & CROW'S NEST (OBSERVATION LOOKOUT) */}
      {/* ------------------------------------------------------------- */}
      <group position={[0, 3.2, -1.5]}>
        {/* Mast Base Tower */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[0.55, 1.1, 0.7]} />
          {hullWhite}
        </mesh>
        {/* Main Tubular Mast Spire */}
        <mesh position={[0, 1.6, 0]}>
          <cylinderGeometry args={[0.08, 0.16, 2.4, 8]} />
          {metalPipes}
        </mesh>
        {/* Cross-Trees & Sensor Yardarms */}
        <mesh position={[0, 1.9, 0]}>
          <boxGeometry args={[1.8, 0.06, 0.08]} />
          {metalPipes}
        </mesh>
        {/* Crow's Nest Enclosed Visual Look-out Pod */}
        <mesh position={[0, 1.5, 0.2]}>
          <cylinderGeometry args={[0.38, 0.32, 0.65, 8]} />
          {hullWhite}
        </mesh>
        <mesh position={[0, 1.65, 0.2]}>
          <cylinderGeometry args={[0.39, 0.39, 0.2, 8]} />
          {bridgeGlass}
        </mesh>
        {/* Dual SatCom Domes */}
        <group position={[-1.2, 0.3, 0]}>
          <mesh>
            <sphereGeometry args={[0.32, 16, 16]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.1} />
          </mesh>
          <mesh position={[0, -0.3, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.4, 8]} />
            {metalPipes}
          </mesh>
        </group>
        <group position={[1.2, 0.3, 0]}>
          <mesh>
            <sphereGeometry args={[0.32, 16, 16]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.1} />
          </mesh>
          <mesh position={[0, -0.3, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.4, 8]} />
            {metalPipes}
          </mesh>
        </group>
      </group>

      {/* Continuously Spinning X-Band & S-Band Scanners */}
      <SpinningRadars />

      {/* ------------------------------------------------------------- */}
      {/* 9. EXHAUST FUNNELS & ENGINE MACHINERY CASING                  */}
      {/* ------------------------------------------------------------- */}
      <group position={[0, 2.2, 0.8]}>
        {/* Funnel Deck Casing */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.6, 1.1, 1.8]} />
          {hullWhite}
        </mesh>
        {/* Twin Aerodynamic Exhaust Stacks */}
        <mesh position={[-0.42, 0.8, 0]}>
          <cylinderGeometry args={[0.22, 0.28, 1.0, 12]} />
          {orangeLivery}
        </mesh>
        <mesh position={[0.42, 0.8, 0]}>
          <cylinderGeometry args={[0.22, 0.28, 1.0, 12]} />
          {orangeLivery}
        </mesh>
        {/* Black Soot Caps */}
        <mesh position={[-0.42, 1.35, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.12, 12]} />
          <meshStandardMaterial color="#0F172A" roughness={0.8} />
        </mesh>
        <mesh position={[0.42, 1.35, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.12, 12]} />
          <meshStandardMaterial color="#0F172A" roughness={0.8} />
        </mesh>
      </group>

      {/* ------------------------------------------------------------- */}
      {/* 10. ENCLOSED POLAR SURVIVAL LIFEBOATS (ORANGE CAPSULES)       */}
      {/* ------------------------------------------------------------- */}
      <group position={[-1.75, 1.4, -0.6]}>
        {/* Port Lifeboat */}
        <mesh rotation={[0, 0, 0]}>
          <boxGeometry args={[0.55, 0.48, 1.6]} />
          {orangeLivery}
        </mesh>
        {/* Davit Arms */}
        <mesh position={[0.15, 0.2, 0]}>
          <boxGeometry args={[0.3, 0.7, 1.4]} />
          {hullWhite}
        </mesh>
      </group>
      <group position={[1.75, 1.4, -0.6]}>
        {/* Starboard Lifeboat */}
        <mesh rotation={[0, 0, 0]}>
          <boxGeometry args={[0.55, 0.48, 1.6]} />
          {orangeLivery}
        </mesh>
        {/* Davit Arms */}
        <mesh position={[-0.15, 0.2, 0]}>
          <boxGeometry args={[0.3, 0.7, 1.4]} />
          {hullWhite}
        </mesh>
      </group>

      {/* ------------------------------------------------------------- */}
      {/* 11. RESEARCH GEAR: STARBOARD OCEANOGRAPHIC KNUCKLE CRANE     */}
      {/* ------------------------------------------------------------- */}
      <group position={[1.35, 1.0, 1.8]}>
        {/* Crane Pedestal */}
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.25, 0.28, 0.7, 12]} />
          {hullWhite}
        </mesh>
        {/* Knuckle Articulated Arm (Safety Orange) */}
        <mesh position={[0, 1.0, 0.4]} rotation={[0.6, 0, 0]}>
          <boxGeometry args={[0.18, 1.2, 0.22]} />
          {orangeLivery}
        </mesh>
        <mesh position={[0, 1.6, 0.9]} rotation={[-0.4, 0, 0]}>
          <boxGeometry args={[0.14, 1.0, 0.18]} />
          {orangeLivery}
        </mesh>
        {/* Hook / Cable Assembly */}
        <mesh position={[0, 1.3, 1.4]}>
          <cylinderGeometry args={[0.02, 0.02, 0.6, 6]} />
          {metalPipes}
        </mesh>
      </group>

      {/* ------------------------------------------------------------- */}
      {/* 12. RESEARCH GEAR: HEAVY 30T STERN A-FRAME (ORANGE)           */}
      {/* ------------------------------------------------------------- */}
      <group position={[0, 1.8, 6.2]}>
        {/* Port Arm */}
        <mesh position={[-1.2, 0.6, -0.2]} rotation={[-0.25, 0, 0]}>
          <boxGeometry args={[0.22, 2.2, 0.28]} />
          {orangeLivery}
        </mesh>
        {/* Starboard Arm */}
        <mesh position={[1.2, 0.6, -0.2]} rotation={[-0.25, 0, 0]}>
          <boxGeometry args={[0.22, 2.2, 0.28]} />
          {orangeLivery}
        </mesh>
        {/* Top Cross-Beam */}
        <mesh position={[0, 1.65, 0.1]}>
          <boxGeometry args={[2.6, 0.32, 0.32]} />
          {orangeLivery}
        </mesh>
        {/* Center Deployment Sheaves */}
        <mesh position={[0, 1.4, 0.1]}>
          <cylinderGeometry args={[0.22, 0.22, 0.15, 12]} />
          {metalPipes}
        </mesh>
        {/* Hydraulic Pistons */}
        <mesh position={[-1.0, 0.3, -0.5]} rotation={[0.45, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 1.1, 8]} />
          {metalPipes}
        </mesh>
        <mesh position={[1.0, 0.3, -0.5]} rotation={[0.45, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 1.1, 8]} />
          {metalPipes}
        </mesh>
      </group>

      {/* ------------------------------------------------------------- */}
      {/* 13. AFT WORKING MISSION DECK & MODULAR 20FT SCIENCE CONTAINERS*/}
      {/* ------------------------------------------------------------- */}
      <group position={[0, 1.0, 3.6]}>
        {/* Science Lab Container 1 (Oceanographic Blue) */}
        <mesh position={[-0.75, 0.35, 0]}>
          <boxGeometry args={[1.2, 0.7, 2.4]} />
          <meshStandardMaterial color="#1E40AF" roughness={0.4} metalness={0.2} />
        </mesh>
        {/* Science Lab Container 2 (Polar Research Cyan) */}
        <mesh position={[0.75, 0.35, 0.2]}>
          <boxGeometry args={[1.2, 0.7, 2.4]} />
          <meshStandardMaterial color="#0284C7" roughness={0.4} metalness={0.2} />
        </mesh>
      </group>

      {/* ------------------------------------------------------------- */}
      {/* 14. HELIDECK STAGING MARKINGS ON SUPERSTRUCTURE AFT          */}
      {/* ------------------------------------------------------------- */}
      <group position={[0, 1.76, 2.2]}>
        <mesh>
          <boxGeometry args={[2.8, 0.05, 2.2]} />
          {deckMat}
        </mesh>
        {/* Yellow Landing Circle */}
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.65, 0.75, 24]} />
          <meshBasicMaterial color="#EAB308" />
        </mesh>
      </group>

      {/* ------------------------------------------------------------- */}
      {/* 15. PROPULSION & STEERING (SPINNING PROPELLERS & FLAP RUDDER) */}
      {/* ------------------------------------------------------------- */}
      <SpinningPropellers isStructural={isStructural} />

      {/* Articulated Flap Ice Rudder */}
      <group position={[0, -0.6, 6.7]}>
        {/* Main Rudder Blade */}
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[0.15, 1.1, 0.9]} />
          {isStructural ? (
            <meshStandardMaterial color="#38BDF8" wireframe opacity={0.8} transparent />
          ) : (
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
          )}
        </mesh>
        {/* Protective Forged Ice Horn */}
        <mesh position={[0, 0.2, 0.2]} rotation={[0.4, 0, 0]}>
          <boxGeometry args={[0.2, 0.4, 0.5]} />
          {isStructural ? (
            <meshStandardMaterial color="#38BDF8" wireframe opacity={0.8} transparent />
          ) : (
            <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.2} />
          )}
        </mesh>
      </group>

      {/* ------------------------------------------------------------- */}
      {/* 16. THE 12 NUMBERED 3D ANATOMY HOTSPOTS & CALLOUT LINES       */}
      {/* ------------------------------------------------------------- */}
      {ANATOMY_POINTS.map((pt) => {
        const isSelected = activeId === pt.id;
        return (
          <group key={pt.id} position={pt.position3D}>
            {/* 3D Anchor Indicator Sphere */}
            <mesh>
              <sphereGeometry args={[isSelected ? 0.22 : 0.14, 12, 12]} />
              <meshStandardMaterial
                color={isSelected ? "#F7931A" : "#38BDF8"}
                emissive={isSelected ? "#EA580C" : "#0284C7"}
                emissiveIntensity={isSelected ? 0.9 : 0.4}
              />
            </mesh>

            {/* Glowing Pulse Ring for Selected Point */}
            {isSelected && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.28, 0.36, 16]} />
                <meshBasicMaterial color="#F7931A" transparent opacity={0.85} />
              </mesh>
            )}

            {/* Drei HTML Hotspot Label & Callout Line */}
            <Html center position={[0, 0.35, 0]} distanceFactor={14}>
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectAnatomy(pt);
                }}
                style={{
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  userSelect: "none",
                  transform: isSelected ? "scale(1.15)" : "scale(0.95)",
                  transition: "all 0.2s cubic-bezier(0.2, 0, 0, 1)",
                }}
              >
                {/* Number Badge */}
                <div
                  style={{
                    width: isSelected ? 26 : 22,
                    height: isSelected ? 26 : 22,
                    borderRadius: "50%",
                    background: isSelected ? "#F7931A" : "rgba(15, 23, 42, 0.88)",
                    border: isSelected ? "2px solid #FFFFFF" : "1.5px solid #38BDF8",
                    color: isSelected ? "#030304" : "#BAE6FD",
                    fontSize: isSelected ? 11 : 9,
                    fontFamily: "JetBrains Mono, monospace",
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: isSelected ? "0 0 16px rgba(247, 147, 26, 0.9)" : "0 2px 8px rgba(0, 0, 0, 0.6)",
                  }}
                >
                  {pt.index}
                </div>

                {/* Callout Label Box */}
                <div
                  style={{
                    background: isSelected ? "rgba(247, 147, 26, 0.95)" : "rgba(11, 13, 17, 0.85)",
                    border: isSelected ? "1px solid #FFFFFF" : "1px solid rgba(56, 189, 248, 0.4)",
                    borderRadius: 4,
                    padding: "2px 6px",
                    color: isSelected ? "#030304" : "#E2E8F0",
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 9,
                    fontWeight: isSelected ? 800 : 600,
                    whiteSpace: "nowrap",
                    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.5)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  {pt.title}
                </div>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

// ============================================================================
// 6. MAIN VESSEL VIEWER 3D EXPORT
// ============================================================================
export function VesselViewer3D({
  selectedAnatomy,
  onSelectAnatomy,
}: {
  selectedAnatomy?: AnatomyPoint;
  onSelectAnatomy?: (pt: AnatomyPoint) => void;
}) {
  const {
    activeVesselComponent,
    setActiveVesselComponent,
  } = useMission();

  const [autoRotate, setAutoRotate] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [zoomFactor, setZoomFactor] = useState(1.0);
  const [activePreset, setActivePreset] = useState<string>("DEFAULT");

  // Local active anatomy point state
  const activePt = useMemo(() => {
    if (selectedAnatomy) return selectedAnatomy;
    if (activeVesselComponent) {
      const match = ANATOMY_POINTS.find((p) => p.id === activeVesselComponent.id);
      if (match) return match;
    }
    return ANATOMY_POINTS[0];
  }, [selectedAnatomy, activeVesselComponent]);

  // Handle setting anatomy selection
  const handleSelectPoint = (pt: AnatomyPoint) => {
    setActivePreset(pt.index);
    if (onSelectAnatomy) {
      onSelectAnatomy(pt);
    }
    // Also sync with MissionContext if match exists
    const match = {
      id: pt.id,
      name: pt.title,
      system: pt.system,
      functionDescription: pt.shortDesc,
      operationalImportance: pt.importance,
      position3D: pt.position3D,
      status: "ACTIVE" as const,
    };
    setActiveVesselComponent(match);
  };

  // Global Presets
  const globalPresetPositions: Record<string, { target: [number, number, number]; cam: [number, number, number] }> = {
    FRONT: { target: [0, 0.4, -3.2], cam: [0, 1.2, -18.5] },
    SIDE: { target: [0, 0.8, 0], cam: [21.5, 1.2, 0] },
    TOP: { target: [0, 0, 0], cam: [0.01, 23.5, 0] },
    REAR: { target: [0, 0.6, 3.2], cam: [0, 1.5, 18.5] },
    RESET: { target: [0, 0.8, 0], cam: [14.5, 6.2, 13.5] },
  };

  // Determine current camera position and target
  const currentView = useMemo(() => {
    if (globalPresetPositions[activePreset]) {
      return globalPresetPositions[activePreset];
    }
    // If a numbered point is active
    return {
      target: activePt.camTarget,
      cam: activePt.camPosition,
    };
  }, [activePreset, activePt]);

  const handleSetGlobalPreset = (preset: "FRONT" | "SIDE" | "TOP" | "REAR" | "RESET") => {
    setActivePreset(preset);
  };

  const handleZoomIn = () => setZoomFactor((z) => Math.max(0.55, z - 0.15));
  const handleZoomOut = () => setZoomFactor((z) => Math.min(1.85, z + 0.15));
  const handleReset = () => {
    setZoomFactor(1.0);
    setAutoRotate(false);
    setWireframe(false);
    setActivePreset("RESET");
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "540px",
        background: "radial-gradient(circle at 50% 45%, #0B1D2E 0%, #06111C 55%, #02070D 100%)",
        borderRadius: 12,
        overflow: "hidden",
        border: "1px solid var(--border)",
        boxShadow: "0 12px 40px rgba(0, 0, 0, 0.8)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ------------------------------------------------------------- */}
      {/* TOP VIEW CONTROLS & HUD STATUS BAR                           */}
      {/* ------------------------------------------------------------- */}
      <div
        style={{
          position: "absolute",
          top: 14,
          left: 14,
          right: 14,
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 10,
          pointerEvents: "none",
        }}
      >
        {/* Left: View Mode Presets (FRONT, SIDE, TOP, REAR, RESET, STRUCTURAL) */}
        <div
          className="hud-panel"
          style={{
            padding: 4,
            display: "flex",
            alignItems: "center",
            gap: 4,
            background: "rgba(11, 13, 17, 0.92)",
            border: "1px solid rgba(56, 189, 248, 0.3)",
            pointerEvents: "auto",
            boxShadow: "0 4px 14px rgba(0, 0, 0, 0.5)",
          }}
        >
          <button
            onClick={() => handleSetGlobalPreset("FRONT")}
            title="Front Bow View"
            style={{
              ...controlBtnStyle,
              background: activePreset === "FRONT" ? "var(--primary)" : "transparent",
              color: activePreset === "FRONT" ? "#030304" : "var(--foreground)",
              fontWeight: 700,
            }}
          >
            FRONT
          </button>
          <button
            onClick={() => handleSetGlobalPreset("SIDE")}
            title="Complete Side Profile"
            style={{
              ...controlBtnStyle,
              background: activePreset === "SIDE" ? "var(--primary)" : "transparent",
              color: activePreset === "SIDE" ? "#030304" : "var(--foreground)",
              fontWeight: 700,
            }}
          >
            SIDE
          </button>
          <button
            onClick={() => handleSetGlobalPreset("TOP")}
            title="Zenith Top Deck Plan"
            style={{
              ...controlBtnStyle,
              background: activePreset === "TOP" ? "var(--primary)" : "transparent",
              color: activePreset === "TOP" ? "#030304" : "var(--foreground)",
              fontWeight: 700,
            }}
          >
            TOP
          </button>
          <button
            onClick={() => handleSetGlobalPreset("REAR")}
            title="Aft Stern View"
            style={{
              ...controlBtnStyle,
              background: activePreset === "REAR" ? "var(--primary)" : "transparent",
              color: activePreset === "REAR" ? "#030304" : "var(--foreground)",
              fontWeight: 700,
            }}
          >
            REAR
          </button>

          <div style={{ width: 1, height: 16, background: "var(--border)" }} />

          {/* STRUCTURAL X-Ray Mode */}
          <button
            onClick={() => setWireframe(!wireframe)}
            title="Toggle Structural Wireframe / Technical X-Ray"
            style={{
              ...controlBtnStyle,
              background: wireframe ? "rgba(56, 189, 248, 0.25)" : "transparent",
              color: wireframe ? "var(--cyan)" : "var(--foreground)",
              border: wireframe ? "1px solid rgba(56, 189, 248, 0.5)" : "none",
              fontWeight: 700,
              gap: 4,
            }}
          >
            <Layers size={13} />
            <span>STRUCTURAL</span>
          </button>

          {/* ROTATE Toggle */}
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            title="Toggle Interactive Rotation"
            style={{
              ...controlBtnStyle,
              background: autoRotate ? "rgba(247, 147, 26, 0.25)" : "transparent",
              color: autoRotate ? "var(--primary)" : "var(--foreground)",
              border: autoRotate ? "1px solid rgba(247, 147, 26, 0.5)" : "none",
              gap: 4,
            }}
          >
            <RotateCw size={13} />
            <span>ROTATE</span>
          </button>

          <div style={{ width: 1, height: 16, background: "var(--border)" }} />

          {/* ZOOM & RESET */}
          <button
            onClick={handleZoomIn}
            title="Zoom In (+)"
            style={iconBtnStyle}
          >
            <ZoomIn size={14} />
          </button>
          <button
            onClick={handleZoomOut}
            title="Zoom Out (-)"
            style={iconBtnStyle}
          >
            <ZoomOut size={14} />
          </button>
          <button
            onClick={handleReset}
            title="Reset to Full Perspective View"
            style={iconBtnStyle}
          >
            <RotateCcw size={13} />
          </button>
        </div>

        {/* Right: Active Component Quick Indicator */}
        <div
          className="hud-panel fade-in"
          style={{
            padding: "6px 12px",
            background: "rgba(11, 13, 17, 0.9)",
            border: "1px solid var(--primary)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            pointerEvents: "auto",
            boxShadow: "0 4px 14px rgba(247, 147, 26, 0.2)",
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontFamily: "var(--font-mono)",
              background: "var(--primary)",
              color: "#030304",
              fontWeight: 800,
              padding: "2px 6px",
              borderRadius: 3,
            }}
          >
            {activePt.index}
          </span>
          <span style={{ fontSize: 11, fontFamily: "var(--font-heading)", fontWeight: 700, color: "#FFFFFF" }}>
            {activePt.title}
          </span>
          <span
            className="hud-badge"
            style={{
              fontSize: 8,
              background: "rgba(56, 189, 248, 0.15)",
              color: "var(--cyan)",
            }}
          >
            {activePt.system}
          </span>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3D WEBGL CANVAS SCENE                                         */}
      {/* ------------------------------------------------------------- */}
      <div style={{ width: "100%", height: "100%", minHeight: "540px", flex: 1 }}>
        <Canvas
          camera={{ position: [14.5, 6.2, 13.5], fov: 36, near: 0.1, far: 240 }}
          dpr={[1, 1.8]}
          gl={{ antialias: true, alpha: true }}
        >
          <color attach="background" args={["#040B13"]} />
          {/* Arctic Polar Lighting Rig */}
          <ambientLight intensity={0.65} color="#E0F2FE" />
          <hemisphereLight args={["#BAE6FD", "#05101A", 0.6]} />
          {/* Direct Polar Sunlight */}
          <directionalLight position={[22, 26, 16]} intensity={1.8} color="#FFFFFF" castShadow />
          {/* Soft Blue Ice Bounce Reflection */}
          <directionalLight position={[-20, 14, -16]} intensity={0.9} color="#38BDF8" />
          {/* Under-hull Aqua Up-light */}
          <directionalLight position={[0, -12, 0]} intensity={0.5} color="#0284C7" />

          <Suspense fallback={null}>
            {/* Arctic Ocean & Ice Floes Environment */}
            <AntarcticEnvironment />

            {/* Realistic Arctic Research Vessel Model */}
            <ArcticVesselModel
              isStructural={wireframe}
              activeId={activePt.id}
              onSelectAnatomy={handleSelectPoint}
            />

            {/* Smooth Lerp Camera Controller */}
            <CameraDirector
              targetPos={currentView.target}
              camPos={currentView.cam}
              zoomFactor={zoomFactor}
              autoRotate={autoRotate}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* BOTTOM HINT / ORBIT HELP TEXT                                */}
      {/* ------------------------------------------------------------- */}
      <div
        style={{
          position: "absolute",
          bottom: 12,
          left: 14,
          zIndex: 20,
          fontFamily: "var(--font-mono)",
          fontSize: 9,
          color: "rgba(148, 163, 184, 0.65)",
          display: "flex",
          alignItems: "center",
          gap: 12,
          pointerEvents: "none",
        }}
      >
        <span>LEFT-CLICK + DRAG: ORBIT ROTATE</span>
        <span>·</span>
        <span>SCROLL: ZOOM IN / OUT</span>
        <span>·</span>
        <span>CLICK ANY NUMBERED HOTSPOT (01 - 12) FOR ZOONED INSPECTION</span>
      </div>
    </div>
  );
}

const controlBtnStyle: React.CSSProperties = {
  padding: "4px 9px",
  borderRadius: 4,
  border: "none",
  fontSize: 10,
  fontFamily: "var(--font-mono)",
  cursor: "pointer",
  transition: "all 0.15s ease",
  display: "flex",
  alignItems: "center",
};

const iconBtnStyle: React.CSSProperties = {
  width: 28,
  height: 28,
  borderRadius: 4,
  background: "transparent",
  border: "none",
  color: "var(--foreground)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  transition: "all 0.15s ease",
};
