"use client"

import React from "react"
import { Cpu, ShieldCheck, Zap, Layers, Sparkles, Smartphone } from "lucide-react"

export function FeaturesGridBento() {
  return (
    <section className="w-full py-16 px-4 bg-zinc-950 text-zinc-100">
      <div className="max-w-6xl mx-auto space-y-4">

        {/* Row 1: 2 Cards (Asymmetrical) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

          {/* Big Card (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-8 flex flex-col justify-between hover:border-purple-500/40 transition relative overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -left-24 w-60 h-60 bg-purple-600/10 blur-3xl rounded-full" />
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                <Cpu className="w-5 h-5"/>
              </div>
              <h3 className="text-2xl font-bold text-white">ترمیم آسیب‌های آب‌خوردگی و سولفاته</h3>
              <p className="text-xs md:text-sm text-zinc-400 leading-6 max-w-xl">
                شست‌وشوی برد در وان آلتراسونیک با محلول‌های ویژه، باز کردن شیلدهای محافظ، رسوب‌زدایی کامل پایه‌های زیرین چیپست و احیای مجدد دستگاه‌های خاموش.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs font-mono bg-purple-950/70 border border-purple-800/40 text-purple-300 px-3 py-1 rounded-full">
                Ultrasonic Bath
              </span>
              <span className="text-xs font-mono bg-zinc-900 border border-zinc-800 text-zinc-400 px-3 py-1 rounded-full">
                ۹۰٪ شانس بازیابی
              </span>
            </div>
          </div>

          {/* Small Card (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-8 flex flex-col justify-between relative">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                <Zap className="w-5 h-5"/>
              </div>
              <h3 className="text-xl font-bold text-white">تأمین مستقیم قطعات روکاری</h3>
              <p className="text-xs text-zinc-400 leading-6">
                استفاده اختصاصی از فلت‌ها، باتری‌ها و تاچ‌ال‌سی‌دی‌های بازشده از روی گوشی‌های اصلی (روکاری) بدون افت کیفیت و ارور فیک.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-purple-400 font-semibold">
              <Sparkles className="w-4 h-4"/> ضمانت اصالت فیزیکی قطعه
            </div>
          </div>

        </div>

        {/* Row 2: 3 Equal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-6 hover:border-purple-500/40 transition">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 w-fit mb-4">
              <Layers className="w-5 h-5"/>
            </div>
            <h4 className="text-base font-bold text-white mb-1">تعمیر بردهای چندلایه (Sandwich)</h4>
            <p className="text-xs text-zinc-400 leading-5">
              جدا کردن و پیوند مجدد لایه‌های مادربرد آیفون با پری‌هیتر دقیق بدون دفرمگی برد.
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-6 hover:border-purple-500/40 transition">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 w-fit mb-4">
              <Smartphone className="w-5 h-5"/>
            </div>
            <h4 className="text-base font-bold text-white mb-1">پروگرام هارد و سریال (NAND)</h4>
            <p className="text-xs text-zinc-400 leading-5">
              ترمیم خطاهای ۴۰۱۳ و ۹ در آیفون، ارتقای حافظه و پروگرام سریال نمایشگر (TrueTone).
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-6 hover:border-purple-500/40 transition">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 w-fit mb-4">
              <ShieldCheck className="w-5 h-5"/>
            </div>
            <h4 className="text-base font-bold text-white mb-1">قرارداد B2B با همکاران</h4>
            <p className="text-xs text-zinc-400 leading-5">
              پذیرش بردهای خاموش از سایر مغازه‌داران و همکاران صنف موبایل سراسر ایران با قیمت همکاری.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}
