import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: {
    default: "VisionPrompt AI — Transform Images Into Perfect AI Prompts",
    template: "%s | VisionPrompt AI",
  },
  description:
    "Upload any image and instantly generate prompts for Midjourney, FLUX, SDXL and other AI image models. Powered by LLaVA vision AI.",
  keywords: ["AI prompts", "image to prompt", "Midjourney prompts", "FLUX prompts", "SDXL prompts", "AI image generation"],
  authors: [{ name: "VisionPrompt AI" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://visionprompt.ai",
    title: "VisionPrompt AI — Transform Images Into Perfect AI Prompts",
    description: "Upload any image and instantly generate prompts for Midjourney, FLUX, SDXL and more.",
    siteName: "VisionPrompt AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "VisionPrompt AI",
    description: "Transform any image into perfect AI prompts instantly.",
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
