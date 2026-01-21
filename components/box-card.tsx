"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Package, Plus, Trash2, PackageCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { type Box, useBoxes } from "@/context/box-context"
import { EditBoxDialog } from "@/components/edit-box-dialog"
import { ArticleTag } from "./article-tag"
import { DeleteBoxConfirm } from "./delete-box-confirm"
import { cn } from "@/lib/utils"

interface BoxCardProps {
  box: Box
}

export function BoxCard({ box }: BoxCardProps) {
  const [expanded, setExpanded] = useState(false)
  const { deleteBox, addArticle, toggleUnpack } = useBoxes()

  return (
    <Card className={cn(
      "border-border bg-card transition-all hover:shadow-md",
      box.unpacked && "opacity-75 bg-secondary/10"
    )}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-primary">
              <Package className="h-5 w-5" />
              {box.name}
              {box.unpacked && (
                <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-[10px] h-4">
                  Unpacked
                </Badge>
              )}
            </CardTitle>
            <p className="text-xs text-muted-foreground">{box.articleType}</p>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-8 w-8",
                box.unpacked ? "text-emerald-600 hover:text-emerald-700 hover:bg-emerald-500/10" : "text-muted-foreground hover:text-primary"
              )}
              onClick={() => toggleUnpack(box.id, !box.unpacked)}
              title={box.unpacked ? "Mark as packed" : "Mark as unpacked"}
            >
              <PackageCheck className={cn("h-4 w-4", box.unpacked && "fill-emerald-600/10")} />
            </Button>
            <EditBoxDialog box={box} />
            <DeleteBoxConfirm onConfirm={() => deleteBox(box.id)} />
          </div>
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
                <ArticleTag key={article.id} articleId={article.id} name={article.name} />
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
