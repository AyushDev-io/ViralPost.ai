'use client';

import React, { useState } from 'react';
import {
  CopyIcon,
  CheckIcon,
  BookmarkIcon,
  DownloadIcon,
  TrashIcon,
  WandIcon,
  SparklesIcon,
  RefreshCwIcon,
  ZapIcon
} from './Icons';
import {
  toUnicodeBold,
  toUnicodeItalic,
  toUnicodeMonospace,
  removeUnicodeFormatting,
  convertMarkdownToLinkedIn
} from '../utils/linkedinFormatter';

export default function FormattingToolbar({
  postText,
  setPostText,
  textareaRef,
  onRefinePost,
  isRefining,
  onSaveDraft,
  onCopyText,
  isCopied
}) {
  const [showAiMenu, setShowAiMenu] = useState(false);

  // Apply transformation to selection or all text
  const applyTransform = (transformFn) => {
    if (!textareaRef?.current) {
      setPostText(transformFn(postText));
      return;
    }

    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    if (start === end) {
      // No selection: transform the line or whole text
      setPostText(transformFn(postText));
    } else {
      const selectedText = postText.substring(start, end);
      const transformed = transformFn(selectedText);
      const newText = postText.substring(0, start) + transformed + postText.substring(end);
      setPostText(newText);

      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start, start + transformed.length);
      }, 0);
    }
  };

  // Add bullet prefix to lines
  const addBullet = (bulletChar) => {
    if (!textareaRef?.current) return;
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    if (start === end) {
      // Add at current position
      const newText = postText.substring(0, start) + `${bulletChar} ` + postText.substring(end);
      setPostText(newText);
    } else {
      // Add to each selected line
      const selected = postText.substring(start, end);
      const transformed = selected
        .split('\n')
        .map((line) => (line.trim() ? `${bulletChar} ${line}` : line))
        .join('\n');
      const newText = postText.substring(0, start) + transformed + postText.substring(end);
      setPostText(newText);
    }
  };

  // Convert markdown markers (e.g. **bold**) to native unicode
  const handleMarkdownToUnicode = () => {
    setPostText(convertMarkdownToLinkedIn(postText));
  };

  // Download post as txt
  const handleDownload = () => {
    if (!postText) return;
    const blob = new Blob([postText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `linkedin-post-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const aiRefineOptions = [
    { id: 'make_punchier', label: '⚡ Make Punchier (1-sentence flow)' },
    { id: 'add_whitespace', label: '📏 Add Dwell-Time Whitespace' },
    { id: 'strengthen_hook', label: '🎣 Strengthen Opening Hook' },
    { id: 'fix_grammar', label: '💎 Polish Grammar & Tone' },
    { id: 'emojify', label: '✨ Add Clean Modern Emojis' },
    { id: 'simplify', label: '👶 Simplify Language (No Jargon)' }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 shadow-sm">
      {/* Left: Unicode text formatting buttons */}
      <div className="flex items-center flex-wrap gap-1">
        <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase px-1 hidden sm:inline">
          Style:
        </span>

        {/* Bold */}
        <button
          type="button"
          onClick={() => applyTransform(toUnicodeBold)}
          title="Convert selection to Unicode Bold (𝗕𝗼𝗹𝗱)"
          className="px-2.5 py-1 rounded-md text-xs font-black bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-700 hover:border-blue-300 transition-colors"
        >
          𝗕
        </button>

        {/* Italic */}
        <button
          type="button"
          onClick={() => applyTransform(toUnicodeItalic)}
          title="Convert selection to Unicode Italic (𝘐𝘵𝘢𝘭𝘪𝘤)"
          className="px-2.5 py-1 rounded-md text-xs italic font-serif bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-700 hover:border-blue-300 transition-colors"
        >
          𝘐
        </button>

        {/* Monospace */}
        <button
          type="button"
          onClick={() => applyTransform(toUnicodeMonospace)}
          title="Convert selection to Monospace (𝙼𝚘𝚗𝚘𝚜𝚙𝚊𝚌𝚎)"
          className="px-2 py-1 rounded-md text-xs font-mono bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-700 hover:border-blue-300 transition-colors"
        >
          𝙼
        </button>

        {/* Bullets */}
        <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block" />

        <button
          type="button"
          onClick={() => addBullet('✦')}
          title="Add Star Bullet ✦"
          className="px-2 py-1 rounded-md text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
        >
          ✦
        </button>
        <button
          type="button"
          onClick={() => addBullet('➔')}
          title="Add Arrow Bullet ➔"
          className="px-2 py-1 rounded-md text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
        >
          ➔
        </button>
        <button
          type="button"
          onClick={() => addBullet('•')}
          title="Add Dot Bullet •"
          className="px-2 py-1 rounded-md text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
        >
          •
        </button>
        <button
          type="button"
          onClick={() => addBullet('💡')}
          title="Add Lightbulb 💡"
          className="px-2 py-1 rounded-md text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
        >
          💡
        </button>

        {/* Clean Unicode formatting */}
        <button
          type="button"
          onClick={() => applyTransform(removeUnicodeFormatting)}
          title="Remove Unicode formatting"
          className="px-2 py-1 rounded-md text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
        >
          Plain
        </button>

        {/* Auto Markdown to Unicode */}
        <button
          type="button"
          onClick={handleMarkdownToUnicode}
          title="Convert all **bold** and *italic* markdown to LinkedIn Unicode"
          className="text-[11px] font-semibold px-2 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition-colors"
        >
          MD → Unicode
        </button>
      </div>

      {/* Right: AI Refiners & Actions */}
      <div className="flex items-center gap-1.5 ml-auto">
        {/* AI Quick Polish Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowAiMenu(!showAiMenu)}
            disabled={!postText || isRefining}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 transition-all"
          >
            <SparklesIcon className="w-3.5 h-3.5" />
            <span>{isRefining ? 'Polishing...' : 'AI Refine'}</span>
          </button>

          {showAiMenu && (
            <>
              <div
                className="fixed inset-0 z-20"
                onClick={() => setShowAiMenu(false)}
              />
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-1.5 z-30 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                  Instant AI Rewriters
                </div>
                {aiRefineOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setShowAiMenu(false);
                      onRefinePost(opt.id);
                    }}
                    className="w-full text-left px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 transition-colors flex items-center gap-2"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Save Draft */}
        <button
          type="button"
          onClick={onSaveDraft}
          disabled={!postText}
          title="Save to Drafts"
          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors"
        >
          <BookmarkIcon className="w-4 h-4" />
        </button>

        {/* Download TXT */}
        <button
          type="button"
          onClick={handleDownload}
          disabled={!postText}
          title="Download as Text File"
          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors"
        >
          <DownloadIcon className="w-4 h-4" />
        </button>

        {/* Copy to Clipboard */}
        <button
          type="button"
          onClick={onCopyText}
          disabled={!postText}
          title="Copy Post to Clipboard"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
            isCopied
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white'
          } disabled:opacity-40`}
        >
          {isCopied ? (
            <>
              <CheckIcon className="w-3.5 h-3.5" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <CopyIcon className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
