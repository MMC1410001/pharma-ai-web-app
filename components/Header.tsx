"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Zap, Database, ChevronDown, LogOut, X, Menu } from "lucide-react"
import type { ViewType } from "@/lib/types"
import { useSession, signOut } from "next-auth/react"

// Extend the Session type to include token
declare module "next-auth" {
  interface Session {
    token?: string
  }
}

type Props = {
  currentView: ViewType
  setCurrentView: React.Dispatch<React.SetStateAction<ViewType>>
}

export default function MobileHeader({ currentView, setCurrentView }: Props) {
  const { data: session } = useSession()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAudioLogsExpanded, setIsAudioLogsExpanded] = useState(false)

  const sessionToken = session?.token || "No token available"

  const userInitials = session?.user?.name
    ? session.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "JD"

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const handleNavClick = (view: ViewType) => {
    setCurrentView(view)
    setIsMobileMenuOpen(false) // Close mobile menu after selection
  }




  return (
    <>
      {/* Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-slate-800 text-white border-b border-slate-700">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold">PharmaAI</h1>
              <p className="text-xs text-slate-400">Analytics Hub</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            <button
              onClick={() => setCurrentView("dashboard")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                currentView === "dashboard" ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-700"
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Signals</span>
              <div className="w-2 h-2 bg-green-500 rounded-full" />
            </button>

            <div className="relative">
              <button
                onClick={() => setIsAudioLogsExpanded(!isAudioLogsExpanded)}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700"
              >
                <Database className="w-4 h-4" />
                <span>Control Center</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${isAudioLogsExpanded ? "rotate-180" : ""}`} />
              </button>

              {isAudioLogsExpanded && (
                <div className="absolute top-full left-0 mt-1 bg-slate-700 rounded-lg shadow-lg min-w-[200px] z-10">
                  <button
                    onClick={() => {
                      setCurrentView("audio-logs")
                      setIsAudioLogsExpanded(false)
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      currentView === "audio-logs" ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-600"
                    }`}
                  >
                    <div className="w-2 h-2 bg-orange-500 rounded-full" />
                    <span>Audio Logs</span>
                    <div className="bg-slate-600 text-white text-xs px-2 py-1 rounded-full ml-auto">24</div>
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* User Profile & Mobile Menu Button */}
          <div className="flex items-center space-x-3">
            {/* User Profile - Hidden on small screens */}
            <div className="hidden sm:flex items-center space-x-3">
              {session?.user?.image ? (
                <img src={session.user.image || ""} alt="" className="w-8 h-8 rounded-full object-cover" />
              ) : (
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">{userInitials}</span>
                </div>
              )}
              <div className="hidden lg:block">
                <p className="text-sm font-medium">{session?.user?.name || "Guest"}</p>
              </div>
              <button
                onClick={() => signOut()}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4 text-slate-300" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 hover:bg-slate-700 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-slate-300" />
              ) : (
                <Menu className="w-5 h-5 text-slate-300" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={toggleMobileMenu} />
          <div className="fixed top-16 left-0 right-0 bg-slate-800 border-b border-slate-700 shadow-lg">
            <nav className="p-4 space-y-2">
              <button
                onClick={() => handleNavClick("dashboard")}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === "dashboard" ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-700"
                }`}
              >
                <Zap className="w-5 h-5" />
                <span>Signals</span>
                <div className="w-2 h-2 bg-green-500 rounded-full ml-auto" />
              </button>

              <div className="space-y-1">
                <button
                  onClick={() => setIsAudioLogsExpanded(!isAudioLogsExpanded)}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700"
                >
                  <Database className="w-5 h-5" />
                  <span>Control Center</span>
                  <ChevronDown
                    className={`w-4 h-4 ml-auto transition-transform ${isAudioLogsExpanded ? "rotate-180" : ""}`}
                  />
                </button>

                {isAudioLogsExpanded && (
                  <button
                    onClick={() => handleNavClick("audio-logs")}
                    className={`w-full flex items-center space-x-3 px-6 py-2 rounded-lg transition-colors ${
                      currentView === "audio-logs" ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-700"
                    }`}
                  >
                    <div className="w-2 h-2 bg-orange-500 rounded-full" />
                    <span>Audio Logs</span>
                    <div className="bg-slate-600 text-white text-xs px-2 py-1 rounded-full ml-auto">24</div>
                  </button>
                )}
              </div>

              {/* Mobile User Profile */}
              <div className="pt-4 border-t border-slate-700 mt-4">
                <div className="flex items-center gap-3 px-4 py-3">
                  {session?.user?.image ? (
                    <img src={session.user.image || ""} alt="" className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">{userInitials}</span>
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="font-medium">{session?.user?.name || "Guest"}</p>
                    <p className="text-sm text-slate-400">Analytics Hub</p>
                  </div>
                  <button
                    onClick={() => signOut()}
                    className="flex items-center gap-2 p-2 hover:bg-slate-700 rounded-lg transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5 text-slate-300" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Spacer to prevent content from being hidden under fixed header */}
      <div className="h-16" />
    </>
  )
}
