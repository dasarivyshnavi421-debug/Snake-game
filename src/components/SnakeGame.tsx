import { useEffect, useRef, useState, useCallback } from 'react';

const GRID_SIZE = 25;
const TILE_SIZE = 20;
const INITIAL_SPEED = 120;

export default function SnakeGame({ onScoreChange }: { onScoreChange: (score: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const snake = useRef([{ x: 12, y: 12 }]);
  const direction = useRef({ x: 0, y: -1 });
  const nextDirection = useRef({ x: 0, y: -1 });
  const food = useRef({ x: 5, y: 5 });
  const speed = useRef(INITIAL_SPEED);
  const gameLoopRef = useRef<number | null>(null);

  const spawnFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      // eslint-disable-next-line no-loop-func
      const onSnake = snake.current.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    food.current = newFood;
  }, []);

  const startGame = () => {
    snake.current = [{ x: 12, y: 12 }];
    direction.current = { x: 0, y: -1 };
    nextDirection.current = { x: 0, y: -1 };
    speed.current = INITIAL_SPEED;
    setScore(0);
    onScoreChange(0);
    setGameOver(false);
    setIsPlaying(true);
    spawnFood();
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid (optional, for neon effect)
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= canvas.width; i += TILE_SIZE) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    // Draw food (Neon Pink)
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(food.current.x * TILE_SIZE + 2, food.current.y * TILE_SIZE + 2, TILE_SIZE - 4, TILE_SIZE - 4);

    // Draw snake (Neon Green)
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#39ff14';
    snake.current.forEach((segment, index) => {
      if (index === 0) {
        ctx.fillStyle = '#ffffff'; // Head is white-ish
      } else {
        ctx.fillStyle = '#39ff14';
      }
      ctx.fillRect(segment.x * TILE_SIZE + 1, segment.y * TILE_SIZE + 1, TILE_SIZE - 2, TILE_SIZE - 2);
    });

    // Reset shadow
    ctx.shadowBlur = 0;
  }, []);

  const update = useCallback(() => {
    if (gameOver || !isPlaying) return;

    direction.current = nextDirection.current;
    const head = { ...snake.current[0] };
    head.x += direction.current.x;
    head.y += direction.current.y;

    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      setGameOver(true);
      setIsPlaying(false);
      return;
    }

    // Self collision
    if (snake.current.some(segment => segment.x === head.x && segment.y === head.y)) {
      setGameOver(true);
      setIsPlaying(false);
      return;
    }

    snake.current.unshift(head);

    // Food collision
    if (head.x === food.current.x && head.y === food.current.y) {
      const newScore = score + 10;
      setScore(newScore);
      onScoreChange(newScore);
      spawnFood();
      // Increase speed slightly
      if (speed.current > 50) {
        speed.current -= 2;
      }
    } else {
      snake.current.pop();
    }

    draw();
  }, [gameOver, isPlaying, score, onScoreChange, spawnFood, draw]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === 'ArrowUp' && direction.current.y !== 1) {
        nextDirection.current = { x: 0, y: -1 };
      } else if (e.key === 'ArrowDown' && direction.current.y !== -1) {
        nextDirection.current = { x: 0, y: 1 };
      } else if (e.key === 'ArrowLeft' && direction.current.x !== 1) {
        nextDirection.current = { x: -1, y: 0 };
      } else if (e.key === 'ArrowRight' && direction.current.x !== -1) {
        nextDirection.current = { x: 1, y: 0 };
      } else if (e.key === ' ' && (gameOver || !isPlaying)) {
        startGame();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, isPlaying]);

  useEffect(() => {
    if (isPlaying) {
      gameLoopRef.current = window.setInterval(update, speed.current);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPlaying, update]);

  // Initial draw
  useEffect(() => {
    draw();
  }, [draw]);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="relative p-2 border-2 border-neon-blue rounded-lg neon-border-blue bg-dark-bg">
        <canvas
          ref={canvasRef}
          width={GRID_SIZE * TILE_SIZE}
          height={GRID_SIZE * TILE_SIZE}
          className="bg-dark-bg rounded max-w-full h-auto"
        />
        {(!isPlaying || gameOver) && (
          <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center rounded-lg z-10">
            {gameOver ? (
              <>
                <h2 
                  className="text-5xl md:text-7xl font-digital text-neon-pink neon-text-pink mb-6 glitch" 
                  data-text="GAME OVER"
                >
                  GAME OVER
                </h2>
                <p className="text-xl text-white mb-8 font-digital">Score: {score}</p>
              </>
            ) : (
              <h2 className="text-4xl font-bold text-neon-green neon-text-green mb-6">SNAKE</h2>
            )}
            <button
              onClick={startGame}
              className="px-6 py-3 border-2 border-neon-green text-neon-green font-bold rounded hover:bg-neon-green hover:text-black transition-all duration-300 neon-border-green uppercase tracking-widest cursor-pointer"
            >
              {gameOver ? 'Play Again' : 'Start Game'}
            </button>
            <p className="mt-4 text-gray-400 text-sm">Use Arrow Keys to move</p>
          </div>
        )}
      </div>
    </div>
  );
}
