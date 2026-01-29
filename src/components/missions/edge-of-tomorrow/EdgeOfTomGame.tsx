import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import {
  EDGE_STORY_DATA,
  type EdgeChoice,
  type EdgeStoryNodeId,
} from "../../../utils/edgeConstant";
import {
  Activity,
  AlertTriangle,
  Crosshair,
  LogOut,
  RefreshCw,
  Shield,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const EdgeOfTomGame = () => {
  const [currentNodeId, setCurrentNodeId] = useState<EdgeStoryNodeId>("start");
  const [loopCount, setLoopCount] = useState(1);
  const [isGlitching, setIsGlitching] = useState(false);
  const currentNode = EDGE_STORY_DATA[currentNodeId];

  const navigate = useNavigate();

  const onExit = () => {
    navigate(-1);
  };

  const handleChoice = (choice: EdgeChoice) => {
    setCurrentNodeId(choice.nextNodeId);
  };

  const handleReset = () => {
    setIsGlitching(true);
    setTimeout(() => {
      setLoopCount((prev) => prev + 1);
      setCurrentNodeId("start");
      setIsGlitching(false);
    }, 800);
  };

  // Effect for glitching on death/reset
  useEffect(() => {
    if (currentNode.bgEffect === "glitch" || currentNode.isDeath) {
      // Optional: trigger sound or visual shake here
    }
  }, [currentNode]);
  return (
    <div
      className={`flex flex-col h-full max-w-4xl mx-auto ${isGlitching ? "glitch-active" : ""}`}
    >
      {/* Header Info */}
      <div className="flex justify-between items-center mb-8 border-b border-sky-500/30 pb-4">
        <div className="flex items-center gap-4">
          <div className="bg-sky-500/20 p-2 rounded-sm border border-sky-500/50">
            <Activity className="w-5 h-5 text-sky-400" />
          </div>
          <div>
            <h2 className="text-sm text-slate-400 uppercase tracking-wider">
              Operation Downfall
            </h2>
            <div className="text-xl font-bold text-white tactical-font">
              {currentNode.title}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-400 uppercase">Loop Iteration</div>
          <div className="text-2xl font-bold text-sky-400 tactical-mono">
            #{loopCount.toString().padStart(3, "0")}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentNodeId}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.3,
            }}
            className="space-y-8"
          >
            <p className="text-lg md:text-xl leading-relaxed text-slate-200 whitespace-pre-wrap">
              {currentNode.text}
            </p>

            {/* Choices */}
            {!currentNode.isEnd && (
              <div className="grid gap-4 mt-8">
                {currentNode.choices?.map((choice) => (
                  <button
                    key={choice.id}
                    onClick={() => handleChoice(choice)}
                    className="tactical-btn group flex items-center justify-between p-4 text-left w-full cursor-pointer"
                  >
                    <span className="font-bold tracking-wide">
                      {choice.text}
                    </span>
                    {choice.type === "combat" && (
                      <Crosshair className="w-5 h-5 opacity-50 group-hover:opacity-100" />
                    )}
                    {choice.type === "tactic" && (
                      <Activity className="w-5 h-5 opacity-50 group-hover:opacity-100" />
                    )}
                    {choice.type === "risk" && (
                      <AlertTriangle className="w-5 h-5 opacity-50 group-hover:opacity-100" />
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* End States */}
            {currentNode.isEnd && (
              <div className="mt-8 space-y-4">
                {currentNode.isDeath ? (
                  <div className="p-4 border border-red-500/50 bg-red-500/10 text-red-400 flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6" />
                    <span className="font-bold uppercase tracking-widest">
                      Vital Signs Critical. Simulation Terminated.
                    </span>
                  </div>
                ) : (
                  <div className="p-4 border border-sky-500/50 bg-sky-500/10 text-sky-400 flex items-center gap-3">
                    <Shield className="w-6 h-6" />
                    <span className="font-bold uppercase tracking-widest">
                      Loop Reset Sequence Ready.
                    </span>
                  </div>
                )}

                <button
                  onClick={handleReset}
                  className="tactical-btn w-full p-4 flex items-center justify-center gap-2 font-bold text-lg cursor-pointer"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>RESET LOOP</span>
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Controls */}
      <div className="mt-auto pt-8 border-t border-sky-500/30 flex justify-between items-center">
        <div className="text-xs text-slate-500 tactical-mono">
          EXO-SUIT BATTERY: 84% | AMMO: 1200 | STIMS: 2
        </div>
        <button
          onClick={onExit}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm uppercase tracking-wider cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Abort Mission
        </button>
      </div>
    </div>
  );
};

export default EdgeOfTomGame;
