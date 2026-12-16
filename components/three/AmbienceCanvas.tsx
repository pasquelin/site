'use client'

import { Canvas } from '@react-three/fiber'
import type { SceneKey } from '@/content/types'
import SceneById from './scenes'

/**
 * Le canevas et sa scène, dans leur propre module : `CodeAmbience` le charge
 * à la demande, de sorte que Three.js (près de 230 Ko compressés) ne part
 * jamais vers un écran trop étroit pour l'afficher, ni vers un visiteur qui
 * demande moins d'animations.
 */
export default function AmbienceCanvas({ scene }: { scene: SceneKey }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: 'low-power' }}
      camera={{ position: [0, 1.2, 8.5], fov: 42 }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />
      <directionalLight position={[-5, -2, -4]} intensity={0.35} color="#4fd1e0" />
      <SceneById id={scene} />
    </Canvas>
  )
}
