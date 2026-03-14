'use client'

import { useGameStore } from '@/lib/game-store'
import { Button } from '@/components/ui/button'
import { Play, Pause, RotateCcw, Trophy, Zap, ArrowLeft, ArrowRight, Volume2 } from 'lucide-react'

interface GameUIProps {
  honk?: () => void
}

export function GameUI({ honk }: GameUIProps) {
  const gameState = useGameStore((state) => state.gameState)
  const score = useGameStore((state) => state.score)
  const highScore = useGameStore((state) => state.highScore)
  const speed = useGameStore((state) => state.speed)
  const startGame = useGameStore((state) => state.startGame)
  const pauseGame = useGameStore((state) => state.pauseGame)
  const resumeGame = useGameStore((state) => state.resumeGame)
  const resetGame = useGameStore((state) => state.resetGame)
  const moveLeft = useGameStore((state) => state.moveLeft)
  const moveRight = useGameStore((state) => state.moveRight)

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Score display - always visible when playing */}
      {gameState === 'playing' && (
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-none">
          <div className="bg-black/60 backdrop-blur-sm rounded-xl px-4 py-2 text-white">
            <div className="text-sm opacity-80">Score</div>
            <div className="text-2xl font-bold">{score.toLocaleString()}</div>
          </div>
          
          <Button
            onClick={pauseGame}
            size="icon"
            variant="secondary"
            className="pointer-events-auto bg-black/60 hover:bg-black/80 text-white border-0"
          >
            <Pause className="h-5 w-5" />
          </Button>
          
          <div className="bg-black/60 backdrop-blur-sm rounded-xl px-4 py-2 text-white flex items-center gap-2">
            <Zap className="h-4 w-4 text-yellow-400" />
            <span className="font-bold">{Math.round(speed)}</span>
          </div>
        </div>
      )}

      {/* Camera controls hint */}
      {gameState === 'playing' && (
        <div className="absolute bottom-24 md:bottom-4 left-4 text-white/60 text-xs bg-black/40 px-3 py-2 rounded-lg hidden md:block">
          <p>Right-click + drag to look around</p>
          <p>Scroll to zoom</p>
          <p>Space to honk</p>
        </div>
      )}

      {/* Main menu */}
      {gameState === 'menu' && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-amber-400/30 to-orange-500/30 backdrop-blur-sm">
          <div className="text-center pointer-events-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-2 drop-shadow-lg">
              Autorickshaw
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-yellow-300 mb-2 drop-shadow-lg">
              Odyssey
            </h2>
            <p className="text-lg text-white/80 mb-6">Navigate through the streets of Mumbai!</p>
            
            <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-center gap-2 text-white/80 mb-4">
                <Trophy className="h-5 w-5 text-yellow-400" />
                <span>High Score: {highScore.toLocaleString()}</span>
              </div>
              
              <Button
                onClick={startGame}
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-white text-xl px-8 py-6 rounded-xl"
              >
                <Play className="h-6 w-6 mr-2" />
                Start Game
              </Button>
            </div>
            
            <div className="text-white/70 text-sm max-w-sm mx-auto space-y-2">
              <p>Use <kbd className="bg-white/20 px-2 py-1 rounded">Left</kbd> <kbd className="bg-white/20 px-2 py-1 rounded">Right</kbd> arrow keys to change lanes</p>
              <p>Press <kbd className="bg-white/20 px-2 py-1 rounded">Space</kbd> to honk!</p>
              <p>Right-click + drag to look around the city</p>
              <p className="text-xs mt-2 text-white/50">Avoid street dogs, school buses, taxis, and more!</p>
            </div>
          </div>
        </div>
      )}

      {/* Pause menu */}
      {gameState === 'paused' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="text-center pointer-events-auto bg-black/60 backdrop-blur-md rounded-2xl p-8">
            <h2 className="text-4xl font-bold text-white mb-6">Paused</h2>
            
            <div className="flex flex-col gap-3">
              <Button
                onClick={resumeGame}
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                <Play className="h-5 w-5 mr-2" />
                Resume
              </Button>
              
              <Button
                onClick={resetGame}
                size="lg"
                variant="secondary"
                className="bg-white/20 hover:bg-white/30 text-white border-0"
              >
                <RotateCcw className="h-5 w-5 mr-2" />
                Main Menu
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Game over screen */}
      {gameState === 'gameover' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="text-center pointer-events-auto bg-gradient-to-b from-red-900/80 to-black/80 backdrop-blur-md rounded-2xl p-8 border border-red-500/30">
            <h2 className="text-4xl font-bold text-red-400 mb-2">Game Over!</h2>
            
            <div className="text-6xl font-bold text-white my-6">
              {score.toLocaleString()}
            </div>
            
            {score >= highScore && score > 0 && (
              <div className="flex items-center justify-center gap-2 text-yellow-400 mb-4">
                <Trophy className="h-6 w-6" />
                <span className="text-lg font-bold">New High Score!</span>
              </div>
            )}
            
            <div className="flex flex-col gap-3 mt-6">
              <Button
                onClick={startGame}
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                <Play className="h-5 w-5 mr-2" />
                Play Again
              </Button>
              
              <Button
                onClick={resetGame}
                size="lg"
                variant="secondary"
                className="bg-white/20 hover:bg-white/30 text-white border-0"
              >
                Main Menu
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile touch controls */}
      {gameState === 'playing' && (
        <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-4 md:hidden pointer-events-auto">
          <Button
            onTouchStart={(e) => {
              e.preventDefault()
              moveLeft()
            }}
            size="lg"
            className="w-16 h-16 rounded-full bg-white/30 hover:bg-white/40 active:bg-white/50 border-2 border-white/50"
          >
            <ArrowLeft className="h-8 w-8 text-white" />
          </Button>
          
          {/* Honk button for mobile */}
          <Button
            onTouchStart={(e) => {
              e.preventDefault()
              honk?.()
            }}
            size="lg"
            className="w-20 h-20 rounded-full bg-yellow-500/60 hover:bg-yellow-500/80 active:bg-yellow-500 border-2 border-yellow-300/70"
          >
            <Volume2 className="h-10 w-10 text-white" />
          </Button>
          
          <Button
            onTouchStart={(e) => {
              e.preventDefault()
              moveRight()
            }}
            size="lg"
            className="w-16 h-16 rounded-full bg-white/30 hover:bg-white/40 active:bg-white/50 border-2 border-white/50"
          >
            <ArrowRight className="h-8 w-8 text-white" />
          </Button>
        </div>
      )}
    </div>
  )
}
