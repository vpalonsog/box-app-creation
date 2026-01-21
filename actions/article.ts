"use server"

import { db } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"
import * as z from "zod"

const CreateArticleSchema = z.object({
    name: z.string().min(1, "Name is required"),
    boxId: z.string().min(1, "Box ID is required"),
})

export async function createArticle(values: z.infer<typeof CreateArticleSchema>) {
    const session = await auth()

    if (!session?.user?.id) {
        return { error: "Unauthorized" }
    }

    const validatedFields = CreateArticleSchema.safeParse(values)

    if (!validatedFields.success) {
        return { error: "Invalid fields" }
    }

    const { name, boxId } = validatedFields.data

    try {
        // Verify box belongs to user
        const box = await db.box.findUnique({
            where: {
                id: boxId,
                userId: session.user.id,
            },
        })

        if (!box) {
            return { error: "Box not found" }
        }

        await db.article.create({
            data: {
                name,
                boxId,
            },
        })

        revalidatePath("/my-boxes")
        return { success: "Article created" }
    } catch (error) {
        console.error("Create Article Error:", error)
        return { error: "Failed to create article" }
    }
}

export async function deleteArticle(id: string) {
    const session = await auth()

    if (!session?.user?.id) {
        return { error: "Unauthorized" }
    }

    try {
        // We need to verify the article belongs to a box owned by the user
        // Prisma deleteMany with where clause including relation check is one way,
        // or findFirst then delete.
        // Simpler: find the article and check user via box.

        const article = await db.article.findUnique({
            where: { id },
            include: {
                box: true
            }
        })

        if (!article || article.box.userId !== session.user.id) {
            return { error: "Unauthorized" }
        }

        await db.article.delete({
            where: { id },
        })

        revalidatePath("/my-boxes")
        return { success: "Article deleted" }
    } catch (error) {
        console.error("Delete Article Error:", error)
        return { error: "Failed to delete article" }
    }
}

export async function updateArticle(id: string, name: string) {
    const session = await auth()

    if (!session?.user?.id) {
        return { error: "Unauthorized" }
    }

    try {
        const article = await db.article.findUnique({
            where: { id },
            include: {
                box: true
            }
        })

        if (!article || article.box.userId !== session.user.id) {
            return { error: "Unauthorized" }
        }

        await db.article.update({
            where: { id },
            data: { name },
        })

        revalidatePath("/my-boxes")
        return { success: "Article updated" }
    } catch (error) {
        console.error("Update Article Error:", error)
        return { error: "Failed to update article" }
    }
}
