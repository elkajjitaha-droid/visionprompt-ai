"use client"

import { motion } from "framer-motion"
import { Upload, Cpu, Wand2, Clipboard } from "lucide-react"

const STEPS = [
  {
    step: "01",
    icon: Upload,
    title: "Upload Image",
    description: "Drag & drop or click to upload any JPG, PNG, or WebP image up to 10MB.",
    color: "from-violet-600 to-purple-700",
  },
  {
    step: "02",
    icon: Cpu,
    title: "AI Analysis",
    description: "LLaVA vision AI deeply analyzes the image — identifying subjects, composition, lighting, and style.",
    color: "from-blue-600 to-cyan-700",
  },
  {
    step: "03",
    icon: Wand2,
    title: "Generate Prompts",
    description: "Our Prompt Builder Engine crafts professional prompts for Midjourney, FLUX, SDXL, and JSON format.",
    color: "from-emerald-600 to-teal-700",
  },
  {
    step: "04",
    icon: Clipboard,
    title: "Copy & Use",
    description: "Copy your chosen prompt with one click and use it directly in any AI image generation tool.",
    color: "from-amber-600 to-orange-700",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-violet-600/5 blur-[100px]" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300 mb-4">
            Simple Process
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Ready in 4 Simple Steps
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            From image upload to professional AI prompts in under 30 seconds.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-[60px] left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map(({ step, icon: Icon, title, description, color }, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative text-center"
              >
                <div className="relative inline-flex">
                  <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg mx-auto mb-6`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 text-[10px] font-bold text-muted-foreground bg-background border border-border rounded-full h-5 w-5 flex items-center justify-center">
                    {step}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
