import { useEffect, useState } from "react";
import type { Phase } from "../../types";
import { TapeReel } from "./TapeReel";
import { VUMeter } from "./VUMeter";
import { Play, Power, Square } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface TapeRecorderProps {
  onComplete: () => void;
  onAccept: () => void;
  phase: Phase;
}

const MESSAGE =
  "Good morning, Agent. Your mission, should you choose to accept it, is to select your next objective. This message will self-destruct in 5 seconds.";

const TapeRecorder = ({ onComplete, onAccept, phase }: TapeRecorderProps) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  //   typewriter effect
  useEffect(() => {
    if (phase === "typing") {
      setIsTyping(true);
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex <= MESSAGE.length) {
          setDisplayedText(MESSAGE.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(interval);
          setIsTyping(false);
          onComplete();
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [phase, onComplete]);
  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* recorders body */}
      <motion.div
        className="relative bg-linear-to-b from-[#2a2a2a] to-[#1a1a1a] rounded-xl shadow-2xl border-t border-white/10 overflow-hidden"
        initial={{
          y: 50,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 1,
        }}
        style={{
          boxShadow:
            "0 20px 50px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      >
        {/* Brushed Metal Texture */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0 L100 100 M10 0 L100 90 M20 0 L100 80 M30 0 L100 70 M40 0 L100 60 M50 0 L100 50 M60 0 L100 40 M70 0 L100 30 M80 0 L100 20 M90 0 L100 10' stroke='white' stroke-width='0.5' opacity='0.3'/%3E%3C/svg%3E")`,
          }}
        />

        {/* top section: reels */}
        <div className="relative flex justify-between items-center md-12 px-8">
          <TapeReel isPlaying={isTyping} direction="left" speed={3} />

          {/* center head cover */}
          <div className="flex flex-col items-center justify-center space-y-4 z-10">
            <div className="w-32 h-16 bg-[#0a0a0a] rounded-bg border border-gray-700 shadow-lg flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-b from-transparent via-white/5 to-black/50"></div>
              <span className="text-xs text-gray-500 font-mono tracking-widest uppercase relative z-10">
                Magnetic Head
              </span>
            </div>

            {/* tape path */}
            <div className="w-64 h-1 bg-linear-to-r from-transparent via-black to-transparent absolute top-1/2 -translate-y-1/2 -z-10"></div>
          </div>

          <TapeReel isPlaying={isTyping} direction="right" speed={2.8} />
        </div>

        {/* middle section: control and meter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end bg-[#1a1a1a] p-6 rounded-lg border border-gray-800 shadow-inner relative">
          {/* Corner screws */}
          {[
            "top-2 left-2",
            "top-2 right-2",
            "bottom-2 left-2",
            "bottom-2 right-2",
          ].map((pos, i) => (
            <div
              key={i}
              className={`absolute ${pos} w-2 h-2 rounded-full bg-gray-600 shadow-inner`}
            />
          ))}

          {/* speaker grille */}
          <div className="h-24 bg-[#0a0a0a] rounded border border-gray-700 relative overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle, transparent 20%, #000 20%)",
                backgroundSize: "4px 4px",
              }}
            />

            <div className="absolute inset-0 bg-linear-to-tr from-black/90 to-transparent" />
          </div>

          {/* vu meter */}
          <div className="flex justify-center">
            <VUMeter isActive={isTyping} />
          </div>

          {/* physical buttons */}
          <div className="flex justify-center space-x-4">
            <button
              className={`w-12 h-12 rounded shadow-lg flex items-center justify-center transition-all transform ${isTyping ? "bg-green-900 text-green-400 shadow-inner translate-y-1" : "bg-gray-400 text-gray-800 shadow-md"}`}
            >
              <Play size={20} fill="currentColor" />
            </button>
            <button
              className={`w-12 h-12 rounded shadow-lg flex items-center justify-center transition-all transform ${!isTyping ? "bg-red-900 text-red-400 shadow-inner translate-y-1" : "bg-gray-400 text-gray-800 shadow-md"}`}
            >
              <Square size={20} fill="currentColor" />
            </button>
          </div>
        </div>

        {/* bottom section: message output */}
        <div className="mt-8 relative min-h-35">
          <div className="absolute -top-4 left-4 bg-[#d4c5a3] text-[#3a2a20] px-3 py-1 text-xs font-bold tracking-widest shadow-md rotate-1 z-10">
            TOP SECRET // EYES ONLY
          </div>

          <div className="bg-[#fdfbf7] p-6 rounded shadow-lg border border-[#d4c5a3] font-mono text-lg leading-relaxed text-gray-800 relative overflow-hidden">
            {/* Paper texture */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")`,
              }}
            />

            <p className="relative z-10">
              <span className="font-bold text-red-800 mr-2">IMF:</span>
              {displayedText}
              {isTyping && (
                <motion.span
                  animate={{
                    opacity: [1, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.8,
                  }}
                  className="inline-block w-2 h-5 bg-black ml-1 align-middle"
                />
              )}
            </p>
          </div>
        </div>
      </motion.div>
      {/* Accept Button Overlay */}
      <AnimatePresence>
        {phase === "waiting" && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 1.1,
            }}
            className="absolute inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 rounded-xl"
          >
            <motion.button
              onClick={onAccept}
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(220,38,38,0.4)",
                  "0 0 40px rgba(220,38,38,0.8)",
                  "0 0 20px rgba(220,38,38,0.4)",
                ],
              }}
              transition={{
                boxShadow: {
                  repeat: Infinity,
                  duration: 2,
                },
              }}
              className="group relative px-10 py-5 bg-linear-to-b from-red-600 to-red-800 text-white font-bold tracking-widest text-xl rounded-lg border-2 border-red-500 overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-black/20" />
              <span className="relative z-10 flex items-center gap-3">
                <Power className="w-6 h-6" />
                ACCEPT MISSION
              </span>
              <motion.div
                className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent"
                animate={{
                  x: ["-100%", "200%"],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "linear",
                }}
              />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TapeRecorder;
