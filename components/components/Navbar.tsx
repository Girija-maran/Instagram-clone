"use client"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"

export default function Navbar() {
  const { data: session } = useSession()

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          Instagram
        </Link>

        <div className="flex items-center gap-3">
          {session ? (
            <>
              <span className="text-sm text-gray-600 hidden sm:block">
                {session.user?.name}
              </span>
              <Link
                href="/create"
                className="text-sm font-semibold text-gray-700 hover:text-black"
              >
                + Create
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="text-sm font-semibold text-red-500 hover:text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-semibold text-blue-500">
                Log in
              </Link>
              <Link href="/register" className="text-sm font-semibold">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}