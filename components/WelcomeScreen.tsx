
import React from 'react';

interface WelcomeScreenProps {
  onSendMessage: (text: string) => void;
}

const examplePrompts = [
  "Explain quantum computing in simple terms",
  "What are some fun facts about the ocean?",
  "Write a short story about a robot who discovers music",
  "Give me ideas for a healthy breakfast",
];

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSendMessage }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-slate-400">
      <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
      </div>
      <h2 className="text-3xl font-bold text-slate-200 mb-2">How can I help you today?</h2>
      <p className="max-w-md mb-8">Start a conversation by typing below, or try one of these examples.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl w-full">
        {examplePrompts.map((prompt, index) => (
          <button
            key={index}
            onClick={() => onSendMessage(prompt)}
            className="bg-slate-800/80 p-4 rounded-lg text-left hover:bg-slate-700/80 transition-colors duration-200 border border-slate-700/50"
          >
            <p className="text-slate-200 font-medium">{prompt}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default WelcomeScreen;
