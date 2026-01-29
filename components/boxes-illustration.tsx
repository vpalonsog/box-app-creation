"use client"

import { motion } from "framer-motion"

export function BoxesIllustration() {
  return (
    <motion.div
      className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center"
      initial={{ y: 20, opacity: 0 }}
      animate={{ 
        y: [0, -10, 0],
        opacity: 1
      }}
      transition={{
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        },
        opacity: {
          duration: 0.8,
          ease: "easeOut"
        }
      }}
    >
      <img
        src="/stack-boxes.png"
        alt="A realistic 3D stack of boxes in a room"
        className="w-full h-full object-contain drop-shadow-2xl rounded-2xl"
      />
    </motion.div>
  )
}
