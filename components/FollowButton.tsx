"use client"
import { useState } from "react"

export default function FollowButton({
  username,
  initialFollowing,
}: {
  username: string
  initialFollowing: boolean
}) {
  const [following, setFollowing] = useState(initialFollowing)
  const [loading, setLoading] = useState(false)

  const handleFollow = async () => {
    setLoading(true)
    const res = await fetch(`/api/users/${username}/follow`, { method: "POST" })
    if (res.ok) setFollowing(!following)
    setLoading(false)
  }

  return (
    <button
      onClick={handleFollow}
      disabled={loading}
      className={`px-4 py-1.5 rounded text-sm font-semibold transition ${
        following
          ? "bg-gray-100 text-gray-800 border border-gray-300 hover:bg-gray-200"
          : "bg-blue-500 text-white hover:bg-blue-600"
      }`}
    >
      {loading ? "..." : following ? "Following" : "Follow"}
    </button>
  )
}