import { motion } from "motion/react";
interface TapeReelProps {
  isPlaying: boolean;
  direction?: "left" | "right";
  speed?: number;
}
export function TapeReel({
  isPlaying,
  direction = "left",
  speed = 2,
}: TapeReelProps) {
  return (
    <div className="relative w-32 h-32 or-w-40 or-h-40 flex items-center justify-center">
      {/* Tape shadow/depth */}
      <div className="absolute inset-0 rounded-full bg-black/20 blur-md transform translate-y-2" />

      {/* The Reel */}
      <motion.div
        className="w-full h-full relative z-10"
        animate={{
          rotate: isPlaying ? 360 : 0,
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl">
          {/* Outer Rim */}
          <circle
            cx="50"
            cy="50"
            r="48"
            fill="#e5e5e5"
            stroke="#888"
            strokeWidth="1"
          />

          <circle
            cx="50"
            cy="50"
            r="45"
            fill="transparent"
            stroke="#444"
            strokeWidth="1"
          />

          {/* Tape Pack (Dark Brown) */}
          <circle
            cx="50"
            cy="50"
            r={direction === "left" ? 40 : 25}
            fill="#3a2a20"
            className="transition-all duration-[60s]"
          />

          {/* Metal Spokes */}
          <g fill="#d4d4d4">
            {[0, 120, 240].map((angle) => (
              <path
                key={angle}
                d="M45,50 L50,10 L55,50 Z"
                transform={`rotate(${angle} 50 50)`}
              />
            ))}
          </g>

          {/* Center Hub */}
          <circle
            cx="50"
            cy="50"
            r="8"
            fill="#888"
            stroke="#555"
            strokeWidth="2"
          />

          <circle cx="50" cy="50" r="3" fill="#222" />

          {/* Screw details */}
          {[0, 120, 240].map((angle) => (
            <circle
              key={angle}
              cx="50"
              cy="25"
              r="1.5"
              fill="#555"
              transform={`rotate(${angle} 50 50)`}
            />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
