import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCcw, Play } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('snake-high-score');
    return saved ? parseInt(saved, 10) : 0;
  });

  const nextDirection = useRef<Point>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    nextDirection.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) nextDirection.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
          if (direction.y === 0) nextDirection.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
          if (direction.x === 0) nextDirection.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
          if (direction.x === 0) nextDirection.current = { x: 1, y: 0 };
          break;
        case ' ':
          if (isGameOver) resetGame();
          else setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  useEffect(() => {
    if (isPaused || isGameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + nextDirection.current.x,
          y: head.y + nextDirection.current.y,
        };

        // Wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        setDirection(nextDirection.current);
        return newSnake;
      });
    };

    const gameInterval = setInterval(moveSnake, 150);
    return () => clearInterval(gameInterval);
  }, [food, generateFood, isPaused, isGameOver]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('snake-high-score', score.toString());
    }
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const speed = 400 / GRID_SIZE;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (Subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * speed, 0);
      ctx.lineTo(i * speed, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * speed);
      ctx.lineTo(canvas.width, i * speed);
      ctx.stroke();
    }

    // Draw Snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#00ffff' : '#ff00ff'; 
      ctx.shadowBlur = isHead ? 20 : 10;
      ctx.shadowColor = isHead ? '#00ffff' : '#ff00ff';
      
      // Sharp square snake segments for brutalist feel
      ctx.fillRect(
        segment.x * speed,
        segment.y * speed,
        speed,
        speed
      );
    });

    // Draw Food
    ctx.fillStyle = '#ffffff';
    ctx.shadowBlur = 25;
    ctx.shadowColor = '#00ffff';
    ctx.beginPath();
    ctx.arc(
      food.x * speed + speed / 2,
      food.y * speed + speed / 2,
      speed / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative group">
       {/* UI Overlays */}
       <div className="absolute -top-16 left-0 right-0 flex justify-between items-end px-1">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-tighter text-cyan-400 font-pixel mb-1">SCORE_VAL</span>
          <span className="text-3xl font-black text-white font-pixel tracking-tighter tabular-nums drop-shadow-[0_0_12px_#00ffff]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-tighter text-magenta-500 font-pixel mb-1">HI_SCORE</span>
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-magenta-500" />
            <span className="text-2xl font-black text-magenta-500 font-pixel tracking-tighter tabular-nums">
              {highScore.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
      </div>

      <div className="relative p-0 rounded-none bg-black border-4 border-cyan-500 shadow-[10px_10px_0_#ff00ff] overflow-hidden">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="bg-[#050505] block"
        />

        <AnimatePresence>
          {isPaused && !isGameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm rounded-none z-20 overflow-hidden"
            >
               <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="w-full h-1 bg-cyan-500 absolute top-1/4 animate-pulse" />
                <div className="w-full h-1 bg-magenta-500 absolute top-3/4 animate-pulse" />
              </div>
              <motion.button
                whileHover={{ scale: 1.1, skew: '2deg' }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsPaused(false)}
                className="px-8 py-4 bg-magenta-500 text-white font-pixel text-lg hover:bg-cyan-500 hover:text-black transition-all border-4 border-white shadow-[6px_6px_0_rgba(0,0,0,0.5)]"
              >
                INIT_PLAY
              </motion.button>
              <p className="mt-8 text-cyan-400 font-pixel text-[10px] tracking-widest animate-pulse">PRESS SPACE TO LINK</p>
            </motion.div>
          )}

          {isGameOver && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black rounded-none z-30"
            >
              <h2 className="text-3xl font-black text-magenta-500 uppercase tracking-tighter mb-4 font-pixel glitch-text" data-text="FATAL_ERROR">
                FATAL_ERROR
              </h2>
              <p className="text-cyan-400 font-pixel text-xs mb-10 tracking-widest">[SCORE_SYNC]: {score}</p>
              
              <button
                onClick={resetGame}
                className="group flex items-center gap-4 px-10 py-5 bg-white text-black font-pixel text-sm hover:bg-magenta-500 hover:text-white transition-all border-4 border-black shadow-[8px_8px_0_#00ffff]"
              >
                REBOOT_SYSTEM
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex gap-4 justify-center">
        {['U', 'D', 'L', 'R'].map((key) => (
          <div key={key} className="w-10 h-10 rounded-none border-2 border-magenta-500 bg-black flex items-center justify-center text-[12px] text-cyan-400 font-pixel shadow-[3px_3px_0_#ff00ff]">
            {key}
          </div>
        ))}
      </div>
    </div>
  );
};
