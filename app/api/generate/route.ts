import { NextRequest, NextResponse } from "next/server"
import { analyzeImageWithLLaVA } from "@/lib/ai/llava-client"
import { buildPrompts } from "@/lib/ai/prompt-builder"
import { rateLimit } from "@/lib/rate-limit"
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE } from "@/lib/validations"
import { writeFile, mkdir } from "fs/promises"
import path from "path"
import { v4 as uuidv4 } from "uuid"

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "unknown"
    const rl = rateLimit(`generate:${ip}`, 10, 60_000)
    if (!rl.success) {
      return NextResponse.json(
        { error: "Too many requests. Please wait before trying again." },
        { status: 429 }
      )
    }

    const formData = await req.formData()
    const file = formData.get("image") as File | null

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 })
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Only JPG, PNG, and WebP are allowed." },
        { status: 400 }
      )
    }

    if (file.size > MAX_IMAGE_SIZE) {
      return NextResponse.json(
        { error: "File too large. Maximum size is 10MB." },
        { status: 400 }
      )
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads")
    await mkdir(uploadsDir, { recursive: true })

    const ext = file.type.split("/")[1].replace("jpeg", "jpg")
    const filename = `${uuidv4()}.${ext}`
    const filePath = path.join(uploadsDir, filename)

    const bytes = await file.arrayBuffer()
    await writeFile(filePath, Buffer.from(bytes))

    const llavaResponse = await analyzeImageWithLLaVA(filePath)
    const prompts = buildPrompts(llavaResponse)

    return NextResponse.json({
      success: true,
      data: {
        id: uuidv4(),
        imageUrl: `/uploads/${filename}`,
        description: prompts.description,
        prompt: prompts.prompt,
        midjourneyPrompt: prompts.midjourneyPrompt,
        fluxPrompt: prompts.fluxPrompt,
        sdxlPrompt: prompts.sdxlPrompt,
        jsonPrompt: prompts.jsonPrompt,
        createdAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("[GENERATE]", error)

    if (error instanceof Error && error.message.includes("LLaVA API error")) {
      return NextResponse.json(
        { error: "AI service is unavailable. Please try again later." },
        { status: 503 }
      )
    }

    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    )
  }
}
