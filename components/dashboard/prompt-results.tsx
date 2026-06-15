"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Copy, Check, Download, Sparkles, FileJson, Zap, Image } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { Generation } from "@/types"

interface PromptResultsProps {
  generation: Generation | null
  isLoading: boolean
}

const TABS = [
  { id: "prompt", label: "General", icon: Sparkles },
  { id: "midjourneyPrompt", label: "Midjourney", icon: Zap },
  { id: "fluxPrompt", label: "FLUX", icon: Image },
  { id: "sdxlPrompt", label: "SDXL", icon: Sparkles },
  { id: "jsonPrompt", label: "JSON", icon: FileJson },
] as const

type TabId = typeof TABS[number]["id"]

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // fallback for non-secure / iframe contexts
      const el = document.createElement("textarea")
      el.value = text
      el.style.position = "fixed"
      el.style.opacity = "0"
      document.body.appendChild(el)
      el.select()
      document.execCommand("copy")
      document.body.removeChild(el)
    }
    setCopied(true)
    toast({ title: "Copied!", description: "Prompt copied to clipboard.", variant: "success" } as any)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Button size="sm" variant="outline" onClick={handleCopy} className="h-7 px-2.5 border-white/10">
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : "Copy"}
    </Button>
  )
}

function downloadJSON(json: string, id: string) {
  const blob = new Blob([json], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `prompt-${id}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function PromptResults({ generation, isLoading }: PromptResultsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("prompt")

  if (!generation && !isLoading) {
    return (
      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-8 text-center">
        <div className="h-12 w-12 rounded-2xl bg-violet-600/10 flex items-center justify-center mx-auto mb-4">
          <Sparkles className="h-6 w-6 text-violet-400/50" />
        </div>
        <p className="text-sm text-muted-foreground">
          Upload an image and click Generate to see your AI prompts here.
        </p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-6 space-y-4">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="h-5 w-5 text-violet-400" />
          </motion.div>
          <div>
            <p className="text-sm font-medium">Analyzing image...</p>
            <p className="text-xs text-muted-foreground">LLaVA is processing your image</p>
          </div>
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="flex gap-2">
          {TABS.slice(0, 4).map((tab) => (
            <Skeleton key={tab.id} className="h-7 w-20 rounded-md" />
          ))}
        </div>
      </div>
    )
  }

  if (!generation) return null

  const promptText = generation[activeTab]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-violet-500/20 bg-violet-500/5 overflow-hidden"
    >
      {/* Description */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-violet-300 uppercase tracking-wider">Analysis</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {generation.description}
        </p>
      </div>

      {/* Tabs */}
      <div className="p-4">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabId)}>
          <div className="flex items-center justify-between mb-4">
            <TabsList className="bg-black/20 h-8">
              {TABS.map(({ id, label }) => (
                <TabsTrigger key={id} value={id} className="text-xs px-2.5 h-6 data-[state=active]:bg-violet-600/30 data-[state=active]:text-violet-200">
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="flex items-center gap-2">
              <CopyButton text={promptText} />
              {activeTab === "jsonPrompt" && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => downloadJSON(generation.jsonPrompt, generation.id)}
                  className="h-7 px-2.5 border-white/10"
                >
                  <Download className="h-3.5 w-3.5" />
                  JSON
                </Button>
              )}
            </div>
          </div>

          {TABS.map(({ id }) => (
            <TabsContent key={id} value={id}>
              <div className="rounded-lg bg-black/30 border border-white/5 p-4">
                <pre className={`text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed ${id === "jsonPrompt" ? "font-mono text-xs" : ""}`}>
                  {generation[id]}
                </pre>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </motion.div>
  )
}
