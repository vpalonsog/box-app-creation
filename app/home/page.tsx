import Link from "next/link"
import { Header } from "@/components/header"
import { ArrowRight, LogOut } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="flex max-w-md flex-col items-center text-center">
          {/* Character Image */}
          <div className="mb-8">
            <img
              src="/woman-long-ponytail-carrying-box.jpg"
              alt="Brown-skinned woman with long straight black hair in a ponytail carrying a box with both arms"
              className="h-56 w-56 object-contain sm:h-72 sm:w-72"
            />
          </div>

          {/* Welcome Message */}
          <h1 className="mb-4 text-balance text-2xl font-bold text-primary sm:text-3xl">
            ¡Is time to create your boxes!
          </h1>
          <p className="mb-8 text-muted-foreground">Organize your articles digitally. Track everything in one place.</p>

          {/* CTA Link */}
          <Link
            href="/my-boxes"
            className="group flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg"
          >
            Go to My Boxes
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Sign out button */}
          <Link
            href="/"
            className="mt-6 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Link>
        </div>
      </main>
    </div>
  )
}
