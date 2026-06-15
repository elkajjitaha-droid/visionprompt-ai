export type Plan = "FREE" | "PRO"
export type Role = "USER" | "ADMIN"
export type SubscriptionStatus = "ACTIVE" | "CANCELLED" | "EXPIRED"

export interface User {
  id: string
  name: string | null
  email: string
  role: Role
  plan: Plan
  createdAt: Date
  updatedAt: Date
}

export interface Generation {
  id: string
  userId: string
  imageUrl: string
  description: string
  prompt: string
  midjourneyPrompt: string
  fluxPrompt: string
  sdxlPrompt: string
  jsonPrompt: string
  createdAt: Date
}

export interface Subscription {
  id: string
  userId: string
  plan: Plan
  status: SubscriptionStatus
  createdAt: Date
  updatedAt: Date
}

export interface LLaVAResponse {
  description: string
  prompt: string
}

export interface GeneratedPrompts {
  description: string
  prompt: string
  midjourneyPrompt: string
  fluxPrompt: string
  sdxlPrompt: string
  jsonPrompt: string
}

export interface JsonPromptStructure {
  subject: string
  style: string
  lighting: string
  composition: string
  colors: string
  mood: string
  camera: string
  environment: string
  details: string
}

export interface UsageStats {
  used: number
  limit: number | null
  plan: Plan
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}
