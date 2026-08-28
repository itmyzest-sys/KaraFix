"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Upload, CheckCircle2, Clock, ShieldCheck, Cpu } from "lucide-react"
import { AnimatedUnderline } from "@/components/ui/animated-underline"
import { TiltCard } from "@/components/ui/tilt-card"
import { VetraRepairHub } from "@/components/ui/vetra-hub"
import { FooterSection } from "@/components/ui/footer-section"
import { RepairStatusCard, type StepItem } from "@/components/ui/repair-status-steps"
import { RepairPricingTable } from "@/components/ui/repair-pricing"
import { FeaturesEight } from "@/components/ui/features-eight"
import { FeaturesGridBento } from "@/components/ui/features-grid-bento"
import { CoverflowServices } from "@/components/ui/coverflow-services"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"

// Mock ticket generation
function generateTicketId(): string {
  return `FIX-${Math.floor(Math.random() * 90000) + 10000}`
}

export default function Home() {
  const [ticket, setTicket] = useState<{ id: string; steps: StepItem[] } | null>(null)
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    issue: "",
    name: "",
    phone: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newTicket = {
      id: generateTicketId(),
      steps: [
        { id: 1, title: "پذیرش دستگاه و بازرسی اولیه", subtitle: "تست سلامت بدنه و ثبت سریال قطعات", status: "completed" as const },
        { id: 2, title: "عیب‌یابی مدار زیر لوپ", subtitle: "تست لاین VDD_MAIN و مقاومت‌های مسیر تغذیه", status: "pending" as const },
        { id: 3, title: "تعویض قطعه / شابلون‌زنی آی‌سی", subtitle: "در انتظار بررسی تکنسین", status: "pending" as const },
        { id: 4, title: "تست‌های کنترل کیفیت (QC)", subtitle: "تست ۷۲ ساعته شارژدهی و پایداری شبکه", status: "pending" as const },
        { id: 5, title: "بسته‌بندی آنتی‌استاتیک و ارسال", subtitle: "تحویل به پیک شهری یا صدور بارنامه تیپاکس", status: "pending" as const },
      ]
    }
    setTicket(newTicket)
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full bg-gradient-to-b from-zinc-950 via-purple-950/20 to-black flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
        <div className="pointer-events-none absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full" />
        <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/20 blur-[120px] rounded-full" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <AnimatedUnderline
            text="مرکز تخصصی جراحی و تعمیرات"
            highlightText="بردهای الکترونیکی موبایل"
          />
          <p className="mt-6 text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-8">
            اولین پلتفرم تخصصی عیب‌یابی و تعمیرات فوق‌تخصصی بردهای الکترونیکی موبایل با سیستم رهگیری زنده پستی و تحویل اکسپرس
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              onClick={() => document.getElementById("repair-form")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-6 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-semibold shadow-[0_0_40px_-10px_rgba(168,85,247,0.6)] transition text-base"
            >
              ثبت درخواست تعمیر
            </Button>
            <Button 
              variant="outline"
              onClick={() => document.getElementById("tracking-section")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-6 rounded-2xl border-zinc-700 text-zinc-300 hover:border-purple-500/50 hover:text-white transition text-base"
            >
              پیگیری سفارش
            </Button>
          </div>
        </div>
      </section>

      {/* Repair Request Form Section */}
      <section id="repair-form" className="py-20 px-4 bg-zinc-950 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase font-mono tracking-widest text-purple-400">فرم پذیرش آنلاین</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3">ثبت درخواست تعمیر</h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-lg mx-auto">
              اطلاعات دستگاه و مشکل را وارد کنید تا کارشناسان ما در کمتر از ۲۴ ساعت با شما تماس بگیرند
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Form */}
            <Card className="bg-zinc-900/40 border-zinc-800 p-6 md:p-8">
              <CardContent className="p-0 space-y-6">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="brand" className="text-zinc-300 text-xs">برند دستگاه</Label>
                      <Select onValueChange={(v) => setFormData({...formData, brand: v ?? ""})}>
                        <SelectTrigger className="bg-zinc-950 border-zinc-800 text-white">
                          <SelectValue placeholder="انتخاب برند" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="apple">Apple</SelectItem>
                          <SelectItem value="samsung">Samsung</SelectItem>
                          <SelectItem value="xiaomi">Xiaomi</SelectItem>
                          <SelectItem value="huawei">Huawei</SelectItem>
                          <SelectItem value="oneplus">OnePlus</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="model" className="text-zinc-300 text-xs">مدل دستگاه</Label>
                      <Input
                        id="model"
                        placeholder="مثال: iPhone 13 Pro"
                        className="bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-600"
                        value={formData.model}
                        onChange={(e) => setFormData({...formData, model: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="issue" className="text-zinc-300 text-xs">شرح مشکل</Label>
                    <Textarea
                      id="issue"
                      placeholder="مشکل دستگاه را با جزئیات بنویسید..."
                      className="bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-600 min-h-[120px]"
                      value={formData.issue}
                      onChange={(e) => setFormData({...formData, issue: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="photos" className="text-zinc-300 text-xs">آپلود عکس (اختیاری)</Label>
                    <div className="border-2 border-dashed border-zinc-800 rounded-xl p-6 text-center hover:border-purple-500/30 transition cursor-pointer">
                      <Upload className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
                      <p className="text-xs text-zinc-500">کلیک کنید یا عکس را اینجا بکشید</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-zinc-300 text-xs">نام و نام خانوادگی</Label>
                      <Input
                        id="name"
                        placeholder="نام کامل"
                        className="bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-600"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-zinc-300 text-xs">شماره تماس</Label>
                      <Input
                        id="phone"
                        placeholder="0912..."
                        className="bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-600"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full py-6 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold">
                    <Send className="w-4 h-4 ml-2" />
                    ثبت درخواست
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Right Side - Info Chips or Ticket Display */}
            <div className="space-y-6">
              {!ticket ? (
                <>
                  {/* Floating Info Chips with TiltCard */}
                  <div className="grid grid-cols-2 gap-4">
                    <TiltCard className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
                      <div className="flex items-center gap-3">
                        <ShieldCheck className="w-8 h-8 text-purple-400" />
                        <div>
                          <p className="text-sm font-bold text-white">۹۰ روز گارانتی</p>
                          <p className="text-xs text-zinc-500">ضمانت کتبی تعمیر</p>
                        </div>
                      </div>
                    </TiltCard>
                    <TiltCard className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
                      <div className="flex items-center gap-3">
                        <Clock className="w-8 h-8 text-purple-400" />
                        <div>
                          <p className="text-sm font-bold text-white">۲۴ ساعته</p>
                          <p className="text-xs text-zinc-500">پاسخ سریع</p>
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                  
                  {/* 3D Character Placeholder */}
                  <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 h-[300px] flex items-center justify-center">
                    <div className="text-center">
                      <Cpu className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                      <p className="text-sm text-zinc-400">دستیار هوشمند تشخیص خرابی</p>
                      <p className="text-xs text-zinc-600 mt-1">به زودی فعال می‌شود</p>
                    </div>
                  </div>
                </>
              ) : (
                /* Ticket Display */
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="text-center mb-4">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-2" />
                    <h3 className="text-xl font-bold text-white">درخواست شما با موفقیت ثبت شد</h3>
                    <p className="text-sm text-zinc-400 mt-1">کد رهگیری: <span className="font-mono text-purple-400">{ticket.id}</span></p>
                  </div>
                  <RepairStatusCard steps={ticket.steps} trackingCode={ticket.id} />
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Services Carousel */}
      <CoverflowServices />

      {/* Features Section */}
      <FeaturesEight />

      {/* Live Workshop Dashboard */}
      <section className="py-20 px-4 bg-black">
        <div className="text-center mb-12">
          <span className="text-xs uppercase font-mono tracking-widest text-purple-400">نگاهی به داخل کارگاه</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3">میز کار و پایش تخصصی تعمیرات</h2>
        </div>
        <VetraRepairHub />
      </section>

      {/* Technical Specialties Bento */}
      <FeaturesGridBento />

      {/* Pricing */}
      <RepairPricingTable />

      {/* Tracking Section */}
      <section id="tracking-section" className="py-20 px-4 bg-zinc-950">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs uppercase font-mono tracking-widest text-purple-400">پیگیری سفارش</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3">وضعیت تعمیر خود را پیگیری کنید</h2>
          <p className="text-zinc-400 text-sm mt-2">
            کد رهگیری دریافتی را وارد کنید تا وضعیت لحظه‌ای دستگاه خود را مشاهده کنید
          </p>
          
          <div className="mt-8 flex gap-3">
            <Input
              placeholder="مثال: FIX-78210"
              className="flex-1 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600"
            />
            <Button className="px-8 bg-purple-600 hover:bg-purple-500">
              جستجو
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <FooterSection />
    </main>
  )
}
