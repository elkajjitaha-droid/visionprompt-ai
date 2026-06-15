import Link from "next/link"
import { Sparkles } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold">VisionPrompt AI</span>
          </Link>

          <nav className="flex items-center gap-6">
            <Link href="#features" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="#pricing" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <Link href="/dashboard" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Sign In</Link>
            <Link href="/dashboard" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Register</Link>
          </nav>

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} VisionPrompt AI
          </p>
        </div>
      </div>
    </footer>
  )
}
