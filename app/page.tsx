import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import PostCard from "@/components/PostCard"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function Home() {
  const session = await getServerSession(authOptions)
  if (!session) redirect("/login")

  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      author: true,
      likes: true,
      comments: { include: { user: true } },
    },
  })

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 flex gap-8">
      {/* Feed */}
      <div className="flex-1 max-w-lg">
        {posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-4">No posts yet</p>
            <Link href="/create" className="bg-blue-500 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600">
              Create your first post
            </Link>
          </div>
        ) : (
          posts.map(post => (
            <PostCard
              key={post.id}
              post={post}
              currentUserId={session.user?.email ?? ""}
              currentUsername={session.user?.name ?? ""}
            />
          ))
        )}
      </div>

      {/* Sidebar */}
      <div className="hidden lg:block w-64 pt-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-orange-400 flex items-center justify-center text-white font-bold">
            {session.user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-sm">{session.user?.name}</p>
            <p className="text-xs text-gray-400">{session.user?.email}</p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-8">© 2026 Instagram Clone</p>
      </div>
    </div>
  )
}