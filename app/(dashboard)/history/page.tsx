"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { History, Wand2 } from "lucide-react"

export default function HistoryPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <div className="h-16 w-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto">
          <History className="h-7 w-7 text-muted-foreground/50" />
        </div>
        <h1 className="text-xl font-semibold">History not available</h1>
        <p className="text-sm text-muted-foreground max-w-xs">
          Generation history is not enabled in this version. Go back to the dashboard to generate new prompts.
        </p>
        <Button asChild variant="gradient" className="mt-2">
          <Link href="/dashboard">
            <Wand2 className="h-4 w-4 mr-2" />
            Go to Dashboard
          </Link>
        </Button>
      </motion.div>
    </div>
  )
}
