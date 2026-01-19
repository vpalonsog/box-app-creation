"use client"

import { useState, useMemo } from "react"
import { CreateBoxDialog } from "@/components/create-box-dialog"
import { BoxesGrid } from "@/components/boxes-grid"
import { useBoxes } from "@/context/box-context"
import { Search, Package } from "lucide-react"
import { Input } from "@/components/ui/input"

export function MyBoxesContent() {
  const { boxes } = useBoxes()
  const [searchQuery, setSearchQuery] = useState("")

  const filteredBoxes = useMemo(() => {
    if (!searchQuery.trim()) return boxes
    return boxes.filter((box) => box.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [boxes, searchQuery])

  const totalArticles = boxes.reduce((sum, box) => sum + box.articles.length, 0)

  return (
    <main className="flex-1 px-4 py-6">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by box name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-border bg-card pl-10"
          />
        </div>
      </div>

      {/* Stats Bar */}
      {boxes.length > 0 && (
        <div className="mb-6 flex items-center gap-4 rounded-lg bg-secondary/50 px-4 py-3">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-foreground">
              {boxes.length} box{boxes.length !== 1 ? "es" : ""}
            </span>
          </div>
          <div className="h-4 w-px bg-border" />
          <span className="text-sm text-muted-foreground">
            {totalArticles} total article{totalArticles !== 1 ? "s" : ""}
          </span>
        </div>
      )}

      {/* Empty State */}
      {boxes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <p className="mb-8 text-center text-lg text-muted-foreground">¿Don&apos;t you have any boxes?</p>
          <CreateBoxDialog />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Boxes Grid */}
          {filteredBoxes.length > 0 ? (
            <BoxesGrid boxes={filteredBoxes} />
          ) : (
            <div className="py-12 text-center text-muted-foreground">
              No boxes found matching &quot;{searchQuery}&quot;
            </div>
          )}

          {/* Add More Button */}
          <div className="flex justify-center pt-4">
            <CreateBoxDialog />
          </div>
        </div>
      )}
    </main>
  )
}
