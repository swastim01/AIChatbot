
import React, { useRef, useEffect } from 'react';
import { Message, Role } from '../types';
import ChatMessage from './ChatMessage';
import Loader from './Loader';

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
}

const MessageList: React.FC<MessageListProps> = ({ messages, isLoading }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const lastMessageIsUser = messages.length > 0 && messages[messages.length - 1].role === Role.USER;

  return (
    <div className="max-w-5xl mx-auto w-full">
      <div className="space-y-6">
        {messages.map((msg, index) => (
          <ChatMessage key={`${msg.id}-${index}`} message={msg} />
        ))}
        {isLoading && !lastMessageIsUser && messages[messages.length-1]?.content === '' && (
          <div className="flex justify-start">
             <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex-shrink-0 flex items-center justify-center font-bold">
                  G
                </div>
                <div className="bg-slate-800 rounded-lg p-3 max-w-lg">
                  <Loader />
                </div>
            </div>
          </div>
        )}
      </div>
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
