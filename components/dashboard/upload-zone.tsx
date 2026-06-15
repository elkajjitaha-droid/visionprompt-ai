"use client"

import { useCallback, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, ImageIcon, X, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatBytes } from "@/lib/utils"
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE } from "@/lib/validations"

interface UploadZoneProps {
  onFileSelect: (file: File) => void
  selectedFile: File | null
  onClear: () => void
  disabled?: boolean
}

export function UploadZone({ onFileSelect, selectedFile, onClear, disabled }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const validate = (file: File): string | null => {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) return "Only JPG, PNG, and WebP images are allowed."
    if (file.size > MAX_IMAGE_SIZE) return "File size must be under 10MB."
    return null
  }

  const handleFile = useCallback(
    (file: File) => {
      const err = validate(file)
      if (err) { setError(err); return }
      setError(null)

      const reader = new FileReader()
      reader.onload = (e) => setPreview(e.target?.result as string)
      reader.readAsDataURL(file)

      onFileSelect(file)
    },
    [onFileSelect]
  )

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) handleFile(file)
    },
    [handleFile]
  )

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    e.target.value = ""
  }

  const handleClear = () => {
    setPreview(null)
    setError(null)
    onClear()
  }

  return (
    <div className="space-y-2">
      <AnimatePresence mode="wait">
        {selectedFile && preview ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative rounded-xl overflow-hidden border border-white/10 bg-black/20"
          >
            <img
              src={preview}
              alt="Preview"
              className="w-full max-h-72 object-contain"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium truncate max-w-[200px]">{selectedFile.name}</p>
                  <p className="text-xs text-muted-foreground">{formatBytes(selectedFile.size)}</p>
                </div>
                <button
                  onClick={handleClear}
                  disabled={disabled}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors disabled:opacity-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.label
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            htmlFor="image-upload"
            onDragEnter={(e) => { e.preventDefault(); setIsDragging(true) }}
            onDragOver={(e) => e.preventDefault()}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            className={cn(
              "flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed p-12 cursor-pointer transition-all duration-200",
              isDragging
                ? "border-violet-500 bg-violet-500/10 scale-[1.02]"
                : "border-white/10 bg-white/[0.02] hover:border-violet-500/50 hover:bg-violet-500/5",
              disabled && "pointer-events-none opacity-50"
            )}
          >
            <div className={cn(
              "h-14 w-14 rounded-2xl flex items-center justify-center transition-colors",
              isDragging ? "bg-violet-600/30" : "bg-white/5"
            )}>
              {isDragging ? (
                <ImageIcon className="h-7 w-7 text-violet-400" />
              ) : (
                <Upload className="h-7 w-7 text-muted-foreground" />
              )}
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">
                {isDragging ? "Drop image here" : "Drag & drop your image"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                or <span className="text-violet-400">browse files</span>
              </p>
              <p className="text-xs text-muted-foreground mt-2">JPG, PNG, WebP · Max 10MB</p>
            </div>
            <input
              id="image-upload"
              type="file"
              accept={ALLOWED_IMAGE_TYPES.join(",")}
              className="sr-only"
              onChange={onInputChange}
              disabled={disabled}
            />
          </motion.label>
        )}
      </AnimatePresence>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-xs text-destructive"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </motion.div>
      )}
    </div>
  )
}
