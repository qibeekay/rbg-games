import { motion } from "motion/react";
import TacticalScreenLayout from "../layout/TacticalScreenLayout";
import EdgeOfTomGame from "../components/missions/edge-of-tomorrow/EdgeOfTomGame";
import { useTitle } from "../utils/useTitle";

const Edge = () => {
  useTitle("Edge of Tomorrow Mission - RBG");

  return (
    <motion.div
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
      <TacticalScreenLayout>
        <EdgeOfTomGame />
      </TacticalScreenLayout>
    </motion.div>
  );
};

export default Edge;
