'use client'

import { useEffect, useRef, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import { Autorickshaw } from './Autorickshaw'
import { Road } from './Road'
import { Obstacles } from './Obstacles'
import { Collectibles } from './Collectibles'
import { Environment } from './Environment'
import { GameUI } from './GameUI'
import { useGameStore } from '@/lib/game-store'

// Create honk sound using Web Audio API
function createHonkSound() {
  const audioContext = new (window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
  
  // Create oscillators for a classic auto-rickshaw honk
  const oscillator1 = audioContext.createOscillator()
  const oscillator2 = audioContext.createOscillator()
  const gainNode = audioContext.createGain()
  
  oscillator1.type = 'square'
  oscillator1.frequency.setValueAtTime(400, audioContext.currentTime)
  oscillator1.frequency.setValueAtTime(500, audioContext.currentTime + 0.1)
  
  oscillator2.type = 'sawtooth'
  oscillator2.frequency.setValueAtTime(350, audioContext.currentTime)
  oscillator2.frequency.setValueAtTime(450, audioContext.currentTime + 0.1)
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
  
  oscillator1.connect(gainNode)
  oscillator2.connect(gainNode)
  gainNode.connect(audioContext.destination)
  
  oscillator1.start()
  oscillator2.start()
  
  oscillator1.stop(audioContext.currentTime + 0.3)
  oscillator2.stop(audioContext.currentTime + 0.3)
}

function GameScene() {
  const gameState = useGameStore((state) => state.gameState)
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls>>(null)
  
  return (
    <>
      {/* Camera positioned behind and above the rickshaw */}
      <PerspectiveCamera
        makeDefault
        position={[0, 6, 10]}
        rotation={[-0.35, 0, 0]}
        fov={65}
      />
      
      {/* Orbit controls for right-click panning */}
      <OrbitControls
        ref={controlsRef}
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        mouseButtons={{
          LEFT: undefined, // Disable left click rotation during gameplay
          MIDDLE: 2, // Dolly
          RIGHT: 0 // Rotate with right click
        }}
        minDistance={5}
        maxDistance={30}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.2}
        target={[0, 1, -5]}
        enableDamping
        dampingFactor={0.05}
      />
      
      {/* Bright Mumbai Sunlight */}
      <ambientLight intensity={0.8} color="#FFF8E7" />
      <directionalLight
        position={[20, 30, 15]}
        intensity={1.8}
        color="#FFF4D6"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <hemisphereLight
        color="#87CEEB"
        groundColor="#C4A86B"
        intensity={0.6}
      />
      
      {/* Warm sun point light */}
      <pointLight position={[30, 35, -60]} intensity={1.5} color="#FFD700" distance={150} />
      
      {/* Fog for Mumbai haze effect */}
      <fog attach="fog" args={['#E8DCC4', 40, 120]} />
      
      {/* Game elements */}
      <Environment />
      <Road />
      <Autorickshaw />
      {gameState === 'playing' && (
        <>
          <Obstacles />
          <Collectibles />
        </>
      )}
    </>
  )
}

export function Game() {
  const moveLeft = useGameStore((state) => state.moveLeft)
  const moveRight = useGameStore((state) => state.moveRight)
  const gameState = useGameStore((state) => state.gameState)
  const pauseGame = useGameStore((state) => state.pauseGame)
  
  const touchStartX = useRef<number | null>(null)
  const lastHonkTime = useRef(0)
  
  // Honk function with cooldown
  const honk = useCallback(() => {
    const now = Date.now()
    if (now - lastHonkTime.current > 300) { // 300ms cooldown
      lastHonkTime.current = now
      createHonkSound()
    }
  }, [])
  
  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Honk works in all states
      if (e.code === 'Space') {
        e.preventDefault()
        honk()
        return
      }
      
      if (gameState !== 'playing') return
      
      switch (e.key) {
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault()
          moveLeft()
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault()
          moveRight()
          break
        case 'Escape':
        case 'p':
        case 'P':
          if (gameState === 'playing') {
            pauseGame()
          }
          break
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [moveLeft, moveRight, gameState, pauseGame, honk])
  
  // Touch/swipe controls
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0].clientX
    }
    
    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartX.current === null || gameState !== 'playing') return
      
      const touchEndX = e.changedTouches[0].clientX
      const diff = touchEndX - touchStartX.current
      
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          moveRight()
        } else {
          moveLeft()
        }
      }
      
      touchStartX.current = null
    }
    
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    
    return () => {
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [moveLeft, moveRight, gameState])

  return (
    <div className="w-full h-screen relative overflow-hidden">
      <Canvas
        shadows
        gl={{ antialias: true }}
        onCreated={({ gl }) => {
          gl.setClearColor('#87CEEB')
        }}
      >
        <GameScene />
      </Canvas>
      <GameUI honk={honk} />
    </div>
  )
}
