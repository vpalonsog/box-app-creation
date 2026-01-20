"use client"

import { motion } from "framer-motion"

export function AnimatedBox() {
  const containerVariants = {
    initial: {
      opacity: 0,
      y: -60,
      scale: 0.85
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }
    }
  }

  // Realistic Box Colors
  const colors = {
    front: "#A67C52",
    sideLeft: "#8B6543",
    sideRight: "#C29B70",
    interior: "#5D4037",
    flap: "#D7CCC8",
    tape: "#FFD54F"
  }

  // Animation timing constants
  const flapDelayBase = 1.0;
  const flapDuration = 0.4;

  return (
    <motion.div
      className="relative w-44 h-44 flex items-center justify-center mb-6"
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      <svg
        viewBox="-10 -10 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-2xl overflow-visible"
      >
        {/* Ground Shadow */}
        <motion.ellipse
          cx="50" cy="95" rx="40" ry="10"
          fill="black" fillOpacity="0.1"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        />

        {/* Box Interior (Visible when flaps are open) */}
        <path d="M10 35 L50 15 L90 35 L50 55 Z" fill={colors.interior} />

        {/* Main Box Structure (Front/Sides) */}
        <path d="M10 35 L50 55 L90 35 L90 75 L50 95 L10 75 Z" fill={colors.front} stroke="#3E2723" strokeWidth="1" />
        <path d="M10 35 L10 75 L50 95 L50 55 Z" fill={colors.sideLeft} stroke="#3E2723" strokeWidth="1" />
        <path d="M90 35 L90 75 L50 95 L50 55 Z" fill={colors.sideRight} stroke="#3E2723" strokeWidth="1" />

        {/* Four Flaps Closing Sequence */}

        {/* 1. Back-Left Flap */}
        <motion.path
          d="M10 35 L50 15 L30 -5 L-10 15 Z" // Open
          fill={colors.flap}
          stroke="#3E2723"
          strokeWidth="1"
          animate={{ d: "M10 35 L50 15 L50 35 L10 35 Z" }} // Closed (half-diamond)
          transition={{ delay: flapDelayBase, duration: flapDuration, ease: "easeIn" }}
        />

        {/* 2. Back-Right Flap */}
        <motion.path
          d="M50 15 L90 35 L110 15 L70 -5 Z" // Open
          fill={colors.flap}
          stroke="#3E2723"
          strokeWidth="1"
          animate={{ d: "M50 15 L90 35 L50 35 L50 15 Z" }} // Closed
          transition={{ delay: flapDelayBase + 0.15, duration: flapDuration, ease: "easeIn" }}
        />

        {/* 3. Front-Right Flap */}
        <motion.path
          d="M90 35 L50 55 L70 75 L110 55 Z" // Open
          fill={colors.flap}
          stroke="#3E2723"
          strokeWidth="1"
          animate={{ d: "M90 35 L50 55 L50 35 L90 35 Z" }} // Closed
          transition={{ delay: flapDelayBase + 0.3, duration: flapDuration, ease: "easeIn" }}
        />

        {/* 4. Front-Left Flap (The last one to close) */}
        <motion.path
          d="M50 55 L10 35 L-10 55 L30 75 Z" // Open
          fill={colors.flap}
          stroke="#3E2723"
          strokeWidth="1"
          animate={{ d: "M50 55 L10 35 L50 35 L50 55 Z" }} // Closed
          transition={{ delay: flapDelayBase + 0.45, duration: flapDuration, ease: "easeIn" }}
        />

        {/* Tape seal covering the center meeting point */}
        <motion.path
          d="M30 35 L70 35"
          stroke={colors.tape}
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: flapDelayBase + 0.9, duration: 0.5, ease: "easeInOut" }}
        />

        {/* Vertical tape segments for realism */}
        <motion.path
          d="M30 35 L30 45"
          stroke={colors.tape}
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: flapDelayBase + 1.2, duration: 0.3 }}
        />
        <motion.path
          d="M70 35 L70 45"
          stroke={colors.tape}
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: flapDelayBase + 1.2, duration: 0.3 }}
        />

        {/* Subtle shine on closing */}
        <motion.circle
          cx="50" cy="35" r="2"
          fill="white"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 8, 0], opacity: [0, 0.4, 0] }}
          transition={{ delay: flapDelayBase + 0.6, duration: 0.5 }}
        />
      </svg>
    </motion.div>
  )
}
