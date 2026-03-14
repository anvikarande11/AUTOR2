'use client'

import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGameStore } from '@/lib/game-store'
import * as THREE from 'three'

const LANE_WIDTH = 2.5
const SPAWN_DISTANCE = -80
const DESPAWN_DISTANCE = 10

function Coin({ position, collected }: { position: [number, number, number]; collected: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((_, delta) => {
    if (meshRef.current && !collected) {
      meshRef.current.rotation.y += delta * 3
      meshRef.current.position.y = position[1] + Math.sin(Date.now() * 0.003) * 0.1
    }
  })
  
  if (collected) return null
  
  return (
    <mesh ref={meshRef} position={position}>
      <cylinderGeometry args={[0.3, 0.3, 0.08, 16]} />
      <meshStandardMaterial 
        color="#FFD700" 
        metalness={0.8} 
        roughness={0.2}
        emissive="#FFD700"
        emissiveIntensity={0.3}
      />
    </mesh>
  )
}

function Gem({ position, collected }: { position: [number, number, number]; collected: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((_, delta) => {
    if (meshRef.current && !collected) {
      meshRef.current.rotation.y += delta * 2
      meshRef.current.rotation.x += delta * 1.5
      meshRef.current.position.y = position[1] + Math.sin(Date.now() * 0.004) * 0.15
    }
  })
  
  if (collected) return null
  
  return (
    <mesh ref={meshRef} position={position}>
      <octahedronGeometry args={[0.25]} />
      <meshStandardMaterial 
        color="#00CED1" 
        metalness={0.9} 
        roughness={0.1}
        emissive="#00CED1"
        emissiveIntensity={0.5}
      />
    </mesh>
  )
}

function Boost({ position, collected }: { position: [number, number, number]; collected: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  
  useFrame((_, delta) => {
    if (groupRef.current && !collected) {
      groupRef.current.rotation.y += delta * 4
      groupRef.current.position.y = position[1] + Math.sin(Date.now() * 0.005) * 0.12
    }
  })
  
  if (collected) return null
  
  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <torusGeometry args={[0.25, 0.08, 8, 16]} />
        <meshStandardMaterial 
          color="#FF1493" 
          metalness={0.7} 
          roughness={0.3}
          emissive="#FF1493"
          emissiveIntensity={0.4}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.25, 0.08, 8, 16]} />
        <meshStandardMaterial 
          color="#FF1493" 
          metalness={0.7} 
          roughness={0.3}
          emissive="#FF1493"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  )
}

export function Collectibles() {
  const collectibles = useGameStore((state) => state.collectibles)
  const gameState = useGameStore((state) => state.gameState)
  const speed = useGameStore((state) => state.speed)
  const lane = useGameStore((state) => state.lane)
  const addCollectible = useGameStore((state) => state.addCollectible)
  const removeCollectible = useGameStore((state) => state.removeCollectible)
  const collectItem = useGameStore((state) => state.collectItem)
  const updateCollectiblePosition = useGameStore((state) => state.updateCollectiblePosition)
  const updateScore = useGameStore((state) => state.updateScore)
  
  // Spawn collectibles
  useEffect(() => {
    if (gameState !== 'playing') return
    
    const interval = setInterval(() => {
      const types: Array<'coin' | 'gem' | 'boost'> = ['coin', 'coin', 'coin', 'gem', 'boost']
      const type = types[Math.floor(Math.random() * types.length)]
      const spawnLane = Math.floor(Math.random() * 3) - 1
      
      addCollectible({
        id: `collectible-${Date.now()}-${Math.random()}`,
        lane: spawnLane,
        z: SPAWN_DISTANCE,
        type,
        collected: false
      })
    }, 800)
    
    return () => clearInterval(interval)
  }, [gameState, addCollectible])
  
  // Update collectible positions and check collection
  useFrame((_, delta) => {
    if (gameState !== 'playing') return
    
    collectibles.forEach((collectible) => {
      if (collectible.collected) {
        removeCollectible(collectible.id)
        return
      }
      
      const newZ = collectible.z + delta * speed
      
      // Check collection
      if (newZ > -1 && newZ < 1.5 && collectible.lane === lane) {
        collectItem(collectible.id)
        
        // Award points based on type
        switch (collectible.type) {
          case 'coin':
            updateScore(10)
            break
          case 'gem':
            updateScore(50)
            break
          case 'boost':
            updateScore(25)
            break
        }
        return
      }
      
      // Update or remove
      if (newZ > DESPAWN_DISTANCE) {
        removeCollectible(collectible.id)
      } else {
        updateCollectiblePosition(collectible.id, newZ)
      }
    })
  })

  return (
    <group>
      {collectibles.map((collectible) => {
        const x = collectible.lane * LANE_WIDTH
        const position: [number, number, number] = [x, 0.8, collectible.z]
        
        switch (collectible.type) {
          case 'coin':
            return <Coin key={collectible.id} position={position} collected={collectible.collected} />
          case 'gem':
            return <Gem key={collectible.id} position={position} collected={collectible.collected} />
          case 'boost':
            return <Boost key={collectible.id} position={position} collected={collectible.collected} />
          default:
            return null
        }
      })}
    </group>
  )
}
