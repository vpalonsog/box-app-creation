"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Home, Package, LogOut } from "lucide-react"
import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { useLanguage } from "@/context/language-context"

export function HamburgerMenu() {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="text-primary">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[280px] bg-card">
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
        <div className="flex flex-col gap-6 pt-8">
          <div className="flex items-center gap-2 px-2">
            <Package className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-primary">Box App</span>
          </div>
          <nav className="flex flex-col gap-2">
            <Link
              href="/home"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-foreground transition-colors hover:bg-secondary"
            >
              <Home className="h-5 w-5" />
              <span className="font-medium">{t("nav.home")}</span>
            </Link>
            <Link
              href="/my-boxes"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-foreground transition-colors hover:bg-secondary"
            >
              <Package className="h-5 w-5" />
              <span className="font-medium">{t("home.myBoxes")}</span>
            </Link>

            <button
              onClick={() => {
                setOpen(false)
                signOut({ callbackUrl: "/" })
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-foreground transition-colors hover:bg-secondary"
            >
              <LogOut className="h-5 w-5" />
              <span className="font-medium">{t("home.signOut")}</span>
            </button>
          </nav>
        </div>
      </SheetContent>
    </Sheet >
  )
}
