import { useState, useEffect } from "react"
import { Pencil, Package, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useBoxes, type Box } from "@/context/box-context"
import { useLanguage } from "@/context/language-context"

interface EditBoxDialogProps {
    box: Box
}

export function EditBoxDialog({ box }: EditBoxDialogProps) {
    const [open, setOpen] = useState(false)
    const [name, setName] = useState(box.name)
    const { t } = useLanguage()
    const [articleType, setArticleType] = useState(box.articleType)
    const [newArticle, setNewArticle] = useState("")
    const { updateBox, addArticle, deleteArticle } = useBoxes()

    // Reset local state when box prop changes or dialog closes
    useEffect(() => {
        if (!open) {
            setName(box.name)
            setArticleType(box.articleType)
            setNewArticle("")
        }
    }, [open, box])

    const handleUpdateDetails = async () => {
        if (name.trim() && articleType.trim() && (name !== box.name || articleType !== box.articleType)) {
            await updateBox(box.id, {
                name: name.trim(),
                articleType: articleType.trim(),
            })
        }
    }

    const handleAddArticle = async () => {
        if (newArticle.trim()) {
            await addArticle(box.id, newArticle.trim())
            setNewArticle("")
        }
    }

    const handleClose = async () => {
        await handleUpdateDetails()
        setOpen(false)
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 sm:h-8 sm:w-8 text-muted-foreground hover:text-primary"
                >
                    <Pencil className="h-5 w-5 sm:h-4 sm:w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="mx-4 max-w-[calc(100vw-2rem)] rounded-xl bg-card sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-primary">
                        <Package className="h-5 w-5" />
                        {t("editDialog.title")}
                    </DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-4 pt-4">
                    <div className="space-y-4 rounded-lg bg-secondary/30 p-4">
                        <h4 className="text-sm font-semibold text-primary">{t("editDialog.boxDetails")}</h4>
                        <div className="space-y-2">
                            <Label htmlFor="edit-name" className="text-foreground">
                                {t("createDialog.nameLabel")}
                            </Label>
                            <Input
                                id="edit-name"
                                placeholder={t("createDialog.namePlaceholder")}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="border-border bg-background"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="edit-type" className="text-foreground">
                                {t("createDialog.typeLabel")}
                            </Label>
                            <Input
                                id="edit-type"
                                placeholder={t("createDialog.typePlaceholder")}
                                value={articleType}
                                onChange={(e) => setArticleType(e.target.value)}
                                className="border-border bg-background"
                            />
                        </div>
                    </div>

                    <div className="space-y-3 px-1">
                        <Label className="text-sm font-semibold text-primary">{t("createDialog.articlesLabel")}</Label>

                        {/* Current Articles */}
                        <div className="flex flex-wrap gap-2">
                            {box.articles.length > 0 ? (
                                box.articles.map((article) => (
                                    <span
                                        key={article.id}
                                        className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                                    >
                                        {article.name}
                                        <button
                                            onClick={() => deleteArticle(article.id)}
                                            className="ml-1 rounded-full p-0.5 hover:bg-primary/20"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </span>
                                ))
                            ) : (
                                <p className="text-xs text-muted-foreground italic">{t("editDialog.noArticles")}</p>
                            )}
                        </div>

                        {/* Quick Add */}
                        <div className="flex gap-2">
                            <Input
                                placeholder={t("editDialog.addNewArticlePlaceholder")}
                                value={newArticle}
                                onChange={(e) => setNewArticle(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleAddArticle()}
                                className="h-9 border-border bg-background text-sm"
                            />
                            <Button type="button" onClick={handleAddArticle} size="icon" className="h-9 w-9 shrink-0">
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    <Button onClick={handleClose} className="mt-2 w-full" disabled={!name.trim() || !articleType.trim()}>
                        {t("editDialog.submit")}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
