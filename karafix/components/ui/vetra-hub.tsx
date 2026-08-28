"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import {
  Cpu,
  Wrench,
  ShieldCheck,
  Zap,
  Activity,
  Clock,
  CheckCircle2,
  Sparkles,
  Search,
  ArrowUpRight
} from "lucide-react"
import { cn } from "@/lib/utils"

export interface StatItem {
  label: string
  value: string
  change: string
  isPositive: boolean
}

export function VetraRepairHub() {
  const [activeTab, setActiveTab] = useState<"overview" | "diagnostics" | "tracking">("overview")

  return (
    <div className="relative w-full max-w-6xl mx-auto rounded-3xl border border-purple-500/20 bg-zinc-950/80 p-6 md:p-8 backdrop-blur-2xl shadow-[0_0_50px_-12px_rgba(168,85,247,0.15)] text-zinc-100 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="pointer-events-none absolute -top-40 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />

      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-xs uppercase tracking-widest text-purple-400 font-mono">
              Next-Gen Diagnostics Engine
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mt-1">
            میز کار و پایش تخصصی تعمیرات
          </h2>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 bg-zinc-900/90 border border-zinc-800 p-1 rounded-xl self-start md:self-auto">
          {(["overview", "diagnostics", "tracking"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-1.5 rounded-lg text-xs font-medium transition-all",
                activeTab === tab
                  ? "bg-purple-600/30 text-purple-300 border border-purple-500/30 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              {tab === "overview" && "نمای کلی"}
              {tab === "diagnostics" && "تست سخت‌افزار"}
              {tab === "tracking" && "پیگیری زنده"}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {/* Main Status / Live Inspection */}
        <div className="md:col-span-2 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 relative group hover:border-purple-500/40 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                <Cpu className="w-5 h-5"/>
              </div>
              <div>
                <h4 className="font-semibold text-zinc-100 text-sm">آنالیز آنلاین جریان‌کشی و مدار</h4>
                <p className="text-xs text-zinc-400">تشخیص هوشمند اتصال کوتاه و سلامت آی‌سی تغذیه</p>
              </div>
            </div>
            <span className="text-xs font-mono bg-purple-950/60 text-purple-300 border border-purple-800/40 px-2.5 py-1 rounded-full flex items-center gap-1">
              <Zap className="w-3 h-3 text-purple-400"/> Active 4.2V
            </span>
          </div>

          <div className="h-36 rounded-xl bg-zinc-950/80 border border-zinc-800/60 flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />
            <div className="flex items-center gap-6 z-10 font-mono text-center">
              <div>
                <div className="text-xs text-zinc-500">جریان استندبای</div>
                <div className="text-lg font-bold text-zinc-200">0.02 A</div>
              </div>
              <div className="h-8 w-px bg-zinc-800" />
              <div>
                <div className="text-xs text-zinc-500">وضعیت بوت‌لودر</div>
                <div className="text-lg font-bold text-emerald-400">نرمال</div>
              </div>
              <div className="h-8 w-px bg-zinc-800" />
              <div>
                <div className="text-xs text-zinc-500">مقاومت مسیر تغذیه</div>
                <div className="text-lg font-bold text-purple-400">450 Ω</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Warranty / Security Card */}
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 flex flex-col justify-between hover:border-purple-500/40 transition-all duration-300">
          <div>
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 w-fit mb-4">
              <ShieldCheck className="w-5 h-5"/>
            </div>
            <h4 className="font-semibold text-zinc-100 text-sm">ضمانت رسمی قطعات و برد</h4>
            <p className="text-xs text-zinc-400 mt-1 leading-5">
              تمامی تعویض‌های آی‌سی و ال‌سی‌دی دارای پلمپ امنیتی و ۹۰ روز گارانتی کتبی تعویض هستند.
            </p>
          </div>
          <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs text-purple-300 font-medium cursor-pointer group-hover:text-purple-200">
            <span>مشاهده شرایط گارانتی</span>
            <ArrowUpRight className="w-4 h-4"/>
          </div>
        </div>

        {/* Process Metrics 1 */}
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-zinc-800 text-purple-400">
              <Clock className="w-4 h-4"/>
            </div>
            <div>
              <div className="text-xs text-zinc-400">میانگین زمان تحویل</div>
              <div className="text-base font-bold text-zinc-100">۲۴ الی ۴۸ ساعت</div>
            </div>
          </div>
          <span className="text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-800/30 px-2 py-0.5 rounded">
            سریع
          </span>
        </div>

        {/* Process Metrics 2 */}
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-zinc-800 text-purple-400">
              <Sparkles className="w-4 h-4"/>
            </div>
            <div>
              <div className="text-xs text-zinc-400">نرخ موفقیت تعمیر برد</div>
              <div className="text-base font-bold text-zinc-100">۹۸.۴٪</div>
            </div>
          </div>
          <span className="text-xs text-purple-400 bg-purple-950/40 border border-purple-800/30 px-2 py-0.5 rounded">
            تست‌شده
          </span>
        </div>

        {/* Process Metrics 3 */}
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-zinc-800 text-purple-400">
              <CheckCircle2 className="w-4 h-4"/>
            </div>
            <div>
              <div className="text-xs text-zinc-400">قطعات اصلی و روکاری</div>
              <div className="text-base font-bold text-zinc-100">۱۰۰٪ تست QC</div>
            </div>
          </div>
          <span className="text-xs text-purple-400 bg-purple-950/40 border border-purple-800/30 px-2 py-0.5 rounded">
            تضمینی
          </span>
        </div>
      </div>
    </div>
  )
}
