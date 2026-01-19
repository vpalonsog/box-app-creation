"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface Article {
  id: string
  name: string
}

export interface Box {
  id: string
  name: string
  articleType: string
  articles: Article[]
}

interface BoxContextType {
  boxes: Box[]
  addBox: (box: Omit<Box, "id">) => void
  deleteBox: (id: string) => void
  updateBox: (id: string, box: Partial<Box>) => void
}

const BoxContext = createContext<BoxContextType | undefined>(undefined)

export function BoxProvider({ children }: { children: ReactNode }) {
  const [boxes, setBoxes] = useState<Box[]>([])

  const addBox = (box: Omit<Box, "id">) => {
    const newBox: Box = {
      ...box,
      id: crypto.randomUUID(),
    }
    setBoxes((prev) => [...prev, newBox])
  }

  const deleteBox = (id: string) => {
    setBoxes((prev) => prev.filter((box) => box.id !== id))
  }

  const updateBox = (id: string, updates: Partial<Box>) => {
    setBoxes((prev) => prev.map((box) => (box.id === id ? { ...box, ...updates } : box)))
  }

  return <BoxContext.Provider value={{ boxes, addBox, deleteBox, updateBox }}>{children}</BoxContext.Provider>
}

export function useBoxes() {
  const context = useContext(BoxContext)
  if (context === undefined) {
    throw new Error("useBoxes must be used within a BoxProvider")
  }
  return context
}
