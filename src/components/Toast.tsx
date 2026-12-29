import React from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-14 right-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#161B22] border border-emerald-500/40 text-sm font-medium text-emerald-200 shadow-lg"
    >
      <Check className="w-4 h-4 text-[#10B981]" />
      <span>{message}</span>
    </div>
  );
}
