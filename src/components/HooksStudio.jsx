'use client';

import React, { useState } from 'react';
import { SparklesIcon, CopyIcon, CheckIcon, WandIcon, ArrowRightIcon, ZapIcon, FlameIcon } from './Icons';

export default function HooksStudio({ onApplyHookToPost, onShowToast }) {
  const [hookTopic, setHookTopic] = useState('');
  const [hooks, setHooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const handleGenerateHooks = async (e) => {
    e?.preventDefault();
    if (!hookTopic.trim()) {
      onShowToast('Please enter a topic to brainstorm hooks!');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'hooks', prompt: hookTopic })
      });
      const data = await res.json();
      if (res.ok && data.hooks) {
        setHooks(data.hooks);
        onShowToast('Generated 5 viral hook angles! 🔥');
      } else {
        onShowToast(data.error || 'Failed to generate hooks');
      }
    } catch (err) {
      onShowToast('Failed to connect to the server');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (hookText, id) => {
    navigator.clipboard.writeText(hookText);
    setCopiedId(id);
    onShowToast('Hook copied to clipboard! 📋');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold backdrop-blur-md">
            <FlameIcon className="w-3.5 h-3.5 text-amber-300" />
            <span>ALGORITHM DWELL-TIME MULTIPLIER</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Viral LinkedIn Hook Generator
          </h2>
          <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">
            The first 2 lines determine 90% of your post impressions. Generate 5 scroll-stopping psychological angles to beat the LinkedIn feed fold.
          </p>
        </div>
      </div>

      {/* Input Box */}
      <form onSubmit={handleGenerateHooks} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
            What is your core topic or message?
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={hookTopic}
              onChange={(e) => setHookTopic(e.target.value)}
              placeholder="e.g., Why 90% of remote workers are burning out, or How to get 10k users in 30 days"
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Brainstorming...</span>
                </>
              ) : (
                <>
                  <SparklesIcon className="w-4 h-4" />
                  <span>Generate 5 Hooks</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Hooks Grid */}
      {hooks.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <ZapIcon className="w-4 h-4 text-amber-500" />
              <span>5 High-Converting Hook Angles</span>
            </h3>
            <span className="text-xs text-slate-500">Click to apply directly to Post Studio</span>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {hooks.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-blue-300 dark:hover:border-blue-800 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                          {item.framework || `Angle #${item.id}`}
                        </span>
                        {item.whyItWorks && (
                          <span className="text-xs text-slate-500 dark:text-slate-400 italic">
                            • {item.whyItWorks}
                          </span>
                        )}
                      </div>

                      <p className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        &ldquo;{item.hook}&rdquo;
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(item.hook, item.id)}
                        className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="Copy Hook"
                      >
                        {isCopied ? <CheckIcon className="w-4 h-4 text-emerald-500" /> : <CopyIcon className="w-4 h-4" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => onApplyHookToPost(item.hook)}
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all"
                      >
                        <span>Use in Studio</span>
                        <ArrowRightIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
