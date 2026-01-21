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
        ease: [0.22, 1, 0.36, 1] as any,
      }
    }
  }

  // Realistic Box Colors based on new palette: #FFE76A, #E0AB5B, #94784C, #6E4C41
  const colors = {
    front: "#E0AB5B", // Golden Tan
    sideLeft: "#94784C", // Muted Brown
    sideRight: "#E0AB5B",
    interior: "#6E4C41", // Dark Brown
    flap: "#F3DEA5", // Lighter variant of golden tan for contrast
    tape: "rgba(255, 231, 106, 0.45)" // Bright Yellow (#FFE76A) as transparent tape
  }

  // Animation timing constants
  const flapDelayBase = 0.8;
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

        {/* Box Interior */}
        <path d="M10 35 L50 15 L90 35 L50 55 Z" fill={colors.interior} />

        {/* Main Box Structure */}
        <path d="M10 35 L50 55 L90 35 L90 75 L50 95 L10 75 Z" fill={colors.front} stroke="#3E2723" strokeWidth="1" />
        <path d="M10 35 L10 75 L50 95 L50 55 Z" fill={colors.sideLeft} stroke="#3E2723" strokeWidth="1" />
        <path d="M90 35 L90 75 L50 95 L50 55 Z" fill={colors.sideRight} stroke="#3E2723" strokeWidth="1" />

        {/* Four Flaps Closing Sequence */}

        {/* 1. Back-Left Flap */}
        <motion.path
          d="M10 35 L50 15 L30 -5 L-10 15 Z"
          fill={colors.flap}
          stroke="#3E2723"
          strokeWidth="0.5"
          animate={{ d: "M10 35 L50 15 L50 35 L10 35 Z" }}
          transition={{ delay: flapDelayBase, duration: flapDuration, ease: "easeInOut" }}
        />

        {/* 2. Back-Right Flap */}
        <motion.path
          d="M50 15 L90 35 L110 15 L70 -5 Z"
          fill={colors.flap}
          stroke="#3E2723"
          strokeWidth="0.5"
          animate={{ d: "M50 15 L90 35 L50 35 L50 15 Z" }}
          transition={{ delay: flapDelayBase + 0.1, duration: flapDuration, ease: "easeInOut" }}
        />

        {/* 3. Front-Right Flap */}
        <motion.path
          d="M90 35 L50 55 L70 75 L110 55 Z"
          fill={colors.flap}
          stroke="#3E2723"
          strokeWidth="0.5"
          animate={{ d: "M90 35 L50 55 L50 35 L90 35 Z" }}
          transition={{ delay: flapDelayBase + 0.2, duration: flapDuration, ease: "easeInOut" }}
        />

        {/* 4. Front-Left Flap */}
        <motion.path
          d="M50 55 L10 35 L-10 55 L30 75 Z"
          fill={colors.flap}
          stroke="#3E2723"
          strokeWidth="0.5"
          animate={{ d: "M50 55 L10 35 L50 35 L50 55 Z" }}
          transition={{ delay: flapDelayBase + 0.3, duration: flapDuration, ease: "easeInOut" }}
        />

        {/* Intersecting Tapes (Cross Pattern) */}
        {/* Tape 1: Horizontal (Center-ish seam length) */}
        <motion.path
          d="M20 35 L80 35"
          stroke={colors.tape}
          strokeWidth="6"
          strokeLinecap="butt"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: flapDelayBase + 0.8, duration: 0.5, ease: "easeInOut" }}
        />

        {/* Tape 2: Vertical (Intercepting center 50,35) */}
        <motion.path
          d="M50 18 L50 52"
          stroke={colors.tape}
          strokeWidth="6"
          strokeLinecap="butt"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: flapDelayBase + 1.0, duration: 0.5, ease: "easeInOut" }}
        />

        {/* Shine feedback */}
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
