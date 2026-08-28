"use client"

import React from "react"
import { Cpu, Send, ShieldCheck, PhoneCall, MapPin, Instagram, Telegram, MessageSquare } from "lucide-react"

export function FooterSection() {
  return (
    <footer className="relative w-full border-t border-purple-500/20 bg-zinc-950 text-zinc-300 overflow-hidden pt-16 pb-8">
      {/* Background Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-purple-600/15 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-zinc-800/80">

          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                <Cpu className="w-6 h-6"/>
              </div>
              <span className="text-xl font-bold text-white tracking-wider">KaraFix</span>
            </div>
            <p className="text-xs text-zinc-400 leading-6">
              اولین پلتفرم تخصصی عیب‌یابی و تعمیرات فوق‌تخصصی بردهای الکترونیکی موبایل با سیستم رهگیری زنده پستی و تحویل اکسپرس.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">خدمات تخصصی</h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li className="hover:text-purple-400 transition cursor-pointer">تعمیرات تخصصی برد آیفون</li>
              <li className="hover:text-purple-400 transition cursor-pointer">سواپ و ریبال CPU / هارد</li>
              <li className="hover:text-purple-400 transition cursor-pointer">تعویض گلس و فلت ال‌سی‌دی</li>
              <li className="hover:text-purple-400 transition cursor-pointer">بازیابی اطلاعات و رفع خطاهای نرم‌افزاری</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">ارتباط مستقیم</h4>
            <ul className="space-y-3 text-xs text-zinc-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-400 shrink-0"/>
                <span>[آدرس کارگاه مرکزی پذیرش و تست مدار]</span>
              </li>
              <li className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-purple-400 shrink-0"/>
                <span dir="ltr">[شماره تماس]</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0"/>
                <span>پشتیبانی سفارشات و تیکت آنلاین</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Tracking Quick Input */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">پیگیری سریع سفارش</h4>
            <p className="text-xs text-zinc-400">کد رهگیری تیکت را وارد کنید:</p>
            <div className="relative">
              <input
                type="text"
                placeholder="مثال: FIX-8492"
                className="w-full bg-zinc-900/90 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/50"
              />
              <button className="absolute left-1.5 top-1.5 bottom-1.5 px-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg flex items-center justify-center transition">
                <Send className="w-3.5 h-3.5"/>
              </button>
            </div>
          </div>
        </div>

        {/* Big Ambient Background Typography */}
        <div className="pt-8 flex flex-col items-center justify-center text-center">
          <h1 className="text-5xl md:text-8xl font-black tracking-widest text-zinc-900 select-none uppercase">
            KARAFIX
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-between w-full mt-4 text-xs text-zinc-500 gap-4">
            <span>© ۲۰۲۶ تمامی حقوق برای مرکز خدمات تخصصی موبایل کارافیکس محفوظ است.</span>
            <div className="flex items-center gap-4 text-zinc-400">
              <span className="hover:text-purple-400 transition cursor-pointer">قوانین و ضمانت‌نامه</span>
              <span>•</span>
              <span className="hover:text-purple-400 transition cursor-pointer">حریم خصوصی مشتریان</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
