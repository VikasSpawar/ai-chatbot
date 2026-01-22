import { Bot, Trash2 } from 'lucide-react';

interface ChatHeaderProps {
  isLoading: boolean;
  hasMessages: boolean;
  onClear: () => void;
}

export default function ChatHeader({ isLoading, hasMessages, onClear }: ChatHeaderProps) {
  return (
    <header className="px-6 py-4 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-md flex items-center justify-between shrink-0 sticky top-0 z-20 transition-all duration-300">
      <div className="flex items-center gap-3">
         <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center border border-zinc-800">
            <Bot className="w-4 h-4 text-zinc-400" />
         </div>
         <h1 className="text-sm font-medium text-zinc-100 tracking-tight">
          AI Chatbot
         </h1>
      </div>
      
      <div className="flex items-center gap-3">
        {/* Status Indicator */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-500 ${
          isLoading 
            ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' 
            : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${isLoading ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
          <span className="text-[10px] font-medium uppercase tracking-wider">{isLoading ? 'Thinking' : 'Ready'}</span>
        </div>

        {/* Clear Button */}
        <button
          onClick={onClear}
          disabled={!hasMessages || isLoading}
          className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-200 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-zinc-500"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}