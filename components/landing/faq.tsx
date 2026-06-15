"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

const FAQS = [
  {
    q: "What AI model does VisionPrompt use?",
    a: "VisionPrompt uses LLaVA-1.5-7B-HF, a powerful open-source vision-language model. It analyzes your image in detail and returns rich descriptions that our Prompt Builder Engine converts into professional AI prompts.",
  },
  {
    q: "Which AI image generators are supported?",
    a: "We generate optimized prompts for Midjourney, FLUX, and SDXL. We also provide a general-purpose prompt and a structured JSON prompt that works with any generator.",
  },
  {
    q: "What image formats can I upload?",
    a: "We support JPG, JPEG, PNG, and WebP images up to 10MB in file size.",
  },
  {
    q: "How many generations do I get on the Free plan?",
    a: "The Free plan includes 20 generations per month, which resets on the 1st of each month.",
  },
  {
    q: "Are my images stored?",
    a: "Yes, uploaded images are stored locally on the server to be associated with your generation history. Images are only accessible through your account.",
  },
  {
    q: "Can I delete my generations?",
    a: "Yes, you can delete individual generations from your History page at any time. This removes both the generation record and the associated image file.",
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300 mb-4">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Common Questions</h2>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map(({ q, a }, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-white/8 bg-white/[0.02] overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-medium text-sm">{q}</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground shrink-0 ml-4 transition-transform duration-200 ${open === index ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {open === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-4 text-sm text-muted-foreground leading-relaxed">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
