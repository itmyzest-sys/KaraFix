"use client"

import React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedUnderlineProps {
  text: string
  highlightText?: string
  className?: string
  underlineColor?: string
}

export function AnimatedUnderline({
  text = "مرکز تخصصی جراحی و تعمیرات",
  highlightText = "بردهای الکترونیکی موبایل",
  className,
  underlineColor = "#a855f7",
}: AnimatedUnderlineProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center font-bold tracking-tight", className)}>
      <h1 className="text-3xl md:text-5xl lg:text-6xl text-white">
        <span>{text} </span>
        <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-300 to-indigo-400">
          {highlightText}
          <motion.svg
            className="absolute -bottom-2 md:-bottom-3 left-0 w-full overflow-visible pointer-events-none"
            viewBox="0 0 300 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 1.2,
              ease: "easeInOut",
              delay: 0.3,
            }}
          >
            <motion.path
              d="M 5 15 Q 150 -5 295 12"
              stroke={underlineColor}
              strokeWidth="4"
              strokeLinecap="round"
              className="drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]"
            />
          </motion.svg>
        </span>
      </h1>
    </div>
  )
}
