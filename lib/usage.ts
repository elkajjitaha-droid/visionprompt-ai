import { prisma } from "@/lib/db"
import { FREE_PLAN_LIMIT } from "@/lib/constants"
import type { Plan } from "@/types"

export { FREE_PLAN_LIMIT }

export async function getMonthlyUsage(userId: string): Promise<number> {
  const startOfMonth = new Date()
  startOfMonth.setDate(1)
  startOfMonth.setHours(0, 0, 0, 0)

  return prisma.generation.count({
    where: {
      userId,
      createdAt: { gte: startOfMonth },
    },
  })
}

export async function canGenerate(userId: string, plan: Plan): Promise<boolean> {
  if (plan === "PRO") return true
  const usage = await getMonthlyUsage(userId)
  return usage < FREE_PLAN_LIMIT
}

export async function getUsageStats(userId: string, plan: Plan) {
  const used = await getMonthlyUsage(userId)
  return {
    used,
    limit: plan === "FREE" ? FREE_PLAN_LIMIT : null,
    plan,
  }
}
