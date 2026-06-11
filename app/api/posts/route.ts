import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { writeFile } from "fs/promises"
import path from "path"

export async function GET() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      author: true,
      likes: true,
      comments: { include: { user: true } },
    },
  })
  return NextResponse.json(posts)
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const formData = await req.formData()
  const file = formData.get("file") as File
  const caption = formData.get("caption") as string

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const filename = Date.now() + "_" + file.name
  const filepath = path.join(process.cwd(), "public", "uploads", filename)

  await writeFile(filepath, buffer)

  const imageUrl = `/uploads/${filename}`

  const user = await prisma.user.findUnique({
    where: { email: session.user?.email! },
  })

  const post = await prisma.post.create({
    data: {
      imageUrl,
      caption,
      authorId: user!.id,
    },
  })

  return NextResponse.json(post)
}