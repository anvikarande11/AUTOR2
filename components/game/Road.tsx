'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGameStore } from '@/lib/game-store'
import * as THREE from 'three'

const ROAD_LENGTH = 200
const ROAD_WIDTH = 10

export function Road() {
  const roadRef = useRef<THREE.Mesh>(null)
  const linesRef = useRef<THREE.Group>(null)
  const gameState = useGameStore((state) => state.gameState)
  const speed = useGameStore((state) => state.speed)
  const incrementDistance = useGameStore((state) => state.incrementDistance)
  
  // Create road texture with lane markings
  const roadTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 2048
    const ctx = canvas.getContext('2d')!
    
    // Asphalt base - dark grey
    ctx.fillStyle = '#1a1a1a'
    ctx.fillRect(0, 0, 512, 2048)
    
    // Add some road texture variation
    for (let i = 0; i < 500; i++) {
      ctx.fillStyle = `rgba(40, 40, 40, ${Math.random() * 0.3})`
      ctx.fillRect(
        Math.random() * 512,
        Math.random() * 2048,
        Math.random() * 20 + 5,
        Math.random() * 20 + 5
      )
    }
    
    // Road markings - white dashed lines
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 10
    ctx.setLineDash([100, 80])
    
    // Left lane divider
    ctx.beginPath()
    ctx.moveTo(170, 0)
    ctx.lineTo(170, 2048)
    ctx.stroke()
    
    // Right lane divider
    ctx.beginPath()
    ctx.moveTo(342, 0)
    ctx.lineTo(342, 2048)
    ctx.stroke()
    
    // Side lines (solid yellow - Mumbai style)
    ctx.setLineDash([])
    ctx.lineWidth = 8
    ctx.strokeStyle = '#FFD700'
    
    ctx.beginPath()
    ctx.moveTo(25, 0)
    ctx.lineTo(25, 2048)
    ctx.stroke()
    
    ctx.beginPath()
    ctx.moveTo(487, 0)
    ctx.lineTo(487, 2048)
    ctx.stroke()
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(1, 10)
    return texture
  }, [])
  
  // Create footpath/sidewalk texture
  const sidewalkTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const ctx = canvas.getContext('2d')!
    
    // Base grey
    ctx.fillStyle = '#808080'
    ctx.fillRect(0, 0, 256, 256)
    
    // Tile pattern
    ctx.strokeStyle = '#606060'
    ctx.lineWidth = 2
    for (let x = 0; x < 256; x += 32) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, 256)
      ctx.stroke()
    }
    for (let y = 0; y < 256; y += 32) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(256, y)
      ctx.stroke()
    }
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(2, 50)
    return texture
  }, [])
  
  useFrame((_, delta) => {
    if (gameState !== 'playing') return
    
    // Animate road texture
    roadTexture.offset.y -= delta * speed * 0.1
    sidewalkTexture.offset.y -= delta * speed * 0.1
    incrementDistance(delta * speed)
  })

  return (
    <group>
      {/* Main road surface */}
      <mesh 
        ref={roadRef}
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0, -ROAD_LENGTH / 2 + 10]}
        receiveShadow
      >
        <planeGeometry args={[ROAD_WIDTH, ROAD_LENGTH]} />
        <meshStandardMaterial map={roadTexture} />
      </mesh>
      
      {/* Road edges/curbs */}
      {[-ROAD_WIDTH / 2 - 0.1, ROAD_WIDTH / 2 + 0.1].map((x, i) => (
        <mesh key={i} position={[x, 0.12, -ROAD_LENGTH / 2 + 10]}>
          <boxGeometry args={[0.25, 0.25, ROAD_LENGTH]} />
          <meshStandardMaterial color="#555555" />
        </mesh>
      ))}
      
      {/* Sidewalks - left and right */}
      {[-ROAD_WIDTH / 2 - 2.5, ROAD_WIDTH / 2 + 2.5].map((x, i) => (
        <mesh key={`sidewalk-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.05, -ROAD_LENGTH / 2 + 10]}>
          <planeGeometry args={[4.5, ROAD_LENGTH]} />
          <meshStandardMaterial map={sidewalkTexture} />
        </mesh>
      ))}
      
      {/* Side roads extending into the city - urban feel */}
      {[-ROAD_WIDTH / 2 - 12, ROAD_WIDTH / 2 + 12].map((x, i) => (
        <mesh key={`sideroad-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[x, -0.02, -ROAD_LENGTH / 2 + 10]}>
          <planeGeometry args={[15, ROAD_LENGTH]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
      ))}
      
      {/* Far ground - darker asphalt to represent more roads */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -ROAD_LENGTH / 2 + 10]}>
        <planeGeometry args={[200, ROAD_LENGTH]} />
        <meshStandardMaterial color="#1f1f1f" />
      </mesh>
      
      {/* Zebra crossings */}
      {[-60, -20, 20].map((z, crossingIndex) => (
        <group key={`crossing-${crossingIndex}`}>
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh 
              key={i} 
              rotation={[-Math.PI / 2, 0, 0]} 
              position={[-ROAD_WIDTH / 2 + 0.7 + i * 1.2, 0.01, z]}
            >
              <planeGeometry args={[0.8, 3]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
          ))}
        </group>
      ))}
      
      {/* Line markers group for animation reference */}
      <group ref={linesRef} />
    </group>
  )
}
