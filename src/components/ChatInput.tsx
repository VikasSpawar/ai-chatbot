import { useState } from 'react';
import { Send, StopCircle } from 'lucide-react';

interface ChatInputProps {
  isLoading: boolean;
  onSend: (message: string) => void;
}

export default function ChatInput({ isLoading, onSend }: ChatInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input);
      setInput('');
    }
  };

  return (
    <div className="shrink-0 p-6 bg-zinc-950 border-t border-zinc-800/50">
      <div className="max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="relative group">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..."
            disabled={isLoading}
            className="w-full bg-zinc-900/50 hover:bg-zinc-900 text-zinc-100 px-5 py-4 pr-14 rounded-xl border border-zinc-800 hover:border-zinc-700 focus:border-zinc-600 focus:bg-zinc-900 focus:ring-1 focus:ring-zinc-600 outline-none transition-all duration-300 placeholder-zinc-600 text-sm shadow-sm"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-zinc-800 hover:bg-zinc-100 text-zinc-400 hover:text-zinc-900 rounded-lg disabled:opacity-0 disabled:scale-75 transition-all duration-300 active:scale-95 shadow-sm"
          >
            {isLoading ? <StopCircle className="w-4 h-4 animate-spin-slow" /> : <Send className="w-4 h-4" />}
          </button>
        </form>
        <div className="flex justify-center mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
           <p className="text-[10px] text-zinc-600 font-medium tracking-wide">AI GENERATED • CHECK FOR ERRORS</p>
        </div>
      </div>
    </div>
  );
}