import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'
import {
  CAMERA_PRESETS,
  MODEL_COCKPIT_CAMERAS,
  type CameraPresetId,
} from '../../data/config'
import type { Model3DKey } from '../../data/models'

interface CameraRigProps {
  model3dKey: Model3DKey
  activePreset: CameraPresetId
  presetTrigger: number
  revIntensityRef: React.MutableRefObject<number>
  configuratorMode: boolean
}

export function CameraRig({
  model3dKey,
  activePreset,
  presetTrigger,
  revIntensityRef,
  configuratorMode,
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const { camera } = useThree()

  const desiredPos = useRef(new THREE.Vector3(...CAMERA_PRESETS.exterior.position))
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS.exterior.target))
  const isTransitioning = useRef(true)
  const shakeOffset = useRef(new THREE.Vector3())

  useEffect(() => {
    if (activePreset === 'cockpit') {
      const cockpitCam = MODEL_COCKPIT_CAMERAS[model3dKey]
      desiredPos.current.set(...cockpitCam.position)
      desiredTarget.current.set(...cockpitCam.target)
    } else {
      const preset = CAMERA_PRESETS[activePreset]
      desiredPos.current.set(...preset.position)
      desiredTarget.current.set(...preset.target)
    }
    isTransitioning.current = true
  }, [activePreset, presetTrigger, model3dKey])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const controls = controlsRef.current
    if (!controls) return

    if (isTransitioning.current) {
      camera.position.lerp(desiredPos.current, dt * 3.8)
      controls.target.lerp(desiredTarget.current, dt * 4.2)

      if (
        camera.position.distanceTo(desiredPos.current) < 0.035 &&
        controls.target.distanceTo(desiredTarget.current) < 0.025
      ) {
        isTransitioning.current = false
      }
    }

    // Subtle high-frequency camera shake during Engine Rev
    const rev = revIntensityRef.current
    if (rev > 0.01) {
      const t = state.clock.elapsedTime
      shakeOffset.current.set(
        Math.sin(t * 62) * 0.016 * rev,
        Math.cos(t * 78) * 0.013 * rev,
        Math.sin(t * 53) * 0.01 * rev,
      )
      camera.position.add(shakeOffset.current)
    }

    controls.update()
  })

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.055}
      enablePan={false}
      minDistance={activePreset === 'cockpit' ? 0.5 : 2.8}
      maxDistance={9.5}
      minPolarAngle={0.22}
      maxPolarAngle={Math.PI / 2 - 0.035}
      autoRotate={!configuratorMode && activePreset === 'exterior'}
      autoRotateSpeed={0.42}
      onStart={() => {
        isTransitioning.current = false
      }}
    />
  )
}
