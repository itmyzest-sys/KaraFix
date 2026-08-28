"use client"

import React from "react"
import { CheckCircle2, Clock, Wrench, ShieldCheck, Truck, Cpu } from "lucide-react"
import { cn } from "@/lib/utils"

export interface StepItem {
  id: number
  title: string
  subtitle: string
  status: "completed" | "in_progress" | "pending"
  timestamp?: string
  technicianNote?: string
}

const defaultSteps: StepItem[] = [
  { id: 1, title: "پذیرش دستگاه و بازرسی اولیه", subtitle: "تست سلامت بدنه و ثبت سریال قطعات", status: "completed", timestamp: "۱۰:۳۰ ق.ظ" },
  { id: 2, title: "عیب‌یابی مدار زیر لوپ", subtitle: "تست لاین VDD_MAIN و مقاومت‌های مسیر تغذیه", status: "completed", timestamp: "۱۲:۱۵ ب.ظ" },
  { id: 3, title: "تعویض قطعه / شابلون‌زنی آی‌سی", subtitle: "تعویض چیپ پاور و ریبال بیس‌باند", status: "in_progress", technicianNote: "در حال تمیزکاری پایه‌های برد" },
  { id: 4, title: "تست‌های کنترل کیفیت (QC)", subtitle: "تست ۷۲ ساعته شارژدهی و پایداری شبکه", status: "pending" },
  { id: 5, title: "بسته‌بندی آنتی‌استاتیک و ارسال", subtitle: "تحویل به پیک شهری یا صدور بارنامه تیپاکس", status: "pending" },
]

export function RepairStatusCard({ steps = defaultSteps, trackingCode = "FIX-78210" }: { steps?: StepItem[], trackingCode?: string }) {
  return (
    <div className="w-full max-w-xl rounded-3xl border border-zinc-800 bg-zinc-950 p-6 md:p-8 text-zinc-100 shadow-2xl relative overflow-hidden">
      {/* Top Details */}
      <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-purple-400">شناسه سفارش</span>
          <h3 className="text-xl font-bold text-white font-mono">{trackingCode}</h3>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-950/80 border border-purple-800/60 text-purple-300 animate-pulse">
          در حال تعمیر روی میز کار
        </span>
      </div>

      {/* Step Sequence */}
      <div className="relative mt-6 space-y-6">
        {steps.map((step, idx) => {
          const isLast = idx === steps.length - 1
          return (
            <div key={step.id} className="relative flex items-start gap-4">

              {/* Connecting Line */}
              {!isLast && (
                <div
                  className={cn(
                    "absolute top-8 right-3.5 w-0.5 h-[calc(100%-8px)]",
                    step.status === "completed" ? "bg-purple-500" : "bg-zinc-800"
                  )}
                />
              )}

              {/* Status Dot / Icon */}
              <div
                className={cn(
                  "relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-all",
                  step.status === "completed" && "border-purple-500 bg-purple-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)]",
                  step.status === "in_progress" && "border-purple-400 bg-purple-950 text-purple-300 ring-4 ring-purple-500/20",
                  step.status === "pending" && "border-zinc-800 bg-zinc-900 text-zinc-500"
                )}
              >
                {step.status === "completed" ? <CheckCircle2 className="w-4 h-4"/> : step.id}
              </div>

              {/* Step Info */}
              <div className="flex-1 bg-zinc-900/30 border border-zinc-800/50 p-3.5 rounded-xl hover:border-purple-500/30 transition">
                <div className="flex items-center justify-between">
                  <h4 className={cn("text-sm font-semibold", step.status === "pending" ? "text-zinc-500" : "text-zinc-100")}>
                    {step.title}
                  </h4>
                  {step.timestamp && <span className="text-[10px] text-zinc-500 font-mono">{step.timestamp}</span>}
                </div>
                <p className="text-xs text-zinc-400 mt-1 leading-5">{step.subtitle}</p>
                {step.technicianNote && (
                  <div className="mt-2 text-[11px] bg-purple-950/40 border border-purple-800/40 px-2.5 py-1 rounded text-purple-300 font-mono">
                    یادداشت فنی: {step.technicianNote}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
