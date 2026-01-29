"use client"

import { useState, useEffect } from "react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

interface LanguageDialogProps {
    isOpen: boolean
    onClose: (selectedLang?: "en" | "es") => void
}

export function LanguageDialog({ isOpen, onClose }: LanguageDialogProps) {
    const { setLanguage, t } = useLanguage()

    const handleSelect = (lang: "en" | "es") => {
        setLanguage(lang)
        onClose(lang)
    }

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md border-border bg-card">
                <DialogHeader>
                    <DialogTitle className="text-center text-xl font-bold text-primary">
                        {t("dialog.chooseLanguage")}
                    </DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-4 py-4">
                    <Button
                        size="lg"
                        variant="outline"
                        className="h-16 text-lg font-semibold hover:bg-primary/10 hover:border-primary transition-all"
                        onClick={() => handleSelect("en")}
                    >
                        <span className="mr-2 text-2xl">🇺🇸</span> {t("dialog.english")}
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="h-16 text-lg font-semibold hover:bg-primary/10 hover:border-primary transition-all"
                        onClick={() => handleSelect("es")}
                    >
                        <span className="mr-2 text-2xl">🇪🇸</span> {t("dialog.spanish")}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
