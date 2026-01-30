"use client"

import { useState } from "react"
import { Plus, X, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useBoxes, type Article } from "@/context/box-context"
import { useLanguage } from "@/context/language-context"

export function CreateBoxDialog() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [articleType, setArticleType] = useState("")
  const { t } = useLanguage()
  const [articles, setArticles] = useState<Article[]>([])
  const [newArticle, setNewArticle] = useState("")
  const { addBox } = useBoxes()

  const handleAddArticle = () => {
    if (newArticle.trim()) {
      setArticles([...articles, { id: crypto.randomUUID(), name: newArticle.trim() }])
      setNewArticle("")
    }
  }

  const handleRemoveArticle = (id: string) => {
    setArticles(articles.filter((a) => a.id !== id))
  }

  const handleSubmit = () => {
    if (name.trim() && articleType.trim()) {
      addBox({
        name: name.trim(),
        articleType: articleType.trim(),
        articles: articles.map(a => ({ name: a.name })),
      })
      setName("")
      setArticleType("")
      setArticles([])
      setOpen(false)
    }
  }

  const resetForm = () => {
    setName("")
    setArticleType("")
    setArticles([])
    setNewArticle("")
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen)
        if (!isOpen) resetForm()
      }}
    >
      <DialogTrigger asChild>
        <button className="flex h-32 w-32 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-primary/50 bg-card text-primary transition-all hover:border-primary hover:bg-secondary/50">
          <Plus className="h-10 w-10" />
          <span className="text-sm font-medium">{t("createDialog.trigger")}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="mx-4 max-w-[calc(100vw-2rem)] rounded-xl bg-card sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-primary">
            <Package className="h-5 w-5" />
            {t("createDialog.title")}
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground">
              {t("createDialog.nameLabel")}
            </Label>
            <Input
              id="name"
              placeholder={t("createDialog.namePlaceholder")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border-border bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type" className="text-foreground">
              {t("createDialog.typeLabel")}
            </Label>
            <Input
              id="type"
              placeholder={t("createDialog.typePlaceholder")}
              value={articleType}
              onChange={(e) => setArticleType(e.target.value)}
              className="border-border bg-background"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-foreground">{t("createDialog.articlesLabel")}</Label>
            <div className="flex gap-2">
              <Input
                placeholder={t("createDialog.addArticlePlaceholder")}
                value={newArticle}
                onChange={(e) => setNewArticle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddArticle()}
                className="border-border bg-background"
              />
              <Button type="button" onClick={handleAddArticle} size="icon" className="shrink-0">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {articles.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {articles.map((article) => (
                  <span
                    key={article.id}
                    className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                  >
                    {article.name}
                    <button
                      onClick={() => handleRemoveArticle(article.id)}
                      className="ml-1 rounded-full p-0.5 hover:bg-primary/20"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
          <Button onClick={handleSubmit} className="mt-2 w-full" disabled={!name.trim() || !articleType.trim()}>
            {t("createDialog.submit")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
