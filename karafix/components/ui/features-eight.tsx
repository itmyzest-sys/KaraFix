"use client"

import React from "react"
import { Cpu, Zap, ShieldCheck, Clock, Microscope, RefreshCw } from "lucide-react"

interface FeatureItem {
  icon: React.ElementType
  title: string
  description: string
}

const features: FeatureItem[] = [
  {
    icon: Microscope,
    title: "جراحی میکروسکوپی برد",
    description: "عیب‌یابی مدار زیر لوپ ۴K و ترمیم مسیرهای قطع‌شده با سیم‌کشی میکرونی."
  },
  {
    icon: Cpu,
    title: "سواپ و ریبال تخصصی",
    description: "انتقال امن چیپست‌های CPU، هارد (NAND) و بیس‌باند به بردهای سالم بدون ریسک خاموشی."
  },
  {
    icon: ShieldCheck,
    title: "ضمانت کتبی ۹۰ روزه",
    description: "کلیه قطعات تعویضی و آی‌سی‌های سرویس‌شده دارای هولوگرام و گارانتی رسمی هستند."
  },
  {
    icon: Zap,
    title: "تست ولتاژ و جریان آنی",
    description: "تست دقیق لاین‌های تغذیه (VCC_MAIN) برای رفع جریان‌کشی‌های مخفی قبل و بعد از پاور."
  },
  {
    icon: Clock,
    title: "تحویل اکسپرس ۲۴ تا ۴۸ ساعته",
    description: "فرآیند سریع از دریافت تا تعمیر، تست پایداری و ارسال آنی درب محل."
  },
  {
    icon: RefreshCw,
    title: "بازسازی فابریک ال‌سی‌دی",
    description: "تعویض گلس و فلت با متد وکیوم OCA بدون افت کیفیت تاچ و شفافیت تصویر اصلی."
  }
]

export function FeaturesEight() {
  return (
    <section className="relative w-full py-16 px-4 bg-zinc-950 text-zinc-100 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center space-y-3 mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-purple-400">مزیت‌های کارگاهی ما</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">چرا عیب‌یابی فوق‌تخصصی با ما؟</h2>
          <p className="text-xs md:text-sm text-zinc-400 max-w-lg mx-auto">
            تجهیزات صنعتی، متدهای مهندسی معکوس و بالاترین استاندارد حفاظت از داده‌های شخصی
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-6 transition-all duration-300 hover:border-purple-500/40 hover:bg-zinc-900/60 hover:shadow-[0_0_25px_-5px_rgba(168,85,247,0.15)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6"/>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-6">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
