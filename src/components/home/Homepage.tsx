import { useEffect, useState } from "react";
import type { Phase } from "../../types";
import TapeRecorder from "./TapeRecorder";
import { motion } from "motion/react";
import { ExplosionTransition } from "./ExplosionTransition";
import { div } from "motion/react-client";
import MissionSelection from "./MissionSelection";

const Homepage = () => {
  const [phase, setPhase] = useState<Phase>("intro");

  //   auto-start typing after mounting
  useEffect(() => {
    const timer = setTimeout(() => setPhase("typing"), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleTypingComplete = () => {
    setPhase("waiting");
  };

  const handleAccept = () => {
    setPhase("countdown");
  };

  const handleExplosionComplete = () => {
    setPhase("missions");
  };

  return (
    <div className="min-h-screen w-full bg-[#1a1a1a] text-gray-100 overflow-hidden relative font-sans">
      {/* Global Films Effects */}
      <div className="fixed inset-0 pointer-events-none z-40">
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />

        <div className="absolute inset-0 bg-amber-900/10 mix-blend-overlay" />

        {/* Film Grain */}
        <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              backgroundRepeat: "repeat",
              backgroundSize: "200px 200px",
            }}
          />
        </div>
      </div>

      {/* Shake Wrapper for Countdown */}
      <motion.div
        className="w-full min-h-screen flex flex-col items-center justify-center"
        animate={
          phase === "countdown"
            ? {
                x: [0, -2, 2, -3, 3, -2, 2, 0],
                y: [0, -2, 2, -3, 3, -2, 2, 0],
              }
            : {}
        }
        transition={
          phase === "countdown"
            ? {
                repeat: Infinity,
                duration: 0.15,
              }
            : {}
        }
      >
        {phase !== "missions" && (
          <div className="w-full max-w-5xl mx-auto relative z-10">
            <TapeRecorder
              phase={phase}
              onAccept={handleAccept}
              onComplete={handleTypingComplete}
            />
          </div>
        )}

        {phase === "missions" && (
          <motion.div
            key="missions"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            className="w-full"
          >
            <MissionSelection />
          </motion.div>
        )}
      </motion.div>

      {/* Overlay Effects */}
      {(phase === "countdown" || phase === "explosion") && (
        <ExplosionTransition
          phase={phase}
          onExplosionComplete={handleExplosionComplete}
        />
      )}
    </div>
  );
};

export default Homepage;
