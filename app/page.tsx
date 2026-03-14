'use client'

import dynamic from 'next/dynamic'

// Dynamic import to avoid SSR issues with Three.js
const Game = dynamic(
  () => import('@/components/game/Game').then((mod) => mod.Game),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-screen bg-gradient-to-b from-sky-400 to-sky-600 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-white border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-white text-xl font-medium">Loading game...</p>
        </div>
      </div>
    )
  }
)

export default function Home() {
  return <Game />
}
