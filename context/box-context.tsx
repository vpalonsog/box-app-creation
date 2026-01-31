"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useSession } from "next-auth/react"
import { createBox, deleteBox as deleteBoxAction, getBoxes } from "@/actions/box"
import { toast } from "sonner"
import { useLanguage } from "./language-context"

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
  unpacked: boolean
}

interface BoxContextType {
  boxes: Box[]
  addBox: (box: { name: string; articleType: string; articles?: { name: string }[] }) => Promise<void>
  deleteBox: (id: string) => Promise<void>
  refreshBoxes: () => Promise<void>
  updateBox: (id: string, values: { name: string; articleType: string }) => Promise<void>
  toggleUnpack: (id: string, unpacked: boolean) => Promise<void>
  addArticle: (boxId: string, name: string) => Promise<void>
  deleteArticle: (articleId: string) => Promise<void>
  updateArticle: (articleId: string, name: string) => Promise<void>
}

const BoxContext = createContext<BoxContextType | undefined>(undefined)

export function BoxProvider({ children }: { children: ReactNode }) {
  const { status } = useSession()
  const [boxes, setBoxes] = useState<Box[]>([])
  const { t } = useLanguage()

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

  const addBox = async (box: { name: string; articleType: string; articles?: { name: string }[] }) => {
    try {
      const result = await createBox(box)
      if (result.error) {
        toast.error(result.error)
        return
      }
      toast.success(t("toast.boxCreated"))
      await refreshBoxes()
    } catch (error) {
      toast.error(t("toast.boxCreationFailed"))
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
        toast.success(t("toast.boxDeleted"))
      }
    } catch (error) {
      setBoxes(previousBoxes)
      toast.error(t("toast.boxDeletionFailed"))
    }
  }

  const addArticle = async (boxId: string, name: string) => {
    try {
      const result = await import("@/actions/article").then((mod) => mod.createArticle({ boxId, name }))

      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success(t("toast.articleAdded"))
        await refreshBoxes()
      }
    } catch (error) {
      toast.error(t("toast.articleAdditionFailed"))
    }
  }

  const deleteArticle = async (articleId: string) => {
    try {
      const result = await import("@/actions/article").then((mod) => mod.deleteArticle(articleId))

      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success(t("toast.articleDeleted"))
        await refreshBoxes()
      }
    } catch (error) {
      toast.error(t("toast.articleDeletionFailed"))
    }
  }

  const updateBox = async (id: string, values: { name: string; articleType: string }) => {
    try {
      const result = await import("@/actions/box").then((mod) => mod.updateBox(id, values))
      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success(t("toast.boxUpdated"))
        await refreshBoxes()
      }
    } catch (error) {
      toast.error(t("toast.boxUpdateFailed"))
    }
  }

  const updateArticle = async (articleId: string, name: string) => {
    try {
      const result = await import("@/actions/article").then((mod) => mod.updateArticle(articleId, name))

      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success(t("toast.articleUpdated"))
        await refreshBoxes()
      }
    } catch (error) {
      toast.error(t("toast.articleUpdateFailed"))
    }
  }

  const toggleUnpack = async (id: string, unpacked: boolean) => {
    // Optimistic update
    const previousBoxes = [...boxes]
    setBoxes((prev) =>
      prev.map((box) => (box.id === id ? { ...box, unpacked } : box))
    )

    try {
      const result = await import("@/actions/box").then((mod) =>
        mod.toggleBoxUnpacked(id, unpacked)
      )
      if (result.error) {
        setBoxes(previousBoxes)
        toast.error(result.error)
      } else {
        toast.success(unpacked ? t("toast.boxUnpacked") : t("toast.boxPacked"))
      }
    } catch (error) {
      setBoxes(previousBoxes)
      toast.error(t("toast.statusUpdateFailed"))
    }
  }

  return (
    <BoxContext.Provider
      value={{
        boxes,
        addBox,
        deleteBox,
        refreshBoxes,
        updateBox,
        toggleUnpack,
        addArticle,
        deleteArticle,
        updateArticle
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
