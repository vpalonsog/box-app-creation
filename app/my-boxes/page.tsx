import { Suspense } from "react"
import { Header } from "@/components/header"
import { MyBoxesContent } from "@/components/my-boxes-content"

export default function MyBoxesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <Suspense fallback={null}>
        <MyBoxesContent />
      </Suspense>
    </div>
  )
}
