"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, Play, Sparkles, Zap } from "lucide-react"

const FLOATING_BADGES = [
  { label: "Midjourney", color: "from-violet-500 to-purple-600", delay: 0 },
  { label: "FLUX", color: "from-blue-500 to-cyan-600", delay: 0.1 },
  { label: "SDXL", color: "from-emerald-500 to-teal-600", delay: 0.2 },
  { label: "JSON", color: "from-amber-500 to-orange-600", delay: 0.3 },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-indigo-600/8 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300 mb-8"
        >
          <Sparkles className="h-3 w-3" />
          Powered by LLaVA Vision AI
          <span className="ml-1 rounded-full bg-violet-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">NEW</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight"
        >
          Transform Any Image
          <br />
          <span className="gradient-text">Into Perfect AI Prompts</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          Upload any image and instantly generate prompts for Midjourney, FLUX, SDXL and other
          AI image models. Professional quality, every time.
        </motion.p>

        {/* Prompt format badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {FLOATING_BADGES.map(({ label, color, delay }) => (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + delay }}
              className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${color} px-3 py-1 text-xs font-semibold text-white shadow-lg`}
            >
              <Zap className="h-3 w-3" />
              {label}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button asChild size="xl" variant="gradient" className="glow">
            <Link href="/dashboard">
              Get Started Free
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="xl" variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10">
            <Link href="#how-it-works">
              <Play className="mr-2 h-4 w-4" />
              See How It Works
            </Link>
          </Button>
        </motion.div>

        {/* Social proof */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-sm text-muted-foreground"
        >
          Free plan includes 20 generations/month · No credit card required
        </motion.p>

        {/* Preview card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 mx-auto max-w-4xl"
        >
          <div className="glass rounded-2xl border border-white/10 p-6 glow">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-3 w-3 rounded-full bg-red-500/70" />
              <div className="h-3 w-3 rounded-full bg-amber-500/70" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/70" />
              <span className="ml-2 text-xs text-muted-foreground">VisionPrompt AI — Dashboard</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-white/5 border border-white/5 p-4 h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="h-12 w-12 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center mx-auto mb-3">
                    <Sparkles className="h-6 w-6 text-violet-400" />
                  </div>
                  <p className="text-sm text-muted-foreground">Drop your image here</p>
                </div>
              </div>
              <div className="space-y-3">
                {["Midjourney Prompt", "FLUX Prompt", "SDXL Prompt", "JSON Prompt"].map((label) => (
                  <div key={label} className="rounded-lg bg-white/5 border border-white/5 px-3 py-2">
                    <div className="text-xs text-muted-foreground mb-1.5">{label}</div>
                    <div className="space-y-1">
                      <div className="h-2 bg-white/10 rounded-full w-full animate-pulse" />
                      <div className="h-2 bg-white/10 rounded-full w-3/4 animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
