import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Lightformer,
  MeshReflectorMaterial,
} from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import * as THREE from 'three'
import type { CameraPresetId, PaintOption } from '../../data/config'
import type { Model3DKey } from '../../data/models'
import { LamborghiniCar } from './LamborghiniCar'
import { RealLamborghini3D } from './RealLamborghini3D'
import { CameraRig } from './CameraRig'

interface ShowroomSceneProps {
  model3dKey: Model3DKey
  paint: PaintOption
  activePreset: CameraPresetId
  presetTrigger: number
  lightsOn: boolean
  doorsOpen: boolean
  aeroDeployed: boolean
  isRevving: boolean
  configuratorMode: boolean
  onSceneReady?: () => void
}

function StudioFloor({ accentHex }: { accentHex: string }) {
  return (
    <group>
      {/* Reflective dark obsidian studio floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[48, 48]} />
        <MeshReflectorMaterial
          blur={[320, 90]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={32}
          roughness={0.34}
          depthScale={1.1}
          minDepthThreshold={0.45}
          maxDepthThreshold={1.35}
          color="#0a0a0d"
          metalness={0.78}
          mirror={0.6}
        />
      </mesh>

      {/* Signature hexagonal showroom turntable perimeter ring */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 6]} position={[0, 0.004, 0]}>
        <ringGeometry args={[3.36, 3.39, 6]} />
        <meshBasicMaterial
          color={new THREE.Color(accentHex).multiplyScalar(1.35)}
          transparent
          opacity={0.58}
          toneMapped={false}
        />
      </mesh>

      {/* Champagne-gold inner Atelier precision ring */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 6]} position={[0, 0.0035, 0]}>
        <ringGeometry args={[3.14, 3.152, 6]} />
        <meshBasicMaterial color="#D4AF37" transparent opacity={0.32} />
      </mesh>

      {/* Subtle outer gunmetal architectural halo */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 6]} position={[0, 0.003, 0]}>
        <ringGeometry args={[3.88, 3.895, 6]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
      </mesh>
    </group>
  )
}

function SceneContents({
  model3dKey,
  paint,
  activePreset,
  presetTrigger,
  lightsOn,
  doorsOpen,
  aeroDeployed,
  isRevving,
  configuratorMode,
  onSceneReady,
}: ShowroomSceneProps) {
  const revIntensityRef = useRef(0)
  const revTimeRef = useRef(0)

  useEffect(() => {
    if (isRevving) {
      revTimeRef.current = 0
    }
  }, [isRevving])

  useEffect(() => {
    onSceneReady?.()
  }, [onSceneReady])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    if (isRevving) {
      revTimeRef.current += dt
      const t = revTimeRef.current
      // Double throttle blip envelope matching V12 rev audio (2.35s)
      let target = 0
      if (t < 0.55) {
        target = THREE.MathUtils.smoothstep(t, 0, 0.45) * 0.85
      } else if (t < 0.9) {
        target = 0.85 - THREE.MathUtils.smoothstep(t, 0.55, 0.9) * 0.45
      } else if (t < 1.38) {
        target = 0.4 + THREE.MathUtils.smoothstep(t, 0.9, 1.32) * 0.6
      } else {
        target = Math.max(0, 1.0 - THREE.MathUtils.smoothstep(t, 1.38, 2.35))
      }
      revIntensityRef.current = THREE.MathUtils.lerp(revIntensityRef.current, target, dt * 16)
    } else {
      revIntensityRef.current = THREE.MathUtils.lerp(revIntensityRef.current, 0, dt * 8)
    }
  })

  return (
    <>
      <color attach="background" args={['#070709']} />
      <fog attach="fog" args={['#070709', 10, 26]} />

      {/* Dramatic Automotive Studio Lighting */}
      <ambientLight intensity={0.22} />
      <spotLight
        position={[5.5, 7.5, 5.5]}
        angle={0.42}
        penumbra={0.85}
        intensity={95}
        castShadow
        shadow-mapSize={[1024, 1024]}
        color="#f4f8ff"
      />
      <spotLight
        position={[-6, 5.2, -5.5]}
        angle={0.5}
        penumbra={0.9}
        intensity={70}
        color="#d8e6ff"
      />
      {/* Subtle colored rim accent light */}
      <pointLight
        position={[0, 1.4, -3.6]}
        intensity={isRevving ? 18 : 4.5}
        distance={8}
        color={isRevving ? '#ff5511' : paint.accentHex}
      />
      {/* Front headlight ground projection */}
      {lightsOn && (
        <spotLight
          position={[0, 0.55, 2.3]}
          target-position={[0, 0, 7]}
          angle={0.62}
          penumbra={0.85}
          intensity={18}
          distance={12}
          color="#e8f4ff"
        />
      )}

      {/* Overhead Softbox Studio Reflections */}
      <Environment resolution={256} frames={1}>
        {/* Primary overhead linear softbox */}
        <Lightformer
          form="rect"
          intensity={3.6}
          position={[0, 5.5, 0.2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1.8, 9.5, 1]}
          color="#ffffff"
        />
        {/* Left side rim softbox */}
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[6.5, 2.2, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[8.5, 1.2, 1]}
          color="#e5f0ff"
        />
        {/* Right side rim softbox */}
        <Lightformer
          form="rect"
          intensity={2.1}
          position={[-6.5, 2.2, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8.5, 1.2, 1]}
          color="#ffe8d6"
        />
        {/* Rear architectural ring lightformer */}
        <Lightformer
          form="ring"
          intensity={1.8}
          position={[0, 2.8, -6.5]}
          scale={4}
          color="#d2e4ff"
        />
        {/* Front low fill strip */}
        <Lightformer
          form="rect"
          intensity={1.4}
          position={[0, 1.2, 7.5]}
          rotation={[0, Math.PI, 0]}
          scale={[6, 0.8, 1]}
          color="#ffffff"
        />
      </Environment>

      {/* Centerpiece Real High-Detail 3D Lamborghini (with instant procedural fallback while GLB streams) */}
      <Suspense
        fallback={
          <LamborghiniCar
            paint={paint}
            lightsOn={lightsOn}
            doorsOpen={doorsOpen}
            aeroDeployed={aeroDeployed}
            isRevving={isRevving}
            revIntensityRef={revIntensityRef}
          />
        }
      >
        <RealLamborghini3D
          key={model3dKey}
          model3dKey={model3dKey}
          paint={paint}
          lightsOn={lightsOn}
          doorsOpen={doorsOpen}
          aeroDeployed={aeroDeployed}
          isRevving={isRevving}
          isCockpitView={activePreset === 'cockpit'}
          revIntensityRef={revIntensityRef}
        />
      </Suspense>

      {/* Grounded contact shadows + reflective dark studio floor */}
      <ContactShadows
        position={[0, 0.006, 0]}
        opacity={0.78}
        scale={11}
        blur={2.1}
        far={2.6}
        color="#000000"
      />
      <StudioFloor accentHex={paint.accentHex} />

      {/* Camera Controller */}
      <CameraRig
        model3dKey={model3dKey}
        activePreset={activePreset}
        presetTrigger={presetTrigger}
        revIntensityRef={revIntensityRef}
        configuratorMode={configuratorMode}
      />

      {/* Selective Bloom on Y-Headlights, Taillights & Exhaust Glow */}
      <EffectComposer multisampling={4}>
        <Bloom
          mipmapBlur
          luminanceThreshold={1.15}
          luminanceSmoothing={0.22}
          intensity={0.78}
        />
      </EffectComposer>
    </>
  )
}

export function ShowroomScene(props: ShowroomSceneProps) {
  return (
    <div className="fixed inset-0 z-0 h-screen w-screen bg-[#070709]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [4.65, 1.55, 4.95], fov: 38, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          <SceneContents {...props} />
        </Suspense>
      </Canvas>
    </div>
  )
}
