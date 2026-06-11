"use client"
import { useState } from "react"

export default function FollowButton({ username }: { username: string }) {
  const [following, setFollowing] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleFollow = async () => {
    setLoading(true)
    const res = await fetch(`/api/users/${username}/follow`, {
      method: "POST",
    })
    if (res.ok) setFollowing(!following)
    setLoading(false)
  }

  return (
    <button
      onClick={handleFollow}
      disabled={loading}
      className={`px-4 py-1 text-sm font-semibold rounded ${
        following
          ? "border border-gray-300 text-black"
          : "bg-blue-500 text-white"
      }`}
    >
      {loading ? "..." : following ? "Following" : "Follow"}
    </button>
  )
}
```

Save all files and go to:
```
http://localhost:3000/testgiri