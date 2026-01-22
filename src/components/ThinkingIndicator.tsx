import { Bot } from 'lucide-react';

export default function ThinkingIndicator() {
  return (
    <div className="flex gap-5 animate-enter opacity-0">
      <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 shrink-0">
         <Bot className="w-4 h-4 text-zinc-500" />
      </div>
      <div className="flex items-center gap-1.5 pt-2">
         <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.3s] duration-1000" />
         <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.15s] duration-1000" />
         <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce duration-1000" />
      </div>
    </div>
  );
}