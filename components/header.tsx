import { HamburgerMenu } from "./hamburger-menu"
import { ModeToggle } from "./mode-toggle"
import { Package } from "lucide-react"
import Link from "next/link"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <HamburgerMenu />
          <Link href="/home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Package className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold text-primary">Box App</span>
          </Link>
        </div>
        <ModeToggle />
      </div>
    </header>
  )
}
