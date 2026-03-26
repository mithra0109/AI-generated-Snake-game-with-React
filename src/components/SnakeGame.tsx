import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 120;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 15, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const directionRef = useRef(direction);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setFood({ x: 15, y: 5 });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) {
        if (e.key === 'Enter') resetGame();
        return;
      }

      const { x, y } = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (y === 0) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
          if (y === 0) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
          if (x === 0) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
          if (x === 0) directionRef.current = { x: 1, y: 0 };
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Collision with walls
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Collision with self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Collision with food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood());
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(intervalId);
  }, [food, gameOver, isPaused, generateFood]);

  return (
    <div className="flex flex-col items-center justify-center p-6 border-2 border-[#00ffff] bg-black/80 shadow-[0_0_25px_rgba(0,255,255,0.3)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-[#ff00ff] opacity-50 animate-pulse"></div>
      
      <div className="flex justify-between w-full mb-4 px-2">
        <div className="text-[#00ffff] text-2xl tracking-widest uppercase">
          SCORE:{score.toString().padStart(4, '0')}
        </div>
        <div className="text-[#ff00ff] text-2xl tracking-widest uppercase">
          STATUS:{gameOver ? 'ERR' : isPaused ? 'PAUSE' : 'OK'}
        </div>
      </div>

      <div
        className="grid bg-[#050505] border border-[#ff00ff]/40 shadow-[inset_0_0_20px_rgba(255,0,255,0.1)]"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: '400px',
          height: '400px',
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some(segment => segment.x === x && segment.y === y);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isFood = food.x === x && food.y === y;

          return (
            <div
              key={i}
              className={`w-full h-full ${
                isHead
                  ? 'bg-[#00ffff] shadow-[0_0_10px_#00ffff] z-10'
                  : isSnake
                  ? 'bg-[#00ffff]/70 border border-black'
                  : isFood
                  ? 'bg-[#ff00ff] shadow-[0_0_12px_#ff00ff] animate-pulse'
                  : 'bg-transparent border-[0.5px] border-[#00ffff]/5'
              }`}
            />
          );
        })}
      </div>

      {gameOver && (
        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center backdrop-blur-sm z-20">
          <h2 className="text-6xl text-[#ff00ff] mb-4 glitch-text font-bold uppercase tracking-widest" data-text="SYSTEM FAILURE">
            SYSTEM FAILURE
          </h2>
          <p className="text-[#00ffff] text-2xl mb-8">FINAL SCORE: {score}</p>
          <button
            onClick={resetGame}
            className="px-8 py-3 text-xl border-2 border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-black transition-colors uppercase tracking-widest shadow-[0_0_15px_rgba(0,255,255,0.4)]"
          >
            REBOOT SEQUENCE
          </button>
        </div>
      )}
    </div>
  );
}
