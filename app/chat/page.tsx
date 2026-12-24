'use client'

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from '../../components/chatComponents/Sidebar';
import ChatArea from '../../components/chatComponents/ChatArea';
import { useTheme } from '../../hooks/useTheme';
import type { Chat, Message } from '../../types/chat';

// Sample data
const sampleChats: Chat[] = [
  {
    id: '1',
    title: 'React Best Practices',
    messages: [
      {
        id: '1',
        content: 'What are some React best practices for 2024?',
        role: 'user',
        timestamp: new Date('2024-01-15T10:00:00Z')
      },
      {
        id: '2',
        content: 'Here are some key React best practices for 2024:\n\n1. **Use Function Components and Hooks**: Prefer function components over class components\n2. **Implement Proper Error Boundaries**: Handle errors gracefully\n3. **Optimize Performance**: Use React.memo, useMemo, and useCallback appropriately\n4. **Follow Component Composition**: Keep components small and focused\n5. **Use TypeScript**: Add type safety to your React applications\n6. **Implement Proper State Management**: Choose between Context, Zustand, or Redux based on complexity\n\nWould you like me to elaborate on any of these points?',
        role: 'assistant',
        timestamp: new Date('2024-01-15T10:01:00Z')
      }
    ],
    createdAt: new Date('2024-01-15T10:00:00Z'),
    updatedAt: new Date('2024-01-15T10:01:00Z')
  },
  {
    id: '2',
    title: 'JavaScript ES2024 Features',
    messages: [
      {
        id: '3',
        content: 'Tell me about new JavaScript features in ES2024',
        role: 'user',
        timestamp: new Date('2024-01-14T15:30:00Z')
      },
      {
        id: '4',
        content: 'ES2024 (ES15) introduces several exciting features:\n\n1. **Array Grouping**: `Object.groupBy()` and `Map.groupBy()` methods\n2. **Promise.withResolvers()**: New utility for creating promises\n3. **Regex v flag**: Enhanced Unicode support in regular expressions\n4. **Temporal API**: Modern date and time handling (still in proposal)\n5. **ArrayBuffer.prototype.resize()**: Dynamic array buffer resizing\n\nThese features improve developer experience and provide more powerful APIs for modern JavaScript development.',
        role: 'assistant',
        timestamp: new Date('2024-01-14T15:31:00Z')
      }
    ],
    createdAt: new Date('2024-01-14T15:30:00Z'),
    updatedAt: new Date('2024-01-14T15:31:00Z')
  }
];

function App() {
  const { theme, toggleTheme } = useTheme();
  const [chats, setChats] = useState<Chat[]>(sampleChats);
  const [currentChatId, setCurrentChatId] = useState<string | null>('1');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentChat = chats.find(chat => chat.id === currentChatId);

  const handleNewChat = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setChats(prev => [newChat, ...prev]);
    setCurrentChatId(newChat.id);
    setSidebarOpen(false);
  };

  const handleSelectChat = (chatId: string) => {
    setCurrentChatId(chatId);
    setSidebarOpen(false);
  };

  const handleDeleteChat = (chatId: string) => {
    setChats(prev => prev.filter(chat => chat.id !== chatId));
    if (currentChatId === chatId) {
      const remainingChats = chats.filter(chat => chat.id !== chatId);
      setCurrentChatId(remainingChats.length > 0 ? remainingChats[0].id : null);
    }
  };

  const handleSendMessage = (content: string) => {
    if (!currentChatId) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date()
    };

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: "I'm a demo Bot interface. In a real implementation, this would connect to an AI API to generate responses based on your message: \"" + content + "\"",
      role: 'assistant',
      timestamp: new Date()
    };

    setChats(prev => prev.map(chat => {
      if (chat.id === currentChatId) {
        const updatedChat = {
          ...chat,
          messages: [...chat.messages, userMessage, assistantMessage],
          updatedAt: new Date()
        };
        
        // Update title if it's a new chat
        if (chat.messages.length === 0) {
          updatedChat.title = content.length > 50 ? content.substring(0, 47) + '...' : content;
        }
        
        return updatedChat;
      }
      return chat;
    }));
  };

  return (
    <div className="h-screen bg-white dark:bg-[#171717] text-gray-900 dark:text-gray-100 transition-colors duration-200">
      <div className="flex h-full">
        {/* Sidebar */}
        <Sidebar
          chats={chats}
          currentChatId={currentChatId}
          onNewChat={handleNewChat}
          onSelectChat={handleSelectChat}
          onDeleteChat={handleDeleteChat}
          theme={theme}
          onToggleTheme={toggleTheme}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Mobile header */}
          <div className="lg:hidden flex items-center gap-3 p-4 border-b border-gray-200 dark:border-[#171717]">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-semibold text-gray-900 dark:text-gray-100">
              {currentChat?.title || 'New Chat'}
            </h1>
          </div>

          {/* Chat area */}
          <ChatArea
            messages={currentChat?.messages || []}
            onSendMessage={handleSendMessage}
          />
        </div>
      </div>
    </div>
  );
}

export default App;