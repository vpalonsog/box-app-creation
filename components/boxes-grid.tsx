"use client"

import { useMemo } from "react"
import type { Box } from "@/context/box-context"
import { BoxCard } from "./box-card"
import { Package } from "lucide-react"

interface BoxesGridProps {
  boxes: Box[]
}

export function BoxesGrid({ boxes }: BoxesGridProps) {
  // Group boxes by article type
  const groupedBoxes = useMemo(() => {
    const groups: Record<string, Box[]> = {}
    boxes.forEach((box) => {
      const type = box.articleType.toLowerCase()
      if (!groups[type]) {
        groups[type] = []
      }
      groups[type].push(box)
    })
    return groups
  }, [boxes])

  const types = Object.keys(groupedBoxes)

  if (boxes.length > 3) {
    return (
      <div className="grid grid-cols-1 gap-2 sm:gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-0 sm:px-0">
        {boxes.map((box) => (
          <BoxCard key={box.id} box={box} isSquare />
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {types.map((type) => {
        const typeBoxes = groupedBoxes[type]
        const hasMultiple = typeBoxes.length > 1

        if (hasMultiple) {
          // Wrap multiple boxes of same type in a container
          return (
            <div key={type} className="rounded-xl border-2 border-primary/30 bg-secondary/30 p-2 sm:p-4">
              <div className="mb-3 flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                <h3 className="font-semibold capitalize text-primary">{type}</h3>
                <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                  {typeBoxes.length} boxes
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:gap-4 sm:grid-cols-2">
                {typeBoxes.map((box) => (
                  <BoxCard key={box.id} box={box} />
                ))}
              </div>
            </div>
          )
        }

        // Single box - no wrapper
        return <BoxCard key={typeBoxes[0].id} box={typeBoxes[0]} />
      })}
    </div>
  )
}
