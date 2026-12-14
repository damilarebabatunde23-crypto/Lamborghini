import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import type { PaintOption } from '../../data/config'
import type { Model3DKey } from '../../data/models'

interface RealLamborghini3DProps {
  model3dKey: Model3DKey
  paint: PaintOption
  lightsOn: boolean
  doorsOpen: boolean
  aeroDeployed: boolean
  isRevving: boolean
  isCockpitView: boolean
  revIntensityRef: React.MutableRefObject<number>
}

interface ModelProfile {
  path: string
  targetLength: number
  bodyMaterials: string[]
  caliperMaterials: string[]
  headlightMaterials: string[]
  taillightMaterials: string[]
  glassMaterials: string[]
  hiddenNodes: string[]
  extraRotY?: number
}

const MODEL_PROFILES: Record<Model3DKey, ModelProfile> = {
  aventador: {
    path: '/models/lamborghini-aventador.glb',
    targetLength: 4.78,
    bodyMaterials: ['Mt_Body', 'Mt_MirrorCover'],
    caliperMaterials: ['Mt_BrakeCaliper'],
    headlightMaterials: ['Mt_Light_Emissive', 'Mt_TurnLights'],
    taillightMaterials: ['Mt_Reflector_BL', 'Mt_Reflector_TL', 'Mt_Reflector_RL'],
    glassMaterials: ['Mt_WindScreens', 'Mt_Glass_Translucent'],
    hiddenNodes: ['Obj_Shadow_Plane'],
  },
  urus: {
    path: '/models/lamborghini-urus.glb',
    targetLength: 5.1,
    bodyMaterials: ['WhiteCar'],
    caliperMaterials: ['BreaksRedPaint'],
    headlightMaterials: ['LightsFrontLed'],
    taillightMaterials: ['emitbrake'],
    glassMaterials: ['Glass'],
    hiddenNodes: [],
  },
  huracan: {
    path: '/models/lamborghini-huracan.glb',
    targetLength: 4.56,
    bodyMaterials: [
      'Lamborghini_LBSilhouetteHuracanReward_2014PaintB_Material',
      'Lamborghini_LBSilhouetteHuracanReward_2014Coloured_Material',
    ],
    caliperMaterials: [
      'Lamborghini_LBSilhouetteHuracanReward_2014_CallipersCalliperGloss_Material',
    ],
    headlightMaterials: [
      'Lamborghini_LBSilhouetteHuracanReward_2014LightEmissiveA_Material',
    ],
    taillightMaterials: [
      'Lamborghini_LBSilhouetteHuracanReward_2014LightA_Material',
    ],
    glassMaterials: [
      'Lamborghini_LBSilhouetteHuracanReward_2014WindowB_Material',
      'Lamborghini_LBSilhouetteHuracanReward_2014WindowInsideB_Material',
    ],
    hiddenNodes: [],
  },
  gallardo: {
    path: '/models/lamborghini-gallardo.glb',
    targetLength: 4.42,
    bodyMaterials: ['MMAT_Car_Paint_03', 'MMAT_Gallardo_Base1'],
    caliperMaterials: ['MMAT_Tire_Brake1'],
    headlightMaterials: ['MMAT_Lights1'],
    taillightMaterials: [],
    glassMaterials: ['MMAT_Glass_004'],
    hiddenNodes: [],
  },
}

/**
 * Splits a symmetric BufferGeometry into positive & negative halves along a given axis ('x' | 'y' | 'z')
 * so left & right scissor doors can articulate independently around their front A-pillar hinges.
 */
function splitGeometryByAxis(
  source: THREE.BufferGeometry,
  axis: 'x' | 'y' | 'z',
): { posGeo: THREE.BufferGeometry; negGeo: THREE.BufferGeometry } {
  const nonIndexed = source.index ? source.toNonIndexed() : source.clone()
  const posAttr = nonIndexed.getAttribute('position')
  const normAttr = nonIndexed.getAttribute('normal')
  const uvAttr = nonIndexed.getAttribute('uv')

  const axisIdx = axis === 'x' ? 0 : axis === 'y' ? 1 : 2

  const posPositions: number[] = []
  const posNormals: number[] = []
  const posUvs: number[] = []

  const negPositions: number[] = []
  const negNormals: number[] = []
  const negUvs: number[] = []

  const vertCount = posAttr.count
  for (let i = 0; i < vertCount; i += 3) {
    const a = posAttr.getComponent(i, axisIdx)
    const b = posAttr.getComponent(i + 1, axisIdx)
    const c = posAttr.getComponent(i + 2, axisIdx)
    const avg = (a + b + c) / 3

    const targetPos = avg >= 0 ? posPositions : negPositions
    const targetNorm = avg >= 0 ? posNormals : negNormals
    const targetUv = avg >= 0 ? posUvs : negUvs

    for (let k = 0; k < 3; k++) {
      const idx = i + k
      targetPos.push(posAttr.getX(idx), posAttr.getY(idx), posAttr.getZ(idx))
      if (normAttr) {
        targetNorm.push(normAttr.getX(idx), normAttr.getY(idx), normAttr.getZ(idx))
      }
      if (uvAttr) {
        targetUv.push(uvAttr.getX(idx), uvAttr.getY(idx))
      }
    }
  }

  const build = (positions: number[], normals: number[], uvs: number[]) => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    if (normals.length > 0) {
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
    } else {
      geo.computeVertexNormals()
    }
    if (uvs.length > 0) {
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
    }
    geo.computeBoundingBox()
    return geo
  }

  return {
    posGeo: build(posPositions, posNormals, posUvs),
    negGeo: build(negPositions, negNormals, negUvs),
  }
}

/**
 * Detailed 3D luxury Urus interior cockpit injected inside the exterior-only Urus GLB shell
 * so Cockpit View & Cabin Reveal showcase a genuine 3D Lamborghini SUV interior.
 */
function UrusCockpitInterior({
  accentHex,
  lightsOn,
}: {
  accentHex: string
  lightsOn: boolean
}) {
  return (
    <group position={[0, 0.72, 0.25]} name="urus-3d-cockpit">
      {/* Cabin floor & center Alcantara/carbon tunnel */}
      <mesh position={[0, -0.02, 0.1]}>
        <boxGeometry args={[1.48, 0.08, 1.55]} />
        <meshStandardMaterial color="#101216" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.14, 0.24]}>
        <boxGeometry args={[0.3, 0.26, 1.25]} />
        <meshStandardMaterial color="#181a20" roughness={0.55} metalness={0.35} />
      </mesh>
      {/* Signature Lamborghini red flip-up start button */}
      <mesh position={[0, 0.28, 0.42]}>
        <boxGeometry args={[0.065, 0.028, 0.085]} />
        <meshStandardMaterial color="#e02018" roughness={0.25} metalness={0.45} />
      </mesh>

      {/* Sculpted Carbon Dashboard */}
      <mesh position={[0, 0.4, 0.78]} rotation={[0.14, 0, 0]}>
        <boxGeometry args={[1.52, 0.24, 0.48]} />
        <meshStandardMaterial color="#15171d" roughness={0.45} metalness={0.4} />
      </mesh>

      {/* Digital Driver Telemetry Cluster */}
      <mesh position={[0.38, 0.48, 0.56]} rotation={[-0.2, 0, 0]}>
        <planeGeometry args={[0.38, 0.15]} />
        <meshBasicMaterial
          color={
            lightsOn
              ? new THREE.Color(accentHex).multiplyScalar(1.3)
              : new THREE.Color('#182026')
          }
          toneMapped={false}
        />
      </mesh>

      {/* Dual Center LIS Infotainment Touchscreens */}
      <mesh position={[0, 0.42, 0.56]} rotation={[-0.25, 0, 0]}>
        <planeGeometry args={[0.26, 0.14]} />
        <meshBasicMaterial
          color={lightsOn ? new THREE.Color('#1c384a') : new THREE.Color('#101418')}
        />
      </mesh>
      <mesh position={[0, 0.27, 0.51]} rotation={[-0.42, 0, 0]}>
        <planeGeometry args={[0.24, 0.12]} />
        <meshBasicMaterial
          color={lightsOn ? new THREE.Color('#162836') : new THREE.Color('#0e1216')}
        />
      </mesh>

      {/* Flat-Bottom Perforated Leather Steering Wheel + Golden Bull Crest */}
      <group position={[0.38, 0.45, 0.34]} rotation={[0.28, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.165, 0.024, 14, 32]} />
          <meshStandardMaterial color="#1b1d24" roughness={0.55} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0.165, 0]}>
          <boxGeometry args={[0.028, 0.036, 0.03]} />
          <meshStandardMaterial
            color={accentHex}
            emissive={accentHex}
            emissiveIntensity={0.8}
          />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.06, 0.06, 0.035, 6]} />
          <meshStandardMaterial color="#22252d" roughness={0.35} metalness={0.65} />
        </mesh>
        <mesh position={[0, 0, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.028, 0.028, 0.01, 6]} />
          <meshStandardMaterial color="#d4af37" roughness={0.22} metalness={0.95} />
        </mesh>
      </group>

      {/* Twin Sport Leather Bucket Seats */}
      {[0.38, -0.38].map((xSeat, idx) => (
        <group key={idx} position={[xSeat, 0.16, -0.22]}>
          <mesh>
            <boxGeometry args={[0.48, 0.14, 0.52]} />
            <meshStandardMaterial color="#17191f" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.34, -0.22]} rotation={[-0.22, 0, 0]}>
            <boxGeometry args={[0.46, 0.62, 0.12]} />
            <meshStandardMaterial color="#191b22" roughness={0.76} />
          </mesh>
          <mesh position={[0, 0.36, -0.15]} rotation={[-0.22, 0, 0]}>
            <boxGeometry args={[0.08, 0.52, 0.02]} />
            <meshStandardMaterial color={accentHex} roughness={0.45} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function RealLamborghini3D({
  model3dKey,
  paint,
  lightsOn,
  doorsOpen,
  aeroDeployed,
  isRevving,
  isCockpitView,
  revIntensityRef,
}: RealLamborghini3DProps) {
  const profile = MODEL_PROFILES[model3dKey]
  const { scene } = useGLTF(profile.path, '/draco/')

  const carRootRef = useRef<THREE.Group>(null)
  const flameLeftRef = useRef<THREE.Mesh>(null)
  const flameRightRef = useRef<THREE.Mesh>(null)

  const bodyMaterialsRef = useRef<THREE.MeshPhysicalMaterial[]>([])
  const caliperMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([])
  const headlightMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([])
  const taillightMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([])
  const glassMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([])

  const leftDoorPivotRef = useRef<THREE.Group | null>(null)
  const rightDoorPivotRef = useRef<THREE.Group | null>(null)
  const doorStyleRef = useRef<'scissor' | 'swing' | 'glass-reveal'>('glass-reveal')
  const engineCoverRef = useRef<THREE.Object3D | null>(null)
  const engineCoverBaseY = useRef(0)

  const prepared = useMemo(() => {
    const root = scene.clone(true)
    const bodyMats: THREE.MeshPhysicalMaterial[] = []
    const caliperMats: THREE.MeshStandardMaterial[] = []
    const headMats: THREE.MeshStandardMaterial[] = []
    const tailMats: THREE.MeshStandardMaterial[] = []
    const glassMats: THREE.MeshStandardMaterial[] = []

    const bodySet = new Set(profile.bodyMaterials)
    const caliperSet = new Set(profile.caliperMaterials)
    const headSet = new Set(profile.headlightMaterials)
    const tailSet = new Set(profile.taillightMaterials)
    const glassSet = new Set(profile.glassMaterials)
    const hiddenSet = new Set(profile.hiddenNodes)

    root.traverse((obj) => {
      if (hiddenSet.has(obj.name)) {
        obj.visible = false
      }
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh
        mesh.castShadow = true
        mesh.receiveShadow = true

        const matList = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
        const upgraded = matList.map((rawMat) => {
          if (!rawMat) return rawMat
          const name = rawMat.name || ''

          if (bodySet.has(name)) {
            const phys = new THREE.MeshPhysicalMaterial({
              name,
              color: new THREE.Color(paint.hex),
              metalness: paint.metalness,
              roughness: paint.roughness,
              clearcoat: 1.0,
              clearcoatRoughness: 0.05,
              reflectivity: 1.0,
              envMapIntensity: 1.65,
            })
            bodyMats.push(phys)
            return phys
          }

          if (caliperSet.has(name)) {
            const m = (rawMat as THREE.MeshStandardMaterial).clone()
            caliperMats.push(m)
            return m
          }

          if (headSet.has(name)) {
            const m = (rawMat as THREE.MeshStandardMaterial).clone()
            m.toneMapped = false
            headMats.push(m)
            return m
          }

          if (tailSet.has(name)) {
            const m = (rawMat as THREE.MeshStandardMaterial).clone()
            m.toneMapped = false
            tailMats.push(m)
            return m
          }

          if (glassSet.has(name)) {
            const m = (rawMat as THREE.MeshStandardMaterial).clone()
            m.transparent = true
            m.opacity = 0.36
            m.roughness = 0.06
            m.metalness = 0.2
            m.side = THREE.DoubleSide
            m.envMapIntensity = 1.8
            glassMats.push(m)
            return m
          }

          if ((rawMat as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
            const m = (rawMat as THREE.MeshStandardMaterial).clone()
            m.envMapIntensity = 1.25
            return m
          }

          return rawMat
        })

        mesh.material = Array.isArray(mesh.material) ? upgraded : upgraded[0]
      }
    })

    // Measure actual car bounds (excluding hidden shadow planes)
    root.updateMatrixWorld(true)
    const box = new THREE.Box3()
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh && obj.visible) {
        box.expandByObject(obj)
      }
    })

    const size = new THREE.Vector3()
    box.getSize(size)

    const frontObj = root.getObjectByName('Obj_Bumper_Front')
    const rearObj = root.getObjectByName('Obj_Bumper_Rear')
    let rotY = profile.extraRotY ?? 0
    if (frontObj && rearObj) {
      const fPos = new THREE.Vector3()
      const rPos = new THREE.Vector3()
      new THREE.Box3().setFromObject(frontObj).getCenter(fPos)
      new THREE.Box3().setFromObject(rearObj).getCenter(rPos)
      const dir = fPos.sub(rPos)
      rotY = -Math.atan2(dir.x, dir.z)
    } else if (size.x > size.z * 1.15) {
      rotY = Math.PI / 2
    }

    const maxLen = Math.max(size.x, size.z)
    const normScale = maxLen > 0 ? profile.targetLength / maxLen : 1

    const normalizedContainer = new THREE.Group()
    normalizedContainer.add(root)
    root.rotation.y = rotY
    root.scale.setScalar(normScale)
    normalizedContainer.updateMatrixWorld(true)

    const finalBox = new THREE.Box3()
    normalizedContainer.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh && obj.visible) {
        finalBox.expandByObject(obj)
      }
    })
    const finalCenter = new THREE.Vector3()
    finalBox.getCenter(finalCenter)
    root.position.set(-finalCenter.x, -finalBox.min.y, -finalCenter.z)
    normalizedContainer.updateMatrixWorld(true)

    let leftPivot: THREE.Group | null = null
    let rightPivot: THREE.Group | null = null
    let doorStyle: 'scissor' | 'swing' | 'glass-reveal' = 'glass-reveal'

    // 1. AVENTADOR: Physical upward 3D scissor doors (split Obj_Side_Doors + mirrors)
    const doorRoot = root.getObjectByName('Obj_Side_Doors')
    if (doorRoot && doorRoot.parent) {
      const doorNodes = [
        doorRoot,
        root.getObjectByName('Obj_ORVM'),
        root.getObjectByName('Obj_ORVM_Shield_Glass'),
      ].filter((n): n is THREE.Object3D => Boolean(n))

      const doorMeshes: THREE.Mesh[] = []
      for (const node of doorNodes) {
        node.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            doorMeshes.push(child as THREE.Mesh)
          }
        })
      }

      if (doorMeshes.length > 0) {
        const doorLocalBox = new THREE.Box3()
        doorRoot.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const g = (child as THREE.Mesh).geometry
            g.computeBoundingBox()
            if (g.boundingBox) doorLocalBox.union(g.boundingBox)
          }
        })

        const localSymAxis: 'x' | 'y' | 'z' =
          Math.abs(doorLocalBox.min.y + doorLocalBox.max.y) < 0.15 &&
          doorLocalBox.max.y - doorLocalBox.min.y > 1.0
            ? 'y'
            : 'x'

        const makeHinge = (isPosSide: boolean) => {
          const hingeX = doorLocalBox.min.x + (doorLocalBox.max.x - doorLocalBox.min.x) * 0.14
          const hingeY = isPosSide ? doorLocalBox.max.y * 0.86 : doorLocalBox.min.y * 0.86
          const hingeZ = doorLocalBox.min.z + (doorLocalBox.max.z - doorLocalBox.min.z) * 0.45
          return new THREE.Vector3(hingeX, hingeY, hingeZ)
        }

        const leftHinge = makeHinge(true)
        const rightHinge = makeHinge(false)

        leftPivot = new THREE.Group()
        rightPivot = new THREE.Group()

        const doorTransformWrapper = new THREE.Group()
        doorTransformWrapper.position.copy(doorRoot.position)
        doorTransformWrapper.rotation.copy(doorRoot.rotation)
        doorTransformWrapper.scale.copy(doorRoot.scale)

        leftPivot.position.copy(leftHinge)
        rightPivot.position.copy(rightHinge)

        for (const m of doorMeshes) {
          const { posGeo, negGeo } = splitGeometryByAxis(m.geometry, localSymAxis)
          if (posGeo.getAttribute('position').count > 0) {
            posGeo.translate(-leftHinge.x, -leftHinge.y, -leftHinge.z)
            const leftMesh = new THREE.Mesh(posGeo, m.material)
            leftMesh.castShadow = true
            leftMesh.receiveShadow = true
            leftPivot.add(leftMesh)
          }
          if (negGeo.getAttribute('position').count > 0) {
            negGeo.translate(-rightHinge.x, -rightHinge.y, -rightHinge.z)
            const rightMesh = new THREE.Mesh(negGeo, m.material)
            rightMesh.castShadow = true
            rightMesh.receiveShadow = true
            rightPivot.add(rightMesh)
          }
          m.visible = false
        }

        doorTransformWrapper.add(leftPivot)
        doorTransformWrapper.add(rightPivot)
        doorRoot.parent.add(doorTransformWrapper)
        doorStyle = 'scissor'
      }
    }

    // 2. GALLARDO: Physical outward-swinging 3D doors (M:ANC_Door_L_* & M:ANC_Door_R_*)
    if (doorStyle === 'glass-reveal' && model3dKey === 'gallardo') {
      const leftDoorNodes: THREE.Object3D[] = []
      const rightDoorNodes: THREE.Object3D[] = []
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const pathName = `${obj.parent?.name || ''} ${obj.name}`
          if (/ANC_Door_L/i.test(pathName)) {
            leftDoorNodes.push(obj)
          } else if (/ANC_Door_R/i.test(pathName)) {
            rightDoorNodes.push(obj)
          }
        }
      })

      if (leftDoorNodes.length > 0 && rightDoorNodes.length > 0) {
        normalizedContainer.updateMatrixWorld(true)
        const buildSwingPivot = (nodes: THREE.Object3D[]) => {
          const b = new THREE.Box3()
          nodes.forEach((n) => b.expandByObject(n))
          // Front edge of door (max Z since car faces +Z)
          const hingePos = new THREE.Vector3(
            (b.min.x + b.max.x) * 0.5,
            (b.min.y + b.max.y) * 0.5,
            b.max.z - (b.max.z - b.min.z) * 0.08,
          )
          const pivot = new THREE.Group()
          pivot.position.copy(hingePos)
          normalizedContainer.add(pivot)
          pivot.updateMatrixWorld(true)
          nodes.forEach((n) => pivot.attach(n))
          return pivot
        }

        leftPivot = buildSwingPivot(leftDoorNodes)
        rightPivot = buildSwingPivot(rightDoorNodes)
        doorStyle = 'swing'
      }
    }

    const engineCover = root.getObjectByName('Obj_Engine_Cover') || null

    let exhaustPos = new THREE.Vector3(0, 0.44, -profile.targetLength * 0.48)
    const exhaustObj = root.getObjectByName('Obj_Exhaust')
    if (exhaustObj) {
      const eb = new THREE.Box3().setFromObject(exhaustObj)
      eb.getCenter(exhaustPos)
    }

    return {
      container: normalizedContainer,
      bodyMats,
      caliperMats,
      headMats,
      tailMats,
      glassMats,
      leftPivot,
      rightPivot,
      doorStyle,
      engineCover,
      exhaustPos,
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, profile, model3dKey])

  useEffect(() => {
    bodyMaterialsRef.current = prepared.bodyMats
    caliperMaterialsRef.current = prepared.caliperMats
    headlightMaterialsRef.current = prepared.headMats
    taillightMaterialsRef.current = prepared.tailMats
    glassMaterialsRef.current = prepared.glassMats
    leftDoorPivotRef.current = prepared.leftPivot
    rightDoorPivotRef.current = prepared.rightPivot
    doorStyleRef.current = prepared.doorStyle
    engineCoverRef.current = prepared.engineCover
    if (prepared.engineCover) {
      engineCoverBaseY.current = prepared.engineCover.position.y
    }
  }, [prepared])

  const targetBodyColor = useMemo(() => new THREE.Color(paint.hex), [paint.hex])
  const targetAccentColor = useMemo(() => new THREE.Color(paint.accentHex), [paint.accentHex])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)

    for (const mat of bodyMaterialsRef.current) {
      mat.color.lerp(targetBodyColor, dt * 6)
      mat.metalness = THREE.MathUtils.lerp(mat.metalness, paint.metalness, dt * 6)
      mat.roughness = THREE.MathUtils.lerp(mat.roughness, paint.roughness, dt * 6)
    }

    for (const mat of caliperMaterialsRef.current) {
      mat.color.lerp(targetAccentColor, dt * 6)
    }

    // Crystal-clear glass in Cockpit View or when Cabin Reveal (DOORS) is active on unified-body GLBs
    const targetGlassOpacity =
      isCockpitView || (doorsOpen && doorStyleRef.current === 'glass-reveal')
        ? 0.06
        : 0.38
    for (const mat of glassMaterialsRef.current) {
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetGlassOpacity, dt * 6)
    }

    for (const mat of headlightMaterialsRef.current) {
      if (lightsOn) {
        mat.emissive.setRGB(2.6, 2.8, 3.2)
        mat.emissiveIntensity = 1.4
      } else {
        mat.emissive.setRGB(0.05, 0.05, 0.06)
        mat.emissiveIntensity = 0.1
      }
    }

    const revBoost = isRevving ? 1.5 : 1.0
    for (const mat of taillightMaterialsRef.current) {
      if (lightsOn || isRevving) {
        mat.emissive.setRGB(3.2 * revBoost, 0.14 * revBoost, 0.06 * revBoost)
        mat.emissiveIntensity = 1.35
      } else {
        mat.emissive.setRGB(0.15, 0.01, 0.01)
        mat.emissiveIntensity = 0.15
      }
    }

    // Door articulation: upward scissor (Aventador) OR outward swing (Gallardo)
    if (doorStyleRef.current === 'scissor') {
      const targetOpen = doorsOpen ? 0.92 : 0
      const targetFlare = doorsOpen ? 0.16 : 0
      if (leftDoorPivotRef.current) {
        leftDoorPivotRef.current.rotation.y = THREE.MathUtils.lerp(
          leftDoorPivotRef.current.rotation.y,
          targetOpen,
          dt * 4.2,
        )
        leftDoorPivotRef.current.rotation.x = THREE.MathUtils.lerp(
          leftDoorPivotRef.current.rotation.x,
          -targetFlare,
          dt * 4.2,
        )
      }
      if (rightDoorPivotRef.current) {
        rightDoorPivotRef.current.rotation.y = THREE.MathUtils.lerp(
          rightDoorPivotRef.current.rotation.y,
          targetOpen,
          dt * 4.2,
        )
        rightDoorPivotRef.current.rotation.x = THREE.MathUtils.lerp(
          rightDoorPivotRef.current.rotation.x,
          targetFlare,
          dt * 4.2,
        )
      }
    } else if (doorStyleRef.current === 'swing') {
      const swingAngle = doorsOpen ? 0.95 : 0
      if (leftDoorPivotRef.current) {
        leftDoorPivotRef.current.rotation.y = THREE.MathUtils.lerp(
          leftDoorPivotRef.current.rotation.y,
          swingAngle,
          dt * 4.2,
        )
      }
      if (rightDoorPivotRef.current) {
        rightDoorPivotRef.current.rotation.y = THREE.MathUtils.lerp(
          rightDoorPivotRef.current.rotation.y,
          -swingAngle,
          dt * 4.2,
        )
      }
    }

    if (engineCoverRef.current) {
      const targetLift = aeroDeployed || isRevving ? 0.025 : 0
      engineCoverRef.current.position.y = THREE.MathUtils.lerp(
        engineCoverRef.current.position.y,
        engineCoverBaseY.current + targetLift,
        dt * 5,
      )
    }

    const rev = revIntensityRef.current
    if (carRootRef.current) {
      if (rev > 0.01) {
        const t = state.clock.elapsedTime
        carRootRef.current.position.y = Math.sin(t * 72) * 0.005 * rev
        carRootRef.current.rotation.z = Math.sin(t * 48) * 0.005 * rev
      } else {
        carRootRef.current.position.y = THREE.MathUtils.lerp(carRootRef.current.position.y, 0, dt * 10)
        carRootRef.current.rotation.z = THREE.MathUtils.lerp(carRootRef.current.rotation.z, 0, dt * 10)
      }
    }

    const flicker = 0.82 + Math.sin(state.clock.elapsedTime * 88) * 0.22
    const flameScale = rev > 0.14 ? rev * flicker : 0.0001
    if (flameLeftRef.current) {
      flameLeftRef.current.scale.set(flameScale, flameScale * 1.45, flameScale)
      flameLeftRef.current.visible = rev > 0.14
    }
    if (flameRightRef.current) {
      flameRightRef.current.scale.set(flameScale, flameScale * 1.45, flameScale)
      flameRightRef.current.visible = rev > 0.14
    }
  })

  return (
    <group ref={carRootRef} name={`real-lamborghini-${model3dKey}-3d`}>
      <primitive object={prepared.container} />

      {/* Detailed 3D Urus Cockpit Interior (inside exterior-only Urus GLB shell) */}
      {model3dKey === 'urus' && (
        <UrusCockpitInterior accentHex={paint.accentHex} lightsOn={lightsOn} />
      )}

      {/* Interior Cabin Dome Illumination (vividly lights steering wheel, dash & seats in Cockpit View or Doors Open) */}
      {(isCockpitView || doorsOpen) && (
        <pointLight
          position={[0, model3dKey === 'urus' ? 1.45 : 1.05, 0.22]}
          intensity={3.6}
          distance={3.2}
          color="#eef5ff"
        />
      )}

      {/* Twin Exhaust Afterburner Flame Cones */}
      <mesh
        ref={flameLeftRef}
        position={[prepared.exhaustPos.x - 0.16, prepared.exhaustPos.y, prepared.exhaustPos.z - 0.24]}
        rotation={[-Math.PI / 2, 0, 0]}
        visible={false}
      >
        <coneGeometry args={[0.075, 0.45, 14]} />
        <meshBasicMaterial
          color={new THREE.Color(4.8, 1.55, 0.22)}
          transparent
          opacity={0.92}
          toneMapped={false}
        />
      </mesh>
      <mesh
        ref={flameRightRef}
        position={[prepared.exhaustPos.x + 0.16, prepared.exhaustPos.y, prepared.exhaustPos.z - 0.24]}
        rotation={[-Math.PI / 2, 0, 0]}
        visible={false}
      >
        <coneGeometry args={[0.075, 0.45, 14]} />
        <meshBasicMaterial
          color={new THREE.Color(4.8, 1.55, 0.22)}
          transparent
          opacity={0.92}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

useGLTF.preload('/models/lamborghini-aventador.glb', '/draco/')
useGLTF.preload('/models/lamborghini-urus.glb', '/draco/')
