"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Package, Plus, Trash2, PackageCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { type Box, useBoxes } from "@/context/box-context"
import { EditBoxDialog } from "@/components/edit-box-dialog"
import { ArticleTag } from "./article-tag"
import { DeleteBoxConfirm } from "./delete-box-confirm"
import { cn } from "@/lib/utils"

interface BoxCardProps {
  box: Box
  isSquare?: boolean
}

export function BoxCard({ box, isSquare }: BoxCardProps) {
  const [expanded, setExpanded] = useState(false)
  const { deleteBox, addArticle, toggleUnpack } = useBoxes()
  const { t } = useLanguage()

  return (
    <Card className={cn(
      "border-border bg-card transition-all hover:shadow-md h-full overflow-hidden",
      box.unpacked && "opacity-75 bg-secondary/10",
      isSquare && "min-h-[280px] aspect-square flex flex-col"
    )}>
      <CardHeader className={cn("p-3 sm:p-4", isSquare && "p-2 space-y-0")}>
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1 min-w-0 flex-1">
            <CardTitle className={cn("flex items-start gap-2 text-primary", isSquare ? "text-base sm:text-lg" : "text-lg sm:text-xl")}>
              <Package className={cn("h-5 w-5 sm:h-6 sm:w-6 shrink-0 mt-0.5")} />
              <div className="min-w-0 flex-1 flex flex-wrap items-center gap-1.5">
                <span className="whitespace-normal break-words leading-tight" title={box.name}>
                  {box.name}
                </span>
                {box.unpacked && (
                  <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-[10px] h-4 shrink-0 px-1">
                    {t("boxCard.unpacked")}
                  </Badge>
                )}
              </div>
            </CardTitle>
            <p className={cn("text-xs text-muted-foreground whitespace-normal break-words", isSquare && "text-[11px]")}>{box.articleType}</p>
          </div>
          <div className={cn("flex items-center gap-1 sm:gap-0 shrink-0", isSquare && "flex-row")}>
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-10 w-10 sm:h-8 sm:w-8 shrink-0", // Large on mobile, compact on desktop
                isSquare && "h-8 w-8",
                box.unpacked ? "text-emerald-600 hover:text-emerald-700 hover:bg-emerald-500/10" : "text-muted-foreground hover:text-primary"
              )}
              onClick={() => toggleUnpack(box.id, !box.unpacked)}
              title={box.unpacked ? t("boxCard.markAsPacked") : t("boxCard.markAsUnpacked")}
            >
              <PackageCheck className={cn("h-5 w-5 sm:h-4 sm:w-4", isSquare && "h-4 w-4", box.unpacked && "fill-emerald-600/10")} />
            </Button>
            <div className="shrink-0">
              <EditBoxDialog box={box} />
            </div>
            <div className="shrink-0">
              <DeleteBoxConfirm onConfirm={() => deleteBox(box.id)} />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className={cn("pt-2", isSquare && "p-3 pt-0 flex-1 flex flex-col justify-between overflow-hidden")}>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span className={cn(isSquare && "text-sm")}>
            {box.articles.length} {box.articles.length !== 1 ? t("boxCard.articles") : t("boxCard.article")}
          </span>
          {box.articles.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpanded(!expanded)}
              className={cn("h-auto p-1 text-primary", isSquare && "text-sm")}
            >
              {expanded ? (
                <>
                  {t("boxCard.hide")} <ChevronUp className="ml-1 h-4 w-4" />
                </>
              ) : (
                <>
                  {t("boxCard.show")} <ChevronDown className="ml-1 h-4 w-4" />
                </>
              )}
            </Button>
          )}
        </div>
        {expanded && (
          <div className={cn("mt-3 space-y-3", isSquare && "max-h-[150px] overflow-y-auto pr-1")}>
            <div className="flex flex-wrap gap-2">
              {box.articles.map((article) => (
                <ArticleTag key={article.id} articleId={article.id} name={article.name} />
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder={t("boxCard.addArticlePlaceholder")}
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
