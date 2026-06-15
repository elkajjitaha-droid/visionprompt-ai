"use client"

import { motion } from "framer-motion"
import { Brain, Clock, Eye, History, Lock, Layers } from "lucide-react"

const FEATURES = [
  {
    icon: Eye,
    title: "Image Analysis",
    description: "Advanced LLaVA vision AI deeply analyzes every detail of your image — objects, composition, lighting, and mood.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Brain,
    title: "Prompt Generation",
    description: "Our Prompt Builder Engine transforms AI analysis into premium, professionally structured prompts.",
    color: "from-blue-500 to-cyan-600",
  },
  {
    icon: Layers,
    title: "Multiple Formats",
    description: "Generate General, Midjourney, FLUX, SDXL, and JSON prompts from a single image upload.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: History,
    title: "History Tracking",
    description: "All your generations are saved. Search, filter, copy, and re-use any prompt from your history.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Clock,
    title: "Fast Processing",
    description: "Get complete multi-format prompts in seconds. Our pipeline is optimized for speed and accuracy.",
    color: "from-pink-500 to-rose-600",
  },
  {
    icon: Lock,
    title: "Privacy Focused",
    description: "Your images are processed securely. Uploaded files are stored locally and never shared.",
    color: "from-indigo-500 to-blue-600",
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300 mb-4">
            Everything You Need
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Professional AI Prompt Generation
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Every tool you need to turn any image into production-ready prompts for any AI model.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FEATURES.map(({ icon: Icon, title, description, color }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className="group relative rounded-2xl border border-white/5 bg-white/[0.02] p-6 hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
