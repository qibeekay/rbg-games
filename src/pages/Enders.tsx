import React from "react";
import { motion } from "motion/react";
import TerminalScreenLayout from "../layout/TerminalScreenLayout";
import EndersGame from "../components/missions/enders-game/EndersGame";
import { useTitle } from "../utils/useTitle";

const Enders = () => {
  useTitle("Ender's Game Mission - RBG");

  return (
    <motion.div
      className=""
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
    >
      <TerminalScreenLayout>
        <EndersGame />
      </TerminalScreenLayout>
    </motion.div>
  );
};

export default Enders;
