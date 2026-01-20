"use client"

import { useState } from "react"
import { Package, Trash2, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { type Box, useBoxes } from "@/context/box-context"

interface BoxCardProps {
  box: Box
}

export function BoxCard({ box }: BoxCardProps) {
  const [expanded, setExpanded] = useState(false)
  const { deleteBox, addArticle, deleteArticle } = useBoxes()

  return (
    <Card className="border-border bg-card transition-shadow hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base text-card-foreground">{box.name}</CardTitle>
              <span className="text-xs text-muted-foreground">{box.articleType}</span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => deleteBox(box.id)}
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            {box.articles.length} article{box.articles.length !== 1 ? "s" : ""}
          </span>
          {box.articles.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpanded(!expanded)}
              className="h-auto p-1 text-primary"
            >
              {expanded ? (
                <>
                  Hide <ChevronUp className="ml-1 h-4 w-4" />
                </>
              ) : (
                <>
                  Show <ChevronDown className="ml-1 h-4 w-4" />
                </>
              )}
            </Button>
          )}
        </div>
        {expanded && (
          <div className="mt-3 space-y-3">
            <div className="flex flex-wrap gap-2">
              {box.articles.map((article) => (
                <span key={article.id} className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
                  {article.name}
                  <button
                    onClick={() => deleteArticle(article.id)}
                    className="ml-1 rounded-full p-0.5 hover:bg-primary/20"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add article..."
                className="flex-1 rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const target = e.target as HTMLInputElement
                    if (target.value.trim()) {
                      addArticle(box.id, target.value.trim())
                      target.value = ""
                    }
                  }
                }}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
