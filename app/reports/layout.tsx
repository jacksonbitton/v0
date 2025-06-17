"use client"

import { useState } from "react"

import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Menu, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ReportsLayout({
  children,
}: {
  children: ReactNode
}) {
  // Basic sidebar state, ideally this would be part of a global context or Zustand store
  // For simplicity, it's not functional in this layout example.
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Image src="/washup-logo-new.jpg" alt="WashUp" width={120} height={40} className="h-8 w-auto" priority />
          <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <div className="flex">
        <aside
          className={`bg-white border-r border-gray-200 w-56 min-h-[calc(100vh-61px)] ${sidebarOpen ? "block" : "hidden"} lg:block sticky top-[61px]`}
        >
          <div className="p-4">
            <div className="flex items-center gap-2 text-gray-700 mb-6">
              <User className="h-5 w-5" />
              <span className="font-medium">Admin</span>
            </div>
            <nav className="space-y-1">
              <Link
                href="/reports/companies"
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
              >
                Companies Report
              </Link>
              <Link
                href="/reports/locations"
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
              >
                Locations Report
              </Link>
              <Link
                href="/reports/revenue"
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
              >
                Revenue Report
              </Link>
              <Link
                href="/reports/plans"
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900"
              >
                Plans Report
              </Link>
            </nav>
          </div>
        </aside>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
