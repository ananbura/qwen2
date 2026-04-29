import { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars, OrbitControls } from '@react-three/drei'
import confetti from 'canvas-confetti'
import { useStore } from './store'
import MemoryStar from './MemoryStar'
import ConstellationLines from './ConstellationLines'
import ShootingStar from './ShootingStar'
import MemoryModal from './MemoryModal'
import AddMemoryForm from './AddMemoryForm'

export default function App() {
  const { memories, addMemory, shootingStar, triggerShootingStar, getDaysTogether } = useStore()
  const [selectedMemory, setSelectedMemory] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)
  
  // Auto-trigger shooting stars periodically
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        triggerShootingStar()
      }
    }, 15000)
    
    return () => clearInterval(interval)
  }, [triggerShootingStar])
  
  // Confetti effect when milestone is clicked
  const handleMemoryClick = (memory) => {
    setSelectedMemory(memory)
    if (memory.isMilestone) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ffd700', '#ffffff'],
      })
    }
  }
  
  const handleAddMemory = (memoryData) => {
    addMemory(memoryData)
    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.8 },
      colors: ['#ff69b4', '#ffd700'],
    })
  }
  
  return (
    <div className="relative w-full h-full">
      {/* 3D Canvas */}
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff69b4" />
        
        {/* Background Stars */}
        <Stars radius={100} depth={50} count={5000} factor={4} fade speed={0.5} />
        
        {/* Memory Stars */}
        {memories.map((memory) => (
          <MemoryStar 
            key={memory.id} 
            memory={memory} 
            onClick={handleMemoryClick}
          />
        ))}
        
        {/* Constellation Lines connecting milestones */}
        <ConstellationLines memories={memories} />
        
        {/* Shooting Star */}
        {shootingStar && <ShootingStar text={shootingStar.text} />}
        
        {/* Camera Controls */}
        <OrbitControls 
          enableZoom={true} 
          enablePan={true} 
          autoRotate 
          autoRotateSpeed={0.3}
          minDistance={5}
          maxDistance={30}
        />
      </Canvas>
      
      {/* Shooting Star Message Overlay */}
      {shootingStar && (
        <div className="fixed top-1/4 left-1/2 transform -translate-x-1/2 z-40 pointer-events-none">
          <div className="bg-gradient-to-r from-transparent via-pink-500/30 to-transparent px-8 py-3 rounded-full">
            <p className="text-white text-lg font-medium text-center animate-pulse">
              💫 {shootingStar.text}
            </p>
          </div>
        </div>
      )}
      
      {/* UI Overlay */}
      <div className="fixed top-0 left-0 right-0 p-4 z-30 pointer-events-none">
        <div className="max-w-7xl mx-auto flex justify-between items-start">
          {/* Title & Stats */}
          <div className="pointer-events-auto">
            <h1 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">
              💕 Our Love Universe
            </h1>
            <div className="flex gap-4 text-pink-200">
              <div className="bg-black/40 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="text-2xl font-bold text-pink-400">{memories.length}</span>
                <span className="ml-2 text-sm">Memories</span>
              </div>
              <div className="bg-black/40 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="text-2xl font-bold text-pink-400">{getDaysTogether()}</span>
                <span className="ml-2 text-sm">Days Together</span>
              </div>
            </div>
          </div>
          
          {/* Add Memory Button */}
          <button
            onClick={() => setShowAddForm(true)}
            className="pointer-events-auto bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all hover:scale-105"
          >
            ✨ Add Memory
          </button>
        </div>
      </div>
      
      {/* Instructions */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-30 pointer-events-none">
        <p className="text-pink-300/70 text-sm text-center">
          🌟 Click on stars to view memories • Drag to rotate • Scroll to zoom
        </p>
      </div>
      
      {/* Modals */}
      {selectedMemory && (
        <MemoryModal 
          memory={selectedMemory} 
          onClose={() => setSelectedMemory(null)} 
        />
      )}
      
      {showAddForm && (
        <AddMemoryForm 
          onAdd={handleAddMemory}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </div>
  )
}
