import { Line } from '@react-three/drei'
import * as THREE from 'three'

export default function ConstellationLines({ memories }) {
  const milestoneMemories = memories.filter(m => m.isMilestone)
  
  if (milestoneMemories.length < 2) return null
  
  const points = milestoneMemories.map(m => new THREE.Vector3(...m.position))
  
  return (
    <Line
      points={points}
      color="#ffd700"
      lineWidth={2}
      transparent
      opacity={0.6}
      dashed
      dashScale={2}
    />
  )
}
