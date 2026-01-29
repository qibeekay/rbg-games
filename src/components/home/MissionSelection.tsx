import { motion } from "motion/react";
import MissionFile from "./MissionFile";
import Redacted from "./Redacted";
import { useNavigate } from "react-router-dom";
import { useTitle } from "../../utils/useTitle";
const MissionSelection = () => {
  useTitle("Choose Mission - Home");

  const navigate = useNavigate();

  const onSelectEnder = () => {
    navigate("/ender-game");
  };

  const onSelectEdge = () => {
    navigate("/edge-of-tommorow");
  };

  return (
    <div className="min-h-screen bg-[#f5f1e8] text-[#2d2d2d] relative overflow-hidden font-sans selection:bg-red-900 selection:text-white w-full">
      {/* Paper Texture & Vignette */}
      <div className="absolute inset-0 paper-texture opacity-60 pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none z-0" />

      {/* Cinematic Letterbox Bars */}
      <motion.div
        initial={{
          height: 0,
        }}
        animate={{
          height: "5vh",
        }}
        transition={{
          duration: 0.8,
          ease: "circOut",
        }}
        className="absolute top-0 left-0 right-0 bg-black z-50 shadow-2xl"
      />

      <motion.div
        initial={{
          height: 0,
        }}
        animate={{
          height: "5vh",
        }}
        transition={{
          duration: 0.8,
          ease: "circOut",
        }}
        className="absolute bottom-0 left-0 right-0 bg-black z-50 shadow-2xl flex items-center justify-center"
      >
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1.5,
            duration: 1,
          }}
          className="text-white/30 font-courier text-xs tracking-[0.3em] uppercase"
        >
          Clearance Level 5 // Eyes Only
        </motion.div>
      </motion.div>

      {/* main content container */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center  px-4 md:px-8">
        {/* Header Title */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.5,
            duration: 0.8,
          }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-block border-b-2 border-[#2d2d2d] pb-2 mb-2">
            <h1 className="font-courier text-sm md:text-base tracking-[0.2em] font-bold uppercase text-[#2d2d2d]/70">
              Classified Mission Briefing
            </h1>
          </div>
          <div className="font-courier text-xs text-[#2d2d2d]/50 tracking-widest">
            DATE: {new Date().toLocaleDateString().toUpperCase()} // LOC:
            UNKNOWN // LOC: UNKNOWN
          </div>
        </motion.div>

        {/* message file */}
        <div className="grid relative grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-6xl w-full perspective-[1000px]">
          {/* Ender's Game Dossier */}
          <MissionFile
            fileId="IF-2135-FORMIC"
            classification="TOP SECRET - COSMIC"
            name="Ender's Game"
            title="OPERATION FINAL STRIKE"
            subtitle="Battle School Command Simulation"
            briefing={
              <>
                Strategic command of International Fleet against Formic threat.
                Navigate moral complexities of interstellar warfare.{" "}
                <Redacted>
                  Authorization required for final simulation sequence.
                </Redacted>{" "}
                Cadet must demonstrate exceptional tactical adaptability.
              </>
            }
            stampText="CLASSIFIED"
            stampRotation={-12}
            delay={0.8}
            onClick={onSelectEnder}
          />

          {/* Edge of Tomorrow Dossier */}
          <MissionFile
            fileId="UDF-2048-MIMIC"
            classification="TOP SECRET - COSMIC"
            name="Edge of Tomorrow"
            title="OPERATION DOWNFALL"
            subtitle="Temporal Combat Simulation"
            briefing={
              <>
                Experimental time-loop combat protocol. Soldier{" "}
                <Redacted>William Cage</Redacted> demonstrates tactical mastery
                through iterative battlefield experience. High casualty
                simulation. <Redacted>Omega protocol active.</Redacted>
              </>
            }
            stampText="TOP SECRET"
            stampRotation={8}
            delay={1.0}
            onClick={onSelectEdge}
          />
        </div>
      </div>
    </div>
  );
};

export default MissionSelection;
