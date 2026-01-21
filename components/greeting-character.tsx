"use client"

import { motion } from "framer-motion"

export function GreetingCharacter() {
    const skinColor = "#94784C"
    const hairColor = "#2D1B18"
    const clothesColor = "#E0AB5B"
    const boxColor = "#FFE76A"
    const boxSideColor = "#E0AB5B"

    return (
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
            <svg
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-xl"
            >
                {/* Shadow */}
                <ellipse cx="100" cy="185" rx="50" ry="10" fill="black" fillOpacity="0.05" />

                {/* Ponytail (Back part) */}
                <path d="M125 45 C145 45 155 80 150 110" stroke={hairColor} strokeWidth="12" strokeLinecap="round" />

                {/* Body (Torso) */}
                <path d="M85 80 L115 80 L120 140 L80 140 Z" fill={clothesColor} />

                {/* Legs */}
                <rect x="85" y="140" width="12" height="40" fill={skinColor} rx="4" />
                <rect x="103" y="140" width="12" height="40" fill={skinColor} rx="4" />

                {/* Head */}
                <circle cx="100" cy="55" r="25" fill={skinColor} />

                {/* Hair (Main part) */}
                <path d="M75 55 A25 25 0 0 1 125 55 L125 45 L75 45 Z" fill={hairColor} />

                {/* Left Arm (Holding the box) */}
                <path d="M85 90 L60 110 L80 130" stroke={skinColor} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />

                {/* The Box being carried */}
                <g transform="translate(60, 105)">
                    <rect width="50" height="40" fill={boxColor} />
                    <path d="M0 0 L15 -10 L65 -10 L50 0 Z" fill={boxSideColor} />
                    <path d="M50 0 L65 -10 L65 30 L50 40 Z" fill={boxSideColor} />
                    {/* Tape on box */}
                    <rect x="20" y="0" width="10" height="40" fill="rgba(0,0,0,0.1)" />
                </g>

                {/* Right Arm (Waving) */}
                <motion.g
                    style={{ originX: "115px", originY: "90px" }}
                    initial={{ rotate: 0 }}
                    animate={{ rotate: [0, -25, 0, -25, 0] }}
                    transition={{
                        delay: 0.2,
                        duration: 0.8,
                        ease: "easeInOut",
                    }}
                >
                    {/* Upper Arm */}
                    <path d="M115 90 L140 70" stroke={skinColor} strokeWidth="10" strokeLinecap="round" />
                    {/* Forearm and Hand */}
                    <path d="M140 70 L155 45" stroke={skinColor} strokeWidth="10" strokeLinecap="round" />
                    {/* Hand/Fingers indicator */}
                    <circle cx="155" cy="45" r="6" fill={skinColor} />
                </motion.g>

                {/* Facial details (Simple/Stylized) */}
                <circle cx="92" cy="55" r="1.5" fill="black" opacity="0.6" />
                <circle cx="108" cy="55" r="1.5" fill="black" opacity="0.6" />
            </svg>
        </div>
    )
}
