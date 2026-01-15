"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const fullText = "AI Operations Lead";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-secondary to-blue-900 text-white relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <div className="mb-8 animate-float">
          <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-white/20 to-white/5 p-1">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-accent to-yellow-500 flex items-center justify-center text-5xl font-bold text-primary">
              RL
            </div>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
          Ryan Lu
        </h1>

        <h2 className="text-2xl md:text-3xl mb-6 h-10">
          <span className="text-accent">{typedText}</span>
          <span className="animate-pulse">|</span>
        </h2>

        <p className="text-xl md:text-2xl mb-4 text-blue-100">
          @ Pyg Labs
        </p>

        <p className="text-lg text-blue-200 max-w-2xl mx-auto mb-8">
          Passionate about leveraging AI to streamline operations and drive innovation.
          Experienced in building scalable solutions that transform how teams work.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#experience"
            className="px-8 py-3 bg-white text-primary font-semibold rounded-full hover:bg-accent hover:text-primary transition-all transform hover:scale-105 shadow-lg"
          >
            View Experience
          </a>
          <a
            href="#game"
            className="px-8 py-3 bg-accent text-primary font-semibold rounded-full hover:bg-yellow-400 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
          >
            <span>Play a Game</span>
            <span className="text-xl">🎮</span>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-8 h-8 text-white/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
