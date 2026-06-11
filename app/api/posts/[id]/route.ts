import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const currentUser = await prisma.user.findUnique({
    where: { email: session.user?.email! },
  })

  if (!currentUser) return NextResponse.json({ error: "User not found" }, { status: 404 })

  const post = await prisma.post.findUnique({
    where: { id: params.id },
  })

  if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 })

  if (post.authorId !== currentUser.id) {
    return NextResponse.json({ error: "Not your post" }, { status: 403 })
  }

  await prisma.post.delete({ where: { id: params.id } })

  return NextResponse.json({ success: true })
}