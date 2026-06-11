"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function CreatePost() {
  const router = useRouter()
  const [image, setImage] = useState<File | null>(null)
  const [caption, setCaption] = useState("")
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!image) return
    setLoading(true)

    const formData = new FormData()
    formData.append("file", image)
    formData.append("caption", caption)

    const res = await fetch("/api/posts", {
      method: "POST",
      body: formData,
    })

    if (res.ok) {
      router.push("/")
      router.refresh()
    }
    setLoading(false)
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-lg font-semibold mb-4">Create Post</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Image preview */}
        {preview && (
          <img src={preview} alt="preview" className="w-full aspect-square object-cover rounded" />
        )}

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          className="w-full text-sm text-gray-500"
          required
        />

        <textarea
          placeholder="Write a caption..."
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm resize-none focus:outline-none"
          rows={3}
          value={caption}
          onChange={e => setCaption(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading || !image}
          className="w-full bg-blue-500 text-white rounded py-2 text-sm font-semibold hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? "Posting..." : "Share"}
        </button>
      </form>
    </div>
  )
}