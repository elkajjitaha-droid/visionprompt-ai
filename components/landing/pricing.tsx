"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Check, Zap } from "lucide-react"

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started with AI prompt generation.",
    features: [
      "20 generations per month",
      "All prompt formats (MJ, FLUX, SDXL, JSON)",
      "Generation history",
      "Copy & download prompts",
      "Standard processing speed",
    ],
    cta: "Get Started Free",
    href: "/dashboard",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    description: "For power users who need unlimited AI prompt generation.",
    features: [
      "Unlimited generations",
      "All prompt formats (MJ, FLUX, SDXL, JSON)",
      "Full generation history",
      "Priority processing speed",
      "Bulk export",
      "Early access to new features",
    ],
    cta: "Upgrade to Pro",
    href: "/dashboard",
    highlight: true,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300 mb-4">
            Simple Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Start Free, Scale When Ready</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            No hidden fees. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PLANS.map(({ name, price, period, description, features, cta, href, highlight }, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`relative rounded-2xl p-8 ${
                highlight
                  ? "border border-violet-500/50 bg-gradient-to-b from-violet-900/20 to-background glow"
                  : "border border-white/8 bg-white/[0.02]"
              }`}
            >
              {highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-1 text-xs font-semibold text-white shadow-lg">
                    <Zap className="h-3 w-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-semibold text-lg">{name}</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{price}</span>
                  <span className="text-muted-foreground text-sm">/{period}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="h-4 w-4 text-violet-400 mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                size="lg"
                className="w-full"
                variant={highlight ? "gradient" : "outline"}
              >
                <Link href={href}>{cta}</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
