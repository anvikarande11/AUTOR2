'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGameStore } from '@/lib/game-store'
import * as THREE from 'three'

const LANE_WIDTH = 2.5

export function Autorickshaw() {
  const groupRef = useRef<THREE.Group>(null)
  const lane = useGameStore((state) => state.lane)
  const gameState = useGameStore((state) => state.gameState)
  
  useFrame((_, delta) => {
    if (!groupRef.current) return
    
    // Smooth lane transition
    const targetX = lane * LANE_WIDTH
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetX,
      delta * 10
    )
    
    // Slight tilt when moving
    const targetRotation = (targetX - groupRef.current.position.x) * 0.3
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetRotation,
      delta * 5
    )
    
    // Bobbing animation when playing
    if (gameState === 'playing') {
      groupRef.current.position.y = Math.sin(Date.now() * 0.005) * 0.05 + 0.3
    }
  })

  return (
    <group ref={groupRef} position={[0, 0.3, 0]}>
      {/* Main body - green classic rickshaw color */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.2, 0.8, 2]} />
        <meshStandardMaterial color="#228B22" metalness={0.3} roughness={0.6} />
      </mesh>
      
      {/* Roof/canopy - yellow top */}
      <mesh position={[0, 1, -0.2]}>
        <boxGeometry args={[1.4, 0.15, 1.8]} />
        <meshStandardMaterial color="#FFD700" metalness={0.4} roughness={0.5} />
      </mesh>
      
      {/* Roof support poles */}
      {[[-0.55, 0.5], [0.55, 0.5]].map(([x, y], i) => (
        <mesh key={i} position={[x, y + 0.25, 0.6]}>
          <cylinderGeometry args={[0.03, 0.03, 0.5]} />
          <meshStandardMaterial color="#333333" />
        </mesh>
      ))}
      
      {/* Front windshield frame */}
      <mesh position={[0, 0.65, 0.95]}>
        <boxGeometry args={[1.1, 0.5, 0.05]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      
      {/* Windshield glass */}
      <mesh position={[0, 0.65, 0.92]}>
        <boxGeometry args={[0.9, 0.35, 0.02]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.5} />
      </mesh>
      
      {/* Front section/hood */}
      <mesh position={[0, 0.25, 1.2]}>
        <boxGeometry args={[0.8, 0.4, 0.5]} />
        <meshStandardMaterial color="#228B22" metalness={0.3} roughness={0.6} />
      </mesh>
      
      {/* Headlight */}
      <mesh position={[0, 0.35, 1.46]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#FFFACD" emissive="#FFFF00" emissiveIntensity={0.5} />
      </mesh>
      
      {/* Front wheel */}
      <group position={[0, 0, 1.1]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.25, 0.25, 0.15, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.15, 0.15, 0.16, 8]} />
          <meshStandardMaterial color="#666666" metalness={0.8} />
        </mesh>
      </group>
      
      {/* Back wheels */}
      {[-0.65, 0.65].map((x, i) => (
        <group key={i} position={[x, 0, -0.6]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.18, 0.21, 8]} />
            <meshStandardMaterial color="#666666" metalness={0.8} />
          </mesh>
        </group>
      ))}
      
      {/* Seat */}
      <mesh position={[0, 0.25, -0.4]}>
        <boxGeometry args={[1, 0.15, 0.8]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      
      {/* Back rest */}
      <mesh position={[0, 0.55, -0.75]}>
        <boxGeometry args={[1, 0.5, 0.1]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      
      {/* Side panels */}
      {[-0.58, 0.58].map((x, i) => (
        <mesh key={i} position={[x, 0.5, -0.2]}>
          <boxGeometry args={[0.05, 0.4, 1.2]} />
          <meshStandardMaterial color="#228B22" metalness={0.3} roughness={0.6} />
        </mesh>
      ))}
      
      {/* Handlebar */}
      <mesh position={[0, 0.7, 1]}>
        <cylinderGeometry args={[0.03, 0.03, 0.7]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#333333" metalness={0.7} />
      </mesh>
    </group>
  )
}
