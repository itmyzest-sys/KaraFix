"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronRight, ChevronLeft, Cpu, Smartphone, Zap, Layers, RefreshCw, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"

export interface ServiceSlide {
  id: number
  title: string
  subtitle: string
  tag: string
  icon: React.ElementType
  image: string
  features: string[]
}

const servicesData: ServiceSlide[] = [
  {
    id: 1,
    title: "تعمیر و تعویض آی‌سی و چیپست",
    subtitle: "ریبال تخصصی IC تغذیه، بیس‌باند و مدار شارژ",
    tag: "Micro Soldering",
    icon: Cpu,
    image: "https://images.unsplash.com/photo-1597733336794-12d05021d510?q=80&w=800&auto=format&fit=crop",
    features: ["تست جریان‌کشی با منبع تغذیه", "رفع داغی غیرعادی و تخلیه باتری", "پایه‌سازی با خمیر قلع مکانیک"]
  },
  {
    id: 2,
    title: "تعویض و ترمیم گلس LCD فابریک",
    subtitle: "نوسازی نمایشگر بدون تعویض تاچ و پنل اصلی",
    tag: "OCA Lamination",
    icon: Smartphone,
    image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?q=80&w=800&auto=format&fit=crop",
    features: ["جداسازی با سیم فولادی ۰.۰۳ میلی‌متری", "حذف حباب با اتوکلاو صنعتی", "حفظ TrueTone و نرخ نوسازی ۱۲۰Hz"]
  },
  {
    id: 3,
    title: "سواپ کامل و جراحی مادربرد",
    subtitle: "انتقال پردازنده و هارد به برد سالم (Board Swap)",
    tag: "Motherboard Swap",
    icon: Layers,
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop",
    features: ["حل مشکل بردهای غیرقابل تعمیر و تاب‌برداشته", "حفظ ۱۰۰٪ اطلاعات حافظه", "بدون ارور قطعه ناشناخته"]
  },
  {
    id: 4,
    title: "احیای گوشی‌های آب‌خورده و خاموش",
    subtitle: "رسوب‌زدایی عمقی زیر شیلدها و التراسونیک",
    tag: "Water Damage Repair",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
    features: ["حمام اولتراسونیک با محلول نانو", "ترمیم مسیرهای سولفاته شده", "تست مقاومت لاین‌های کلیدی"]
  },
  {
    id: 5,
    title: "پروگرام هارد و ترمیم سریال (NAND)",
    subtitle: "رفع ارورهای ریستور، ارتقای حافظه و حل بوت‌لوپ",
    tag: "Memory & SysCfg",
    icon: RefreshCw,
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=800&auto=format&fit=crop",
    features: ["رفع ارورهای ۴۰۱۳ و ۹ در آیفون", "ارتقای حافظه داخلی به ۲۵۶GB و ۵۱۲GB", "پروگرام اطلاعات کالیبراسیون باتری"]
  }
]

export function CoverflowServices() {
  const [currentIndex, setCurrentIndex] = useState(1)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? servicesData.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === servicesData.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="relative w-full py-20 px-4 bg-black text-zinc-100 overflow-hidden">
      {/* Background Ambience */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-purple-600/10 blur-[130px] rounded-full" />

      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400">
            تخصص‌های فنی کارگاه
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            خدمات فوق‌تخصصی سخت‌افزار
          </h2>
          <p className="text-xs md:text-sm text-zinc-400 max-w-md mx-auto">
            بر روی هر کارت کلیک کنید یا ورق بزنید تا جزئیات متدهای تعمیر را مشاهده کنید
          </p>
        </div>

        {/* 3D Carousel Stage */}
        <div className="relative w-full h-[460px] flex items-center justify-center [perspective:1200px]">
          {servicesData.map((item, index) => {
            const offset = index - currentIndex
            const isActive = index === currentIndex

            return (
              <motion.div
                key={item.id}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "absolute w-[300px] md:w-[380px] h-[430px] rounded-3xl border bg-zinc-950 p-6 flex flex-col justify-between cursor-pointer select-none overflow-hidden transition-colors duration-300",
                  isActive
                    ? "border-purple-500/80 shadow-[0_0_50px_-10px_rgba(168,85,247,0.35)] z-30"
                    : "border-zinc-800/80 bg-zinc-950/70 hover:border-zinc-700 z-10"
                )}
                animate={{
                  x: offset * 240,
                  scale: isActive ? 1 : 0.82,
                  rotateY: offset * -28,
                  zIndex: servicesData.length - Math.abs(offset),
                  opacity: Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.25,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 24,
                }}
              >
                {/* Background Image / Texture with Gradient Overlay */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-20 filter grayscale contrast-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
                </div>

                {/* Card Top */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-purple-950/80 border border-purple-850/60 text-purple-300">
                    {item.tag}
                  </span>
                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-purple-400">
                    <item.icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Bottom / Content */}
                <div className="relative z-10 space-y-3">
                  <h3 className="text-xl font-bold text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-5">
                    {item.subtitle}
                  </p>

                  <div className="pt-3 border-t border-zinc-800/70 space-y-1.5">
                    {item.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-zinc-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-purple-500/50 transition active:scale-95"
            aria-label="Previous"
          >
            <ChevronRight className="w-5 h-5"/>
          </button>

          <div className="flex items-center gap-2">
            {servicesData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  currentIndex === idx ? "w-6 bg-purple-500" : "w-1.5 bg-zinc-800 hover:bg-zinc-700"
                )}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-purple-500/50 transition active:scale-95"
            aria-label="Next"
          >
            <ChevronLeft className="w-5 h-5"/>
          </button>
        </div>
      </div>
    </section>
  )
}
