'use client';

import React, { useState } from 'react';
import {
  LinkedInIcon,
  GlobeIcon,
  ThumbsUpIcon,
  MessageSquareIcon,
  RepeatIcon,
  SendIcon,
  MonitorIcon,
  SmartphoneIcon,
  CodeIcon,
  SlidersIcon
} from './Icons';

export default function LinkedInFeedPreview({
  postText,
  setPostText,
  textareaRef,
  userProfile,
  setUserProfile
}) {
  const [viewMode, setViewMode] = useState('desktop'); // 'desktop' | 'mobile' | 'raw'
  const [isExpanded, setIsExpanded] = useState(false);
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const {
    name = 'Alex Morgan',
    headline = 'Founder & Full-Stack AI Engineer | Building in Public | Ex-Meta',
    avatar = 'AM',
    avatarBg = 'from-blue-600 to-indigo-600'
  } = userProfile || {};

  // Render text with clickable hashtags and see-more fold
  const renderFormattedLines = (text, fold = false) => {
    if (!text) return null;
    let displayText = text;

    if (fold && !isExpanded && text.length > 210) {
      // Find line 3 or 210 chars
      const lines = text.split('\n');
      if (lines.length > 3) {
        displayText = lines.slice(0, 3).join('\n');
      } else {
        displayText = text.slice(0, 210);
      }
    }

    const lines = displayText.split('\n');
    return (
      <div className="space-y-2 text-[14px] sm:text-[15px] leading-relaxed text-slate-900 dark:text-slate-100 whitespace-pre-wrap font-sans">
        {lines.map((line, idx) => {
          // Highlight hashtags
          const parts = line.split(/(#\w+)/g);
          return (
            <p key={idx} className={line.trim() === '' ? 'h-2' : ''}>
              {parts.map((part, pIdx) => {
                if (part.startsWith('#')) {
                  return (
                    <span key={pIdx} className="text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer">
                      {part}
                    </span>
                  );
                }
                return part;
              })}
            </p>
          );
        })}
        {fold && !isExpanded && text.length > 210 && (
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 font-semibold text-xs transition-colors block mt-1"
          >
            ...see more
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-3">
      {/* Top View Mode Controls */}
      <div className="flex items-center justify-between bg-slate-100/80 dark:bg-slate-800/80 p-1.5 rounded-xl border border-slate-200/60 dark:border-slate-800">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setViewMode('desktop')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
              viewMode === 'desktop'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <MonitorIcon className="w-3.5 h-3.5" />
            <span>Desktop Feed</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
              viewMode === 'mobile'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <SmartphoneIcon className="w-3.5 h-3.5" />
            <span>Mobile Feed</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('raw')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
              viewMode === 'raw'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <CodeIcon className="w-3.5 h-3.5" />
            <span>Direct Editor</span>
          </button>
        </div>

        {/* Edit Author Profile Info */}
        <button
          type="button"
          onClick={() => setShowProfileEdit(!showProfileEdit)}
          className="text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-700 transition-colors"
        >
          <SlidersIcon className="w-3.5 h-3.5" />
          <span>Edit Profile Card</span>
        </button>
      </div>

      {/* Profile Edit Modal / Drawer */}
      {showProfileEdit && (
        <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3 animate-in fade-in duration-150">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            Customize LinkedIn Author Identity
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:border-blue-500"
                placeholder="e.g. Alex Morgan"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">Avatar Initials</label>
              <input
                type="text"
                maxLength={3}
                value={avatar}
                onChange={(e) => setUserProfile({ ...userProfile, avatar: e.target.value.toUpperCase() })}
                className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:border-blue-500"
                placeholder="AM"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">LinkedIn Headline</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setUserProfile({ ...userProfile, headline: e.target.value })}
                className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:border-blue-500"
                placeholder="e.g. Founder & Full-Stack AI Engineer | Building Micro-SaaS"
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className={`transition-all duration-300 mx-auto ${viewMode === 'mobile' ? 'max-w-[400px]' : 'w-full'}`}>
        {viewMode === 'raw' ? (
          /* Direct Textarea Editor Mode */
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-1">
              <span>Text & Markdown Editor</span>
              <span>Select text to apply Unicode formatting above</span>
            </div>
            <textarea
              ref={textareaRef}
              rows={14}
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              placeholder="Your post will appear here... You can also type or paste directly."
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-sm leading-relaxed outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y transition-all"
            />
          </div>
        ) : (
          /* Realistic LinkedIn Card Preview */
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden transition-all">
            {/* LinkedIn Post Header */}
            <div className="p-4 flex items-start justify-between">
              <div className="flex items-start gap-3">
                {/* Avatar */}
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${avatarBg} text-white font-bold text-base flex items-center justify-center shadow-sm shrink-0`}
                >
                  {avatar}
                </div>

                {/* Author Info */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-bold text-sm text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
                      {name}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">• 1st</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 leading-snug">
                    {headline}
                  </p>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                    <span>1h • Edited •</span>
                    <GlobeIcon className="w-3 h-3 inline" />
                  </div>
                </div>
              </div>

              {/* Follow Button & Menu */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="hidden sm:flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 px-2.5 py-1 rounded-full transition-colors"
                >
                  + Follow
                </button>
                <div className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer font-bold px-1">
                  •••
                </div>
              </div>
            </div>

            {/* Post Content Area */}
            <div className="px-4 pb-4">
              {postText ? (
                renderFormattedLines(postText, true)
              ) : (
                <div className="py-12 text-center text-slate-400 dark:text-slate-600 text-sm italic">
                  No post content yet. Use the controls on the left to generate your viral post!
                </div>
              )}
            </div>

            {/* LinkedIn Reactions & Stats Row */}
            <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="flex -space-x-1 items-center">
                  <span className="w-4 h-4 rounded-full bg-blue-600 text-[9px] flex items-center justify-center text-white">
                    👍
                  </span>
                  <span className="w-4 h-4 rounded-full bg-rose-500 text-[9px] flex items-center justify-center text-white">
                    ❤️
                  </span>
                  <span className="w-4 h-4 rounded-full bg-amber-500 text-[9px] flex items-center justify-center text-white">
                    💡
                  </span>
                </span>
                <span className="hover:text-blue-600 hover:underline cursor-pointer">
                  {isLiked ? 143 : 142}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="hover:text-blue-600 hover:underline cursor-pointer">38 comments</span>
                <span>•</span>
                <span className="hover:text-blue-600 hover:underline cursor-pointer">12 reposts</span>
              </div>
            </div>

            {/* LinkedIn Action Buttons (Like, Comment, Repost, Send) */}
            <div className="px-2 py-1 border-t border-slate-100 dark:border-slate-800 grid grid-cols-4 gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <button
                type="button"
                onClick={() => setIsLiked(!isLiked)}
                className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
                  isLiked ? 'text-blue-600 dark:text-blue-400' : ''
                }`}
              >
                <ThumbsUpIcon className="w-4 h-4" />
                <span>Like</span>
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <MessageSquareIcon className="w-4 h-4" />
                <span>Comment</span>
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <RepeatIcon className="w-4 h-4" />
                <span>Repost</span>
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <SendIcon className="w-4 h-4" />
                <span>Send</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
