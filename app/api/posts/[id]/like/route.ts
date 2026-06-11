import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const user = await prisma.user.findUnique({
    where: { email: session.user?.email! },
  })

  const existing = await prisma.like.findUnique({
    where: { userId_postId: { userId: user!.id, postId: params.id } },
  })

  if (existing) {
    await prisma.like.delete({
      where: { userId_postId: { userId: user!.id, postId: params.id } },
    })
  } else {
    await prisma.like.create({
      data: { userId: user!.id, postId: params.id },
    })
  }

  return NextResponse.json({ success: true })
}