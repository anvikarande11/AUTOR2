'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Animated Person walking
function Person({ position, direction = 1, variant = 0 }: { position: [number, number, number]; direction?: number; variant?: number }) {
  const groupRef = useRef<THREE.Group>(null)
  const legRef1 = useRef<THREE.Mesh>(null)
  const legRef2 = useRef<THREE.Mesh>(null)
  const armRef1 = useRef<THREE.Mesh>(null)
  const armRef2 = useRef<THREE.Mesh>(null)
  
  const shirtColors = ['#1E90FF', '#FF6347', '#32CD32', '#FFD700', '#9370DB', '#FF69B4', '#00CED1', '#FF8C00']
  const pantColors = ['#2F4F4F', '#191970', '#000080', '#4A4A4A', '#8B4513']
  const skinTones = ['#DEB887', '#D2691E', '#8B4513', '#F5DEB3', '#CD853F']
  
  const shirtColor = shirtColors[variant % shirtColors.length]
  const pantColor = pantColors[variant % pantColors.length]
  const skinColor = skinTones[variant % skinTones.length]
  
  useFrame((state) => {
    const time = state.clock.elapsedTime
    if (legRef1.current && legRef2.current) {
      legRef1.current.rotation.x = Math.sin(time * 3) * 0.4
      legRef2.current.rotation.x = Math.sin(time * 3 + Math.PI) * 0.4
    }
    if (armRef1.current && armRef2.current) {
      armRef1.current.rotation.x = Math.sin(time * 3 + Math.PI) * 0.3
      armRef2.current.rotation.x = Math.sin(time * 3) * 0.3
    }
  })
  
  return (
    <group ref={groupRef} position={position} rotation={[0, direction > 0 ? 0 : Math.PI, 0]}>
      {/* Head */}
      <mesh position={[0, 1.6, 0]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial color={skinColor} />
      </mesh>
      {/* Hair */}
      <mesh position={[0, 1.68, 0]}>
        <sphereGeometry args={[0.13, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* Body/Shirt */}
      <mesh position={[0, 1.2, 0]}>
        <capsuleGeometry args={[0.12, 0.35, 4, 8]} />
        <meshStandardMaterial color={shirtColor} />
      </mesh>
      {/* Pants */}
      <mesh position={[0, 0.75, 0]}>
        <capsuleGeometry args={[0.1, 0.2, 4, 8]} />
        <meshStandardMaterial color={pantColor} />
      </mesh>
      {/* Legs */}
      <mesh ref={legRef1} position={[-0.06, 0.45, 0]}>
        <capsuleGeometry args={[0.05, 0.3, 4, 8]} />
        <meshStandardMaterial color={pantColor} />
      </mesh>
      <mesh ref={legRef2} position={[0.06, 0.45, 0]}>
        <capsuleGeometry args={[0.05, 0.3, 4, 8]} />
        <meshStandardMaterial color={pantColor} />
      </mesh>
      {/* Arms */}
      <mesh ref={armRef1} position={[-0.18, 1.15, 0]}>
        <capsuleGeometry args={[0.04, 0.25, 4, 8]} />
        <meshStandardMaterial color={skinColor} />
      </mesh>
      <mesh ref={armRef2} position={[0.18, 1.15, 0]}>
        <capsuleGeometry args={[0.04, 0.25, 4, 8]} />
        <meshStandardMaterial color={skinColor} />
      </mesh>
    </group>
  )
}

// Tapri (Mumbai Tea Stall)
function Tapri({ position, side }: { position: [number, number, number]; side: 'left' | 'right' }) {
  return (
    <group position={position} rotation={[0, side === 'left' ? Math.PI / 2 : -Math.PI / 2, 0]}>
      {/* Main structure - corrugated metal sheet look */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[2, 2, 1.5]} />
        <meshStandardMaterial color="#4A7C59" />
      </mesh>
      {/* Roof - slanted */}
      <mesh position={[0, 2.1, 0.1]} rotation={[0.15, 0, 0]}>
        <boxGeometry args={[2.4, 0.08, 1.8]} />
        <meshStandardMaterial color="#8B4513" metalness={0.3} />
      </mesh>
      {/* Counter */}
      <mesh position={[0, 0.9, 0.8]}>
        <boxGeometry args={[1.8, 0.1, 0.5]} />
        <meshStandardMaterial color="#D2691E" />
      </mesh>
      {/* Tea kettle */}
      <mesh position={[-0.4, 1.1, 0.7]}>
        <cylinderGeometry args={[0.12, 0.15, 0.25]} />
        <meshStandardMaterial color="#B8860B" metalness={0.8} />
      </mesh>
      {/* Tea glasses */}
      {[0, 0.2, 0.4].map((x, i) => (
        <mesh key={i} position={[x, 1.02, 0.8]}>
          <cylinderGeometry args={[0.03, 0.035, 0.08]} />
          <meshStandardMaterial color="#90EE90" transparent opacity={0.7} />
        </mesh>
      ))}
      {/* Snacks display */}
      <mesh position={[0.5, 1.15, 0.6]}>
        <boxGeometry args={[0.4, 0.3, 0.3]} />
        <meshStandardMaterial color="#FFD700" transparent opacity={0.5} />
      </mesh>
      {/* Sign board */}
      <mesh position={[0, 2.4, 0]}>
        <boxGeometry args={[1.5, 0.4, 0.05]} />
        <meshStandardMaterial color="#FF4500" />
      </mesh>
      {/* Chai wala (tea vendor) */}
      <group position={[0, 0, 1.2]}>
        <mesh position={[0, 1.0, 0]}>
          <capsuleGeometry args={[0.12, 0.4, 4, 8]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[0, 1.5, 0]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#DEB887" />
        </mesh>
        {/* Cap */}
        <mesh position={[0, 1.62, 0]}>
          <cylinderGeometry args={[0.1, 0.13, 0.08]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
      </group>
    </group>
  )
}

// Proper Fruit Shop
function FruitShop({ position, side }: { position: [number, number, number]; side: 'left' | 'right' }) {
  return (
    <group position={position} rotation={[0, side === 'left' ? Math.PI / 2 : -Math.PI / 2, 0]}>
      {/* Shop structure */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[3, 3, 2]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      {/* Open front */}
      <mesh position={[0, 1.5, 1.01]}>
        <boxGeometry args={[2.8, 2.5, 0.05]} />
        <meshStandardMaterial color="#2F1810" />
      </mesh>
      {/* Awning */}
      <mesh position={[0, 2.8, 1.5]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[3.2, 0.05, 1.2]} />
        <meshStandardMaterial color="#FF6347" />
      </mesh>
      {/* Display shelves */}
      {[0.5, 1.2, 1.9].map((y, shelf) => (
        <group key={shelf}>
          <mesh position={[0, y, 0.9]}>
            <boxGeometry args={[2.6, 0.08, 0.6]} />
            <meshStandardMaterial color="#D2691E" />
          </mesh>
          {/* Fruits on each shelf */}
          {shelf === 0 && (
            <>
              {/* Oranges */}
              {Array.from({ length: 8 }).map((_, i) => (
                <mesh key={`orange-${i}`} position={[-0.9 + i * 0.25, y + 0.15, 0.9]}>
                  <sphereGeometry args={[0.08, 8, 8]} />
                  <meshStandardMaterial color="#FFA500" />
                </mesh>
              ))}
            </>
          )}
          {shelf === 1 && (
            <>
              {/* Apples */}
              {Array.from({ length: 8 }).map((_, i) => (
                <mesh key={`apple-${i}`} position={[-0.9 + i * 0.25, y + 0.15, 0.9]}>
                  <sphereGeometry args={[0.07, 8, 8]} />
                  <meshStandardMaterial color="#DC143C" />
                </mesh>
              ))}
            </>
          )}
          {shelf === 2 && (
            <>
              {/* Bananas */}
              {Array.from({ length: 5 }).map((_, i) => (
                <mesh key={`banana-${i}`} position={[-0.6 + i * 0.3, y + 0.12, 0.9]} rotation={[0, 0, 0.3]}>
                  <cylinderGeometry args={[0.04, 0.04, 0.25]} />
                  <meshStandardMaterial color="#FFE135" />
                </mesh>
              ))}
            </>
          )}
        </group>
      ))}
      {/* Hanging fruits */}
      {[-0.8, 0, 0.8].map((x, i) => (
        <group key={i} position={[x, 2.6, 1.2]}>
          <mesh>
            <cylinderGeometry args={[0.01, 0.01, 0.3]} />
            <meshStandardMaterial color="#333" />
          </mesh>
          <mesh position={[0, -0.2, 0]}>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshStandardMaterial color={['#228B22', '#FFD700', '#FF6347'][i]} />
          </mesh>
        </group>
      ))}
      {/* Shop keeper */}
      <group position={[0.8, 0, 1.5]}>
        <mesh position={[0, 0.9, 0]}>
          <capsuleGeometry args={[0.12, 0.4, 4, 8]} />
          <meshStandardMaterial color="#4169E1" />
        </mesh>
        <mesh position={[0, 1.4, 0]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#D2691E" />
        </mesh>
      </group>
    </group>
  )
}

// Vegetable Shop
function VegetableShop({ position, side }: { position: [number, number, number]; side: 'left' | 'right' }) {
  return (
    <group position={position} rotation={[0, side === 'left' ? Math.PI / 2 : -Math.PI / 2, 0]}>
      {/* Shop structure */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[3, 3, 2]} />
        <meshStandardMaterial color="#2F4F4F" />
      </mesh>
      {/* Awning */}
      <mesh position={[0, 2.8, 1.5]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[3.2, 0.05, 1.2]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>
      {/* Vegetable crates */}
      {[[-0.8, 0.4, 1], [0, 0.4, 1], [0.8, 0.4, 1]].map((pos, i) => (
        <group key={i} position={pos as [number, number, number]}>
          <mesh>
            <boxGeometry args={[0.6, 0.4, 0.5]} />
            <meshStandardMaterial color="#8B4513" />
          </mesh>
          {/* Vegetables in crate */}
          {i === 0 && Array.from({ length: 6 }).map((_, j) => (
            <mesh key={j} position={[(j % 3 - 1) * 0.15, 0.25, (Math.floor(j / 3) - 0.5) * 0.15]}>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshStandardMaterial color="#FF4444" /> {/* Tomatoes */}
            </mesh>
          ))}
          {i === 1 && Array.from({ length: 4 }).map((_, j) => (
            <mesh key={j} position={[(j % 2 - 0.5) * 0.2, 0.25, (Math.floor(j / 2) - 0.5) * 0.15]}>
              <sphereGeometry args={[0.1, 8, 8]} />
              <meshStandardMaterial color="#228B22" /> {/* Cabbages */}
            </mesh>
          ))}
          {i === 2 && Array.from({ length: 5 }).map((_, j) => (
            <mesh key={j} position={[(j % 3 - 1) * 0.12, 0.22, 0]} rotation={[0, j * 0.3, 0]}>
              <cylinderGeometry args={[0.03, 0.04, 0.15]} />
              <meshStandardMaterial color="#FF8C00" /> {/* Carrots */}
            </mesh>
          ))}
        </group>
      ))}
      {/* Hanging scale */}
      <group position={[0, 2, 1.3]}>
        <mesh>
          <cylinderGeometry args={[0.02, 0.02, 0.4]} />
          <meshStandardMaterial color="#333" />
        </mesh>
        <mesh position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.15, 0.12, 0.08]} />
          <meshStandardMaterial color="#B8860B" metalness={0.6} />
        </mesh>
      </group>
      {/* Vendor */}
      <group position={[-0.8, 0, 1.8]}>
        <mesh position={[0, 0.9, 0]}>
          <capsuleGeometry args={[0.12, 0.4, 4, 8]} />
          <meshStandardMaterial color="#32CD32" />
        </mesh>
        <mesh position={[0, 1.4, 0]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#DEB887" />
        </mesh>
      </group>
    </group>
  )
}

// Traffic Signal
function TrafficSignal({ position }: { position: [number, number, number] }) {
  const lightRef = useRef<THREE.MeshStandardMaterial>(null)
  const currentLight = useRef<'red' | 'yellow' | 'green'>('green')
  
  useFrame((state) => {
    const time = Math.floor(state.clock.elapsedTime) % 10
    if (time < 4) currentLight.current = 'green'
    else if (time < 6) currentLight.current = 'yellow'
    else currentLight.current = 'red'
  })
  
  return (
    <group position={position}>
      {/* Pole */}
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 5]} />
        <meshStandardMaterial color="#333333" metalness={0.8} />
      </mesh>
      {/* Horizontal arm */}
      <mesh position={[0.8, 4.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 1.6]} />
        <meshStandardMaterial color="#333333" metalness={0.8} />
      </mesh>
      {/* Signal box */}
      <mesh position={[1.5, 4.5, 0]}>
        <boxGeometry args={[0.4, 1.2, 0.3]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* Red light */}
      <mesh position={[1.71, 4.85, 0]}>
        <circleGeometry args={[0.12, 16]} />
        <meshStandardMaterial 
          color="#FF0000" 
          emissive="#FF0000" 
          emissiveIntensity={currentLight.current === 'red' ? 1 : 0.1}
        />
      </mesh>
      {/* Yellow light */}
      <mesh position={[1.71, 4.5, 0]}>
        <circleGeometry args={[0.12, 16]} />
        <meshStandardMaterial 
          color="#FFFF00" 
          emissive="#FFFF00" 
          emissiveIntensity={currentLight.current === 'yellow' ? 1 : 0.1}
        />
      </mesh>
      {/* Green light */}
      <mesh position={[1.71, 4.15, 0]}>
        <circleGeometry args={[0.12, 16]} />
        <meshStandardMaterial 
          color="#00FF00" 
          emissive="#00FF00" 
          emissiveIntensity={currentLight.current === 'green' ? 1 : 0.1}
        />
      </mesh>
    </group>
  )
}

// Skyscraper (NYC/Mumbai style)
function Skyscraper({ position, height, variant }: { position: [number, number, number]; height: number; variant: number }) {
  const baseColors = ['#4A5568', '#2D3748', '#1A202C', '#5A6775', '#3D4852']
  const glassColors = ['#63B3ED', '#4299E1', '#90CDF4', '#81E6D9']
  const baseColor = baseColors[variant % baseColors.length]
  const glassColor = glassColors[variant % glassColors.length]
  
  return (
    <group position={position}>
      {/* Main building */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[5, height, 4]} />
        <meshStandardMaterial color={baseColor} />
      </mesh>
      {/* Glass windows - front face */}
      {Array.from({ length: Math.floor(height / 2) }).map((_, floor) => (
        <group key={floor}>
          {[-1.5, -0.5, 0.5, 1.5].map((x, i) => (
            <mesh key={i} position={[2.51, 1.5 + floor * 2, x]}>
              <boxGeometry args={[0.02, 1.4, 0.8]} />
              <meshStandardMaterial color={glassColor} transparent opacity={0.7} emissive={glassColor} emissiveIntensity={0.15} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Rooftop */}
      <mesh position={[0, height + 0.5, 0]}>
        <boxGeometry args={[4, 1, 3]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* AC units on roof */}
      {[[-1, height + 1.2, 0], [1, height + 1.2, 0]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <boxGeometry args={[0.8, 0.5, 0.6]} />
          <meshStandardMaterial color="#888888" />
        </mesh>
      ))}
      {/* Antenna */}
      <mesh position={[0, height + 3, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 4]} />
        <meshStandardMaterial color="#FF0000" emissive="#FF0000" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

// Hospital
function Hospital({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 6, 0]}>
        <boxGeometry args={[8, 12, 5]} />
        <meshStandardMaterial color="#F5F5F5" />
      </mesh>
      {/* Red cross - vertical */}
      <mesh position={[4.01, 10, 0]}>
        <boxGeometry args={[0.1, 3, 0.8]} />
        <meshStandardMaterial color="#FF0000" emissive="#FF0000" emissiveIntensity={0.4} />
      </mesh>
      {/* Red cross - horizontal */}
      <mesh position={[4.01, 10, 0]}>
        <boxGeometry args={[0.1, 0.8, 3]} />
        <meshStandardMaterial color="#FF0000" emissive="#FF0000" emissiveIntensity={0.4} />
      </mesh>
      {/* Windows */}
      {Array.from({ length: 5 }).map((_, floor) => (
        <group key={floor}>
          {[-2, -0.7, 0.7, 2].map((z, i) => (
            <mesh key={i} position={[4.01, 2 + floor * 2.2, z]}>
              <boxGeometry args={[0.02, 1.5, 1.2]} />
              <meshStandardMaterial color="#ADD8E6" transparent opacity={0.6} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Emergency entrance */}
      <mesh position={[4.5, 1.5, 0]}>
        <boxGeometry args={[1, 3, 2.5]} />
        <meshStandardMaterial color="#DC143C" />
      </mesh>
      {/* HOSPITAL text placeholder */}
      <mesh position={[4.1, 11.5, 0]}>
        <boxGeometry args={[0.1, 0.5, 4]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </group>
  )
}

// Mall
function Mall({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Main structure */}
      <mesh position={[0, 5, 0]}>
        <boxGeometry args={[10, 10, 6]} />
        <meshStandardMaterial color="#E8E8E8" />
      </mesh>
      {/* Glass facade */}
      <mesh position={[5.01, 5, 0]}>
        <boxGeometry args={[0.1, 9, 5.5]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.6} />
      </mesh>
      {/* Entrance */}
      <mesh position={[5.3, 2.5, 0]}>
        <boxGeometry args={[0.6, 5, 4]} />
        <meshStandardMaterial color="#4169E1" />
      </mesh>
      {/* Neon sign */}
      <mesh position={[5.1, 8.5, 0]}>
        <boxGeometry args={[0.2, 1.5, 5]} />
        <meshStandardMaterial color="#FF1493" emissive="#FF1493" emissiveIntensity={0.5} />
      </mesh>
      {/* Decorative columns */}
      {[-2, 2].map((z, i) => (
        <mesh key={i} position={[5.3, 3, z]}>
          <cylinderGeometry args={[0.3, 0.3, 6]} />
          <meshStandardMaterial color="#C0C0C0" metalness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

// Street Light
function StreetLight({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 3, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 6]} />
        <meshStandardMaterial color="#2F4F4F" metalness={0.8} />
      </mesh>
      <mesh position={[0.5, 5.8, 0]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.04, 0.04, 1.2]} />
        <meshStandardMaterial color="#2F4F4F" metalness={0.8} />
      </mesh>
      <mesh position={[0.9, 5.5, 0]}>
        <boxGeometry args={[0.4, 0.25, 0.2]} />
        <meshStandardMaterial color="#FFFACD" emissive="#FFD700" emissiveIntensity={0.8} />
      </mesh>
      {/* Light glow */}
      <pointLight position={[0.9, 5.3, 0]} intensity={0.5} color="#FFD700" distance={8} />
    </group>
  )
}

// Billboard
function Billboard({ position, side }: { position: [number, number, number]; side: 'left' | 'right' }) {
  const colors = ['#FF6B35', '#4ECDC4', '#FFE66D', '#95E1D3', '#E74C3C']
  const color = colors[Math.floor(position[2] * 100) % colors.length]
  
  return (
    <group position={position} rotation={[0, side === 'left' ? -Math.PI / 6 : Math.PI / 6, 0]}>
      {[-2, 2].map((x, i) => (
        <mesh key={i} position={[x, 5, 0]}>
          <cylinderGeometry args={[0.12, 0.15, 10]} />
          <meshStandardMaterial color="#444444" metalness={0.7} />
        </mesh>
      ))}
      <mesh position={[0, 9, 0]}>
        <boxGeometry args={[6, 3, 0.3]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0, 9, 0.16]}>
        <boxGeometry args={[5.8, 2.8, 0.05]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
      </mesh>
    </group>
  )
}

// Cloud
function Cloud({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null)
  const initialX = useRef(position[0])
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.x = initialX.current + Math.sin(Date.now() * 0.00008 + position[2]) * 5
    }
  })
  
  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <sphereGeometry args={[3, 16, 16]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
      <mesh position={[2.5, 0.3, 0]}>
        <sphereGeometry args={[2.2, 16, 16]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
      <mesh position={[-2.5, 0.2, 0.3]}>
        <sphereGeometry args={[2, 16, 16]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0.8, 1.2, 0]}>
        <sphereGeometry args={[1.5, 16, 16]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
    </group>
  )
}

// Bus Stop
function BusStop({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[3, 0.12, 1.5]} />
        <meshStandardMaterial color="#1E90FF" />
      </mesh>
      {[[-1.3, 1.25, 0.65], [1.3, 1.25, 0.65]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <cylinderGeometry args={[0.06, 0.06, 2.5]} />
          <meshStandardMaterial color="#333333" metalness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[2.2, 0.1, 0.5]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0, 1.4, -0.65]}>
        <boxGeometry args={[2.8, 2.5, 0.06]} />
        <meshStandardMaterial color="#87CEEB" transparent opacity={0.3} />
      </mesh>
      {/* Person waiting */}
      <Person position={[0.6, 0, 0.3]} variant={3} />
    </group>
  )
}

export function Environment() {
  // Generate Mumbai city environment - all positioned on left and right sides
  const tapris = useMemo(() => {
    const positions: { position: [number, number, number]; side: 'left' | 'right' }[] = []
    for (let z = -90; z < 0; z += 35) {
      positions.push({ position: [-10, 0, z], side: 'left' })
      positions.push({ position: [10, 0, z + 15], side: 'right' })
    }
    return positions
  }, [])
  
  const fruitShops = useMemo(() => {
    const positions: { position: [number, number, number]; side: 'left' | 'right' }[] = []
    for (let z = -85; z < 0; z += 40) {
      positions.push({ position: [-11, 0, z], side: 'left' })
    }
    return positions
  }, [])
  
  const vegetableShops = useMemo(() => {
    const positions: { position: [number, number, number]; side: 'left' | 'right' }[] = []
    for (let z = -75; z < 0; z += 40) {
      positions.push({ position: [11, 0, z], side: 'right' })
    }
    return positions
  }, [])
  
  const trafficSignals = useMemo(() => {
    return [
      [-7, 0, -30] as [number, number, number],
      [7, 0, -70] as [number, number, number],
    ]
  }, [])
  
  const skyscrapers = useMemo(() => {
    const buildings: { position: [number, number, number]; height: number; variant: number }[] = []
    for (let z = -100; z < 10; z += 18) {
      buildings.push({ position: [-25, 0, z], height: 20 + Math.random() * 25, variant: Math.floor(Math.random() * 5) })
      buildings.push({ position: [25, 0, z + 9], height: 18 + Math.random() * 22, variant: Math.floor(Math.random() * 5) })
      // Second row of buildings
      buildings.push({ position: [-35, 0, z + 5], height: 15 + Math.random() * 20, variant: Math.floor(Math.random() * 5) })
      buildings.push({ position: [35, 0, z + 3], height: 15 + Math.random() * 20, variant: Math.floor(Math.random() * 5) })
    }
    return buildings
  }, [])
  
  const hospitals = useMemo(() => [
    { position: [-20, 0, -55] as [number, number, number] },
    { position: [20, 0, -15] as [number, number, number] },
  ], [])
  
  const malls = useMemo(() => [
    { position: [-22, 0, -20] as [number, number, number] },
    { position: [22, 0, -80] as [number, number, number] },
  ], [])
  
  const streetLights = useMemo(() => {
    const lights: [number, number, number][] = []
    for (let z = -95; z < 5; z += 12) {
      lights.push([-7, 0, z])
      lights.push([7, 0, z + 6])
    }
    return lights
  }, [])
  
  const billboards = useMemo(() => [
    { position: [-18, 0, -45] as [number, number, number], side: 'left' as const },
    { position: [18, 0, -5] as [number, number, number], side: 'right' as const },
    { position: [-18, 0, -85] as [number, number, number], side: 'left' as const },
  ], [])
  
  const busStops = useMemo(() => [
    [-10, 0, -50] as [number, number, number],
    [10, 0, -10] as [number, number, number],
  ], [])
  
  // People walking on footpaths
  const people = useMemo(() => {
    const positions: { position: [number, number, number]; direction: number; variant: number }[] = []
    for (let i = 0; i < 30; i++) {
      const side = Math.random() > 0.5 ? -1 : 1
      positions.push({
        position: [side * (8 + Math.random() * 2), 0, -95 + Math.random() * 100],
        direction: Math.random() > 0.5 ? 1 : -1,
        variant: Math.floor(Math.random() * 8)
      })
    }
    return positions
  }, [])
  
  const clouds = useMemo(() => {
    const positions: [number, number, number][] = []
    for (let i = 0; i < 15; i++) {
      positions.push([
        (Math.random() - 0.5) * 120,
        25 + Math.random() * 20,
        -60 + Math.random() * 120
      ])
    }
    return positions
  }, [])

  return (
    <group>
      {/* Bright Mumbai Sun */}
      <mesh position={[40, 45, -70]}>
        <sphereGeometry args={[6, 32, 32]} />
        <meshBasicMaterial color="#FDB813" />
      </mesh>
      <mesh position={[40, 45, -70]}>
        <sphereGeometry args={[9, 32, 32]} />
        <meshBasicMaterial color="#FFF4BD" transparent opacity={0.25} />
      </mesh>
      <pointLight position={[40, 45, -70]} intensity={2.5} color="#FDB813" distance={250} />
      
      {/* Tapris (Tea stalls) */}
      {tapris.map((t, i) => (
        <Tapri key={`tapri-${i}`} position={t.position} side={t.side} />
      ))}
      
      {/* Fruit Shops */}
      {fruitShops.map((f, i) => (
        <FruitShop key={`fruit-${i}`} position={f.position} side={f.side} />
      ))}
      
      {/* Vegetable Shops */}
      {vegetableShops.map((v, i) => (
        <VegetableShop key={`veg-${i}`} position={v.position} side={v.side} />
      ))}
      
      {/* Traffic Signals */}
      {trafficSignals.map((pos, i) => (
        <TrafficSignal key={`signal-${i}`} position={pos} />
      ))}
      
      {/* Skyscrapers */}
      {skyscrapers.map((b, i) => (
        <Skyscraper key={`sky-${i}`} position={b.position} height={b.height} variant={b.variant} />
      ))}
      
      {/* Hospitals */}
      {hospitals.map((h, i) => (
        <Hospital key={`hospital-${i}`} position={h.position} />
      ))}
      
      {/* Malls */}
      {malls.map((m, i) => (
        <Mall key={`mall-${i}`} position={m.position} />
      ))}
      
      {/* Street Lights */}
      {streetLights.map((pos, i) => (
        <StreetLight key={`light-${i}`} position={pos} />
      ))}
      
      {/* Billboards */}
      {billboards.map((b, i) => (
        <Billboard key={`billboard-${i}`} position={b.position} side={b.side} />
      ))}
      
      {/* Bus Stops */}
      {busStops.map((pos, i) => (
        <BusStop key={`busstop-${i}`} position={pos} />
      ))}
      
      {/* People walking */}
      {people.map((p, i) => (
        <Person key={`person-${i}`} position={p.position} direction={p.direction} variant={p.variant} />
      ))}
      
      {/* Clouds */}
      {clouds.map((pos, i) => (
        <Cloud key={`cloud-${i}`} position={pos} />
      ))}
    </group>
  )
}
