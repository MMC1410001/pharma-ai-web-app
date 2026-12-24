"use client";

import React, { useState } from "react";
import {
  Zap,
  MessageCircle,
  Database,
  ChevronDown,
  LogOut,
  X,
  Bot,
} from "lucide-react";
import { ViewType } from "@/lib/types";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/Navigation";

// Extend the Session type to include token
declare module "next-auth" {
  interface Session {
    token?: string;
  }
}

type Props = {
  currentView: ViewType;
  setCurrentView: React.Dispatch<React.SetStateAction<ViewType>>;
  isOpen?: boolean;
  onClose?: () => void;
};

export default function Sidebar({
  currentView,
  setCurrentView,
  isOpen = true,
  onClose,
}: Props) {
  const { data: session } = useSession();
  const [isAudioLogsExpanded, setIsAudioLogsExpanded] = useState(false);

  // Access the session token
  const sessionToken = session?.token || "No token available";

  const userInitials = session?.user?.name
    ? session.user.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
    : "JD";

  // Log session details for debugging
  const route = useRouter();
  return (
    <div
      className={` fixed md:relative w-[200px] bg-slate-800 text-white h-screen flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-slate-700 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">PharmaAI</h1>
            <p className="text-sm text-slate-400">Analytics Hub</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="md:hidden p-2 hover:bg-slate-700 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-slate-300" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <button
          onClick={() => setCurrentView("dashboard")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${currentView === "dashboard"
              ? "bg-blue-600 text-white"
              : "text-slate-300 hover:bg-slate-700"
            }`}
        >
          <Zap className="w-5 h-5" />
          <span>Signals</span>
          <div className="w-2 h-2 bg-green-500 rounded-full ml-auto" />
        </button>
        <button
          onClick={() => route.push('/chat')}
          className={`w-full flex items-center px-3 gap-3 py-2 rounded-lg transition-colors ${currentView === "chat"
              ? "bg-blue-600 text-white"
              : "text-slate-400 hover:bg-slate-700"
            }`}
        >
          <Bot/>
          <span>Chat</span>
          
        </button>

        <button
              onClick={() => setCurrentView("audio-logs")}
              className={`w-full flex items-center  px-3 gap-3 py-2 rounded-lg transition-colors ${
                currentView === "audio-logs"
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-700"
              }`}
            >
              <div className="w-2 h-2 bg-orange-500 rounded-full" />
              <span>Audio Logs</span>
           </button>
        
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-700">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-3 w-full mb-3">
            {session?.user?.image ? (
              <img
                src={session.user.image || ""}
                alt=""
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">{userInitials}</span>
              </div>
            )}
            <div className="flex-1">
              <p className="font-medium">{session?.user?.name || "Guest"}</p>
            </div>
          </div>
          <button
            onClick={() => signOut()}
            className="flex items-center gap-2 p-2 w-full hover:bg-slate-700 rounded-lg transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5 text-slate-300" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
