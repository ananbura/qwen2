import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Html } from '@react-three/drei'
import * as THREE from 'three'

export default function MemoryStar({ memory, onClick }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime + memory.id) * 0.002
    }
  })
  
  return (
    <group position={memory.position}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation()
          onClick(memory)
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[memory.isMilestone ? 0.4 : 0.25, 32, 32]} />
        <meshStandardMaterial
          color={memory.isMilestone ? "#ffd700" : "#ffffff"}
          emissive={memory.isMilestone ? "#ffd700" : "#aaaaaa"}
          emissiveIntensity={hovered ? 2 : 1}
        />
      </mesh>
      
      {hovered && (
        <Html distanceFactor={15}>
          <div className="bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap border border-pink-300/30">
            <div className="font-semibold text-pink-300">{memory.title}</div>
            <div className="text-xs text-gray-400">{memory.date}</div>
          </div>
        </Html>
      )}
      
      {memory.isMilestone && (
        <pointLight intensity={2} distance={3} color="#ffd700" />
      )}
    </group>
  )
}
