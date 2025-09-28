
import React from 'react';
import { Message, Role } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;

  // Don't render empty model messages, as the loader handles this state in MessageList
  if (message.role === Role.MODEL && !message.content.trim()) {
    return null;
  }

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex-shrink-0 flex items-center justify-center font-bold">
          G
        </div>
      )}
      <div
        className={`rounded-lg px-4 py-2 max-w-lg whitespace-pre-wrap break-words ${
          isUser
            ? 'bg-indigo-600 text-white'
            : 'bg-slate-800 text-slate-200'
        }`}
      >
        {message.content}
      </div>
       {isUser && (
        <div className="w-8 h-8 rounded-full bg-slate-700 flex-shrink-0 flex items-center justify-center font-bold">
          U
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
