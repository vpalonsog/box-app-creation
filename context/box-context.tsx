"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useSession } from "next-auth/react"
import { createBox, deleteBox as deleteBoxAction, getBoxes } from "@/actions/box"
import { toast } from "sonner"

export interface Article {
  id: string
  name: string
  boxId?: string
  createdAt?: Date
  updatedAt?: Date
}

export interface Box {
  id: string
  name: string
  articleType: string
  articles: Article[]
  userId?: string
  createdAt?: Date
  updatedAt?: Date
}

interface BoxContextType {
  boxes: Box[]
  addBox: (box: { name: string; articleType: string }) => Promise<void>
  deleteBox: (id: string) => Promise<void>
  refreshBoxes: () => Promise<void>
  updateBox: (id: string, box: Partial<Box>) => void
  addArticle: (boxId: string, name: string) => Promise<void>
  deleteArticle: (articleId: string) => Promise<void>
}

const BoxContext = createContext<BoxContextType | undefined>(undefined)

export function BoxProvider({ children }: { children: ReactNode }) {
  const { status } = useSession()
  const [boxes, setBoxes] = useState<Box[]>([])

  const refreshBoxes = async () => {
    try {
      const fetchedBoxes = await getBoxes()
      setBoxes(fetchedBoxes as Box[])
    } catch (error) {
      console.error("Failed to fetch boxes:", error)
    }
  }

  useEffect(() => {
    if (status === "authenticated") {
      refreshBoxes()
    }
  }, [status])

  const addBox = async (box: { name: string; articleType: string }) => {
    try {
      const result = await createBox(box)
      if (result.error) {
        toast.error(result.error)
        return
      }
      toast.success("Box created!")
      await refreshBoxes()
    } catch (error) {
      toast.error("Failed to create box")
    }
  }

  const deleteBox = async (id: string) => {
    // Optimistic update
    const previousBoxes = [...boxes]
    setBoxes((prev) => prev.filter((box) => box.id !== id))

    try {
      const result = await deleteBoxAction(id)
      if (result.error) {
        setBoxes(previousBoxes)
        toast.error(result.error)
      } else {
        toast.success("Box deleted")
      }
    } catch (error) {
      setBoxes(previousBoxes)
      toast.error("Failed to delete box")
    }
  }

  const addArticle = async (boxId: string, name: string) => {
    try {
      const result = await import("@/actions/article").then((mod) => mod.createArticle({ boxId, name }))

      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success("Article added")
        await refreshBoxes()
      }
    } catch (error) {
      toast.error("Failed to add article")
    }
  }

  const deleteArticle = async (articleId: string) => {
    try {
      const result = await import("@/actions/article").then((mod) => mod.deleteArticle(articleId))

      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success("Article deleted")
        await refreshBoxes()
      }
    } catch (error) {
      toast.error("Failed to delete article")
    }
  }

  return (
    <BoxContext.Provider
      value={{
        boxes,
        addBox,
        deleteBox,
        refreshBoxes,
        updateBox: () => { },
        addArticle,
        deleteArticle
      }}
    >
      {children}
    </BoxContext.Provider>
  )
}

export function useBoxes() {
  const context = useContext(BoxContext)
  if (context === undefined) {
    throw new Error("useBoxes must be used within a BoxProvider")
  }
  return context
}
