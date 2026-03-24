import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-dark-bg text-white font-sans overflow-hidden flex flex-col">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-pink/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-blue/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 w-full p-6 flex justify-between items-center border-b border-gray-800 bg-black/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-neon-green shadow-[0_0_10px_#39ff14] animate-pulse"></div>
          <h1 className="text-2xl font-black tracking-widest uppercase italic neon-text-green">
            Neon<span className="text-white">Snake</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-4 bg-gray-900 px-6 py-2 rounded-full border border-neon-green neon-border-green">
          <span className="text-gray-400 uppercase text-sm font-bold tracking-wider">Score</span>
          <span className="text-2xl font-mono font-bold text-neon-green neon-text-green">{score}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col xl:flex-row items-center justify-center gap-12 p-6">
        
        {/* Left/Top: Music Player */}
        <div className="w-full xl:w-auto flex justify-center order-2 xl:order-1">
          <MusicPlayer />
        </div>

        {/* Center: Game */}
        <div className="flex-1 flex justify-center order-1 xl:order-2">
          <SnakeGame onScoreChange={setScore} />
        </div>

        {/* Right: Empty space to balance layout on large screens, or maybe some stats/instructions */}
        <div className="hidden xl:flex w-full xl:w-[400px] order-3 flex-col gap-6">
          <div className="bg-gray-900/80 backdrop-blur-md border border-gray-800 rounded-xl p-6">
            <h3 className="text-neon-blue font-bold uppercase tracking-widest mb-4 border-b border-gray-800 pb-2">How to Play</h3>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex items-center gap-3">
                <kbd className="bg-gray-800 px-2 py-1 rounded border border-gray-700 font-mono text-neon-pink">↑ ↓ ← →</kbd>
                <span>Move the snake</span>
              </li>
              <li className="flex items-center gap-3">
                <kbd className="bg-gray-800 px-2 py-1 rounded border border-gray-700 font-mono text-neon-pink">Space</kbd>
                <span>Start / Restart game</span>
              </li>
              <li className="flex items-center gap-3 mt-4 text-neon-green">
                <span>Eat the pink neon blocks to grow and increase your score!</span>
              </li>
            </ul>
          </div>
        </div>

      </main>
    </div>
  );
}
