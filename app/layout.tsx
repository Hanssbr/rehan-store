import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Rayhan Iqbal - Fullstack Developer",
  description:
    "Professional portfolio of Rayhan Iqbal, a Fullstack Developer specializing in HTML, CSS, JavaScript, Laravel, and React. Clean code, seamless experience.",
  keywords: "Rayhan Iqbal, Fullstack Developer, React, Laravel, JavaScript, Web Development",
  authors: [{ name: "Rayhan Iqbal" }],
  openGraph: {
    title: "Rayhan Iqbal - Fullstack Developer",
    description:
      "Professional portfolio of Rayhan Iqbal, a Fullstack Developer specializing in modern web technologies.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
