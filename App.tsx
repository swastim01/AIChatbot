import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { Message, Role } from './types';
import Header from './components/Header';
import MessageList from './components/MessageList';
import ChatInput from './components/ChatInput';
import WelcomeScreen from './components/WelcomeScreen';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const chatRef = useRef<Chat | null>(null);

  const initChat = useCallback(() => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const newChat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: 'You are a helpful and friendly assistant. Your responses should be concise and easy to understand.',
        },
      });
      chatRef.current = newChat;
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during initialization.';
      console.error("Initialization error:", errorMessage);
      setError(`Failed to initialize AI model. ${errorMessage}`);
    }
  }, []);

  useEffect(() => {
    initChat();
  }, [initChat]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;
    if (!chatRef.current) {
        setError("Chat session is not initialized. Please check your API key and refresh.");
        return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      content: text,
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    const modelMessageId = (Date.now() + 1).toString();
    // Add a placeholder for the model's response
    setMessages(prev => [...prev, { id: modelMessageId, role: Role.MODEL, content: '' }]);

    try {
      const stream = await chatRef.current.sendMessageStream({ message: text });
      let accumulatedContent = '';
      
      for await (const chunk of stream) {
        const chunkText = chunk.text;
        if(chunkText) {
            accumulatedContent += chunkText;
            setMessages(prev => prev.map(msg => 
              msg.id === modelMessageId ? { ...msg, content: accumulatedContent } : msg
            ));
        }
      }

    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      console.error("Streaming error:", errorMessage);
      setError(`An error occurred: ${errorMessage}`);
      setMessages(prev => prev.filter(msg => msg.id !== modelMessageId)); // Remove placeholder on error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white font-sans antialiased">
      <Header />
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        {messages.length === 0 ? (
          <WelcomeScreen onSendMessage={handleSendMessage} />
        ) : (
          <MessageList messages={messages} isLoading={isLoading} />
        )}
         {error && (
            <div className="flex justify-center">
                <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-lg max-w-md text-center">
                    <p><strong>Error:</strong> {error}</p>
                </div>
            </div>
        )}
      </div>
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default App;