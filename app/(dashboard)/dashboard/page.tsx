"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { UploadZone } from "@/components/dashboard/upload-zone"
import { PromptResults } from "@/components/dashboard/prompt-results"
import { Sparkles, Loader2, Wand2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { Generation } from "@/types"

export default function DashboardPage() {
  const { toast } = useToast()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [generation, setGeneration] = useState<Generation | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    if (!selectedFile) {
      toast({ title: "No image selected", description: "Please upload an image first.", variant: "destructive" })
      return
    }

    setIsGenerating(true)
    setGeneration(null)

    try {
      const formData = new FormData()
      formData.append("image", selectedFile)

      const res = await fetch("/api/generate", { method: "POST", body: formData })
      const data = await res.json()

      if (!res.ok) {
        toast({ title: "Generation failed", description: data.error, variant: "destructive" })
        return
      }

      setGeneration(data.data)
      toast({ title: "Prompts generated!", description: "Your AI prompts are ready." } as any)
    } catch {
      toast({ title: "Network error", description: "Failed to connect. Please try again.", variant: "destructive" })
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold">Image to Prompt</h1>
        <p className="text-sm text-muted-foreground mt-1">Upload an image to generate AI prompts instantly</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column — Upload */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-violet-600/20 flex items-center justify-center">
              <span className="text-xs font-bold text-violet-400">1</span>
            </div>
            <h2 className="text-sm font-semibold">Upload Image</h2>
          </div>

          <UploadZone
            onFileSelect={setSelectedFile}
            selectedFile={selectedFile}
            onClear={() => { setSelectedFile(null); setGeneration(null) }}
            disabled={isGenerating}
          />

          <Button
            onClick={handleGenerate}
            disabled={!selectedFile || isGenerating}
            variant="gradient"
            size="lg"
            className="w-full glow-sm"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating prompts...
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4" />
                Generate AI Prompts
              </>
            )}
          </Button>
        </motion.div>

        {/* Right column — Results */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-violet-600/20 flex items-center justify-center">
              <span className="text-xs font-bold text-violet-400">2</span>
            </div>
            <h2 className="text-sm font-semibold">AI Prompts</h2>
            {generation && (
              <Badge variant="success" className="ml-auto">
                <Sparkles className="h-2.5 w-2.5 mr-1" />
                Generated
              </Badge>
            )}
          </div>

          <PromptResults generation={generation} isLoading={isGenerating} />
        </motion.div>
      </div>
    </div>
  )
}
