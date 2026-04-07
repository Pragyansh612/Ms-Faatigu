'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

interface FallingHeart {
  id: number;
  left: number;
  duration: number;
}

interface Sparkle {
  id: number;
  left: number;
  top: number;
  delay: number;
}

export default function LovePage() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [noButtonPct, setNoButtonPct] = useState({ x: 70, y: 45 });
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [mounted, setMounted] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const buttonsArenaRef = useRef<HTMLDivElement>(null);
  const heartCounter = useRef(0);

  useEffect(() => {
    setMounted(true);
    const generatedSparkles = [...Array(10)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: i * 0.35,
    }));
    setSparkles(generatedSparkles);
  }, []);

  const moveNoButtonInsideArena = useCallback(() => {
    const arena = buttonsArenaRef.current;
    const btn = noButtonRef.current;
    if (!arena || !btn) return;

    const w = arena.clientWidth;
    const h = arena.clientHeight;
    if (w < 1 || h < 1) return;

    const bw = btn.offsetWidth;
    const bh = btn.offsetHeight;
    const pad = 10;
    const halfX = (bw / w) * 50;
    const halfY = (bh / h) * 50;
    const minX = pad + halfX;
    const maxX = 100 - pad - halfX;
    const minY = pad + halfY;
    const maxY = 100 - pad - halfY;

    if (maxX <= minX || maxY <= minY) return;

    setNoButtonPct({
      x: minX + Math.random() * (maxX - minX),
      y: minY + Math.random() * (maxY - minY),
    });
  }, []);

  const handleYesClick = () => {
    setShowSuccess(true);
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        const newHeart = {
          id: heartCounter.current++,
          left: Math.random() * 100,
          duration: 2.5 + Math.random() * 1.5,
        };
        setHearts((prev) => [...prev, newHeart]);
      }, i * 30);
    }
  };

  const messages = [
    'Shiviii — I like us. Plain and simple 💕',
    'Bandariya, you make regular days easier to show up for 🐵',
    'Chunnu Munnu, you are easy to want next to on a boring day 💖',
    'Even your chaos is kind of mine now, and that is fine by me 😍',
    "I'm sticking around — no big speech, I mean it 🌹",
    'That is all. For now. 💝',
  ];

  return (
    <div className="relative min-h-svh w-full max-w-[100vw] overflow-x-hidden bg-background">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-50 to-violet-50" />
        <div className="absolute -top-40 -right-40 size-72 sm:size-80 bg-gradient-to-br from-pink-300/40 to-rose-200/40 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-blob" />
        <div className="absolute -bottom-40 -left-40 size-72 sm:size-80 bg-gradient-to-br from-violet-300/35 to-pink-200/40 rounded-full mix-blend-multiply blur-3xl opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute top-1/3 left-1/3 size-64 sm:size-80 bg-gradient-to-br from-rose-200/30 to-amber-100/25 rounded-full mix-blend-multiply blur-3xl opacity-25 animate-blob animation-delay-4000" />

        <div className="absolute inset-0 pointer-events-none">
          {mounted &&
            sparkles.map((sparkle) => (
              <div
                key={`sparkle-${sparkle.id}`}
                className="absolute text-2xl sm:text-3xl opacity-35 animate-float"
                style={{
                  left: `${sparkle.left}%`,
                  top: `${sparkle.top}%`,
                  animationDelay: `${sparkle.delay}s`,
                  filter: 'drop-shadow(0 0 12px rgba(236, 72, 153, 0.35))',
                }}
              >
                ✨
              </div>
            ))}
        </div>

        <div className="absolute inset-0 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={`bg-heart-${i}`}
              className="absolute text-pink-300/90 animate-float text-4xl sm:text-5xl"
              style={{
                left: `${12 + i * 17}%`,
                top: `${12 + i * 15}%`,
                animationDelay: `${i * 0.55}s`,
                opacity: 0.22,
              }}
            >
              ❤️
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute text-rose-500 animate-falling-heart text-3xl sm:text-4xl"
            style={{
              left: `${heart.left}%`,
              top: '-50px',
              animationDuration: `${heart.duration}s`,
              filter: 'drop-shadow(0 0 8px rgba(244, 63, 94, 0.55))',
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-svh px-4 sm:px-6 py-6 sm:py-10 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))]">
        {!showSuccess ? (
          <div className="text-center w-full max-w-2xl mx-auto">
            <div className="mb-5 sm:mb-8 flex justify-center gap-2 sm:gap-3">
              <span className="text-3xl sm:text-4xl animate-bounce" style={{ animationDelay: '0s' }}>
                💝
              </span>
              <span className="text-3xl sm:text-4xl animate-bounce" style={{ animationDelay: '0.2s' }}>
                💕
              </span>
              <span className="text-3xl sm:text-4xl animate-bounce" style={{ animationDelay: '0.4s' }}>
                💖
              </span>
            </div>

            <div className="mb-6 sm:mb-10">
              <p className="font-love-serif text-xs sm:text-sm uppercase tracking-[0.25em] text-rose-400/90 font-medium mb-3">
                For Shiviii
              </p>
              <h1 className="font-love-serif text-3xl sm:text-5xl md:text-6xl font-semibold bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 bg-clip-text text-transparent mb-3 sm:mb-5 animate-shimmer leading-[1.15] px-1">
                Hey 👋
              </h1>
              <p className="text-base sm:text-xl md:text-2xl text-rose-800/85 font-medium mt-2 animate-pulse-gentle max-w-xl mx-auto leading-relaxed">
                I made this because some things are easier to type than say out loud.
              </p>
            </div>

            <div className="mb-6 sm:mb-10 relative group w-full max-w-lg sm:max-w-2xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/50 via-rose-300/50 to-pink-400/50 rounded-2xl sm:rounded-3xl blur-xl opacity-30 group-hover:opacity-40 transition-opacity duration-300" />
              <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-5 sm:p-9 md:p-11 shadow-xl shadow-pink-200/40 border border-pink-200/60">
                <div className="space-y-3 sm:space-y-4 text-left sm:text-center">
                  {messages.map((message, index) => (
                    <p
                      key={index}
                      className="text-[15px] sm:text-xl md:text-2xl text-rose-900/90 font-semibold animate-float leading-snug sm:leading-relaxed break-words"
                      style={{
                        animationDelay: `${index * 0.12}s`,
                        textShadow: '0 1px 2px rgba(236, 72, 153, 0.08)',
                      }}
                    >
                      {message}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-6 sm:mb-10 relative h-28 sm:h-40 md:h-52 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-300/50 to-rose-300/50 rounded-3xl blur-2xl opacity-50 animate-pulse-gentle scale-150" />
                <div className="relative text-6xl sm:text-8xl md:text-9xl animate-heartbeat filter drop-shadow-lg">
                  💕
                </div>
              </div>
            </div>

            <div className="mb-6 sm:mb-8">
              <h2 className="font-love-serif text-2xl sm:text-4xl md:text-5xl font-semibold text-rose-900 mb-2 sm:mb-3 animate-heartbeat leading-tight px-1">
                Do you love me?
              </h2>
              <p className="text-sm sm:text-lg text-rose-700/90 font-medium leading-relaxed">
                Take your time. No quiz show energy — I just wanted to ask. 😊
              </p>
            </div>

            <div className="w-full max-w-md sm:max-w-lg mx-auto mb-4">
              <button
                type="button"
                onClick={handleYesClick}
                className="sm:hidden relative flex mx-auto mb-4 justify-center group min-w-[8.5rem] px-8 py-3.5 text-base font-bold rounded-full shadow-lg shadow-pink-400/35 border-2 border-white/40 overflow-hidden touch-manipulation active:scale-[0.98] transition-transform"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" />
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center justify-center gap-2 text-white z-10">
                  Yes! 💗
                </span>
              </button>

              <p className="sm:hidden text-center text-xs text-rose-600/80 mb-2">
                The grey one is doing a bit. 👀
              </p>

              <div
                ref={buttonsArenaRef}
                className="relative w-full min-h-[8rem] sm:min-h-[10.5rem]"
              >
                <button
                  type="button"
                  onClick={handleYesClick}
                  className="hidden sm:flex absolute left-[26%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 group min-w-[10rem] px-12 py-5 text-2xl font-bold rounded-full shadow-lg shadow-pink-400/35 border-2 border-white/40 overflow-hidden touch-manipulation active:scale-[0.98] transition-transform items-center justify-center"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" />
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative flex items-center justify-center gap-2 text-white z-10">
                    Yes! 💗
                  </span>
                </button>

                <button
                  type="button"
                  ref={noButtonRef}
                  onMouseEnter={moveNoButtonInsideArena}
                  onTouchStart={() => moveNoButtonInsideArena()}
                  className="absolute z-10 min-w-[8rem] sm:min-w-[9rem] px-6 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-stone-400 to-stone-500 text-white text-sm sm:text-xl font-bold rounded-full shadow-lg border-2 border-stone-300/80 touch-manipulation transition-all duration-200 ease-out active:scale-95 -translate-x-1/2 -translate-y-1/2 select-none"
                  style={{
                    left: `${noButtonPct.x}%`,
                    top: `${noButtonPct.y}%`,
                  }}
                >
                  Nice try 😅
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-rose-600/70 max-w-sm mx-auto leading-relaxed">
              (If it keeps moving, that is on me — I wrote the code.)
            </p>
          </div>
        ) : (
          <div className="text-center w-full max-w-md sm:max-w-2xl mx-auto animate-fade-in px-1">
            <div className="mb-5 sm:mb-8 flex justify-center gap-2 sm:gap-4 flex-wrap">
              <span className="text-4xl sm:text-5xl md:text-6xl animate-bounce">🎉</span>
              <span className="text-4xl sm:text-5xl md:text-6xl animate-bounce" style={{ animationDelay: '0.1s' }}>
                💕
              </span>
              <span className="text-4xl sm:text-5xl md:text-6xl animate-bounce" style={{ animationDelay: '0.2s' }}>
                🎉
              </span>
              <span className="text-4xl sm:text-5xl md:text-6xl animate-bounce" style={{ animationDelay: '0.3s' }}>
                💖
              </span>
            </div>

            <h1 className="font-love-serif text-3xl sm:text-5xl md:text-6xl font-semibold bg-gradient-to-r from-rose-600 via-pink-600 to-red-500 bg-clip-text text-transparent mb-5 sm:mb-8 animate-shimmer leading-[1.15]">
              Okay. Good. 💋
            </h1>

            <div className="relative group mb-6 sm:mb-10 w-full">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/45 via-rose-300/45 to-pink-400/45 rounded-2xl sm:rounded-3xl blur-xl opacity-35 group-hover:opacity-50 transition-opacity duration-300" />
              <div className="relative bg-white/92 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xl shadow-pink-200/35 border border-pink-200/60">
                <p className="text-xl sm:text-3xl md:text-4xl text-rose-900 font-bold mb-4 sm:mb-5 leading-relaxed">
                  That actually means a lot. 🌹
                </p>
                <p className="text-base sm:text-xl text-rose-800/90 font-medium mb-3 sm:mb-4 leading-relaxed">
                  Glad we are on the same page. No manifesto — just relieved.
                </p>
                <p className="text-sm sm:text-lg text-rose-800/85 leading-relaxed">
                  Tell me in person whenever you want. If not, I will picture you grinning at this screen anyway. 💫
                </p>
              </div>
            </div>

            <div className="mb-6 sm:mb-10 relative h-28 sm:h-44 md:h-52 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-300/45 to-rose-300/45 rounded-3xl blur-3xl opacity-45 animate-pulse-gentle scale-125" />
              <div className="relative text-6xl sm:text-8xl md:text-9xl animate-heartbeat filter drop-shadow-xl">
                💗
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="group relative px-7 sm:px-12 py-3.5 sm:py-5 text-sm sm:text-xl font-bold rounded-full shadow-lg shadow-pink-400/30 border-2 border-white/40 overflow-hidden min-w-44 touch-manipulation active:scale-[0.98] transition-transform"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" />
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative text-white z-10">Run it back 💕</span>
            </button>
          </div>
        )}

        <div className="pointer-events-none fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/50 via-transparent to-transparent" />
      </main>
    </div>
  );
}
