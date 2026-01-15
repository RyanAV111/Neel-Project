"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const BOARD_SIZE = 15;
const INITIAL_SPEED = 150;

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
type Position = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>([{ x: 7, y: 7 }]);
  const [food, setFood] = useState<Position>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>("RIGHT");
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const directionRef = useRef<Direction>("RIGHT");

  const generateFood = useCallback((currentSnake: Position[]): Position => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      };
    } while (
      currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y)
    );
    return newFood;
  }, []);

  const resetGame = useCallback(() => {
    const initialSnake = [{ x: 7, y: 7 }];
    setSnake(initialSnake);
    setFood(generateFood(initialSnake));
    setDirection("RIGHT");
    directionRef.current = "RIGHT";
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  }, [generateFood]);

  const startGame = () => {
    resetGame();
    setIsPlaying(true);
  };

  const togglePause = () => {
    setIsPaused((prev) => !prev);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const currentDirection = directionRef.current;
      let newHead: Position;

      switch (currentDirection) {
        case "UP":
          newHead = { x: head.x, y: head.y - 1 };
          break;
        case "DOWN":
          newHead = { x: head.x, y: head.y + 1 };
          break;
        case "LEFT":
          newHead = { x: head.x - 1, y: head.y };
          break;
        case "RIGHT":
          newHead = { x: head.x + 1, y: head.y };
          break;
      }

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= BOARD_SIZE ||
        newHead.y < 0 ||
        newHead.y >= BOARD_SIZE
      ) {
        setGameOver(true);
        setIsPlaying(false);
        setHighScore((prev) => Math.max(prev, score));
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        setIsPlaying(false);
        setHighScore((prev) => Math.max(prev, score));
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((prev) => prev + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, gameOver, isPaused, score, generateFood]);

  useEffect(() => {
    if (isPlaying && !gameOver && !isPaused) {
      const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
      gameLoopRef.current = setInterval(moveSnake, speed);
    }

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [isPlaying, gameOver, isPaused, moveSnake, score]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isPlaying) return;

      const key = e.key;
      const currentDir = directionRef.current;

      if (key === " " || key === "Escape") {
        e.preventDefault();
        togglePause();
        return;
      }

      if (isPaused) return;

      switch (key) {
        case "ArrowUp":
        case "w":
        case "W":
          if (currentDir !== "DOWN") {
            setDirection("UP");
            directionRef.current = "UP";
          }
          break;
        case "ArrowDown":
        case "s":
        case "S":
          if (currentDir !== "UP") {
            setDirection("DOWN");
            directionRef.current = "DOWN";
          }
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          if (currentDir !== "RIGHT") {
            setDirection("LEFT");
            directionRef.current = "LEFT";
          }
          break;
        case "ArrowRight":
        case "d":
        case "D":
          if (currentDir !== "LEFT") {
            setDirection("RIGHT");
            directionRef.current = "RIGHT";
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isPlaying, isPaused]);

  // Mobile controls
  const handleMobileControl = (newDirection: Direction) => {
    if (!isPlaying || isPaused || gameOver) return;
    const currentDir = directionRef.current;

    if (
      (newDirection === "UP" && currentDir !== "DOWN") ||
      (newDirection === "DOWN" && currentDir !== "UP") ||
      (newDirection === "LEFT" && currentDir !== "RIGHT") ||
      (newDirection === "RIGHT" && currentDir !== "LEFT")
    ) {
      setDirection(newDirection);
      directionRef.current = newDirection;
    }
  };

  const renderBoard = () => {
    const cells = [];
    for (let y = 0; y < BOARD_SIZE; y++) {
      for (let x = 0; x < BOARD_SIZE; x++) {
        const isSnake = snake.some((segment) => segment.x === x && segment.y === y);
        const isHead = snake[0].x === x && snake[0].y === y;
        const isFood = food.x === x && food.y === y;

        cells.push(
          <div
            key={`${x}-${y}`}
            className={`snake-cell ${isSnake ? "snake" : ""} ${isFood ? "food" : ""}`}
            style={{
              background: isHead
                ? "linear-gradient(135deg, #00ff88, #00d9ff)"
                : isSnake
                ? "linear-gradient(135deg, #00d9ff, #0077B5)"
                : isFood
                ? "#F5C75D"
                : "#16213e",
            }}
          />
        );
      }
    }
    return cells;
  };

  return (
    <section id="game" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-white">
          Take a Break!
        </h2>
        <p className="text-center text-gray-400 mb-8">
          Play Snake while you learn about me
        </p>

        <div className="flex flex-col items-center">
          {/* Score display */}
          <div className="flex gap-8 mb-6">
            <div className="text-center">
              <p className="text-gray-400 text-sm">Score</p>
              <p className="text-3xl font-bold text-accent">{score}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">High Score</p>
              <p className="text-3xl font-bold text-secondary">{highScore}</p>
            </div>
          </div>

          {/* Game board */}
          <div className="relative">
            <div
              className="snake-board"
              style={{
                gridTemplateColumns: `repeat(${BOARD_SIZE}, 20px)`,
              }}
            >
              {renderBoard()}
            </div>

            {/* Overlay for game states */}
            {(!isPlaying || gameOver || isPaused) && (
              <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center rounded-lg">
                {gameOver ? (
                  <>
                    <p className="text-2xl font-bold text-red-400 mb-2">Game Over!</p>
                    <p className="text-gray-300 mb-4">Final Score: {score}</p>
                    <button
                      onClick={startGame}
                      className="px-6 py-3 bg-accent text-primary font-bold rounded-full hover:bg-yellow-400 transition-all"
                    >
                      Play Again
                    </button>
                  </>
                ) : isPaused ? (
                  <>
                    <p className="text-2xl font-bold text-accent mb-4">Paused</p>
                    <button
                      onClick={togglePause}
                      className="px-6 py-3 bg-primary text-white font-bold rounded-full hover:bg-secondary transition-all"
                    >
                      Resume
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-xl text-white mb-4">Ready to play?</p>
                    <button
                      onClick={startGame}
                      className="px-6 py-3 bg-accent text-primary font-bold rounded-full hover:bg-yellow-400 transition-all transform hover:scale-105"
                    >
                      Start Game
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Mobile controls */}
          <div className="mt-6 md:hidden">
            <div className="grid grid-cols-3 gap-2 w-40">
              <div />
              <button
                onClick={() => handleMobileControl("UP")}
                className="p-4 bg-primary/80 rounded-lg active:bg-primary"
              >
                <svg className="w-6 h-6 text-white mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </button>
              <div />
              <button
                onClick={() => handleMobileControl("LEFT")}
                className="p-4 bg-primary/80 rounded-lg active:bg-primary"
              >
                <svg className="w-6 h-6 text-white mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={togglePause}
                className="p-4 bg-accent rounded-lg active:bg-yellow-400"
              >
                <span className="text-primary font-bold">
                  {isPaused ? "▶" : "❚❚"}
                </span>
              </button>
              <button
                onClick={() => handleMobileControl("RIGHT")}
                className="p-4 bg-primary/80 rounded-lg active:bg-primary"
              >
                <svg className="w-6 h-6 text-white mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <div />
              <button
                onClick={() => handleMobileControl("DOWN")}
                className="p-4 bg-primary/80 rounded-lg active:bg-primary"
              >
                <svg className="w-6 h-6 text-white mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div />
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-6 text-center text-gray-400 text-sm">
            <p className="hidden md:block">
              Use <kbd className="px-2 py-1 bg-gray-700 rounded">Arrow Keys</kbd> or{" "}
              <kbd className="px-2 py-1 bg-gray-700 rounded">WASD</kbd> to move |{" "}
              <kbd className="px-2 py-1 bg-gray-700 rounded">Space</kbd> to pause
            </p>
            <p className="md:hidden">Use the controls below to play</p>
          </div>
        </div>
      </div>
    </section>
  );
}
