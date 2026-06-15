import type { LLaVAResponse } from "@/types"
import { readFile } from "fs/promises"
import sharp from "sharp"

const CF_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID!
const CF_API_TOKEN = process.env.CLOUDFLARE_API_TOKEN!
const CF_MODEL = "@cf/llava-hf/llava-1.5-7b-hf"

const PROMPT =
  "Describe only what you can clearly see in this image. Be precise and factual. What are the main subjects? What colors, shapes, and objects are visible? What is in the background? Do not guess, do not invent, do not add details that are not clearly visible in the image."

async function prepareImage(imagePath: string): Promise<number[]> {
  // Resize to max 768px and convert to JPEG — keeps byte array small enough for CF
  const resized = await sharp(imagePath)
    .resize(768, 768, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 80 })
    .toBuffer()

  return [...new Uint8Array(resized)]
}

export async function analyzeImageWithLLaVA(imagePath: string): Promise<LLaVAResponse> {
  if (!CF_ACCOUNT_ID || !CF_API_TOKEN) {
    throw new Error("LLaVA API error: CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN are required")
  }

  const imageArray = await prepareImage(imagePath)

  const url = `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/ai/run/${CF_MODEL}`

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${CF_API_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ image: imageArray, prompt: PROMPT, max_tokens: 768 }),
    signal: AbortSignal.timeout(60_000),
  })

  if (!response.ok) {
    const text = await response.text().catch(() => "Unknown error")
    throw new Error(`LLaVA API error ${response.status}: ${text}`)
  }

  const data = await response.json()

  // CF LLaVA returns result.description or result.response depending on version
  const description: string =
    data?.result?.description ??
    data?.result?.response ??
    data?.result?.text ??
    ""

  if (!description || description.trim().length < 10) {
    console.error("[LLAVA] Unexpected response:", JSON.stringify(data))
    throw new Error("LLaVA API error: empty or invalid response from Cloudflare Workers AI")
  }

  return {
    description: description.trim(),
    prompt: description.trim(),
  }
}
