"use client"

import { motion } from "framer-motion"

export function AnimatedBox() {
  return (
    <motion.div
      className="relative w-32 h-32 md:w-40 md:h-40"
      animate={{
        y: [0, -15, 0],
        rotateZ: [0, 2, -2, 0],
      }}
      transition={{
        duration: 3,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      {/* Box SVG */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-lg"
      >
        {/* Box base - front */}
        <motion.path
          d="M10 35 L50 55 L90 35 L90 75 L50 95 L10 75 Z"
          fill="#b4d4e7"
          stroke="#000f89"
          strokeWidth="2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
        {/* Box base - left side */}
        <motion.path
          d="M10 35 L10 75 L50 95 L50 55 Z"
          fill="#87b8d4"
          stroke="#000f89"
          strokeWidth="2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        />
        {/* Box base - right side */}
        <motion.path
          d="M90 35 L90 75 L50 95 L50 55 Z"
          fill="#9ec5db"
          stroke="#000f89"
          strokeWidth="2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
        {/* Box lid - top */}
        <motion.path
          d="M10 35 L50 15 L90 35 L50 55 Z"
          fill="#f0f8ff"
          stroke="#000f89"
          strokeWidth="2"
          animate={{
            d: ["M10 35 L50 15 L90 35 L50 55 Z", "M5 30 L50 5 L95 30 L50 50 Z", "M10 35 L50 15 L90 35 L50 55 Z"],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        {/* Box tape */}
        <motion.path
          d="M50 15 L50 55"
          stroke="#000f89"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </svg>

      {/* Floating particles */}
      <motion.div
        className="absolute -top-2 -right-2 w-3 h-3 rounded-full bg-primary/30"
        animate={{
          y: [0, -10, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute -top-1 -left-3 w-2 h-2 rounded-full bg-secondary"
        animate={{
          y: [0, -8, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 2.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
    </motion.div>
  )
}
