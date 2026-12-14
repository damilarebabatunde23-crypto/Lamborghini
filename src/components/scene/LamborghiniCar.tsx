import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { PaintOption } from '../../data/config'

interface LamborghiniCarProps {
  paint: PaintOption
  lightsOn: boolean
  doorsOpen: boolean
  aeroDeployed: boolean
  isRevving: boolean
  revIntensityRef: React.MutableRefObject<number>
}

interface WheelProps {
  position: [number, number, number]
  radius: number
  width: number
  isLeft: boolean
  caliperColor: string
}

function ForgedWheel({ position, radius, width, isLeft, caliperColor }: WheelProps) {
  const sideSign = isLeft ? 1 : -1
  const spokeAngles = useMemo(() => [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5), [])

  return (
    <group position={position}>
      {/* Tire */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, width, 40]} />
        <meshStandardMaterial color="#121316" roughness={0.82} metalness={0.08} />
      </mesh>

      {/* Outer tire shoulder bevel */}
      <mesh
        position={[sideSign * (width * 0.48), 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <torusGeometry args={[radius * 0.85, radius * 0.14, 14, 36]} />
        <meshStandardMaterial color="#15161a" roughness={0.78} metalness={0.1} />
      </mesh>

      {/* Deep concave rim barrel */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[radius * 0.72, radius * 0.72, width * 0.94, 32]} />
        <meshStandardMaterial color="#18191e" roughness={0.28} metalness={0.92} />
      </mesh>

      {/* Carbon-ceramic brake rotor */}
      <mesh
        position={[sideSign * (width * 0.12), 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[radius * 0.56, radius * 0.56, 0.035, 32]} />
        <meshStandardMaterial color="#3a3d45" roughness={0.42} metalness={0.85} />
      </mesh>

      {/* Painted 10-piston brake caliper */}
      <mesh position={[sideSign * (width * 0.14), 0.04, -radius * 0.36]}>
        <boxGeometry args={[0.075, 0.19, 0.11]} />
        <meshPhysicalMaterial
          color={caliperColor}
          metalness={0.5}
          roughness={0.22}
          clearcoat={1}
        />
      </mesh>

      {/* Forged Y-Spoke star geometry */}
      <group position={[sideSign * (width * 0.39), 0, 0]}>
        {spokeAngles.map((angle, idx) => (
          <group key={idx} rotation={[angle, 0, 0]}>
            {/* Primary stem */}
            <mesh position={[0, radius * 0.24, 0]}>
              <boxGeometry args={[0.026, radius * 0.36, 0.032]} />
              <meshStandardMaterial color="#252830" roughness={0.22} metalness={0.95} />
            </mesh>
            {/* Left Y-fork */}
            <mesh
              position={[0.004 * sideSign, radius * 0.5, 0.055]}
              rotation={[0.42, 0, 0]}
            >
              <boxGeometry args={[0.024, radius * 0.3, 0.024]} />
              <meshStandardMaterial color="#2b2f38" roughness={0.2} metalness={0.95} />
            </mesh>
            {/* Right Y-fork */}
            <mesh
              position={[0.004 * sideSign, radius * 0.5, -0.055]}
              rotation={[-0.42, 0, 0]}
            >
              <boxGeometry args={[0.024, radius * 0.3, 0.024]} />
              <meshStandardMaterial color="#2b2f38" roughness={0.2} metalness={0.95} />
            </mesh>
          </group>
        ))}

        {/* Rim lip ring */}
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[radius * 0.69, 0.022, 12, 36]} />
          <meshStandardMaterial color="#363a45" roughness={0.18} metalness={0.96} />
        </mesh>

        {/* Center lock nut */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.065, 0.04, 6]} />
          <meshStandardMaterial color="#d4af37" roughness={0.25} metalness={0.92} />
        </mesh>
      </group>
    </group>
  )
}

function YHeadlight({ side, lightsOn }: { side: 1 | -1; lightsOn: boolean }) {
  const glowColor = lightsOn ? new THREE.Color(2.8, 3.0, 3.4) : new THREE.Color(0.18, 0.2, 0.24)
  return (
    <group position={[side * 0.69, 0.54, 2.09]} rotation={[0.22, side * 0.26, -side * 0.08]}>
      {/* Dark carbon headlight housing */}
      <mesh position={[0, -0.01, -0.03]}>
        <boxGeometry args={[0.38, 0.14, 0.24]} />
        <meshStandardMaterial color="#090a0d" roughness={0.3} metalness={0.7} />
      </mesh>
      {/* Y-DRL Horizontal stem */}
      <mesh position={[-side * 0.07, 0.0, 0.095]}>
        <boxGeometry args={[0.2, 0.018, 0.018]} />
        <meshBasicMaterial color={glowColor} toneMapped={false} />
      </mesh>
      {/* Y-DRL Upper branch */}
      <mesh position={[side * 0.08, 0.042, 0.095]} rotation={[0, 0, side * 0.42]}>
        <boxGeometry args={[0.17, 0.018, 0.018]} />
        <meshBasicMaterial color={glowColor} toneMapped={false} />
      </mesh>
      {/* Y-DRL Lower branch */}
      <mesh position={[side * 0.08, -0.042, 0.095]} rotation={[0, 0, -side * 0.42]}>
        <boxGeometry args={[0.17, 0.018, 0.018]} />
        <meshBasicMaterial color={glowColor} toneMapped={false} />
      </mesh>
      {/* Inner projector lens */}
      <mesh position={[-side * 0.12, 0.015, 0.07]}>
        <boxGeometry args={[0.07, 0.04, 0.03]} />
        <meshBasicMaterial
          color={lightsOn ? new THREE.Color(2.2, 2.5, 3.2) : new THREE.Color(0.1, 0.12, 0.15)}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

function YTaillight({ side, lightsOn, isRevving }: { side: 1 | -1; lightsOn: boolean; isRevving: boolean }) {
  const boost = isRevving ? 1.5 : 1.0
  const tailColor = lightsOn
    ? new THREE.Color(3.4 * boost, 0.16 * boost, 0.08 * boost)
    : new THREE.Color(0.32, 0.03, 0.03)

  return (
    <group position={[side * 0.68, 0.72, -2.23]} rotation={[0, side * -0.1, 0]}>
      {/* Main stem */}
      <mesh position={[side * 0.08, 0, 0]}>
        <boxGeometry args={[0.24, 0.022, 0.022]} />
        <meshBasicMaterial color={tailColor} toneMapped={false} />
      </mesh>
      {/* Upper Y fork */}
      <mesh position={[-side * 0.08, 0.045, 0]} rotation={[0, 0, -side * 0.46]}>
        <boxGeometry args={[0.16, 0.022, 0.022]} />
        <meshBasicMaterial color={tailColor} toneMapped={false} />
      </mesh>
      {/* Lower Y fork */}
      <mesh position={[-side * 0.08, -0.045, 0]} rotation={[0, 0, side * 0.46]}>
        <boxGeometry args={[0.16, 0.022, 0.022]} />
        <meshBasicMaterial color={tailColor} toneMapped={false} />
      </mesh>
    </group>
  )
}

export function LamborghiniCar({
  paint,
  lightsOn,
  doorsOpen,
  aeroDeployed,
  isRevving,
  revIntensityRef,
}: LamborghiniCarProps) {
  const carRootRef = useRef<THREE.Group>(null)
  const leftDoorRef = useRef<THREE.Group>(null)
  const rightDoorRef = useRef<THREE.Group>(null)
  const wingRef = useRef<THREE.Group>(null)
  const exhaustGlowLeftRef = useRef<THREE.MeshBasicMaterial>(null)
  const exhaustGlowRightRef = useRef<THREE.MeshBasicMaterial>(null)
  const flameLeftRef = useRef<THREE.Mesh>(null)
  const flameRightRef = useRef<THREE.Mesh>(null)

  // Shared live metallic paint material (smoothly lerped between colors)
  const paintMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(paint.hex),
        metalness: paint.metalness,
        roughness: paint.roughness,
        clearcoat: paint.clearcoat,
        clearcoatRoughness: 0.06,
        reflectivity: 1.0,
        envMapIntensity: 1.55,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  const carbonMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#141519',
        metalness: 0.35,
        roughness: 0.32,
        clearcoat: 0.75,
        clearcoatRoughness: 0.22,
        envMapIntensity: 1.2,
      }),
    [],
  )

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#090d14',
        metalness: 0.15,
        roughness: 0.06,
        transmission: 0.55,
        transparent: true,
        opacity: 0.88,
        ior: 1.5,
        reflectivity: 1.0,
        envMapIntensity: 1.9,
      }),
    [],
  )

  // Sculpted central monocoque/wedge profile (side view in Z-Y, extruded along X)
  const mainBodyGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    // Z runs along X of 2D shape, Y runs along Y
    shape.moveTo(-2.22, 0.34) // Rear lower diffuser line
    shape.lineTo(-2.28, 0.82) // Rear fascia upper edge
    shape.lineTo(-1.32, 0.98) // Engine deck crest
    shape.lineTo(-0.52, 1.11) // Roof peak
    shape.lineTo(0.28, 1.08) // Windshield header
    shape.lineTo(1.22, 0.74) // Base of windshield / cowl
    shape.lineTo(2.14, 0.54) // Sharp hood slope
    shape.lineTo(2.36, 0.34) // Shark nose tip
    shape.lineTo(2.2, 0.22) // Front under-nose
    shape.lineTo(-2.05, 0.22) // Flat underbody
    shape.closePath()

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.52,
      bevelEnabled: true,
      bevelThickness: 0.11,
      bevelSize: 0.075,
      bevelSegments: 4,
    })
    geo.translate(0, 0, -0.76)
    geo.rotateY(-Math.PI / 2)
    geo.computeVertexNormals()
    return geo
  }, [])

  // Wide flared fender haunches (sculpted left & right)
  const fenderGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-2.18, 0.34)
    shape.lineTo(-2.22, 0.86)
    shape.lineTo(-1.55, 0.95) // Muscular rear haunch
    shape.lineTo(-0.92, 0.84) // Side intake valley
    shape.lineTo(0.92, 0.74) // Beltline shoulder
    shape.lineTo(1.52, 0.76) // Front fender arch peak
    shape.lineTo(2.24, 0.44) // Sharp front corner
    shape.lineTo(2.14, 0.24)
    shape.lineTo(1.82, 0.24)
    // Front wheel arch cutout
    shape.absarc(1.42, 0.35, 0.39, 0.1, Math.PI - 0.1, false)
    shape.lineTo(0.95, 0.23)
    shape.lineTo(-0.92, 0.23)
    // Rear wheel arch cutout
    shape.absarc(-1.36, 0.37, 0.42, 0.1, Math.PI - 0.1, false)
    shape.lineTo(-1.85, 0.26)
    shape.closePath()

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.04,
      bevelSegments: 3,
    })
    geo.translate(0, 0, -0.13)
    geo.rotateY(-Math.PI / 2)
    geo.computeVertexNormals()
    return geo
  }, [])

  // Scissor door sculpted panel geometry
  const doorPanelGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.lineTo(-1.42, 0.02)
    shape.lineTo(-1.26, 0.44)
    shape.lineTo(-0.48, 0.48)
    shape.lineTo(0.06, 0.28)
    shape.closePath()

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 2,
    })
    geo.translate(0, 0, -0.04)
    geo.rotateY(-Math.PI / 2)
    geo.computeVertexNormals()
    return geo
  }, [])

  const targetColor = useMemo(() => new THREE.Color(paint.hex), [paint.hex])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)

    // Smooth metallic paint transition
    paintMaterial.color.lerp(targetColor, dt * 6)
    paintMaterial.metalness = THREE.MathUtils.lerp(paintMaterial.metalness, paint.metalness, dt * 6)
    paintMaterial.roughness = THREE.MathUtils.lerp(paintMaterial.roughness, paint.roughness, dt * 6)

    // Scissor doors articulation (iconic 62 deg upward swing + slight outward flare)
    const targetDoorPitch = doorsOpen ? -1.06 : 0
    const targetDoorFlare = doorsOpen ? 0.2 : 0
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.x = THREE.MathUtils.lerp(
        leftDoorRef.current.rotation.x,
        targetDoorPitch,
        dt * 4.5,
      )
      leftDoorRef.current.rotation.z = THREE.MathUtils.lerp(
        leftDoorRef.current.rotation.z,
        -targetDoorFlare,
        dt * 4.5,
      )
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.x = THREE.MathUtils.lerp(
        rightDoorRef.current.rotation.x,
        targetDoorPitch,
        dt * 4.5,
      )
      rightDoorRef.current.rotation.z = THREE.MathUtils.lerp(
        rightDoorRef.current.rotation.z,
        targetDoorFlare,
        dt * 4.5,
      )
    }

    // Active rear aero wing deployment
    const deployWing = aeroDeployed || isRevving
    if (wingRef.current) {
      wingRef.current.position.y = THREE.MathUtils.lerp(
        wingRef.current.position.y,
        deployWing ? 1.07 : 0.92,
        dt * 5,
      )
      wingRef.current.rotation.x = THREE.MathUtils.lerp(
        wingRef.current.rotation.x,
        deployWing ? 0.22 : 0.03,
        dt * 5,
      )
    }

    // Engine rev micro-vibration + exhaust afterglow
    const rev = revIntensityRef.current
    if (carRootRef.current) {
      if (rev > 0.01) {
        const t = state.clock.elapsedTime
        carRootRef.current.position.y = Math.sin(t * 72) * 0.0045 * rev
        carRootRef.current.rotation.z = Math.sin(t * 48) * 0.005 * rev
      } else {
        carRootRef.current.position.y = THREE.MathUtils.lerp(carRootRef.current.position.y, 0, dt * 10)
        carRootRef.current.rotation.z = THREE.MathUtils.lerp(carRootRef.current.rotation.z, 0, dt * 10)
      }
    }

    // Exhaust glow intensity
    const glowR = 0.25 + rev * 4.6
    const glowG = 0.1 + rev * 1.45
    const glowB = 0.05 + rev * 0.35
    if (exhaustGlowLeftRef.current) {
      exhaustGlowLeftRef.current.color.setRGB(glowR, glowG, glowB)
    }
    if (exhaustGlowRightRef.current) {
      exhaustGlowRightRef.current.color.setRGB(glowR, glowG, glowB)
    }

    // Flame cone scale pulse during peak rev
    const flicker = 0.8 + Math.sin(state.clock.elapsedTime * 85) * 0.22
    const flameScale = rev > 0.15 ? rev * flicker : 0.0001
    if (flameLeftRef.current) {
      flameLeftRef.current.scale.set(flameScale, flameScale * 1.4, flameScale)
      flameLeftRef.current.visible = rev > 0.15
    }
    if (flameRightRef.current) {
      flameRightRef.current.scale.set(flameScale, flameScale * 1.4, flameScale)
      flameRightRef.current.visible = rev > 0.15
    }
  })

  return (
    <group ref={carRootRef} name="lamborghini-revuelto">
      {/* Main central sculpted body */}
      <mesh geometry={mainBodyGeometry} material={paintMaterial} castShadow receiveShadow />

      {/* Flared Left & Right Widebody Fenders */}
      <mesh
        geometry={fenderGeometry}
        material={paintMaterial}
        position={[0.85, 0, 0]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={fenderGeometry}
        material={paintMaterial}
        position={[-0.85, 0, 0]}
        castShadow
        receiveShadow
      />

      {/* Sculpted Hood V-Crease Spine */}
      <mesh position={[0, 0.64, 1.68]} rotation={[0.24, 0, 0]} material={paintMaterial} castShadow>
        <boxGeometry args={[0.92, 0.08, 1.15]} />
      </mesh>

      {/* Carbon Fiber Roof Center Spine */}
      <mesh position={[0, 1.15, -0.14]} rotation={[0.04, 0, 0]} material={carbonMaterial} castShadow>
        <boxGeometry args={[1.08, 0.045, 0.98]} />
      </mesh>

      {/* Raked Windshield Canopy */}
      <mesh position={[0, 0.96, 0.72]} rotation={[0.42, 0, 0]} material={glassMaterial}>
        <boxGeometry args={[1.28, 0.04, 1.18]} />
      </mesh>

      {/* Side Quarter Glass (Left & Right) */}
      <mesh position={[0.68, 0.96, -0.02]} rotation={[0, 0, -0.34]} material={glassMaterial}>
        <boxGeometry args={[0.03, 0.34, 1.1]} />
      </mesh>
      <mesh position={[-0.68, 0.96, -0.02]} rotation={[0, 0, 0.34]} material={glassMaterial}>
        <boxGeometry args={[0.03, 0.34, 1.1]} />
      </mesh>

      {/* Articulated Scissor Doors (pivoted near front A-pillar) */}
      <group ref={leftDoorRef} position={[0.95, 0.36, 0.76]}>
        <mesh geometry={doorPanelGeometry} material={paintMaterial} castShadow receiveShadow />
        {/* Side mirror stalk + carbon cap */}
        <mesh position={[0.14, 0.44, -0.08]} material={carbonMaterial} castShadow>
          <boxGeometry args={[0.22, 0.06, 0.13]} />
        </mesh>
        {/* Door side aero blade */}
        <mesh position={[0.045, 0.16, -0.78]} rotation={[0, 0.08, 0]} material={carbonMaterial}>
          <boxGeometry args={[0.05, 0.14, 0.95]} />
        </mesh>
      </group>

      <group ref={rightDoorRef} position={[-0.95, 0.36, 0.76]}>
        <mesh geometry={doorPanelGeometry} material={paintMaterial} castShadow receiveShadow />
        {/* Side mirror stalk + carbon cap */}
        <mesh position={[-0.14, 0.44, -0.08]} material={carbonMaterial} castShadow>
          <boxGeometry args={[0.22, 0.06, 0.13]} />
        </mesh>
        {/* Door side aero blade */}
        <mesh position={[-0.045, 0.16, -0.78]} rotation={[0, -0.08, 0]} material={carbonMaterial}>
          <boxGeometry args={[0.05, 0.14, 0.95]} />
        </mesh>
      </group>

      {/* Side Hexagonal Y-Air Intakes (Carbon Scoops behind doors) */}
      {[1, -1].map((side) => (
        <group key={side} position={[side * 0.96, 0.56, -0.78]}>
          <mesh material={carbonMaterial}>
            <boxGeometry args={[0.14, 0.38, 0.55]} />
          </mesh>
          <mesh position={[side * 0.055, 0, 0.02]}>
            <boxGeometry args={[0.05, 0.28, 0.42]} />
            <meshStandardMaterial color="#050507" roughness={0.9} />
          </mesh>
          {/* Intake splitter vane */}
          <mesh position={[side * 0.07, 0.02, 0]} rotation={[0.2, 0, 0]} material={paintMaterial}>
            <boxGeometry args={[0.04, 0.035, 0.48]} />
          </mesh>
        </group>
      ))}

      {/* Forged Carbon Front Chin Splitter + Endplates */}
      <group position={[0, 0.21, 2.26]}>
        <mesh material={carbonMaterial} castShadow receiveShadow>
          <boxGeometry args={[2.02, 0.045, 0.42]} />
        </mesh>
        <mesh position={[1.01, 0.09, -0.02]} material={carbonMaterial}>
          <boxGeometry args={[0.035, 0.18, 0.38]} />
        </mesh>
        <mesh position={[-1.01, 0.09, -0.02]} material={carbonMaterial}>
          <boxGeometry args={[0.035, 0.18, 0.38]} />
        </mesh>
        {/* Front hexagonal grille recess */}
        <mesh position={[0, 0.12, -0.05]}>
          <boxGeometry args={[1.45, 0.19, 0.18]} />
          <meshStandardMaterial color="#060709" roughness={0.85} metalness={0.3} />
        </mesh>
      </group>

      {/* Forged Carbon Side Skirts */}
      {[1, -1].map((side) => (
        <mesh
          key={`skirt-${side}`}
          position={[side * 0.99, 0.22, 0.04]}
          material={carbonMaterial}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.14, 0.06, 2.05]} />
        </mesh>
      ))}

      {/* Exposed Mid-Mounted V12 Engine Bay */}
      <group position={[0, 0.94, -1.28]}>
        {/* Recessed dark engine bay well */}
        <mesh position={[0, -0.04, 0]}>
          <boxGeometry args={[1.18, 0.08, 1.24]} />
          <meshStandardMaterial color="#090a0d" roughness={0.7} metalness={0.5} />
        </mesh>
        {/* Twin V12 Cylinder Bank Covers */}
        <mesh position={[0.26, 0.03, 0]} rotation={[0, 0, -0.18]}>
          <boxGeometry args={[0.28, 0.09, 0.96]} />
          <meshStandardMaterial color="#2a2d34" roughness={0.3} metalness={0.85} />
        </mesh>
        <mesh position={[-0.26, 0.03, 0]} rotation={[0, 0, 0.18]}>
          <boxGeometry args={[0.28, 0.09, 0.96]} />
          <meshStandardMaterial color="#2a2d34" roughness={0.3} metalness={0.85} />
        </mesh>
        {/* V12 Center Accent Plenum Stripe */}
        <mesh position={[0, 0.055, 0]}>
          <boxGeometry args={[0.14, 0.04, 0.88]} />
          <meshStandardMaterial
            color={paint.accentHex}
            emissive={paint.accentHex}
            emissiveIntensity={isRevving ? 1.8 : 0.35}
            roughness={0.25}
            metalness={0.6}
          />
        </mesh>
        {/* Carbon Engine Bay Louvers */}
        {[-0.42, -0.14, 0.14, 0.42].map((zOff, i) => (
          <mesh
            key={`louver-${i}`}
            position={[0, 0.095, zOff]}
            rotation={[0.22, 0, 0]}
            material={carbonMaterial}
          >
            <boxGeometry args={[1.14, 0.018, 0.11]} />
          </mesh>
        ))}
      </group>

      {/* Active Rear Aero Wing */}
      <group ref={wingRef} position={[0, 0.92, -2.06]}>
        {/* Main carbon airfoil */}
        <mesh material={carbonMaterial} castShadow>
          <boxGeometry args={[1.76, 0.04, 0.32]} />
        </mesh>
        {/* Wing endplates */}
        <mesh position={[0.88, -0.02, 0]} material={paintMaterial}>
          <boxGeometry args={[0.03, 0.12, 0.34]} />
        </mesh>
        <mesh position={[-0.88, -0.02, 0]} material={paintMaterial}>
          <boxGeometry args={[0.03, 0.12, 0.34]} />
        </mesh>
        {/* Hydraulic twin struts */}
        <mesh position={[0.42, -0.12, 0.04]} material={carbonMaterial}>
          <boxGeometry args={[0.045, 0.24, 0.12]} />
        </mesh>
        <mesh position={[-0.42, -0.12, 0.04]} material={carbonMaterial}>
          <boxGeometry args={[0.045, 0.24, 0.12]} />
        </mesh>
      </group>

      {/* Rear Fascia, High-Mounted Hex Exhausts & Carbon Diffuser */}
      <group position={[0, 0, -2.22]}>
        {/* Dark rear hexagonal mesh panel */}
        <mesh position={[0, 0.62, 0.02]}>
          <boxGeometry args={[1.86, 0.38, 0.08]} />
          <meshStandardMaterial color="#08090c" roughness={0.8} metalness={0.4} />
        </mesh>

        {/* High-mounted twin hexagonal exhaust tips (Revuelto signature) */}
        {[-0.22, 0.22].map((xPos, idx) => (
          <group key={`exhaust-${idx}`} position={[xPos, 0.72, -0.05]}>
            {/* Outer titanium hex shroud */}
            <mesh rotation={[Math.PI / 2, 0, Math.PI / 6]}>
              <cylinderGeometry args={[0.105, 0.115, 0.16, 6]} />
              <meshStandardMaterial color="#383c47" roughness={0.22} metalness={0.96} />
            </mesh>
            {/* Inner ceramic afterglow core */}
            <mesh position={[0, 0, -0.03]} rotation={[Math.PI / 2, 0, Math.PI / 6]}>
              <cylinderGeometry args={[0.078, 0.078, 0.12, 6]} />
              <meshBasicMaterial
                ref={idx === 0 ? exhaustGlowLeftRef : exhaustGlowRightRef}
                color={[0.25, 0.1, 0.05]}
                toneMapped={false}
              />
            </mesh>
            {/* Animated rev flame cone */}
            <mesh
              ref={idx === 0 ? flameLeftRef : flameRightRef}
              position={[0, 0, -0.24]}
              rotation={[-Math.PI / 2, 0, 0]}
              visible={false}
            >
              <coneGeometry args={[0.075, 0.42, 12]} />
              <meshBasicMaterial
                color={new THREE.Color(4.5, 1.6, 0.25)}
                transparent
                opacity={0.9}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}

        {/* Aggressive Multi-Fin Carbon Rear Diffuser */}
        <mesh position={[0, 0.27, 0.04]} rotation={[-0.18, 0, 0]} material={carbonMaterial} castShadow>
          <boxGeometry args={[1.82, 0.18, 0.36]} />
        </mesh>
        {[-0.68, -0.34, 0, 0.34, 0.68].map((xFin, i) => (
          <mesh
            key={`fin-${i}`}
            position={[xFin, 0.25, -0.04]}
            rotation={[-0.14, 0, 0]}
            material={carbonMaterial}
            castShadow
          >
            <boxGeometry args={[0.035, 0.22, 0.38]} />
          </mesh>
        ))}
      </group>

      {/* Signature Y-Shaped Headlights & Taillights */}
      <YHeadlight side={1} lightsOn={lightsOn} />
      <YHeadlight side={-1} lightsOn={lightsOn} />
      <YTaillight side={1} lightsOn={lightsOn} isRevving={isRevving} />
      <YTaillight side={-1} lightsOn={lightsOn} isRevving={isRevving} />

      {/* Front Badge Crest */}
      <mesh position={[0, 0.56, 2.26]} rotation={[0.42, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.015, 6]} />
        <meshStandardMaterial color="#d4af37" roughness={0.22} metalness={0.95} />
      </mesh>

      {/* Detailed Cockpit Interior (visible in Cockpit View & with doors open) */}
      <group position={[0, 0.42, 0.18]}>
        {/* Interior cabin floor & center console */}
        <mesh position={[0, 0.06, 0.05]} material={carbonMaterial}>
          <boxGeometry args={[0.24, 0.24, 1.35]} />
        </mesh>
        {/* Fighter-jet red start button cover */}
        <mesh position={[0, 0.19, 0.28]}>
          <boxGeometry args={[0.06, 0.03, 0.08]} />
          <meshStandardMaterial color="#d91e18" roughness={0.25} metalness={0.4} />
        </mesh>
        {/* Twin Racing Bucket Seats */}
        {[0.34, -0.34].map((xSeat, idx) => (
          <group key={`seat-${idx}`} position={[xSeat, 0.16, -0.25]}>
            {/* Seat base */}
            <mesh>
              <boxGeometry args={[0.42, 0.12, 0.48]} />
              <meshStandardMaterial color="#16181d" roughness={0.85} />
            </mesh>
            {/* Seat backrest */}
            <mesh position={[0, 0.28, -0.2]} rotation={[-0.28, 0, 0]}>
              <boxGeometry args={[0.4, 0.52, 0.1]} />
              <meshStandardMaterial color="#181a20" roughness={0.82} />
            </mesh>
            {/* Accent stitching stripe */}
            <mesh position={[0, 0.3, -0.14]} rotation={[-0.28, 0, 0]}>
              <boxGeometry args={[0.07, 0.44, 0.02]} />
              <meshStandardMaterial color={paint.accentHex} roughness={0.5} />
            </mesh>
          </group>
        ))}

        {/* Dashboard & Digital Telemetry Cluster */}
        <mesh position={[0, 0.36, 0.64]} rotation={[0.15, 0, 0]} material={carbonMaterial}>
          <boxGeometry args={[1.24, 0.18, 0.42]} />
        </mesh>
        {/* Glowing Driver Instrument Screen */}
        <mesh position={[0.34, 0.42, 0.47]} rotation={[-0.22, 0, 0]}>
          <planeGeometry args={[0.34, 0.13]} />
          <meshBasicMaterial
            color={
              lightsOn
                ? new THREE.Color(paint.accentHex).multiplyScalar(1.35)
                : new THREE.Color('#1a2228')
            }
            toneMapped={false}
          />
        </mesh>
        {/* Center Portrait HMI Screen */}
        <mesh position={[0, 0.32, 0.45]} rotation={[-0.35, 0, 0]}>
          <planeGeometry args={[0.16, 0.2]} />
          <meshBasicMaterial color={new THREE.Color('#182430')} />
        </mesh>
        {/* Flat-Bottom Racing Steering Wheel (Left-hand drive, +X side) */}
        <group position={[0.34, 0.4, 0.26]} rotation={[0.28, 0, 0]}>
          <mesh>
            <torusGeometry args={[0.145, 0.022, 12, 28]} />
            <meshStandardMaterial color="#1a1c22" roughness={0.6} metalness={0.4} />
          </mesh>
          {/* Top 12 o'clock marker */}
          <mesh position={[0, 0.145, 0]}>
            <boxGeometry args={[0.024, 0.032, 0.03]} />
            <meshStandardMaterial color={paint.accentHex} emissive={paint.accentHex} emissiveIntensity={0.6} />
          </mesh>
          {/* Center hub */}
          <mesh>
            <cylinderGeometry args={[0.055, 0.055, 0.03, 6]} />
            <meshStandardMaterial color="#202229" roughness={0.35} metalness={0.7} />
          </mesh>
        </group>
      </group>

      {/* Four Forged Y-Spoke Alloy Wheels */}
      <ForgedWheel
        position={[0.92, 0.34, 1.42]}
        radius={0.34}
        width={0.28}
        isLeft={true}
        caliperColor={paint.accentHex}
      />
      <ForgedWheel
        position={[-0.92, 0.34, 1.42]}
        radius={0.34}
        width={0.28}
        isLeft={false}
        caliperColor={paint.accentHex}
      />
      <ForgedWheel
        position={[0.95, 0.36, -1.36]}
        radius={0.36}
        width={0.34}
        isLeft={true}
        caliperColor={paint.accentHex}
      />
      <ForgedWheel
        position={[-0.95, 0.36, -1.36]}
        radius={0.36}
        width={0.34}
        isLeft={false}
        caliperColor={paint.accentHex}
      />
    </group>
  )
}
