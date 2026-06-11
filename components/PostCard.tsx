"use client"
import { useState } from "react"
import { Heart, MessageCircle } from "lucide-react"

type Post = {
  id: string
  imageUrl: string
  caption: string | null
  author: { username: string; image: string | null }
  likes: { userId: string }[]
  comments: { id: string; text: string; user: { username: string } }[]
}

export default function PostCard({ post, currentUserId }: { post: Post; currentUserId: string }) {
  const [liked, setLiked] = useState(post.likes.some(l => l.userId === currentUserId))
  const [likeCount, setLikeCount] = useState(post.likes.length)
  const [comment, setComment] = useState("")
  const [comments, setComments] = useState(post.comments)

  const handleLike = async () => {
    const res = await fetch(`/api/posts/${post.id}/like`, { method: "POST" })
    if (res.ok) {
      setLiked(!liked)
      setLikeCount(liked ? likeCount - 1 : likeCount + 1)
    }
  }

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!comment.trim()) return
    const res = await fetch(`/api/posts/${post.id}/comment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: comment }),
    })
    if (res.ok) {
      const data = await res.json()
      setComments([...comments, data])
      setComment("")
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg mb-4">
      {/* Header */}
      <div className="flex items-center gap-3 p-3">
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold">
          {post.author.username[0].toUpperCase()}
        </div>
        <span className="font-semibold text-sm">{post.author.username}</span>
      </div>

      {/* Image */}
      <div className="relative w-full aspect-square">
        <img
          src={post.imageUrl}
          alt={post.caption || "post"}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Actions */}
      <div className="p-3">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={handleLike} className="flex items-center gap-1">
            <Heart
              size={24}
              className={liked ? "fill-red-500 text-red-500" : "text-gray-700"}
            />
          </button>
          <MessageCircle size={24} className="text-gray-700" />
        </div>
        <p className="text-sm font-semibold">{likeCount} likes</p>
        {post.caption && (
          <p className="text-sm mt-1">
            <span className="font-semibold">{post.author.username}</span> {post.caption}
          </p>
        )}

        {/* Comments */}
        {comments.map(c => (
          <p key={c.id} className="text-sm mt-1">
            <span className="font-semibold">{c.user.username}</span> {c.text}
          </p>
        ))}

        {/* Add comment */}
        <form onSubmit={handleComment} className="flex items-center gap-2 mt-3 border-t pt-3">
          <input
            type="text"
            placeholder="Add a comment..."
            className="flex-1 text-sm outline-none"
            value={comment}
            onChange={e => setComment(e.target.value)}
          />
          <button type="submit" className="text-blue-500 text-sm font-semibold">
            Post
          </button>
        </form>
      </div>
    </div>
  )
} 
