'use client'

import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGameStore, type ObstacleType } from '@/lib/game-store'
import * as THREE from 'three'

const LANE_WIDTH = 2.5
const SPAWN_DISTANCE = -80
const DESPAWN_DISTANCE = 10

// Traffic Barrier
function Barrier({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Barrier posts - orange/white stripes */}
      {[-0.5, 0.5].map((x, i) => (
        <mesh key={i} position={[x, 0.5, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 1]} />
          <meshStandardMaterial color="#FF6600" />
        </mesh>
      ))}
      {/* Barrier beams with stripes */}
      <mesh position={[0, 0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 1.2]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      <mesh position={[0, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 1.2]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
    </group>
  )
}

// Traffic Cone
function Cone({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.35, 0]}>
        <coneGeometry args={[0.22, 0.7, 8]} />
        <meshStandardMaterial color="#FF4500" />
      </mesh>
      {/* White stripes */}
      <mesh position={[0, 0.4, 0]}>
        <torusGeometry args={[0.14, 0.035, 8, 16]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      {/* Base */}
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[0.45, 0.06, 0.45]} />
        <meshStandardMaterial color="#FF4500" />
      </mesh>
    </group>
  )
}

// Pothole
function Pothole({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[0.6, 16]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[0.5, 0.6, 16]} />
        <meshStandardMaterial color="#444444" />
      </mesh>
      {/* Water reflection */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <circleGeometry args={[0.4, 16]} />
        <meshStandardMaterial color="#2F4F4F" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  )
}

// Street Dog - animated
function StreetDog({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null)
  
  useFrame(({ clock }) => {
    if (groupRef.current) {
      // Wagging tail animation
      const tail = groupRef.current.children[3] as THREE.Mesh
      if (tail) {
        tail.rotation.z = Math.sin(clock.getElapsedTime() * 10) * 0.3
      }
    }
  })
  
  return (
    <group ref={groupRef} position={position}>
      {/* Body */}
      <mesh position={[0, 0.35, 0]}>
        <capsuleGeometry args={[0.2, 0.6, 4, 8]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      {/* Head */}
      <mesh position={[0.5, 0.45, 0]}>
        <sphereGeometry args={[0.18, 8, 8]} />
        <meshStandardMaterial color="#A0522D" />
      </mesh>
      {/* Snout */}
      <mesh position={[0.7, 0.4, 0]}>
        <boxGeometry args={[0.15, 0.1, 0.1]} />
        <meshStandardMaterial color="#2F1F1A" />
      </mesh>
      {/* Tail */}
      <mesh position={[-0.5, 0.45, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <cylinderGeometry args={[0.03, 0.05, 0.3, 8]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      {/* Legs */}
      {[[0.25, 0.12, 0.12], [0.25, 0.12, -0.12], [-0.25, 0.12, 0.12], [-0.25, 0.12, -0.12]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.04, 0.05, 0.24, 8]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      ))}
      {/* Ears */}
      {[[0.45, 0.58, 0.1], [0.45, 0.58, -0.1]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, Math.PI / 6]}>
          <coneGeometry args={[0.06, 0.12, 4]} />
          <meshStandardMaterial color="#6B3E26" />
        </mesh>
      ))}
    </group>
  )
}

// School Bus - yellow classic
function SchoolBus({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Main body */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[1.8, 1.2, 3.5]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      
      {/* Roof */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[1.6, 0.2, 3.2]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      
      {/* Windows */}
      {[-1, -0.3, 0.4, 1.1].map((z, i) => (
        <mesh key={i} position={[0.91, 0.9, z]}>
          <boxGeometry args={[0.02, 0.5, 0.5]} />
          <meshStandardMaterial color="#87CEEB" transparent opacity={0.6} />
        </mesh>
      ))}
      
      {/* Front windshield */}
      <mesh position={[0, 1, 1.76]}>
        <boxGeometry args={[1.4, 0.6, 0.02]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.6} />
      </mesh>
      
      {/* Red stripe */}
      <mesh position={[0.91, 0.4, 0]}>
        <boxGeometry args={[0.02, 0.15, 3.5]} />
        <meshStandardMaterial color="#FF0000" />
      </mesh>
      
      {/* Wheels */}
      {[[0.7, 0.25, 1.2], [-0.7, 0.25, 1.2], [0.7, 0.25, -1.2], [-0.7, 0.25, -1.2]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      ))}
      
      {/* SCHOOL BUS sign area */}
      <mesh position={[0, 1.45, 1.7]}>
        <boxGeometry args={[1, 0.25, 0.1]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      
      {/* Stop sign */}
      <mesh position={[-0.95, 0.8, 0.5]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.15, 6]} />
        <meshStandardMaterial color="#FF0000" />
      </mesh>
    </group>
  )
}

// Yellow Mumbai Taxi (Kaali Peeli)
function Taxi({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Body - lower black part */}
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[1.5, 0.5, 2.8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      
      {/* Body - upper yellow part */}
      <mesh position={[0, 0.8, -0.2]}>
        <boxGeometry args={[1.4, 0.5, 2]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      
      {/* Roof */}
      <mesh position={[0, 1.15, -0.2]}>
        <boxGeometry args={[1.3, 0.15, 1.5]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      
      {/* Hood */}
      <mesh position={[0, 0.5, 1.2]}>
        <boxGeometry args={[1.3, 0.3, 0.8]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
      
      {/* Windshield */}
      <mesh position={[0, 0.85, 0.75]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[1.2, 0.45, 0.05]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.6} />
      </mesh>
      
      {/* Headlights */}
      {[[-0.5, 0.4, 1.41], [0.5, 0.4, 1.41]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial color="#FFFACD" emissive="#FFFF00" emissiveIntensity={0.3} />
        </mesh>
      ))}
      
      {/* Wheels */}
      {[[0.65, 0.18, 0.9], [-0.65, 0.18, 0.9], [0.65, 0.18, -0.9], [-0.65, 0.18, -0.9]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.22, 0.15, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      ))}
      
      {/* Taxi sign */}
      <mesh position={[0, 1.3, 0]}>
        <boxGeometry args={[0.4, 0.15, 0.2]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
    </group>
  )
}

// Delivery Van
function DeliveryVan({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Cargo area */}
      <mesh position={[0, 0.9, -0.5]}>
        <boxGeometry args={[1.8, 1.5, 2.5]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      
      {/* Cabin */}
      <mesh position={[0, 0.7, 1.2]}>
        <boxGeometry args={[1.6, 1.1, 1]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      
      {/* Windshield */}
      <mesh position={[0, 0.85, 1.71]}>
        <boxGeometry args={[1.3, 0.6, 0.02]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.6} />
      </mesh>
      
      {/* Company branding stripe */}
      <mesh position={[0.91, 0.9, -0.5]}>
        <boxGeometry args={[0.02, 0.5, 2.4]} />
        <meshStandardMaterial color="#E74C3C" />
      </mesh>
      
      {/* Wheels */}
      {[[0.8, 0.25, 1], [-0.8, 0.25, 1], [0.8, 0.25, -1.2], [-0.8, 0.25, -1.2]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.28, 0.28, 0.18, 16]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      ))}
    </group>
  )
}

// Scooter with rider
function Scooter({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Scooter body */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[0.4, 0.3, 1.2]} />
        <meshStandardMaterial color="#E74C3C" />
      </mesh>
      
      {/* Front mudguard */}
      <mesh position={[0, 0.35, 0.7]}>
        <boxGeometry args={[0.15, 0.3, 0.4]} />
        <meshStandardMaterial color="#E74C3C" />
      </mesh>
      
      {/* Handlebar */}
      <mesh position={[0, 0.7, 0.5]}>
        <boxGeometry args={[0.6, 0.05, 0.05]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      
      {/* Seat */}
      <mesh position={[0, 0.55, -0.2]}>
        <boxGeometry args={[0.35, 0.1, 0.5]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      
      {/* Wheels */}
      <mesh position={[0, 0.2, 0.65]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0, 0.2, -0.5]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      
      {/* Rider */}
      <group position={[0, 0.9, -0.1]}>
        {/* Body */}
        <mesh>
          <capsuleGeometry args={[0.15, 0.35, 4, 8]} />
          <meshStandardMaterial color="#3498DB" />
        </mesh>
        {/* Head with helmet */}
        <mesh position={[0, 0.4, 0]}>
          <sphereGeometry args={[0.14, 8, 8]} />
          <meshStandardMaterial color="#2C3E50" />
        </mesh>
      </group>
    </group>
  )
}

// Water Puddle (monsoon style)
function Puddle({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Puddle base - using scaled circle for ellipse effect */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={[1.5, 1, 1]}>
        <circleGeometry args={[0.6, 16]} />
        <meshStandardMaterial color="#4A90A4" metalness={0.9} roughness={0.1} transparent opacity={0.8} />
      </mesh>
      {/* Ripple effect */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.015, 0.1]}>
        <ringGeometry args={[0.1, 0.15, 16]} />
        <meshStandardMaterial color="#5DA5B9" transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

// Traffic Jam (multiple vehicles blocking)
function TrafficJam({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Car 1 */}
      <mesh position={[-0.3, 0.4, 0]}>
        <boxGeometry args={[1, 0.6, 1.8]} />
        <meshStandardMaterial color="#95A5A6" />
      </mesh>
      <mesh position={[-0.3, 0.75, -0.2]}>
        <boxGeometry args={[0.9, 0.35, 1]} />
        <meshStandardMaterial color="#95A5A6" />
      </mesh>
      
      {/* Car 2 */}
      <mesh position={[0.5, 0.35, -1.5]}>
        <boxGeometry args={[0.9, 0.5, 1.5]} />
        <meshStandardMaterial color="#2980B9" />
      </mesh>
      <mesh position={[0.5, 0.65, -1.7]}>
        <boxGeometry args={[0.8, 0.3, 0.9]} />
        <meshStandardMaterial color="#2980B9" />
      </mesh>
      
      {/* Scooter between */}
      <mesh position={[0, 0.3, -0.8]}>
        <boxGeometry args={[0.3, 0.3, 0.8]} />
        <meshStandardMaterial color="#E74C3C" />
      </mesh>
    </group>
  )
}

export function Obstacles() {
  const obstacles = useGameStore((state) => state.obstacles)
  const gameState = useGameStore((state) => state.gameState)
  const speed = useGameStore((state) => state.speed)
  const lane = useGameStore((state) => state.lane)
  const addObstacle = useGameStore((state) => state.addObstacle)
  const removeObstacle = useGameStore((state) => state.removeObstacle)
  const updateObstaclePosition = useGameStore((state) => state.updateObstaclePosition)
  const endGame = useGameStore((state) => state.endGame)
  const increaseSpeed = useGameStore((state) => state.increaseSpeed)
  
  const obstacleCountRef = useRef(0)
  
  // Spawn obstacles
  useEffect(() => {
    if (gameState !== 'playing') return
    
    const interval = setInterval(() => {
      const types: ObstacleType[] = [
        'barrier', 'cone', 'pothole', 'streetDog', 'schoolBus',
        'taxi', 'deliveryVan', 'scooter', 'puddle', 'trafficJam'
      ]
      const type = types[Math.floor(Math.random() * types.length)]
      const spawnLane = Math.floor(Math.random() * 3) - 1
      
      addObstacle({
        id: `obstacle-${Date.now()}-${Math.random()}`,
        lane: spawnLane,
        z: SPAWN_DISTANCE,
        type
      })
      
      obstacleCountRef.current++
      
      // Increase speed every 10 obstacles
      if (obstacleCountRef.current % 10 === 0) {
        increaseSpeed()
      }
    }, 1800 - Math.min(speed * 25, 1000))
    
    return () => clearInterval(interval)
  }, [gameState, speed, addObstacle, increaseSpeed])
  
  // Update obstacle positions and check collisions
  useFrame((_, delta) => {
    if (gameState !== 'playing') return
    
    obstacles.forEach((obstacle) => {
      const newZ = obstacle.z + delta * speed
      
      // Check collision - different hitbox sizes for different obstacles
      let hitboxZ = 2
      if (['schoolBus', 'deliveryVan', 'trafficJam'].includes(obstacle.type)) {
        hitboxZ = 3
      } else if (['streetDog', 'scooter'].includes(obstacle.type)) {
        hitboxZ = 1.5
      }
      
      if (newZ > -hitboxZ && newZ < 2 && obstacle.lane === lane) {
        endGame()
        return
      }
      
      // Update or remove
      if (newZ > DESPAWN_DISTANCE) {
        removeObstacle(obstacle.id)
      } else {
        updateObstaclePosition(obstacle.id, newZ)
      }
    })
  })

  return (
    <group>
      {obstacles.map((obstacle) => {
        const x = obstacle.lane * LANE_WIDTH
        const position: [number, number, number] = [x, 0, obstacle.z]
        
        switch (obstacle.type) {
          case 'barrier':
            return <Barrier key={obstacle.id} position={position} />
          case 'cone':
            return <Cone key={obstacle.id} position={position} />
          case 'pothole':
            return <Pothole key={obstacle.id} position={position} />
          case 'streetDog':
            return <StreetDog key={obstacle.id} position={position} />
          case 'schoolBus':
            return <SchoolBus key={obstacle.id} position={position} />
          case 'taxi':
            return <Taxi key={obstacle.id} position={position} />
          case 'deliveryVan':
            return <DeliveryVan key={obstacle.id} position={position} />
          case 'scooter':
            return <Scooter key={obstacle.id} position={position} />
          case 'puddle':
            return <Puddle key={obstacle.id} position={position} />
          case 'trafficJam':
            return <TrafficJam key={obstacle.id} position={position} />
          default:
            return null
        }
      })}
    </group>
  )
}
