"use server"

import { db } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"
import * as z from "zod"

const CreateBoxSchema = z.object({
    name: z.string().min(1, "Name is required"),
    articleType: z.string().min(1, "Article type is required"),
    articles: z.array(z.object({ name: z.string() })).optional(),
})

export async function createBox(values: z.infer<typeof CreateBoxSchema>) {
    const session = await auth()

    if (!session?.user?.id) {
        return { error: "Unlimited access is restricted to logged in users." }
    }

    const validatedFields = CreateBoxSchema.safeParse(values)

    if (!validatedFields.success) {
        return { error: "Invalid fields!" }
    }

    const { name, articleType, articles } = validatedFields.data

    try {
        await db.box.create({
            data: {
                userId: session.user.id,
                name,
                articleType,
                ...(articles && articles.length > 0 && {
                    articles: {
                        create: articles.map(a => ({ name: a.name })),
                    }
                })
            },
        })

        revalidatePath("/my-boxes")
        return { success: "Box created!" }
    } catch (error) {
        console.error("Create Box Error:", error)
        return { error: "Something went wrong!" }
    }
}

export async function getBoxes() {
    const session = await auth()

    if (!session?.user?.id) {
        return []
    }

    try {
        const boxes = await db.box.findMany({
            where: {
                userId: session.user.id,
            },
            include: {
                articles: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        })

        return boxes
    } catch (error) {
        return []
    }
}

export async function deleteBox(id: string) {
    const session = await auth()

    if (!session?.user?.id) {
        return { error: "Unauthorized" }
    }

    try {
        await db.box.delete({
            where: {
                id,
                userId: session.user.id,
            },
        })

        revalidatePath("/my-boxes")
        return { success: "Box deleted" }
    } catch (error) {
        return { error: "Failed to delete box" }
    }
}

export async function updateBox(id: string, values: { name: string; articleType: string }) {
    const session = await auth()

    if (!session?.user?.id) {
        return { error: "Unauthorized" }
    }

    try {
        await db.box.update({
            where: {
                id,
                userId: session.user.id,
            },
            data: {
                name: values.name,
                articleType: values.articleType,
            },
        })

        revalidatePath("/my-boxes")
        return { success: "Box updated!" }
    } catch (error) {
        console.error("Update Box Error:", error)
        return { error: "Failed to update box" }
    }
}

export async function toggleBoxUnpacked(id: string, unpacked: boolean) {
    const session = await auth()

    if (!session?.user?.id) {
        return { error: "Unauthorized" }
    }

    try {
        await db.box.update({
            where: {
                id,
                userId: session.user.id,
            },
            data: {
                unpacked,
            },
        })

        revalidatePath("/my-boxes")
        return { success: unpacked ? "Box unpacked!" : "Box packed!" }
    } catch (error) {
        console.error("Toggle Unpack Error:", error)
        return { error: "Failed to update status" }
    }
}
