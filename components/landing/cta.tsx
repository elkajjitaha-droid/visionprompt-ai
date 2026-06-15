"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function CTA() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-violet-500/20 bg-gradient-to-b from-violet-900/30 to-background p-12 text-center overflow-hidden"
        >
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-violet-600/15 blur-[80px]" />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300 mb-6">
            <Sparkles className="h-3 w-3" />
            Start for Free Today
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Ready to Transform
            <br />
            <span className="gradient-text">Your Images?</span>
          </h2>

          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Join thousands of creators generating perfect AI prompts with VisionPrompt AI.
            Start free, upgrade when you need more.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="xl" variant="gradient" className="glow">
              <Link href="/dashboard">
                Get Started — It&apos;s Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="ghost">
              <Link href="/dashboard">Already have an account?</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
