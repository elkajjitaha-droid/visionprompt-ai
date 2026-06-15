import type { GeneratedPrompts, LLaVAResponse } from "@/types"

export function buildPrompts(llavaResponse: LLaVAResponse): GeneratedPrompts {
  const { description } = llavaResponse

  // General = description exactly as LLaVA returned it, nothing added
  const generalPrompt = description

  // Midjourney = description + MJ parameters only
  const midjourneyPrompt = `${description} --ar 16:9 --stylize 250 --quality 2`

  // FLUX = description + photorealism style tag
  const fluxPrompt = `${description}, photorealistic, high resolution, sharp focus`

  // SDXL = description + SDXL quality tags
  const sdxlPrompt = `${description}, (masterpiece:1.5), (best quality:1.4), (highly detailed:1.4), 8k uhd`

  // JSON = structured breakdown
  const jsonPrompt = JSON.stringify(
    {
      description,
      midjourney: midjourneyPrompt,
      flux: fluxPrompt,
      sdxl: sdxlPrompt,
    },
    null,
    2
  )

  return {
    description,
    prompt: generalPrompt,
    midjourneyPrompt,
    fluxPrompt,
    sdxlPrompt,
    jsonPrompt,
  }
}
