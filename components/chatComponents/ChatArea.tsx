'use client;'
import React, { useEffect, useRef } from 'react';
import Message from './Message';
import MessageInput from './MessageInput';
import type { Message as MessageType } from '../../types/chat';

interface ChatAreaProps {
  messages: MessageType[];
  onSendMessage: (content: string) => void;
}

export default function ChatArea({ messages, onSendMessage }: ChatAreaProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              How can I help you today?
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Start a conversation or try one of the examples below
            </p>
          </div>
        </div>
        <MessageInput onSendMessage={onSendMessage} />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto">
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>
      <MessageInput onSendMessage={onSendMessage} />
    </div>
  );
}