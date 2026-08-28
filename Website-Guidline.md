# KaraFix — Master Build Prompt for AI Website Generation

> **Purpose of this document:** This is a single, complete, self-contained prompt you can hand to any AI coding assistant (Claude Code, Cursor, v0, etc.) to build the full KaraFix website from scratch — a custom-coded (no WordPress / no page builder), Next.js + Tailwind + shadcn/ui platform for a professional mobile-phone motherboard repair business. It contains the brand identity, business context, design system, full page architecture, every UI component (with complete source code and integration instructions), external design references, and the required backend/automation logic. Follow every section in order.

> ## ⚠️ CRITICAL LANGUAGE REQUIREMENT — READ FIRST
> **This is a Persian-language website. Every single piece of user-facing text must be written in Persian (Farsi), not English.** This includes, without exception:
> - All headings, body copy, button labels, form labels, placeholders, and microcopy
> - All navigation menu items, footer links, and legal text
> - Error messages, empty states, loading states, toasts/notifications
> - SMS notification templates sent to customers
> - Live chat default greetings and canned responses
> - Blog post titles/excerpts/categories (Section 6.9)
> - Meta tags, page `<title>`, and SEO descriptions
> - Image `alt` text
> - The `lang="fa"` and `dir="rtl"` attributes must be set on the root `<html>` element, and Tailwind's layout should be RTL-aware throughout (use logical properties like `ms-`/`me-`/`ps-`/`pe-` instead of `ml-`/`mr-`/`pl-`/`pr-` wherever direction-sensitive spacing matters).
>
> **English is only acceptable in these specific, deliberate cases** (all already reflected in the component code in Section 7 — do not expand English usage beyond this pattern):
> - Component internals: variable names, prop names, code comments, file paths — obviously written in English since this is the codebase itself, not user-facing content.
> - Short technical/lab-style labels styled in `font-mono`, mimicking engineering-console readouts — e.g., `Active 4.2V`, `450 Ω`, `FIX-78210`, `Ultrasonic Bath`, `Next-Gen Diagnostics Engine`. These are intentional stylistic accents that reinforce the "engineering lab" brand feel (Section 4.2) and should stay sparse — a Persian-speaking visitor should never need English to understand or use any part of the site.
> - The official bilingual brand tagline pairing ("جراحی دقیق برد، راه‌حل ماندگار" / *Precision Board Surgery, Lasting Fix*) may appear together as a deliberate brand device, but the Persian version is primary and must always be the larger/first-read one.
> - The domain names (`karafix.ir` / `karafix.co`) and the brand name itself (`KaraFix` / `کارافیکس`) may appear in Latin script as a logotype choice, but everywhere else the brand should be referred to in Persian (`کارافیکس`).
>
> Any new content the AI generates beyond what's explicitly given below (extra feature copy, blog stubs, form validation messages, empty/error states, SMS templates, etc.) **must be authored in Persian from the start**, matching the tone and terminology already established in the components in Section 7 (e.g., «جراحی», «تشخیص», «ضمانت», «تست کنترل کیفیت»).

---

## 1. Project Brief

Build **KaraFix (کارافیکس)** — a fully custom-designed, single-business website for a specialized **mobile phone motherboard / logic-board repair service** (micro-soldering, IC replacement, water-damage recovery, LCD/glass replacement, NAND/board swap, etc.).

This is **not** a generic template site. It must feel like a **high-end diagnostics / engineering lab platform** — the kind of site that makes a visitor instantly think "this technician is a serious professional," not "this is a random phone-repair kiosk."

Core functional pillars the site must support:
1. A **cinematic scroll-driven hero** that visually "opens" a phone board as the user scrolls, ending at the repair-request form.
2. A **repair request intake flow** (the customer submits their device + issue).
3. An automatically generated **ticket** (styled like a train/boarding ticket) with a **live status/process timeline** (received → diagnosing → in repair → QC → ready → shipped).
4. A **live chat** widget for support.
5. An **automated notification agent** (SMS) that messages the customer whenever their ticket status changes (e.g., "your device is ready for pickup").
6. Transparent **default pricing** tables.
7. Multiple **animated, interactive proof-of-expertise sections** (bento grids, feature grids, 3D carousels, an interactive 3D character, tilt cards) that visually communicate technical credibility.
8. A professional **footer**, **pricing**, **services showcase**, and (optionally) a **blog/articles** section for SEO and authority-building.

The end result should read as **engineered, trustworthy, and technology-driven** — dark UI, neon-purple accents, precise typography, subtle glows, and confident motion design (not gimmicky).

---

## 2. Brand Identity — KaraFix (کارافیکس)

| Field | Value |
|---|---|
| **Brand name** | کارافیکس \| KaraFix |
| **Name derivation** | "کارا" (Kara) = efficient, effective, precise + "فیکس" (Fix) = specialized repair & restoration |
| **Persian tagline** | «جراحی دقیق برد، راه‌حل ماندگار» |
| **English tagline** | *Precision Board Surgery, Lasting Fix* |
| **Brand personality** | Engineered · Trustworthy · Technology-driven |
| **Visual mood** | Dark & Neon Purple — a clean, lab-grade, "engineering console" aesthetic |
| **Candidate domains** | karafix.ir / karafix.co |

**Brand voice guidance for the AI:** Every microcopy string, button label, and section headline should reinforce precision and medical-grade "surgery for electronics" positioning — words like "diagnostics," "surgery," "calibrated," "certified," "QC-tested," "engineered," "restored" should recur naturally throughout the copy (in Persian, as this is a Persian-market, RTL-first site).

**Important brand correction for the AI builder:** Some of the raw component code provided below (copied from earlier UI experiments) still contains the placeholder brand name **"iFIX PRO"** and generic icon/text in the Footer component. Wherever you see `iFIX PRO` or `iFIX REPAIR` in the code blocks in Section 7, **replace it with `KaraFix` / `کارافیکس`**, and swap the address placeholder ("یزد، کارگاه مرکزی...") and phone number with the client's real business details when available. Keep the component logic and structure exactly as given — only replace brand strings.

---

## 3. Business & Operational Context (for the AI's understanding — informs UX decisions)

This context does not need to be displayed verbatim on the site, but the AI must understand it so that the site's structure, tone, and feature set make business sense:

- The owner is a solo/small-team mobile board-repair technician who wants to move fully away from manual, in-person-only order taking and off of no-code website builders (no WordPress), toward a **fully custom, AI-assisted operation**: custom website + an AI-driven intake/processing system + an automated SMS notification system.
- The site is being built **in advance**, because the owner will be away (e.g., at university) for a few months. When they return, they want to launch "heavy": collect all pending family/referral orders immediately, work part-time at a partner repair shop to gain experience and income, and be able to **outsource repairs they can't personally do** to a trusted senior technician/mentor, take a margin, and still deliver to the end customer under the KaraFix brand.
- Because of this, the platform must support:
  - A clear, trustworthy **customer-facing intake and tracking experience** (so customers feel confident sending in a device sight-unseen).
  - **Default/transparent pricing** so customers self-qualify before contacting.
  - Elements that visually prove technical seriousness (animated diagnostics visuals, hardware-testing language, certifications/QC badges, warranty terms).
  - A **ticket + status pipeline** flexible enough to represent multi-party handling (received by KaraFix → possibly forwarded to a partner technician → returned → QC → delivered) without exposing that complexity to the customer — the customer just sees clean status steps.
  - Automated **SMS/agent-driven** customer updates tied to each status change, reducing the owner's manual communication load.

---

## 4. Design System

### 4.1 Color Palette
- **Base:** Near-black backgrounds — `zinc-950` / `black` (`#000000`, `#09090b`)
- **Surface panels:** `zinc-900/40`, `zinc-900/30`, `zinc-950/60` (semi-transparent dark glass panels with `backdrop-blur`)
- **Borders:** `zinc-800`, `zinc-800/80` at rest; `purple-500/40–50` on hover/active
- **Primary accent (Neon Purple):** `purple-500` / `purple-600` (`#a855f7` family), used for CTAs, active states, glows, icons, progress indicators
- **Gradient accent:** `from-purple-400 via-fuchsia-300 to-indigo-400` for hero highlight text
- **Status colors:** emerald/green for success & "fast/tested" badges, purple for "in progress," zinc/gray for pending/inactive
- **Text:** white/`zinc-100` for headings, `zinc-400`/`zinc-300` for body copy, `zinc-500` for muted/meta text

### 4.2 Typography
- Bold, tight-tracking headlines (`font-extrabold` / `font-black`, `tracking-tight` or `tracking-widest` for eyebrow labels)
- Monospace font (`font-mono`) for technical data: order codes, voltages, measurements, timestamps, tracking codes — reinforces the "engineering console" feel
- Small uppercase eyebrow labels above section headings (e.g., "Next-Gen Diagnostics Engine")

### 4.3 Motion & Interaction Language
- Soft glows (`blur-3xl`, radial gradients) behind key panels, never harsh
- Hover states: border color shifts to purple, subtle scale, shadow glow (`shadow-[0_0_40px_-10px_rgba(168,85,247,0.3)]`)
- 3D tilt/parallax on feature cards (see TiltCard, Section 7.1)
- Spring-based Framer Motion transitions for anything that moves (carousels, underlines, status changes) — avoid linear/robotic easing
- A subtle animated pulse dot (`animate-pulse`) to indicate "live" data (live chat online, live tracking active)

### 4.4 Layout Language
- Bento-grid and asymmetrical card grids are the primary layout pattern for "proof of expertise" sections (not plain 3-column symmetric grids everywhere — mix it up per Section 6/7)
- Rounded corners are generous: `rounded-2xl` to `rounded-3xl`
- Background grid/dot patterns (`radial-gradient` dot grid, faint linear grid with radial mask) used sparingly behind hero/feature sections for a "PCB schematic" texture feel

---

## 5. Tech Stack & Project Setup

The AI must build this as a **custom-coded** application — explicitly avoid WordPress, Webflow, or any no-code/low-code page builder.

**Required stack:**
- **Framework:** Next.js (App Router), TypeScript
- **Styling:** Tailwind CSS (Dark Mode enabled by default, this is a dark-first brand)
- **Component system:** shadcn/ui conventions (`/components/ui/` folder, `cn()` utility from `@/lib/utils`)
- **Animation:** Framer Motion
- **Icons:** lucide-react
- **3D:** `@splinetool/react-spline` + `@splinetool/runtime` (for the interactive 3D character)
- **RTL / Persian language:** This is a **Persian-only (Farsi), right-to-left** site — see the ⚠️ Critical Language Requirement box at the top of this document for the full rule set. Configure Tailwind + the root HTML `dir="rtl"` and `lang="fa"`, and use a proper Persian-optimized font (e.g., Vazirmatn, Yekan Bakh, or similar variable font) for all Persian body/heading text, while keeping `font-mono` (Latin) strictly limited to the sparse technical/lab-style readouts already shown in the component code (voltages, resistances, tracking codes) — never for anything a customer needs to read to understand or use the site.

**Setup instructions the AI should follow if the project doesn't already exist:**
1. Scaffold with `npx create-next-app@latest` (TypeScript, Tailwind, App Router: yes; src directory: optional).
2. Initialize shadcn/ui: `npx shadcn@latest init` — confirm the default component path resolves to `/components/ui`. If it does not, explicitly create that folder structure, because every component in Section 7 assumes imports of the form `@/components/ui/<name>` and `@/lib/utils` (the `cn()` helper). This convention must be respected exactly so all components interoperate.
3. Install dependencies:
   ```bash
   npm install framer-motion lucide-react @splinetool/runtime @splinetool/react-spline
   ```
4. Add the shadcn `card` primitive: `npx shadcn@latest add card` (or copy it manually from Section 7.2 dependencies).
5. Confirm Tailwind dark mode is set to `class` or `media` as appropriate, and that the whole app defaults to the dark theme described in Section 4.

---

## 6. Site Architecture — Section-by-Section Build Order

Build the homepage as a single scrollable page composed of the following sections, **in this order**, unless noted otherwise. For each, the specific component to use is referenced back to Section 7.

### 6.1 Hero — Scroll-Driven "Board Reveal" Video
- Full-viewport hero section, pinned/sticky while scrolling (Apple-style scroll-scrubbed reveal — see the **ScrollBoardReveal** component, Section 7.12a, for the full video brief and implementation).
- Content: an AI-generated (or professionally shot) macro video showing a phone slowly disassembling — starting fully closed, and as the user scrolls down, the back cover, battery, and shielding progressively separate to reveal the bare logic board, finishing exposed right as the viewport reaches the **Repair Request** section below. Full video-generation prompt and frame-extraction steps are in Section 7.12a.
- Implementation: the sequence is scrubbed via a scroll-position-driven `<canvas>` frame renderer (not raw `<video>.currentTime`, which is unreliable across Safari/iOS) — see `ScrollBoardReveal` for the complete component, including a `prefers-reduced-motion` fallback.
- Overlaid on top: the brand lockup using the **Animated Underline** component (Section 7.9) — e.g., "مرکز تخصصی جراحی و تعمیرات **بردهای الکترونیکی موبایل**" with the animated underline swoop beneath the highlighted phrase, plus the KaraFix logo/name and tagline.
- Primary CTA button leading straight into the Repair Request section: "ثبت درخواست تعمیر" (Submit a Repair Request).

### 6.2 Repair Request Section (Ticket Intake)
This is the functional core of the site.
- A form where the customer selects device brand/model, describes the issue, uploads photos (optional), and enters contact info.
- **Beside** the form (desktop: side-by-side; mobile: stacked below), place the **interactive 3D character** built with the Spline scene component (Section 7.3). This character should feel alive/interactive — its purpose is to visually communicate to the user: *"someone (a real technician / our system) is about to look at this and handle it automatically."* Treat it as a friendly "AI diagnostics assistant" mascot standing next to the intake form.
- Small **TiltCard**-based info chips (Section 7.1) can float around the form (e.g., "۹۰ روز گارانتی," "تست ۱۰۰٪ قبل از تحویل," "پاسخ در کمتر از ۲۴ ساعت") — each one tilts in 3D and shows a spotlight on hover/touch, reinforcing the premium interactive feel.
- On submit: generate a ticket (see 6.3).

### 6.3 Ticket Generation (Train-Ticket Style)
- Immediately after submission, show the customer a **stylized ticket** — visually referencing a train/boarding-pass ticket (perforated/torn edge styling, a barcode or QR/tracking-code block, monospace tracking code, "boarding-pass" stub layout).
- This ticket is not just a receipt — it's the container for the **live status/process timeline**, built with the **RepairStatusCard** component (Section 7.5): received → under diagnosis → in repair (with technician notes) → QC testing → packed/ready → shipped/delivered.
- The ticket should be viewable again anytime via a **tracking code lookup** (see the Footer's quick-tracking input, Section 7.4, and replicate that lookup pattern as a dedicated `/tracking` page or modal).

### 6.4 Live Chat
- Persistent chat launcher (bottom corner) available site-wide, especially visible from the ticket/tracking view, so customers can ask a human/agent about their repair status in real time.
- Not detailed as a specific component below — implement as a standard floating chat widget (or integrate a third-party chat SDK) styled to match the dark/purple system (dark panel, purple accent send button, `animate-pulse` "online" indicator, consistent with the rest of the palette).

### 6.5 Live Workshop / Diagnostics Dashboard (Trust/Proof Section)
- Use the **VetraRepairHub** bento-dashboard component (Section 7.6) as a "look inside our workshop" trust-building section — tabs for Overview / Hardware Diagnostics / Live Tracking, showing simulated live readouts (current draw, bootloader status, power-path resistance), a warranty card, and quick metric tiles (average turnaround time, board-repair success rate, QC pass rate).
- Purpose: prove technical seriousness with live-feeling data visuals, not just marketing copy.

### 6.6 Services Showcase — 3D Coverflow Carousel
- Use the **CoverflowServices** 3D carousel (Section 7.10) to showcase the specific repair services offered: IC/chipset repair, LCD glass replacement (OCA lamination), full motherboard swap, water-damage recovery, NAND/serial reprogramming, etc. Each card flips/rotates in 3D coverflow style and is clickable/swipeable.

### 6.7 Why Choose Us — Feature Sections
Pick **one or combine two** of the following three feature-grid patterns (all provided fully in Section 7) depending on how much content density is needed — the AI should choose whichever best avoids repeating the same 3-column card layout twice on one page:
- **FeaturesEight** (Section 7.7): simple, clean icon+text 3-column feature grid — good for a first "why us" pass.
- **GridFeatureCards** (Section 7.8): grid-pattern background, larger cards with a "learn more" link row — good for deeper trust topics (data privacy, tooling, QC checklist).
- **FeaturesGridBento** (Section 7.11): asymmetric bento layout — best used specifically for the *technical specialty* callouts (water damage recovery, multi-layer board repair, NAND/serial programming, B2B/partner-shop repair intake).

Recommendation: use **FeaturesEight** early (general trust reasons) and **FeaturesGridBento** later (deep technical specialties), skipping GridFeatureCards unless a third distinct grid is genuinely needed — avoid visual repetition.

### 6.8 Pricing
- Use the **RepairPricingTable** component (Section 7.7... see 7.12) — a toggle between device tiers (Flagship vs. Mid-range) switching all displayed prices, three-tier card layout with the middle "most requested" plan visually highlighted.

### 6.9 Blog / Articles (Optional, for SEO/authority)
- Reference design only (no code was provided for this one — the AI must design it fresh in the same dark/purple system): a **blog post card** grid, referencing the visual pattern at `21st.dev/@aghasisahakyan1/components/blog-post-card` (image top, category tag, title, excerpt, author/date meta). Populate with repair-tips / diagnostics-explainer article stubs.

### 6.10 Footer
- Use the **FooterSection** component (Section 7.4) — remember to rebrand from `iFIX PRO` to `KaraFix` as noted in Section 2. Includes: brand blurb, quick links to specific services, direct contact details, and a **quick tracking-code lookup** input (mirrors the ticket-tracking flow from 6.3), plus a large ambient background wordmark and legal/copyright row.

---

## 7. Component Library (Full Source + Integration Instructions)

For **every** component below, the AI must follow this integration pattern unless stated otherwise:

> You are given a task to integrate an existing React component in the codebase.
> The codebase should support: shadcn project structure, Tailwind CSS, TypeScript (plus Framer Motion / lucide-react where noted).
> If it doesn't, set up the project accordingly first (see Section 5).
> Determine the default component path. If it is not `/components/ui`, create that folder — this convention is required because every component below imports siblings via `@/components/ui/...` and shares `@/lib/utils`'s `cn()` helper.

### 7.1 TiltCard — Interactive 3D Hover Card
**Path:** `/components/ui/tilt-card.tsx`
**Use for:** floating info chips beside the repair-request form (Section 6.2), and anywhere a small interactive "proof point" card is needed.

```tsx
"use client"

import { useRef, useState, useCallback } from "react"
import { cn } from "@/lib/utils"

export interface TiltCardProps {
  /** Maximum tilt angle in degrees */
  tiltLimit?: number
  /** Scale factor on hover */
  scale?: number
  /** Perspective distance in pixels */
  perspective?: number
  /** Tilt direction: "gravitate" follows cursor, "evade" tilts away */
  effect?: "gravitate" | "evade"
  /** Show a spotlight that follows the cursor on hover */
  spotlight?: boolean
  /** Additional class name */
  className?: string
  /** Additional inline styles */
  style?: React.CSSProperties
  /** Card content */
  children?: React.ReactNode
}

export function TiltCard({
  tiltLimit = 15,
  scale = 1.05,
  perspective = 1200,
  effect = "evade",
  spotlight = true,
  className,
  style,
  children,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState(
    `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`
  )
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)

  const dir = effect === "evade" ? -1 : 1

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      const el = cardRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      const xRot = (py - 0.5) * (tiltLimit * 2) * dir
      const yRot = (px - 0.5) * -(tiltLimit * 2) * dir
      setTransform(
        `perspective(${perspective}px) rotateX(${xRot}deg) rotateY(${yRot}deg) scale3d(${scale}, ${scale}, ${scale})`
      )
      if (spotlight) {
        setSpotlightPos({ x: px * 100, y: py * 100 })
      }
    },
    [tiltLimit, scale, perspective, dir, spotlight]
  )

  const handlePointerEnter = useCallback(() => {
    setIsHovered(true)
  }, [])

  const handlePointerLeave = useCallback(() => {
    setTransform(
      `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`
    )
    setIsHovered(false)
  }, [perspective])

  return (
    <div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("will-change-transform relative overflow-hidden", className)}
      style={{
        transform,
        transition: "transform 0.2s ease-out",
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {children}
      {spotlight && (
        <div
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          style={{ opacity: isHovered ? 1 : 0, transition: "opacity 0.3s" }}
        >
          <div
            className="absolute w-[200%] h-[200%] rounded-full opacity-100 dark:opacity-50"
            style={{
              left: `${spotlightPos.x}%`,
              top: `${spotlightPos.y}%`,
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 40%)",
            }}
          />
        </div>
      )}
    </div>
  )
}
```

**Demo usage:**
```tsx
"use client";

import { TiltCard } from "@/components/ui/tilt-card";

function Demo() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-background p-8">
      <TiltCard className="w-[340px] rounded-3xl border bg-card p-7 shadow-2xl">
        <div className="relative z-20">
          <div className="mb-16 flex items-center justify-between">
            <span className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">
              Interactive
            </span>
            <span className="text-sm text-muted-foreground">3D hover</span>
          </div>
          <h3 className="text-3xl font-semibold tracking-tight">Tilt Card</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Move the cursor across the card to bend perspective and reveal the
            spotlight.
          </p>
        </div>
      </TiltCard>
    </div>
  );
}

export default { Demo };
```

---

### 7.2 Interactive 3D Character (Spline Scene) — for the Repair Request section
**Path:** `/components/ui/splite.tsx`
**Dependencies:** `@splinetool/runtime`, `@splinetool/react-spline`, `framer-motion`
**Use for:** the interactive, animated 3D assistant/character placed beside the repair-request form (Section 6.2) — the intent is to make the user feel that "someone/something" is actively about to process their request automatically.

```tsx
'use client'

import { Suspense, lazy } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <span className="loader"></span>
        </div>
      }
    >
      <Spline
        scene={scene}
        className={className}
      />
    </Suspense>
  )
}
```

**Demo usage (pairs with Spotlight + shadcn Card, Section 7.2.1 and 7.2.2):**
```tsx
'use client'

import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"

export function SplineSceneBasic() {
  return (
    <Card className="w-full h-[500px] bg-black/[0.96] relative overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      <div className="flex h-full">
        {/* Left content */}
        <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
            Interactive 3D
          </h1>
          <p className="mt-4 text-neutral-300 max-w-lg">
            Bring your UI to life with beautiful 3D scenes. Create immersive experiences
            that capture attention and enhance your design.
          </p>
        </div>

        {/* Right content */}
        <div className="flex-1 relative">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </Card>
  )
}
```
> **Note for the AI:** the placeholder `scene` URL above is a generic demo asset. For production, source or commission a Spline scene of a small robotic/engineering "assistant" character (e.g., a floating diagnostic drone, robotic arm, or friendly circuit-themed mascot) that fits the KaraFix dark/purple engineering aesthetic, and swap the `scene` prop for that asset's URL.

#### 7.2.1 Dependency: Spotlight
**Path:** `/components/ui/spotlight.tsx`
```tsx
'use client';
import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useSpring, useTransform, SpringOptions } from 'framer-motion';
import { cn } from '@/lib/utils';

type SpotlightProps = {
  className?: string;
  size?: number;
  springOptions?: SpringOptions;
};

export function Spotlight({
  className,
  size = 200,
  springOptions = { bounce: 0 },
}: SpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [parentElement, setParentElement] = useState<HTMLElement | null>(null);

  const mouseX = useSpring(0, springOptions);
  const mouseY = useSpring(0, springOptions);

  const spotlightLeft = useTransform(mouseX, (x) => `${x - size / 2}px`);
  const spotlightTop = useTransform(mouseY, (y) => `${y - size / 2}px`);

  useEffect(() => {
    if (containerRef.current) {
      const parent = containerRef.current.parentElement;
      if (parent) {
        parent.style.position = 'relative';
        parent.style.overflow = 'hidden';
        setParentElement(parent);
      }
    }
  }, []);

  const handleMouseMove = useCallback(
    (event: MouseEvent) => {
      if (!parentElement) return;
      const { left, top } = parentElement.getBoundingClientRect();
      mouseX.set(event.clientX - left);
      mouseY.set(event.clientY - top);
    },
    [mouseX, mouseY, parentElement]
  );

  useEffect(() => {
    if (!parentElement) return;

    parentElement.addEventListener('mousemove', handleMouseMove);
    parentElement.addEventListener('mouseenter', () => setIsHovered(true));
    parentElement.addEventListener('mouseleave', () => setIsHovered(false));

    return () => {
      parentElement.removeEventListener('mousemove', handleMouseMove);
      parentElement.removeEventListener('mouseenter', () => setIsHovered(true));
      parentElement.removeEventListener('mouseleave', () =>
        setIsHovered(false)
      );
    };
  }, [parentElement, handleMouseMove]);

  return (
    <motion.div
      ref={containerRef}
      className={cn(
        'pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops),transparent_80%)] blur-xl transition-opacity duration-200',
        'from-zinc-50 via-zinc-100 to-zinc-200',
        isHovered ? 'opacity-100' : 'opacity-0',
        className
      )}
      style={{
        width: size,
        height: size,
        left: spotlightLeft,
        top: spotlightTop,
      }}
    />
  );
}
```

#### 7.2.2 Dependency: shadcn Card primitive
**Path:** `/components/ui/card.tsx`
```tsx
import * as React from "react"

import { cn } from "@/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      className,
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className,
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
```

**Install command for this component group:**
```bash
npm install @splinetool/runtime @splinetool/react-spline framer-motion
```

---

### 7.3 VetraRepairHub — Live Workshop / Diagnostics Bento Dashboard
**Path:** `/components/ui/vetra-hub.tsx`
**Reference inspiration:** [vetra-app.vercel.app](https://vetra-app.vercel.app/)
**Use for:** Section 6.5, the "look inside our workshop" trust section, with tabbed Overview / Diagnostics / Live Tracking views.

```tsx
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
```

---

### 7.4 FooterSection
**Path:** `/components/ui/footer-section.tsx`
**Reference inspiration:** [21st.dev/@sshahaider/components/footer-section](https://21st.dev/@sshahaider/components/footer-section)
**Use for:** Section 6.10. **Remember to rebrand `iFIX PRO` / `iFIX REPAIR` → `KaraFix` / `کارافیکس`** and update the address/phone placeholders with real business info.

```tsx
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
            <span>© 2026 تمامی حقوق برای مرکز خدمات تخصصی موبایل کارافیکس محفوظ است.</span>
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
```

---

### 7.5 RepairStatusCard — Train-Ticket-Style Live Process Timeline
**Path:** `/components/ui/repair-status-steps.tsx`
**Reference inspiration:** [21st.dev/@kristen17/components/course-design-cards](https://21st.dev/@kristen17/components/course-design-cards)
**Use for:** Section 6.3 — the core status pipeline shown inside the generated ticket, and again on the standalone tracking page/modal.

```tsx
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
```

> **Integration note for the "train ticket" visual wrapper:** `RepairStatusCard` provides the *status timeline* content. Wrap it in a separate `TicketShell` component (to be authored by the AI, no existing code provided) that adds: a perforated/torn-edge top strip, a dashed divider mimicking a ticket stub, and a monospace tracking/barcode block — reusing the same dark/purple palette. Combine `TicketShell` + `RepairStatusCard` for the full Section 6.3 experience.

---

### 7.6 RepairPricingTable — Pricing with Device-Tier Toggle
**Path:** `/components/ui/repair-pricing.tsx`
**Reference inspiration:** [efferd.com/pricing#pricing-4](https://efferd.com/pricing#pricing-4)
**Use for:** Section 6.8.

```tsx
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
```

---

### 7.7 FeaturesEight — Simple Icon+Text Feature Grid
**Path:** `/components/ui/features-eight.tsx`
**Reference inspiration:** [21st.dev/@meschacirung/components/features-8](https://21st.dev/@meschacirung/components/features-8)
**Use for:** Section 6.7 (first "why choose us" pass).

```tsx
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
```

---

### 7.8 GridFeatureCards — Grid-Pattern Background Feature Cards
**Path:** `/components/ui/grid-feature-cards.tsx`
**Reference inspiration:** [21st.dev/@sshahaider/components/grid-feature-cards](https://21st.dev/@sshahaider/components/grid-feature-cards)
**Use for:** Section 6.7 (optional, if a third distinct feature grid is genuinely needed — otherwise skip to avoid repetition).

```tsx
"use client"

import React from "react"
import { ShieldCheck, Cpu, Database, Wrench, ArrowUpRight, Activity } from "lucide-react"

export function GridFeatureCards() {
  return (
    <section className="relative w-full py-20 px-6 bg-black text-zinc-100 overflow-hidden">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a15_1px,transparent_1px),linear-gradient(to_bottom,#27272a15_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-800/40 text-purple-300 text-xs font-mono mb-3">
              <Activity className="w-3.5 h-3.5"/> High-End Diagnostics
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              استانداردهای مهندسی برد
            </h2>
          </div>
          <p className="text-xs md:text-sm text-zinc-400 max-w-md">
            ما قطعات را بی‌دلیل عوض نمی‌کنیم؛ ابتدا ریشه عیب را در شماتیک شناسایی کرده و تنها قطعه آسیب‌دیده را ترمیم می‌کنیم.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Card 1 */}
          <div className="relative rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-8 hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between group overflow-hidden">
            <div className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 bg-purple-600/10 rounded-full blur-2xl group-hover:bg-purple-600/20 transition" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 text-purple-400 flex items-center justify-center mb-6">
                <Database className="w-6 h-6"/>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">حفاظت ۱۰۰٪ از داده‌ها</h3>
              <p className="text-xs text-zinc-400 leading-6">
                فرآیند تعمیرات سخت‌افزاری ما بدون نیاز به پسورد ورودی گوشی و بدون دستکاری حافظه داخلی انجام می‌گیرد.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-zinc-900 flex items-center justify-between text-xs text-purple-400 font-semibold">
              <span>خط مشی امنیت اطلاعات</span>
              <ArrowUpRight className="w-4 h-4"/>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-8 hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between group overflow-hidden">
            <div className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 bg-purple-600/10 rounded-full blur-2xl group-hover:bg-purple-600/20 transition" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 text-purple-400 flex items-center justify-center mb-6">
                <Cpu className="w-6 h-6"/>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">شابلون و پایه‌سازی CNC</h3>
              <p className="text-xs text-zinc-400 leading-6">
                استفاده از شابلون‌های مگنتی استیل ضدزنگ و خمیر قلع درجه یک مکانیک برای دوام مادام‌العمر چیپست‌ها.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-zinc-900 flex items-center justify-between text-xs text-purple-400 font-semibold">
              <span>مشاهده ابزارآلات کارگاه</span>
              <ArrowUpRight className="w-4 h-4"/>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-8 hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between group overflow-hidden">
            <div className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 bg-purple-600/10 rounded-full blur-2xl group-hover:bg-purple-600/20 transition" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 text-purple-400 flex items-center justify-center mb-6">
                <Wrench className="w-6 h-6"/>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">تست قبل از تحویل (QC)</h3>
              <p className="text-xs text-zinc-400 leading-6">
                تست کامل ژیروسکوپ، فیس‌آیدی، شارژ سریع، حرارت باتری و آنتن‌دهی در اتاقک ایزوله قبل از ارسال نهایی.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-zinc-900 flex items-center justify-between text-xs text-purple-400 font-semibold">
              <span>چک‌لیست تست کنترل کیفیت</span>
              <ArrowUpRight className="w-4 h-4"/>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
```

---

### 7.9 AnimatedUnderline — Animated Underline Text (for logo/hero tagline)
**Path:** `/components/ui/animated-underline.tsx`
**Reference inspiration:** [21st.dev/@anurag-mishra22/components/animated-underline-text-one](https://21st.dev/@anurag-mishra22/components/animated-underline-text-one)
**Dependency:** Framer Motion
**Use for:** Section 6.1 — the hero brand headline, drawing an animated underline swoop beneath the highlighted phrase.

```tsx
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
```

---

### 7.10 FeaturesGridBento — Asymmetric Bento Grid for Technical Specialties
**Path:** `/components/ui/features-grid-bento.tsx`
**Reference inspiration:** [21st.dev/@mokshithcodez/components/featuresgrid](https://21st.dev/@mokshithcodez/components/featuresgrid)
**Use for:** Section 6.7 (second pass — deep technical specialty callouts: water damage, multi-layer board repair, NAND/serial programming, B2B partner intake).

```tsx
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
          <div className="lg:col-span-5 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-8 flex flex-col justify-between hover:border-purple-500/40 transition relative">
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
```

---

### 7.11 CoverflowServices — 3D Coverflow Carousel of Services
**Path:** `/components/ui/coverflow-services.tsx`
**Reference inspiration:** [21st.dev/@dg.singh252525/components/3-d-coverflow-carousel](https://21st.dev/@dg.singh252525/components/3-d-coverflow-carousel)
**Dependency:** Framer Motion
**Use for:** Section 6.6 — the services showcase (IC repair, LCD replacement, board swap, water damage, NAND programming, etc.).

```tsx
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
```

---

### 7.12a ScrollBoardReveal — Apple-Style Scroll-Scrubbed Hero (Board Teardown Video)
**Path:** `/components/ui/scroll-board-reveal.tsx`
**Use for:** Section 6.1 — the pinned scroll-driven hero that reveals the phone board frame-by-frame as the user scrolls.

**Video asset brief (give this to a video-generation AI or a videographer first):**
> A generic, unbranded smartphone floats and rotates slowly in a pitch-black studio void, lit by a single cool-white key light from above and a soft violet/purple rim light from behind (matching hex `#a855f7`). Camera holds a locked, slow dolly-in the entire time, shallow depth of field, macro lens feel. Sequence: (1) phone fully closed, back glass intact, rotating gently; (2) the back glass silently detaches and drifts backward out of frame; (3) the battery and EMI shielding plates lift and separate, drifting outward on subtle diverging paths; (4) the bare logic board is fully exposed — gold traces, chips, and solder points visible in crisp macro detail, with 2–3 IC chips emitting a faint pulsing violet glow (implying active diagnostics); (5) camera finishes pushed in tight on the board, framed with negative space on one side for text/CTA overlay. No hands, no people, no visible brand logos on the phone. Grade: near-monochrome dark, with the only saturated color being the violet glow. Duration: 8–10 seconds, 30fps.

**Why a frame sequence instead of `<video>` scrubbing:** scrubbing `video.currentTime` via scroll is unreliable across Safari/iOS and causes visible stutter. The Apple-style effect instead pre-loads a numbered image sequence and draws the correct frame to a `<canvas>` based on scroll progress. Extract frames from the generated video with:
```bash
ffmpeg -i board-reveal.mp4 -vf fps=30 public/board-reveal/frame-%04d.webp
```
Aim for 200–300 frames, WebP format, and know the exact `frameCount` before wiring up the component below.

```tsx
"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

export interface ScrollBoardRevealProps {
  /** Path pattern to frames, e.g. "/board-reveal/frame-%04d.webp" */
  framePathPattern: string
  /** Total number of frames in the sequence */
  frameCount: number
  /** How many viewport-heights tall the scroll-pinned section should be (controls reveal speed) */
  scrollLengthVh?: number
  /** Content rendered on top of the canvas (headline, CTA) */
  children?: React.ReactNode
  className?: string
}

export function ScrollBoardReveal({
  framePathPattern,
  frameCount,
  scrollLengthVh = 400,
  children,
  className,
}: ScrollBoardRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const currentFrameRef = useRef(0)
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  // Respect prefers-reduced-motion: skip the scrubbing entirely, show final frame statically
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])

  // Preload every frame
  useEffect(() => {
    let loadedCount = 0
    const images: HTMLImageElement[] = []

    const pad = (n: number) => String(n).padStart(4, "0")

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image()
      img.src = framePathPattern.replace("%04d", pad(i))
      img.onload = () => {
        loadedCount++
        if (loadedCount === frameCount) setImagesLoaded(true)
      }
      images.push(img)
    }
    imagesRef.current = images

    return () => {
      imagesRef.current = []
    }
  }, [framePathPattern, frameCount])

  // Draw the frame matching current scroll progress
  useEffect(() => {
    if (!imagesLoaded || reducedMotion) return

    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const drawFrame = (index: number) => {
      const img = imagesRef.current[index]
      if (!img) return
      const canvasRatio = canvas.width / canvas.height
      const imgRatio = img.width / img.height
      let drawWidth = canvas.width
      let drawHeight = canvas.height
      if (imgRatio > canvasRatio) {
        drawHeight = canvas.height
        drawWidth = drawHeight * imgRatio
      } else {
        drawWidth = canvas.width
        drawHeight = drawWidth / imgRatio
      }
      const x = (canvas.width - drawWidth) / 2
      const y = (canvas.height - drawHeight) / 2
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, x, y, drawWidth, drawHeight)
    }

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const rect = container.getBoundingClientRect()
        const scrollableHeight = container.offsetHeight - window.innerHeight
        const scrolled = Math.min(Math.max(-rect.top, 0), scrollableHeight)
        const progress = scrollableHeight > 0 ? scrolled / scrollableHeight : 0
        const frameIndex = Math.min(
          frameCount - 1,
          Math.floor(progress * frameCount)
        )
        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex
          drawFrame(frameIndex)
        }
        ticking = false
      })
    }

    drawFrame(0)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [imagesLoaded, reducedMotion, frameCount])

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full bg-black", className)}
      style={{ height: `${scrollLengthVh}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {reducedMotion ? (
          // Reduced-motion fallback: static final frame, no scroll-driven animation
          <img
            src={framePathPattern.replace("%04d", String(frameCount).padStart(4, "0"))}
            alt="Exposed mobile phone logic board, ready for diagnostics"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        )}

        {/* Loading state while frames preload */}
        {!imagesLoaded && !reducedMotion && (
          <div className="absolute inset-0 flex items-center justify-center bg-black">
            <span className="text-xs font-mono text-purple-400 tracking-widest uppercase">
              در حال بارگذاری...
            </span>
          </div>
        )}

        {/* Foreground content: headline, tagline, CTA */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end pb-16 z-10">
          <div className="pointer-events-auto">{children}</div>
        </div>
      </div>
    </div>
  )
}
```

**Usage in the hero section** (combining with `AnimatedUnderline`, Section 7.9):
```tsx
"use client"

import { ScrollBoardReveal } from "@/components/ui/scroll-board-reveal"
import { AnimatedUnderline } from "@/components/ui/animated-underline"

export function HeroSection() {
  return (
    <ScrollBoardReveal
      framePathPattern="/board-reveal/frame-%04d.webp"
      frameCount={240}
      scrollLengthVh={400}
    >
      <div className="flex flex-col items-center gap-6 px-4 text-center">
        <AnimatedUnderline
          text="مرکز تخصصی جراحی و تعمیرات"
          highlightText="بردهای الکترونیکی موبایل"
        />
        <button className="px-8 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold shadow-[0_0_40px_-10px_rgba(168,85,247,0.6)] transition">
          ثبت درخواست تعمیر
        </button>
      </div>
    </ScrollBoardReveal>
  )
}
```

**Integration notes for the AI:**
- `scrollLengthVh={400}` means the user scrolls 4x the viewport height while the section stays pinned (`sticky`) and the reveal plays out — tune this number to control reveal speed; too short feels rushed, too long feels sluggish. 300–500vh is a reasonable range.
- The frame count and `framePathPattern` must match exactly what came out of the `ffmpeg` extraction step above.
- On mobile, consider reducing `scrollLengthVh` (e.g., 250) since users scroll faster with touch, and touch-scroll jank is more noticeable with long pins — test on real devices.
- The `prefers-reduced-motion` fallback shows only the final static frame (fully exposed board) with the headline overlay, so the page is still fully functional and non-jarring for users with that OS setting.
- Preload strategy shown here loads all frames eagerly on mount; for production, consider a lightweight loading placeholder (blurred first frame) and/or lazy-loading frames in chunks if 240+ WebP images impact initial load time — measure with Lighthouse and adjust.

---

### 7.12 Blog Post Card — Reference Only (design fresh; no source code provided)
**Reference inspiration:** [21st.dev/@aghasisahakyan1/components/blog-post-card](https://21st.dev/@aghasisahakyan1/components/blog-post-card)
**Use for:** Section 6.9. Build a new component `/components/ui/blog-post-card.tsx` following that reference's layout pattern (cover image, category pill, title, short excerpt, author/date meta row) but restyled fully into the KaraFix dark/neon-purple system established above — do not import any code from the reference site directly, design it to match Sections 4 and 7's visual conventions.

### 7.13 Additional Saved Design Reference
**Reference (style inspiration only, no code):** [efferd.com/pricing#pricing-4](https://efferd.com/pricing#pricing-4) — already reflected in the `RepairPricingTable` component above (Section 7.6); keep this link on hand if further pricing-page iterations are needed.

---

## 8. External Design References — Master List

Keep this list available to the AI throughout the build for visual/interaction inspiration (do not scrape or copy code from these — they are used for direction only, except where full source was explicitly provided above):

| Reference | Used for |
|---|---|
| `https://vetra-app.vercel.app/` | VetraRepairHub bento dashboard direction |
| `21st.dev/@sshahaider/components/footer-section` | Footer layout |
| `21st.dev/@aghasisahakyan1/components/blog-post-card` | Blog/article card layout |
| `21st.dev/@kristen17/components/course-design-cards` | Status/step timeline card pattern |
| `efferd.com/pricing#pricing-4` | Pricing table layout |
| `21st.dev/@meschacirung/components/features-8` | Feature grid #1 |
| `21st.dev/@sshahaider/components/grid-feature-cards` | Feature grid #2 (grid-pattern bg) |
| `21st.dev/@mokshithcodez/components/featuresgrid` | Feature grid #3 (asymmetric bento) |
| `21st.dev/@dg.singh252525/components/3-d-coverflow-carousel` | Services 3D carousel |
| `21st.dev/@anurag-mishra22/components/animated-underline-text-one` | Animated underline under hero logotype |

---

## 9. Backend & Automation Requirements (Beyond Frontend Components)

These are not React components but must be planned for as part of the overall system, since they are core to the business model described in Section 3:

1. **Ticket/Order data model:** ticket ID (e.g., `FIX-XXXXX` format matching the mono-styled tracking codes seen in the components above), device info, issue description, customer contact, current status (mapped 1:1 to the `StepItem["status"]` values used in `RepairStatusCard`), timestamps per status change, optional technician notes, and an internal-only field for whether the repair was outsourced to a partner technician (never shown to the customer).
2. **Status update triggers:** whenever a ticket's status changes (in the admin/technician dashboard — out of scope for this prompt but should be planned as a companion internal tool), it must:
   - Update the customer-facing tracking view (Section 6.3 / footer quick-lookup) in real time or on next load.
   - Fire an **automated SMS** to the customer's phone number with a templated message reflecting the new status (e.g., "دستگاه شما آماده تحویل است — می‌توانید مراجعه کنید"). This is the "agent" system referenced in the business context — design the ticket schema so this trigger can hook in cleanly (e.g., a status-change webhook/event).
3. **Live chat backend:** connect the floating chat widget (Section 6.4) to either a lightweight self-hosted chat backend or a third-party live-chat SDK, tagged with the customer's ticket ID when available so support conversations are linked to their order.
4. **Tracking lookup endpoint:** a simple public endpoint/page (`/tracking?code=FIX-XXXXX` or similar) that renders the `RepairStatusCard` for a given code, reused by both the footer's quick-lookup input and any SMS deep-links.

---

## 10. Build Order Checklist (Summary for the AI)

1. Set up the Next.js + TypeScript + Tailwind (dark-first, RTL) + shadcn project (Section 5).
2. Install all dependencies: `framer-motion`, `lucide-react`, `@splinetool/runtime`, `@splinetool/react-spline`.
3. Establish the global design tokens from Section 4 (colors, fonts, spacing/radius scale) in `tailwind.config` and global CSS.
4. Build/copy all components from Section 7 into `/components/ui/`.
5. Assemble the homepage in the exact section order from Section 6 (Hero → Repair Request + 3D Character → Ticket/Status → Live Chat → Workshop Dashboard → Services Carousel → Feature sections → Pricing → Blog → Footer).
6. Rebrand every instance of `iFIX PRO` / `iFIX REPAIR` to `KaraFix` / `کارافیکس` (Section 2).
7. Build the standalone `/tracking` page reusing `RepairStatusCard` + a new `TicketShell` wrapper (Section 7.5 note).
8. Stub out the backend/automation hooks described in Section 9 so the frontend has clear integration points, even if actual SMS/chat providers are wired up in a later phase.
9. QA pass: verify RTL rendering, dark-mode consistency, hover/tilt/carousel interactions on both desktop and touch devices, and that all Persian digits/text render correctly alongside the monospace English/numeric elements.
