import { motion } from "motion/react";
interface TacticalScreenProps {
  children: React.ReactNode;
}
export default function TacticalScreenLayout({
  children,
}: TacticalScreenProps) {
  return (
    <div className="hud-container w-full h-screen relative flex items-center justify-center p-4 md:p-8 font-tactical">
      {/* Background Grid */}
      <div className="hud-grid" />

      {/* Scanning Line Effect */}
      <div className="hud-scanline" />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.5,
        }}
        className="relative w-full max-w-6xl h-full max-h-[90vh] flex flex-col z-10"
      >
        {/* top var */}
        <div className="flex justify-between items-centermb-4 px-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></div>
            <span className="text-sky-400 text-xs tracking-[0.2em] font-bold">
              UDF TACTICAL LINK // CONNECTED
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-sky-400/60 font-tactical-mono">
            <span>SYS.VER.8.2</span>
            <span>ENC: AES-256</span>
            <span>PING: 12ms</span>
          </div>
        </div>

        <div className="relative flex-1 border border-sky-500/20 bg-slate-900/50 backdrop-blur-sm rounded-sm overflow-hidden">
          {/* decorative corners */}

          <div className="corner-bracket corner-tl" />
          <div className="corner-bracket corner-tr" />
          <div className="corner-bracket corner-bl" />
          <div className="corner-bracket corner-br" />

          <div className="absolute inset-0 p-6 md:p-10 overflow-y-auto scrollbar-hide">
            {children}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex justify-between items-end mt-2 px-2 h-8">
          <div className="text-[10px] text-slate-500 max-w-xs leading-tight">
            WARNING: COMBAT SIMULATION IN PROGRESS. REAL-TIME DECISIONS
            REQUIRED.
          </div>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`w-8 h-1 ${i < 3 ? "bg-sky-500/40" : "bg-slate-700/40"}`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
