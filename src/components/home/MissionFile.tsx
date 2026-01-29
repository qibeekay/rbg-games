import React from "react";
import { motion } from "motion/react";
import type { MissionFileProps } from "../../types";

const MissionFile = ({
  fileId,
  classification,
  name,
  title,
  subtitle,
  briefing,
  stampText,
  stampRotation,
  delay,
  onClick,
}: MissionFileProps) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 100,
        rotateX: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotateX: 0,
      }}
      transition={{
        // delay,
        duration: 0.8,
        ease: "easeOut",
      }}
      whileHover={{
        y: -8,
        scale: 1.01,
        rotateX: 2,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
      }}
      onClick={onClick}
      className="group relative bg-[#fffdf5] p-8 md:p-10 shadow-xl cursor-pointer transform-gpu transition-all duration-300 border border-[#e5e0d0]"
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {/* Paper Texture Overlay for the card specifically */}
      <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />

      {/* Top Secret Header */}
      <div className="flex justify-between items-start mb-8 border-b-2 border-[#2d2d2d] pb-4">
        <div className="flex flex-col">
          <span className="font-courier text-xs font-bold text-red-700 tracking-widest uppercase mb-1">
            [TOP SECRET - EYES ONLY]
          </span>
          <span className="font-courier text-[10px] text-gray-500 tracking-wider">
            FILE: {fileId}
          </span>
        </div>
        <div className="font-courier text-[10px] text-gray-400 tracking-widest text-right">
          COPY 1 OF 1<br />
          ORIGINAL
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <div className="mb-6">
          <h3 className="font-courier text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-2">
            MISSION CODENAME
          </h3>

          <h2 className="font-playfair text-3xl md:text-4xl font-black text-[#1a1a1a] leading-tight mb-2">
            {title}
          </h2>
          <p className="font-playfair italic text-lg text-gray-600 border-l-2 border-red-700 pl-4 py-1">
            <span className="font-bold">{name}: </span>
            {subtitle}
          </p>
        </div>

        <div className="mb-8 font-courier text-sm leading-relaxed text-[#2d2d2d] bg-[#f0eee5] p-4 border border-[#e0dcd0] relative">
          <div className="absolute top-0 left-0 bg-[#2d2d2d] text-white text-[9px] px-1 py-0.5 uppercase tracking-wider transform -translate-y-1/2 translate-x-2">
            Briefing Summary
          </div>
          {briefing}
        </div>

        {/* Footer Info */}
        <div className="flex justify-between items-end mt-auto pt-4 border-t border-dashed border-gray-300">
          <div className="text-[10px] font-courier text-gray-500">
            CLEARANCE: <span className="text-red-700 font-bold">LEVEL 5</span>
            <br />
            AUTH: COMMANDER GRAFF
          </div>
          <p className="text-[10px] font-courier text-gray-500">
            {classification}
          </p>

          <div className="text-[10px] font-courier text-gray-400">
            {new Date().getFullYear()}
          </div>
        </div>
      </div>

      {/* Animated Stamp */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 2,
          rotate: 0,
        }}
        animate={{
          opacity: 0.8,
          scale: 1,
          rotate: stampRotation,
        }}
        transition={{
          delay: delay + 0.5,
          duration: 0.3,
          type: "spring",
          bounce: 0.5,
        }}
        className="absolute top-1/2 left-1/2 transform -translate-y-1/2 z-20 pointer-events-none"
      >
        <div className="border-4 border-red-700/80 text-red-700/80 px-4 py-2 font-courier font-bold text-2xl md:text-4xl tracking-[0.2em] uppercase whitespace-nowrap mix-blend-multiply mask-image-noise">
          {stampText}
        </div>
      </motion.div>

      {/* Hover Spotlight Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_0%,transparent_100%)] opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none mix-blend-overlay" />
    </motion.div>
  );
};

export default MissionFile;
