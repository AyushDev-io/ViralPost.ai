'use client';

import React from 'react';
import {
  WandIcon,
  SparklesIcon,
  FlameIcon,
  ZapIcon,
  CheckIcon,
  SlidersIcon,
  ArrowRightIcon
} from './Icons';
import { INSPIRATION_PROMPTS } from '../utils/templates';

export default function GeneratorControls({
  topic,
  setTopic,
  tone,
  setTone,
  audience,
  setAudience,
  goal,
  setGoal,
  length,
  setLength,
  ctaType,
  setCtaType,
  includeEmojis,
  setIncludeEmojis,
  includeHashtags,
  setIncludeHashtags,
  isGenerating,
  onGeneratePost,
  onGenerateVariations,
  onPickPrompt
}) {
  const tones = [
    { id: 'Thought Leader', label: 'Thought Leader', desc: 'Visionary, strategic, authoritative' },
    { id: 'Storyteller', label: 'Storyteller', desc: 'Vulnerable, personal struggle to win' },
    { id: 'Contrarian / Hot Take', label: 'Contrarian Take', desc: 'Pattern interrupt, myth-busting' },
    { id: 'Actionable Framework', label: 'Actionable Masterclass', desc: 'Step-by-step 5-part framework' },
    { id: 'Data-Driven', label: 'Data & Metrics', desc: 'Numbers, case study, growth proof' },
    { id: 'Humorous / Relatable', label: 'Relatable & Witty', desc: 'Punchy, relatable tech life' }
  ];

  const audiences = [
    'General Professionals',
    'Founders & CEOs',
    'Software Engineers & Tech',
    'Marketers & Creators',
    'Job Seekers'
  ];

  const lengths = [
    { id: 'short', label: 'Short & Punchy', sub: '< 140 words' },
    { id: 'medium', label: 'Medium Sweet Spot', sub: '150 - 280 words' },
    { id: 'long', label: 'Deep Dive Essay', sub: '350 - 500 words' }
  ];

  const goals = [
    { id: 'Viral Reach & Engagement', label: 'Viral Reach & Feed Dwell-Time' },
    { id: 'Inbound Leads & DMs', label: 'Inbound Leads & Clients' },
    { id: 'Build Authority & Trust', label: 'Industry Authority & Reputation' },
    { id: 'Launch / Announcement', label: 'Product / SaaS Launch' },
    { id: 'Community Discussion', label: 'Comment Section Debate' }
  ];

  const ctas = [
    { id: 'question', label: '❓ Open Discussion Question' },
    { id: 'dm', label: '📩 "Comment/DM for Resource"' },
    { id: 'link_comments', label: '🔗 "Link in 1st Comment"' },
    { id: 'repost', label: '♻️ "Repost to Network"' }
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
      {/* Step 1: Topic Input Area */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">
              1
            </span>
            <span>What do you want to post about?</span>
          </label>
          <button
            type="button"
            onClick={() => {
              const random = INSPIRATION_PROMPTS[Math.floor(Math.random() * INSPIRATION_PROMPTS.length)];
              onPickPrompt(random);
            }}
            className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <FlameIcon className="w-3 h-3 text-orange-500" />
            <span>Random Idea</span>
          </button>
        </div>

        <textarea
          rows={3}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., I just launched my Next.js SaaS after 3 weeks of late nights. Here is what broke and how we got our first 100 users..."
          className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
        />

        {/* Quick Inspiration Chips */}
        <div className="flex items-center gap-1.5 flex-wrap pt-1">
          <span className="text-[11px] font-bold text-slate-400">Quick Starters:</span>
          {INSPIRATION_PROMPTS.slice(0, 3).map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onPickPrompt(prompt)}
              className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-600 border border-slate-200/60 dark:border-slate-800 transition-colors truncate max-w-[220px]"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Tone & Persona */}
      <div className="space-y-2.5">
        <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">
            2
          </span>
          <span>Tone & Narrative Voice</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {tones.map((t) => {
            const isSelected = tone === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTone(t.id)}
                className={`p-2.5 rounded-xl text-left border transition-all ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 ring-1 ring-blue-600'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-slate-300'
                }`}
              >
                <div className="font-bold text-xs text-slate-900 dark:text-white">{t.label}</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                  {t.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Audience & Length Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Target Audience */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Target Audience
          </label>
          <select
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="w-full text-xs font-medium px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:border-blue-500"
          >
            {audiences.map((aud) => (
              <option key={aud} value={aud}>
                {aud}
              </option>
            ))}
          </select>
        </div>

        {/* Post Length */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Post Length
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {lengths.map((len) => {
              const isSelected = length === len.id;
              return (
                <button
                  key={len.id}
                  type="button"
                  onClick={() => setLength(len.id)}
                  className={`py-1.5 px-2 rounded-lg text-center border text-[11px] font-semibold transition-all ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                  }`}
                >
                  <div>{len.label.split(' ')[0]}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step 4: Primary Goal & CTA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Goal */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Post Objective
          </label>
          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full text-xs font-medium px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:border-blue-500"
          >
            {goals.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>
        </div>

        {/* CTA Type */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Closing Call to Action
          </label>
          <select
            value={ctaType}
            onChange={(e) => setCtaType(e.target.value)}
            className="w-full text-xs font-medium px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:border-blue-500"
          >
            {ctas.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Toggles */}
      <div className="flex items-center gap-6 pt-1 border-t border-slate-100 dark:border-slate-800">
        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={includeEmojis}
            onChange={(e) => setIncludeEmojis(e.target.checked)}
            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
          />
          <span>Include Modern Emojis (✦, ➔, 💡)</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={includeHashtags}
            onChange={(e) => setIncludeHashtags(e.target.checked)}
            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
          />
          <span>Include 3-5 Hashtags</span>
        </label>
      </div>

      {/* Primary Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        {/* Main Generate Button */}
        <button
          type="button"
          onClick={onGeneratePost}
          disabled={isGenerating}
          className="sm:col-span-2 relative group overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-extrabold text-sm py-4 px-6 rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Generating Viral Masterpiece...</span>
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5" />
              <span>Generate Viral Post</span>
            </>
          )}
        </button>

        {/* Variations Generator */}
        <button
          type="button"
          onClick={onGenerateVariations}
          disabled={isGenerating}
          className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs py-4 px-3 rounded-xl border border-slate-200 dark:border-slate-700 transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
          title="Generate 2 distinct full post versions (Story vs Framework)"
        >
          <ZapIcon className="w-4 h-4 text-amber-500" />
          <span>A/B Variations</span>
        </button>
      </div>
    </div>
  );
}
