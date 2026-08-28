'use client';

import React from 'react';
import { FlameIcon, SparklesIcon, AlertCircle, CheckCircleIcon, ZapIcon } from './Icons';

export default function ViralityScoreCard({ analysis }) {
  if (!analysis) return null;

  const {
    score = 0,
    grade = 'N/A',
    wordCount = 0,
    charCount = 0,
    readingTimeSeconds = 0,
    hookScore = 0,
    whitespaceScore = 0,
    ctaScore = 0,
    readabilityScore = 0,
    tips = []
  } = analysis;

  // Determine score color
  let scoreColorClass = 'text-emerald-600 dark:text-emerald-400';
  let badgeBg = 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800';
  let barColor = 'bg-emerald-500';

  if (score < 60) {
    scoreColorClass = 'text-rose-600 dark:text-rose-400';
    badgeBg = 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800';
    barColor = 'bg-rose-500';
  } else if (score < 80) {
    scoreColorClass = 'text-amber-600 dark:text-amber-400';
    badgeBg = 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800';
    barColor = 'bg-amber-500';
  }

  const charPercent = Math.min(100, Math.round((charCount / 3000) * 100));

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
      {/* Header with Score */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-950/80 flex items-center justify-center text-orange-600 dark:text-orange-400">
            <FlameIcon className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Algorithm & Virality Score
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Dwell time & engagement potential
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="text-right">
            <span className={`text-2xl font-black ${scoreColorClass}`}>
              {score}
              <span className="text-xs font-semibold text-slate-400">/100</span>
            </span>
          </div>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${badgeBg}`}>
            {grade}
          </span>
        </div>
      </div>

      {/* Main Score Progress Bar */}
      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
        <div
          className={`h-full ${barColor} transition-all duration-500 rounded-full`}
          style={{ width: `${Math.max(4, score)}%` }}
        ></div>
      </div>

      {/* Sub Metrics 4-Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        {/* Hook Score */}
        <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Hook Power</span>
            <span className="font-bold text-slate-700 dark:text-slate-200">{hookScore}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-1.5 overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full" style={{ width: `${hookScore}%` }} />
          </div>
        </div>

        {/* Whitespace Score */}
        <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Whitespace</span>
            <span className="font-bold text-slate-700 dark:text-slate-200">{whitespaceScore}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-1.5 overflow-hidden">
            <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${whitespaceScore}%` }} />
          </div>
        </div>

        {/* CTA Driver */}
        <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>CTA & Comments</span>
            <span className="font-bold text-slate-700 dark:text-slate-200">{ctaScore}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-1.5 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${ctaScore}%` }} />
          </div>
        </div>

        {/* Readability Score */}
        <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Readability</span>
            <span className="font-bold text-slate-700 dark:text-slate-200">{readabilityScore}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-1.5 overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full" style={{ width: `${readabilityScore}%` }} />
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <span>
            <strong className="text-slate-900 dark:text-white">{wordCount}</strong> words
          </span>
          <span>
            <strong className="text-slate-900 dark:text-white">{charCount}</strong>/3,000 chars ({charPercent}%)
          </span>
          <span>
            ⏱️ ~<strong className="text-slate-900 dark:text-white">{readingTimeSeconds}s</strong> read
          </span>
        </div>
        <div className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">
          Feed cutoff fold: ~210 chars
        </div>
      </div>

      {/* Practical Tips */}
      {tips && tips.length > 0 && (
        <div className="bg-blue-50/60 dark:bg-blue-950/30 rounded-xl p-3 border border-blue-100 dark:border-blue-900/40 text-xs space-y-1.5">
          <div className="font-semibold text-blue-900 dark:text-blue-300 flex items-center gap-1.5">
            <ZapIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>AI Optimization Tips:</span>
          </div>
          <ul className="space-y-1 text-slate-700 dark:text-slate-300">
            {tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-blue-500 mt-0.5">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
