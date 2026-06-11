import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: Request, { params }: { params: { username: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const follower = await prisma.user.findUnique({
    where: { email: session.user?.email! },
  })

  const following = await prisma.user.findUnique({
    where: { username: params.username },
  })

  if (!follower || !following) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  const existing = await prisma.follow.findUnique({
    where: { followerId_followingId: { followerId: follower.id, followingId: following.id } },
  })

  if (existing) {
    await prisma.follow.delete({
      where: { followerId_followingId: { followerId: follower.id, followingId: following.id } },
    })
  } else {
    await prisma.follow.create({
      data: { followerId: follower.id, followingId: following.id },
    })
  }

  return NextResponse.json({ success: true })
}