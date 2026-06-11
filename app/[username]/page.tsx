import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import PostCard from "@/components/PostCard"
import FollowButton from "@/components/FollowButton"

export default async function ProfilePage({ params }: { params: { username: string } }) {
  const session = await getServerSession(authOptions)

  const profileUser = await prisma.user.findUnique({
    where: { username: params.username },
    include: {
      posts: {
        orderBy: { createdAt: "desc" },
        include: {
          author: true,
          likes: true,
          comments: { include: { user: true } },
        },
      },
      _count: {
        select: { followers: true, following: true, posts: true },
      },
    },
  })

  if (!profileUser) notFound()

  // Check if current user follows this profile
  let isFollowing = false
  let currentUser = null

  if (session?.user?.email) {
    currentUser = await prisma.user.findUnique({
      where: { email: session.user.email },
    })
    if (currentUser) {
      const follow = await prisma.follow.findUnique({
        where: {
          followerId_followingId: {
            followerId: currentUser.id,
            followingId: profileUser.id,
          },
        },
      })
      isFollowing = !!follow
    }
  }

  const isOwnProfile = currentUser?.id === profileUser.id

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      {/* Profile Header */}
      <div className="flex items-center gap-8 mb-8">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-orange-400 flex items-center justify-center text-white text-3xl font-bold">
          {profileUser.username[0].toUpperCase()}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-3">
            <h1 className="text-xl font-semibold">{profileUser.username}</h1>
            {!isOwnProfile && session && (
              <FollowButton
                username={profileUser.username}
                initialFollowing={isFollowing}
              />
            )}
          </div>
          <div className="flex gap-6 text-sm">
            <span><strong>{profileUser._count.posts}</strong> posts</span>
            <span><strong>{profileUser._count.followers}</strong> followers</span>
            <span><strong>{profileUser._count.following}</strong> following</span>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      {profileUser.posts.length === 0 ? (
        <p className="text-center text-gray-400 py-20">No posts yet</p>
      ) : (
        <div className="space-y-4">
          {profileUser.posts.map(post => (
            <PostCard
              key={post.id}
              post={post}
              currentUserId={currentUser?.email ?? ""}
            />
          ))}
        </div>
      )}
    </div>
  )
}