'use client';

import React, { useState } from 'react';
import {
  BookmarkIcon,
  TrashIcon,
  CopyIcon,
  CheckIcon,
  ArrowRightIcon,
  ZapIcon
} from './Icons';

export default function DraftsHistory({
  drafts = [],
  onRestoreDraft,
  onDeleteDraft,
  onToggleFavorite,
  onShowToast
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const filteredDrafts = drafts.filter((d) =>
    (d.topic || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (d.text || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    onShowToast('Draft copied to clipboard! 📋');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookmarkIcon className="w-5 h-5 text-blue-600" />
            <span>Saved Drafts & History</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Your locally saved LinkedIn post drafts and generated variations
          </p>
        </div>

        {/* Search */}
        <div className="w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved posts..."
            className="w-full text-xs px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* List */}
      {drafts.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
            <BookmarkIcon className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">No saved drafts yet</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Generate or edit a post in the Post Studio and click the bookmark icon to save it here for later.
          </p>
        </div>
      ) : filteredDrafts.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 text-center border border-slate-200 dark:border-slate-800 text-slate-500 text-xs">
          No drafts match your search query &ldquo;{searchQuery}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5">
          {filteredDrafts.map((draft) => {
            const isCopied = copiedId === draft.id;
            const words = (draft.text || '').trim().split(/\s+/).filter(Boolean).length;
            const dateStr = draft.createdAt ? new Date(draft.createdAt).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            }) : 'Saved';

            return (
              <div
                key={draft.id}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-slate-400">
                        {dateStr}
                      </span>
                      {draft.tone && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                          {draft.tone}
                        </span>
                      )}
                      <span className="text-[10px] text-slate-400">
                        {words} words • {draft.text?.length || 0} chars
                      </span>
                    </div>

                    {draft.topic && (
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                        {draft.topic}
                      </h4>
                    )}
                  </div>

                  {/* Top Right Actions */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(draft.id)}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        draft.isFavorite
                          ? 'border-amber-300 bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:border-amber-800'
                          : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-amber-500'
                      }`}
                      title="Favorite"
                    >
                      <BookmarkIcon className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteDraft(draft.id)}
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                      title="Delete Draft"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Text Snippet */}
                <p className="text-xs text-slate-600 dark:text-slate-300 font-mono line-clamp-3 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800 leading-relaxed whitespace-pre-wrap">
                  {draft.text}
                </p>

                {/* Bottom Actions */}
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopy(draft.text, draft.id)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  >
                    {isCopied ? <CheckIcon className="w-3.5 h-3.5 text-emerald-500" /> : <CopyIcon className="w-3.5 h-3.5" />}
                    <span>{isCopied ? 'Copied' : 'Copy'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onRestoreDraft(draft)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all"
                  >
                    <span>Restore to Studio</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
