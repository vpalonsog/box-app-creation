"use client"

import { useState } from "react"
import { Search, Package, PackageCheck, Archive } from "lucide-react"
import { Input } from "@/components/ui/input"
import { CreateBoxDialog } from "@/components/create-box-dialog"
import { BoxesGrid } from "@/components/boxes-grid"
import { useBoxes } from "@/context/box-context"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

export function MyBoxesContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("all")
  const { boxes } = useBoxes()
  const { t } = useLanguage()

  const filteredBoxes = boxes.filter((box) => {
    const matchesSearch =
      box.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      box.articleType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      box.articles.some((article) => article.name.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesFilter =
      activeFilter === "all" ? true :
        activeFilter === "unpacked" ? box.unpacked : !box.unpacked

    return matchesSearch && matchesFilter
  })

  const totalArticles = boxes.reduce((sum, box) => sum + box.articles.length, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Package className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{t("myBoxes.title")}</h1>
            <p className="text-sm text-muted-foreground">{t("myBoxes.subtitle")}</p>
          </div>
        </div>
        <CreateBoxDialog />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t("myBoxes.searchPlaceholder")}
            className="pl-9 border-border bg-card/50"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Tabs value={activeFilter} onValueChange={setActiveFilter} className="w-full sm:w-auto">
          <TabsList className="grid w-full grid-cols-3 bg-secondary/30 sm:w-[300px]">
            <TabsTrigger value="all" className="text-xs">{t("myBoxes.all")}</TabsTrigger>
            <TabsTrigger value="packed" className="text-xs flex items-center gap-1.5">
              <Archive className="h-3 w-3" /> {t("myBoxes.packed")}
            </TabsTrigger>
            <TabsTrigger value="unpacked" className="text-xs flex items-center gap-1.5">
              <PackageCheck className="h-3 w-3" /> {t("myBoxes.unpacked")}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Stats Summary */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Package className="h-3 w-3" />
          <span>{boxes.length} {boxes.length !== 1 ? t("myBoxes.statsBoxes") : t("myBoxes.statsBox")}</span>
        </div>
        <div className="h-3 w-px bg-border" />
        <div className="flex items-center gap-1.5">
          <Archive className="h-3 w-3" />
          <span>{totalArticles} {t("myBoxes.statsArticles")}</span>
        </div>
      </div>

      {boxes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-secondary/30">
            <Package className="h-10 w-10 text-muted-foreground" />
          </div>
          <h3 className="mb-2 text-lg font-semibold text-foreground">{t("myBoxes.noBoxes")}</h3>
          <p className="mb-8 max-w-sm text-sm text-muted-foreground">
            {t("myBoxes.noBoxesDesc")}
          </p>
          <CreateBoxDialog />
        </div>
      ) : (
        <div className="space-y-6">
          {filteredBoxes.length > 0 ? (
            <BoxesGrid boxes={filteredBoxes} />
          ) : (
            <div className="py-20 text-center">
              <p className="text-muted-foreground">{t("myBoxes.noMatch")}</p>
              <Button variant="link" onClick={() => { setSearchQuery(""); setActiveFilter("all"); }}>
                {t("myBoxes.clearFilters")}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
