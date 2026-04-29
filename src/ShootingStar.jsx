import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function ShootingStar({ text }) {
  const groupRef = useRef()
  const startPos = new THREE.Vector3(15, 10, -5)
  const endPos = new THREE.Vector3(-15, -10, -15)
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      const progress = state.clock.elapsedTime % 4 / 4
      groupRef.current.position.lerpVectors(startPos, endPos, progress)
    }
  })
  
  return (
    <group ref={groupRef} position={startPos}>
      <mesh rotation={[0, 0, -Math.PI / 4]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={3} />
      </mesh>
      <pointLight intensity={5} distance={8} color="#ffffff" />
      
      {/* Trail */}
      {[...Array(20)].map((_, i) => (
        <mesh key={i} position={[i * 0.3, i * 0.3, 0]}>
          <sphereGeometry args={[0.08 - i * 0.003, 8, 8]} />
          <meshStandardMaterial 
            color="#ffffff" 
            transparent 
            opacity={1 - i * 0.05} 
          />
        </mesh>
      ))}
      
      {/* Text overlay - handled in UI layer */}
    </group>
  )
}
