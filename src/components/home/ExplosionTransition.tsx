import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
interface ExplosionTransitionProps {
  phase: "countdown" | "explosion";
  onExplosionComplete: () => void;
}
export function ExplosionTransition({
  phase,
  onExplosionComplete,
}: ExplosionTransitionProps) {
  const [count, setCount] = useState(5);
  useEffect(() => {
    if (phase === "countdown") {
      const timer = setInterval(() => {
        setCount((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [phase]);
  // Trigger explosion when countdown reaches 0
  useEffect(() => {
    if (count === 0 && phase === "countdown") {
      setTimeout(onExplosionComplete, 2000); // Wait for explosion animation
    }
  }, [count, phase, onExplosionComplete]);
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
      {/* Red Alert Flashing */}
      {phase === "countdown" && count <= 3 && (
        <motion.div
          animate={{
            opacity: [0, 0.3, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 0.5,
          }}
          className="absolute inset-0 bg-red-600"
        />
      )}

      {/* Countdown Numbers */}
      <AnimatePresence mode="wait">
        {count > 0 && (
          <motion.div
            key={count}
            initial={{
              opacity: 0,
              scale: 2,
              rotate: -10,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.5,
              rotate: 10,
            }}
            transition={{
              duration: 0.4,
              ease: "easeOut",
            }}
            className="relative z-10"
          >
            <div
              className="text-[20rem] font-black text-red-600 font-mono leading-none"
              style={{
                textShadow:
                  "0 0 40px rgba(220,38,38,0.8), 0 0 80px rgba(220,38,38,0.6), 0 10px 30px rgba(0,0,0,0.8)",
                WebkitTextStroke: "4px rgba(0,0,0,0.5)",
              }}
            >
              {count}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smoke Effects */}
      {phase === "countdown" && (
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: "100vh",
                x: `${50 + (Math.random() - 0.5) * 30}vw`,
                scale: 0.5,
              }}
              animate={{
                opacity: [0, 0.6, 0.4, 0],
                y: "-20vh",
                x: `${50 + (Math.random() - 0.5) * 60}vw`,
                scale: [0.5, 1.5, 2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeOut",
              }}
              className="absolute w-48 h-48 bg-gray-600 rounded-full blur-3xl"
              style={{
                mixBlendMode: "screen",
              }}
            />
          ))}
        </div>
      )}

      {/* Explosion Sequence */}
      <AnimatePresence>
        {count === 0 && (
          <>
            {/* Initial Flash */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: [0, 1, 0.8, 0],
              }}
              transition={{
                duration: 0.6,
                times: [0, 0.1, 0.3, 1],
              }}
              className="absolute inset-0 bg-orange-500 z-[100]"
            />

            {/* White Flash Peak */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: [0, 0, 1, 0],
              }}
              transition={{
                duration: 1,
                times: [0, 0.3, 0.4, 1],
              }}
              className="absolute inset-0 bg-white z-[101]"
            />

            {/* Explosion Particles/Fragments */}
            {[...Array(30)].map((_, i) => {
              const angle = (i / 30) * Math.PI * 2;
              const distance = 150 + Math.random() * 100;
              return (
                <motion.div
                  key={i}
                  initial={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    rotate: 0,
                  }}
                  animate={{
                    opacity: [1, 1, 0],
                    x: Math.cos(angle) * distance * 3,
                    y: Math.sin(angle) * distance * 3,
                    scale: [1, 0.5, 0],
                    rotate: Math.random() * 360,
                  }}
                  transition={{
                    duration: 1.5,
                    ease: "easeOut",
                  }}
                  className="absolute left-1/2 top-1/2 w-8 h-8 bg-gradient-to-br from-orange-600 to-red-600 shadow-lg"
                  style={{
                    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                  }}
                />
              );
            })}

            {/* Shockwave Ring */}
            <motion.div
              initial={{
                scale: 0,
                opacity: 1,
              }}
              animate={{
                scale: 8,
                opacity: 0,
              }}
              transition={{
                duration: 1.2,
                ease: "easeOut",
              }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-orange-500 rounded-full"
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
