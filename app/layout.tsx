import type React from "react"
import "./globals.css"
import { DM_Sans } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { AppProvider } from "@/context/AppContext"

const inter = DM_Sans({ subsets: ["latin"] })

export const metadata = {
  title: "Hotel Bouchra | Calm operations, exceptional stays",
  description: "A considered operations workspace for the people who make Hotel Bouchra feel like home.",
}

export default function RootLayout({
  children,
  }: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <AppProvider>
            {children}
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
