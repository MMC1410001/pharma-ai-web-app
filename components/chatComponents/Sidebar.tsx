import React from 'react';
import { MessageSquare, Plus, Settings, Trash2, Edit3, Zap, LogOut } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import type { Chat, Theme } from '../../types/chat';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/Navigation';

interface SidebarProps {
  chats: Chat[];
  currentChatId: string | null;
  onNewChat: () => void;
  onSelectChat: (chatId: string) => void;
  onDeleteChat: (chatId: string) => void;
  theme: Theme;
  onToggleTheme: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  chats,
  currentChatId,
  onNewChat,
  onSelectChat,
  onDeleteChat,
  theme,
  onToggleTheme,
  isOpen,
  onClose
}: SidebarProps) {
  const { data: session } = useSession();
  const userInitials = session?.user?.name
    ? session.user.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
    : "JD";

  const router = useRouter();
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}


      <div className={` fixed  left-0 z-50 w-64 bg-gray-50 dark:bg-[#181818] border-r border-gray-200 dark:border-[#181818] transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
        <div className={`flex p-5 gap-2 cursor-pointer`} onClick={() => {
          router.push('/')
        }}>
          <div className="w-12 h-12 bg-white dark:bg-[#181818] rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-black dark:text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">PharmaAI</h1>
            <p className="text-sm text-slate-400">Analytics Hub</p>
          </div>
        </div>
        <div className="flex flex-col h-[88vh]">
          <div className="p-4 border-b border-gray-200 dark:border-[#171717] ">
            <button
              onClick={onNewChat}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-[#181818] border border-gray-200 dark:border-[#363636] rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <Plus className="w-4 h-4" />
              New chat
            </button>
          </div>

          {/* Chat list */}
          <div className="flex-1 p-2 overflow-y-scroll">
            <div className="space-y-1">
              {chats.map((chat) => (
                <div
                  key={chat.id}
                  className={`group relative flex items-center gap-3 px-3 py-2 text-sm rounded-lg cursor-pointer transition-colors duration-200 ${currentChatId === chat.id
                    ? 'bg-gray-200 dark:bg-[#171717] text-gray-900 dark:text-gray-100'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  onClick={() => onSelectChat(chat.id)}
                >
                  <MessageSquare className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1 truncate">{chat.title}</span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle edit
                      }}
                      className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                      aria-label="Edit chat"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteChat(chat.id);
                      }}
                      className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-red-600 dark:text-red-400"
                      aria-label="Delete chat"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-[#171717]">
            <div className="flex items-center align-center justify-between">
              <div className="flex items-center gap-3 w-full mb-3">
                {session?.user?.image ? (
                  <img
                    src={session.user.image || ""}
                    alt=""
                    className="w-7 h-7 rounded-full object-cover"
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
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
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
    </>
  );
}