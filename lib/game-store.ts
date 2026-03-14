import { create } from 'zustand'

export type GameState = 'menu' | 'playing' | 'paused' | 'gameover'

export type ObstacleType = 
  | 'barrier' 
  | 'cone' 
  | 'pothole'
  | 'streetDog'
  | 'schoolBus'
  | 'cityBus'
  | 'taxi'
  | 'deliveryVan'
  | 'tempo'
  | 'raceCar'
  | 'motorbike'
  | 'scooter'
  | 'puddle'
  | 'trafficJam'

interface Obstacle {
  id: string
  lane: number
  z: number
  type: ObstacleType
}

interface Collectible {
  id: string
  lane: number
  z: number
  type: 'coin' | 'gem' | 'boost'
  collected: boolean
}

interface GameStore {
  gameState: GameState
  score: number
  highScore: number
  lane: number // -1 = left, 0 = center, 1 = right
  speed: number
  obstacles: Obstacle[]
  collectibles: Collectible[]
  distance: number
  
  // Actions
  startGame: () => void
  pauseGame: () => void
  resumeGame: () => void
  endGame: () => void
  moveLeft: () => void
  moveRight: () => void
  updateScore: (points: number) => void
  incrementDistance: (delta: number) => void
  addObstacle: (obstacle: Obstacle) => void
  addCollectible: (collectible: Collectible) => void
  removeObstacle: (id: string) => void
  collectItem: (id: string) => void
  removeCollectible: (id: string) => void
  updateObstaclePosition: (id: string, z: number) => void
  updateCollectiblePosition: (id: string, z: number) => void
  increaseSpeed: () => void
  resetGame: () => void
}

export const useGameStore = create<GameStore>((set, get) => ({
  gameState: 'menu',
  score: 0,
  highScore: 0,
  lane: 0,
  speed: 15,
  obstacles: [],
  collectibles: [],
  distance: 0,

  startGame: () => set({ 
    gameState: 'playing', 
    score: 0, 
    lane: 0, 
    speed: 15,
    obstacles: [],
    collectibles: [],
    distance: 0
  }),
  
  pauseGame: () => set({ gameState: 'paused' }),
  
  resumeGame: () => set({ gameState: 'playing' }),
  
  endGame: () => {
    const { score, highScore } = get()
    set({ 
      gameState: 'gameover',
      highScore: Math.max(score, highScore)
    })
  },
  
  moveLeft: () => set((state) => ({ 
    lane: Math.max(state.lane - 1, -1) 
  })),
  
  moveRight: () => set((state) => ({ 
    lane: Math.min(state.lane + 1, 1) 
  })),
  
  updateScore: (points) => set((state) => ({ 
    score: state.score + points 
  })),
  
  incrementDistance: (delta) => set((state) => ({
    distance: state.distance + delta
  })),
  
  addObstacle: (obstacle) => set((state) => ({
    obstacles: [...state.obstacles, obstacle]
  })),
  
  addCollectible: (collectible) => set((state) => ({
    collectibles: [...state.collectibles, collectible]
  })),
  
  removeObstacle: (id) => set((state) => ({
    obstacles: state.obstacles.filter(o => o.id !== id)
  })),
  
  collectItem: (id) => set((state) => ({
    collectibles: state.collectibles.map(c => 
      c.id === id ? { ...c, collected: true } : c
    )
  })),
  
  removeCollectible: (id) => set((state) => ({
    collectibles: state.collectibles.filter(c => c.id !== id)
  })),
  
  updateObstaclePosition: (id, z) => set((state) => ({
    obstacles: state.obstacles.map(o => 
      o.id === id ? { ...o, z } : o
    )
  })),
  
  updateCollectiblePosition: (id, z) => set((state) => ({
    collectibles: state.collectibles.map(c => 
      c.id === id ? { ...c, z } : c
    )
  })),
  
  increaseSpeed: () => set((state) => ({
    speed: Math.min(state.speed + 0.5, 35)
  })),
  
  resetGame: () => set({
    gameState: 'menu',
    score: 0,
    lane: 0,
    speed: 15,
    obstacles: [],
    collectibles: [],
    distance: 0
  })
}))
