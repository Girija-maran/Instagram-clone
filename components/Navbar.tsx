 
"use client"
import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          Instagram
        </Link>
        <div className="flex gap-3">
          <Link href="/login" className="text-sm font-semibold text-blue-500">
            Log in
          </Link>
          <Link href="/register" className="text-sm font-semibold">
            Sign up
          </Link>
        </div>
      </div>
    </nav>
  )
}