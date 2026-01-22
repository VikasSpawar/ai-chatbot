import { AlertTriangle } from 'lucide-react';

export default function ChatError({ error }: { error: string }) {
  const getReadableError = (err: string) => {
    if (err.includes('429') || err.includes('Quota exceeded')) {
      return "Rate limit reached. Please wait a moment.";
    }
    return err;
  };

  return (
    <div className="animate-enter mx-auto max-w-xl mt-4 p-4 bg-red-500/5 border border-red-500/10 rounded-xl flex items-start gap-3 text-red-400/90 text-sm shadow-lg shadow-red-900/5">
      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
      <span className="leading-relaxed">{getReadableError(error)}</span>
    </div>
  );
}