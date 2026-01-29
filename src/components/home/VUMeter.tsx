import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
interface VUMeterProps {
  isActive: boolean;
}
export function VUMeter({ isActive }: VUMeterProps) {
  const [needleRotation, setNeedleRotation] = useState(-45);
  useEffect(() => {
    if (!isActive) {
      setNeedleRotation(-45);
      return;
    }
    const interval = setInterval(() => {
      // Random bounce between -20 and 45 degrees when active
      const bounce = Math.random() * 65 - 20;
      setNeedleRotation(bounce);
    }, 100);
    return () => clearInterval(interval);
  }, [isActive]);
  return (
    <div className="relative w-32 h-20 bg-[#f0e6d2] rounded-t-lg border-4 border-gray-700 shadow-inner overflow-hidden">
      {/* Meter Background */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] opacity-50" />

      {/* Scale */}
      <svg viewBox="0 0 100 60" className="absolute inset-0 w-full h-full p-2">
        {/* Ticks */}
        <path
          d="M10,50 A40,40 0 0,1 90,50"
          fill="none"
          stroke="#333"
          strokeWidth="1"
        />

        {/* Red Zone */}
        <path
          d="M70,25 A40,40 0 0,1 90,50"
          fill="none"
          stroke="#c0392b"
          strokeWidth="3"
          opacity="0.5"
        />

        {/* Tick Marks */}
        {[...Array(11)].map((_, i) => {
          const angle = -45 + i * 9;
          const isRed = i > 7;
          return (
            <line
              key={i}
              x1="50"
              y1="50"
              x2="50"
              y2="15"
              stroke={isRed ? "#c0392b" : "#333"}
              strokeWidth={i % 5 === 0 ? 1.5 : 0.5}
              transform={`rotate(${angle} 50 50)`}
              strokeLinecap="round"
            />
          );
        })}

        {/* Labels */}
        <text x="20" y="45" fontSize="6" fill="#333" fontFamily="monospace">
          -20
        </text>
        <text x="50" y="20" fontSize="6" fill="#333" fontFamily="monospace">
          0
        </text>
        <text x="80" y="45" fontSize="6" fill="#c0392b" fontFamily="monospace">
          +3
        </text>
      </svg>

      {/* Glass Reflection */}
      <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/30 to-transparent pointer-events-none" />

      {/* Needle */}
      <motion.div
        className="absolute bottom-2 left-1/2 w-0.5 h-16 bg-red-600 origin-bottom"
        style={{
          x: "-50%",
        }}
        animate={{
          rotate: needleRotation,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 10,
        }}
      />

      {/* Pivot Point */}
      <div className="absolute bottom-1 left-1/2 w-3 h-3 bg-gray-800 rounded-full transform -translate-x-1/2 translate-y-1/2 shadow-sm z-10" />
    </div>
  );
}
