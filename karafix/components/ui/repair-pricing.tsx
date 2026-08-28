"use client"

import React, { useState } from "react"
import { Check, Zap, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

export function RepairPricingTable() {
  const [deviceType, setDeviceType] = useState<"standard" | "flagship">("flagship")
  
  return (
    <section className="w-full py-16 px-4 bg-black text-zinc-100 relative">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs uppercase font-mono tracking-widest text-purple-400">شفافیت کامل در هزینه‌ها</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">پلن‌ها و تعرفه خدمات کارگاهی</h2>
          <p className="text-zinc-400 text-xs md:text-sm max-w-lg mx-auto">
            انتخاب بین قطعات اورجینال شرکتی یا سرویس‌های فوق تخصصی رفع خاموشی
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center p-1 bg-zinc-900 border border-zinc-800 rounded-2xl mt-4">
            <button
              onClick={() => setDeviceType("flagship")}
              className={cn(
                "px-5 py-2 text-xs font-semibold rounded-xl transition",
                deviceType === "flagship" ? "bg-purple-600 text-white shadow-lg" : "text-zinc-400 hover:text-white"
              )}
            >
              پرچمدار (iPhone / S Series)
            </button>
            <button
              onClick={() => setDeviceType("standard")}
              className={cn(
                "px-5 py-2 text-xs font-semibold rounded-xl transition",
                deviceType === "standard" ? "bg-purple-600 text-white" : "text-zinc-400 hover:text-white"
              )}
            >
              میان‌رده (Xiaomi / A Series)
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">

          {/* Card 1 */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950/60 p-7 flex flex-col justify-between hover:border-zinc-700 transition">
            <div>
              <h3 className="text-lg font-bold text-white">سرویس‌های روتین</h3>
              <p className="text-xs text-zinc-400 mt-1">تعویض سریع قطعات مصرفی</p>
              <div className="mt-6 text-2xl font-bold text-zinc-100 font-mono">
                {deviceType === "flagship" ? "از ۱.۲۰۰.۰۰۰" : "از ۷۰۰.۰۰۰"} <span className="text-xs font-sans text-zinc-500">تومان</span>
              </div>
              <ul className="mt-6 space-y-3 text-xs text-zinc-300">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> تعویض باتری ۱۰۰٪ سلامت با کالیبره</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> تعویض شیشه دوربین و فلت شارژ</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> سرویس اسپیکر و میکروفون</li>
              </ul>
            </div>
            <button className="mt-8 w-full py-2.5 rounded-xl border border-zinc-700 text-xs font-semibold text-zinc-300 hover:bg-zinc-800 transition">
              ثبت درخواست تعویض
            </button>
          </div>

          {/* Card 2 - Highlighted / Popular */}
          <div className="rounded-3xl border-2 border-purple-500 bg-zinc-900/50 p-7 flex flex-col justify-between relative shadow-[0_0_40px_-10px_rgba(168,85,247,0.3)]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3"/> پرتقاضاترین سرویس
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">تعمیرات تخصصی برد</h3>
              <p className="text-xs text-purple-300/80 mt-1">عیب‌یابی و جراحی مدارهای خاموش</p>
              <div className="mt-6 text-2xl font-bold text-white font-mono">
                {deviceType === "flagship" ? "از ۲.۸۰۰.۰۰۰" : "از ۱.۵۰۰.۰۰۰"} <span className="text-xs font-sans text-zinc-400">تومان</span>
              </div>
              <ul className="mt-6 space-y-3 text-xs text-zinc-200">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> رفع خاموشی بعد از ضربه یا آب</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> تعویض و ریبال IC تغذیه و شارژ</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> رفع مشکل عدم آنتن‌دهی (Baseband)</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> ۹۰ روز ضمانت بازگشت وجه</li>
              </ul>
            </div>
            <button className="mt-8 w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-semibold text-white shadow-lg transition">
              ارسال دستگاه برای عیب‌یابی
            </button>
          </div>

          {/* Card 3 */}
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950/60 p-7 flex flex-col justify-between hover:border-zinc-700 transition">
            <div>
              <h3 className="text-lg font-bold text-white">تعمیر و نوسازی LCD</h3>
              <p className="text-xs text-zinc-400 mt-1">تعویض گلس بدون نیاز به تعویض کل تاچ</p>
              <div className="mt-6 text-2xl font-bold text-zinc-100 font-mono">
                {deviceType === "flagship" ? "از ۱.۹۰۰.۰۰۰" : "از ۹۵۰.۰۰۰"} <span className="text-xs font-sans text-zinc-500">تومان</span>
              </div>
              <ul className="mt-6 space-y-3 text-xs text-zinc-300">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> تعویض گلس فنی با دستگاه لمینت OCA</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> ترمیم فلت تصویر و رفع خطوط روی صفحه</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-purple-400"/> حفظ تاچ و ال‌سی‌دی فابریک کارخانه</li>
              </ul>
            </div>
            <button className="mt-8 w-full py-2.5 rounded-xl border border-zinc-700 text-xs font-semibold text-zinc-300 hover:bg-zinc-800 transition">
              استعلام تعویض گلس
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}
