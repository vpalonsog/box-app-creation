"use client"

import { useState, useRef, useEffect } from "react"
import { Trash2, Check, X } from "lucide-react"
import { useBoxes } from "@/context/box-context"

interface ArticleTagProps {
    articleId: string
    name: string
}

export function ArticleTag({ articleId, name }: ArticleTagProps) {
    const [isEditing, setIsEditing] = useState(false)
    const [editedName, setEditedName] = useState(name)
    const { updateArticle, deleteArticle } = useBoxes()
    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus()
            inputRef.current.select()
        }
    }, [isEditing])

    const handleSave = async () => {
        if (editedName.trim() && editedName !== name) {
            await updateArticle(articleId, editedName.trim())
        } else {
            setEditedName(name)
        }
        setIsEditing(false)
    }

    const handleCancel = () => {
        setEditedName(name)
        setIsEditing(false)
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") handleSave()
        if (e.key === "Escape") handleCancel()
    }

    if (isEditing) {
        return (
            <div className="flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs">
                <input
                    ref={inputRef}
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    className="w-20 bg-transparent outline-none border-b border-primary"
                />
                <button onClick={handleSave} className="text-primary hover:text-primary/80">
                    <Check className="h-3 w-3" />
                </button>
            </div>
        )
    }

    return (
        <span
            className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground cursor-pointer hover:bg-secondary/80 transition-colors"
            onClick={() => setIsEditing(true)}
        >
            {name}
            <button
                onClick={(e) => {
                    e.stopPropagation()
                    deleteArticle(articleId)
                }}
                className="ml-1 rounded-full p-0.5 hover:bg-primary/20"
            >
                <Trash2 className="h-3 w-3" />
            </button>
        </span>
    )
}
