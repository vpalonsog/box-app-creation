import { Suspense } from "react"
import { Header } from "@/components/header"
import { MyBoxesContent } from "@/components/my-boxes-content"

export default function MyBoxesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-0 sm:px-4 py-2">
        <Suspense fallback={null}>
          <MyBoxesContent />
        </Suspense>
      </main>
    </div>
  )
}
