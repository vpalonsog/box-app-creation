"use client"

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { useLanguage } from "@/context/language-context"

interface DeleteBoxConfirmProps {
    onConfirm: () => void
}

export function DeleteBoxConfirm({ onConfirm }: DeleteBoxConfirmProps) {
    const { t } = useLanguage()
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 sm:h-8 sm:w-8 text-muted-foreground hover:text-destructive"
                >
                    <Trash2 className="h-5 w-5 sm:h-4 sm:w-4" />
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="rounded-xl border-border bg-card">
                <AlertDialogHeader>
                    <AlertDialogTitle className="text-primary font-bold">{t("deleteDialog.title")}</AlertDialogTitle>
                    <AlertDialogDescription className="text-foreground/80">
                        {t("deleteDialog.description")}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel className="rounded-lg border-border bg-secondary/50 hover:bg-secondary">
                        {t("deleteDialog.cancel")}
                    </AlertDialogCancel>
                    <AlertDialogAction
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            onConfirm()
                        }}
                        className="rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                        {t("deleteDialog.confirm")}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
