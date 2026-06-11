import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/components/Navbar"
import SessionProvider from "@/components/SessionProvider"

export const metadata: Metadata = {
  title: "Instagram Clone",
  description: "Instagram Clone built with Next.js",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <Navbar />
          <main className="pt-14">
            {children}
          </main>
        </SessionProvider>
      </body>
    </html>
  )
}