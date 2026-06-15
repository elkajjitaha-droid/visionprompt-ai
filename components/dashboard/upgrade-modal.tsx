"use client"

import Link from "next/link"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Zap, Check } from "lucide-react"

interface UpgradeModalProps {
  open: boolean
  onClose: () => void
}

const PRO_FEATURES = [
  "Unlimited generations per month",
  "Priority AI processing",
  "Full generation history",
  "Bulk JSON export",
  "Early access to new features",
]

export function UpgradeModal({ open, onClose }: UpgradeModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="border-violet-500/30 bg-[hsl(0,0%,6%)] max-w-sm">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <div>
              <DialogTitle>Upgrade to Pro</DialogTitle>
              <DialogDescription className="text-xs mt-0.5">You&apos;ve reached your monthly limit</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-2 mb-6">
          {PRO_FEATURES.map((feature) => (
            <div key={feature} className="flex items-center gap-2.5">
              <Check className="h-3.5 w-3.5 text-violet-400 shrink-0" />
              <span className="text-sm text-muted-foreground">{feature}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <Button variant="gradient" className="w-full" asChild>
            <Link href="/account">Upgrade to Pro — $12/mo</Link>
          </Button>
          <Button variant="ghost" className="w-full" onClick={onClose}>
            Continue with Free
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
