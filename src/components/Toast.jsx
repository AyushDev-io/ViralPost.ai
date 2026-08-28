'use client';

import React from 'react';
import { CheckCircleIcon, SparklesIcon } from './Icons';

export default function Toast({ message, visible, type = 'success' }) {
  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900/95 text-white px-5 py-3.5 rounded-xl shadow-2xl border border-slate-700/80 backdrop-blur-md transition-all duration-300 animate-in fade-in slide-in-from-bottom-5">
      {type === 'success' ? (
        <CheckCircleIcon className="w-5 h-5 text-emerald-400 shrink-0" />
      ) : (
        <SparklesIcon className="w-5 h-5 text-blue-400 shrink-0" />
      )}
      <span className="text-sm font-medium tracking-wide">{message}</span>
    </div>
  );
}
