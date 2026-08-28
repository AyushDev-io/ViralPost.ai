'use client';

import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import GeneratorControls from '../components/GeneratorControls';
import LinkedInFeedPreview from '../components/LinkedInFeedPreview';
import FormattingToolbar from '../components/FormattingToolbar';
import ViralityScoreCard from '../components/ViralityScoreCard';
import HooksStudio from '../components/HooksStudio';
import TemplateLibrary from '../components/TemplateLibrary';
import DraftsHistory from '../components/DraftsHistory';
import Toast from '../components/Toast';
import { analyzePostVirality } from '../utils/linkedinFormatter';
import { INSPIRATION_PROMPTS } from '../utils/templates';
import { SparklesIcon, WandIcon, ZapIcon, FlameIcon } from '../components/Icons';

export default function Home() {
  // Navigation
  const [activeTab, setActiveTab] = useState('studio'); // 'studio' | 'hooks' | 'templates' | 'drafts'

  // Generation Controls
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('Thought Leader');
  const [audience, setAudience] = useState('General Professionals');
  const [goal, setGoal] = useState('Viral Reach & Engagement');
  const [length, setLength] = useState('medium');
  const [ctaType, setCtaType] = useState('question');
  const [includeEmojis, setIncludeEmojis] = useState(true);
  const [includeHashtags, setIncludeHashtags] = useState(true);

  // Content & Variations
  const [postText, setPostText] = useState('');
  const [variations, setVariations] = useState([]);
  const [selectedVariationIndex, setSelectedVariationIndex] = useState(0);

  // Loading States
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Toast feedback
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  // Persistence: Drafts & User Profile
  const [drafts, setDrafts] = useState([]);
  const [userProfile, setUserProfile] = useState({
    name: 'Alex Morgan',
    headline: 'Founder & Full-Stack AI Engineer | Building in Public | Ex-Meta',
    avatar: 'AM',
    avatarBg: 'from-blue-600 to-indigo-600'
  });

  const textareaRef = useRef(null);

  // Load persistence from localStorage on mount
  useEffect(() => {
    try {
      const savedDrafts = localStorage.getItem('viralpost_drafts');
      if (savedDrafts) setDrafts(JSON.parse(savedDrafts));

      const savedProfile = localStorage.getItem('viralpost_profile');
      if (savedProfile) setUserProfile(JSON.parse(savedProfile));

      const savedPost = localStorage.getItem('viralpost_current_post');
      if (savedPost && !postText) setPostText(savedPost);
    } catch (e) {
      console.error('LocalStorage load error:', e);
    }
  }, []);

  // Save drafts to localStorage
  const updateDrafts = (newDrafts) => {
    setDrafts(newDrafts);
    try {
      localStorage.setItem('viralpost_drafts', JSON.stringify(newDrafts));
    } catch (e) {
      console.error('LocalStorage save error:', e);
    }
  };

  // Save profile to localStorage
  const updateProfile = (newProfile) => {
    setUserProfile(newProfile);
    try {
      localStorage.setItem('viralpost_profile', JSON.stringify(newProfile));
    } catch (e) {
      console.error('LocalStorage profile save error:', e);
    }
  };

  // Cache current post
  useEffect(() => {
    if (postText) {
      try {
        localStorage.setItem('viralpost_current_post', postText);
      } catch (e) {}
    }
  }, [postText]);

  // Show animated toast message
  const showToast = (message, type = 'success') => {
    setToast({ visible: true, message, type });
    setTimeout(() => {
      setToast({ visible: false, message: '', type: 'success' });
    }, 3000);
  };

  // Real-time virality analysis
  const analysis = analyzePostVirality(postText);

  // 1. Generate Single Post
  const handleGeneratePost = async () => {
    if (!topic.trim()) {
      showToast('Please enter what you want to write about!', 'info');
      return;
    }

    setIsGenerating(true);
    setVariations([]);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'post',
          prompt: topic,
          tone,
          audience,
          goal,
          length,
          ctaType,
          includeEmojis,
          includeHashtags
        })
      });

      const data = await response.json();

      if (response.ok && data.post) {
        setPostText(data.post);
        showToast('Viral post generated successfully! 🔥');
      } else {
        showToast(data.error || 'Failed to generate post.', 'info');
      }
    } catch (error) {
      showToast('Connection error. Please try again.', 'info');
    } finally {
      setIsGenerating(false);
    }
  };

  // 2. Generate 2 Variations for A/B Testing
  const handleGenerateVariations = async () => {
    if (!topic.trim()) {
      showToast('Please enter a topic for variations!', 'info');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'variations',
          prompt: topic,
          tone,
          audience,
          goal
        })
      });

      const data = await response.json();

      if (response.ok && data.variations && data.variations.length > 0) {
        setVariations(data.variations);
        setSelectedVariationIndex(0);
        setPostText(data.variations[0].post);
        showToast(`Generated ${data.variations.length} distinct variations for A/B testing! ✨`);
      } else {
        showToast(data.error || 'Failed to generate variations.', 'info');
      }
    } catch (error) {
      showToast('Connection error.', 'info');
    } finally {
      setIsGenerating(false);
    }
  };

  // Switch between variations
  const handleSelectVariation = (index) => {
    setSelectedVariationIndex(index);
    if (variations[index]) {
      setPostText(variations[index].post);
      showToast(`Switched to Variation ${variations[index].version || index + 1}`);
    }
  };

  // 3. AI Refine Existing Post
  const handleRefinePost = async (actionId) => {
    if (!postText.trim()) {
      showToast('No post text to refine!', 'info');
      return;
    }

    setIsRefining(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'refine',
          refineAction: actionId,
          existingText: postText
        })
      });

      const data = await response.json();

      if (response.ok && data.post) {
        setPostText(data.post);
        showToast('Post polished by AI! ✨');
      } else {
        showToast(data.error || 'Failed to refine post.', 'info');
      }
    } catch (error) {
      showToast('Refinement failed. Try again.', 'info');
    } finally {
      setIsRefining(false);
    }
  };

  // 4. Copy to Clipboard
  const handleCopyText = () => {
    if (!postText) return;
    navigator.clipboard.writeText(postText);
    setIsCopied(true);
    showToast('Post copied to clipboard! Ready to paste into LinkedIn 📋');
    setTimeout(() => setIsCopied(false), 2500);
  };

  // 5. Save Draft
  const handleSaveDraft = () => {
    if (!postText.trim()) return;
    const newDraft = {
      id: Date.now().toString(),
      topic: topic || 'LinkedIn Post',
      text: postText,
      tone,
      createdAt: new Date().toISOString(),
      isFavorite: false
    };
    updateDrafts([newDraft, ...drafts]);
    showToast('Post saved to Drafts! 💾');
  };

  // 6. Restore Draft
  const handleRestoreDraft = (draft) => {
    setPostText(draft.text);
    if (draft.topic) setTopic(draft.topic);
    if (draft.tone) setTone(draft.tone);
    setActiveTab('studio');
    showToast('Draft restored into Studio Editor! 🚀');
  };

  // 7. Delete Draft
  const handleDeleteDraft = (id) => {
    updateDrafts(drafts.filter((d) => d.id !== id));
    showToast('Draft deleted.');
  };

  // 8. Toggle Favorite Draft
  const handleToggleFavorite = (id) => {
    updateDrafts(
      drafts.map((d) => (d.id === id ? { ...d, isFavorite: !d.isFavorite } : d))
    );
  };

  // 9. Select Template from Library
  const handleSelectTemplate = (template) => {
    setPostText(template.templateText);
    if (template.sampleTopic) setTopic(template.sampleTopic);
    setActiveTab('studio');
    showToast(`Loaded "${template.title}" template! 🚀`);
  };

  // 10. Apply Hook to Post Studio
  const handleApplyHookToPost = (hookText) => {
    if (!postText) {
      setPostText(`${hookText}\n\n[Add your supporting lessons or breakdown here]\n\nWhat are your thoughts on this?`);
    } else {
      // Replace opening lines with new hook
      const lines = postText.split('\n');
      const rest = lines.slice(2).join('\n');
      setPostText(`${hookText}\n\n${rest}`);
    }
    setActiveTab('studio');
    showToast('Hook applied to your Studio post! 🎣');
  };

  // Pick Inspiration Prompt
  const handlePickPrompt = (prompt) => {
    setTopic(prompt);
    showToast('Inspiration prompt loaded! Click Generate to create.');
  };

  return (
    <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* Toast Notification */}
      <Toast message={toast.message} visible={toast.visible} type={toast.type} />

      {/* Top Studio Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        draftsCount={drafts.length}
        onSurpriseTopic={() => {
          const random = INSPIRATION_PROMPTS[Math.floor(Math.random() * INSPIRATION_PROMPTS.length)];
          handlePickPrompt(random);
          setActiveTab('studio');
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* TAB 1: POST STUDIO WORKSPACE */}
        {activeTab === 'studio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column: Generator Controls (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <GeneratorControls
                topic={topic}
                setTopic={setTopic}
                tone={tone}
                setTone={setTone}
                audience={audience}
                setAudience={setAudience}
                goal={goal}
                setGoal={setGoal}
                length={length}
                setLength={setLength}
                ctaType={ctaType}
                setCtaType={setCtaType}
                includeEmojis={includeEmojis}
                setIncludeEmojis={setIncludeEmojis}
                includeHashtags={includeHashtags}
                setIncludeHashtags={setIncludeHashtags}
                isGenerating={isGenerating}
                onGeneratePost={handleGeneratePost}
                onGenerateVariations={handleGenerateVariations}
                onPickPrompt={handlePickPrompt}
              />
            </div>

            {/* Right Column: Interactive Studio & LinkedIn Feed Simulator (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              {/* Variations Switcher (if multi-variation generated) */}
              {variations.length > 1 && (
                <div className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-blue-200 dark:border-blue-900/60 shadow-sm flex items-center justify-between gap-3 animate-in fade-in">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                      A/B Variations:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {variations.map((v, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectVariation(idx)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            selectedVariationIndex === idx
                              ? 'bg-blue-600 text-white shadow-sm'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                          }`}
                        >
                          Version {v.version || idx + 1} ({v.style || 'Angle'})
                        </button>
                      ))}
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400">Click to compare</span>
                </div>
              )}

              {/* Real-time Virality Score & Engagement Breakdown */}
              <ViralityScoreCard analysis={analysis} />

              {/* Formatting & AI Quick Refine Toolbar */}
              <FormattingToolbar
                postText={postText}
                setPostText={setPostText}
                textareaRef={textareaRef}
                onRefinePost={handleRefinePost}
                isRefining={isRefining}
                onSaveDraft={handleSaveDraft}
                onCopyText={handleCopyText}
                isCopied={isCopied}
              />

              {/* LinkedIn Realistic Feed Preview & Editor */}
              <LinkedInFeedPreview
                postText={postText}
                setPostText={setPostText}
                textareaRef={textareaRef}
                userProfile={userProfile}
                setUserProfile={updateProfile}
              />
            </div>
          </div>
        )}

        {/* TAB 2: VIRAL HOOKS LAB */}
        {activeTab === 'hooks' && (
          <HooksStudio
            onApplyHookToPost={handleApplyHookToPost}
            onShowToast={showToast}
          />
        )}

        {/* TAB 3: PROVEN TEMPLATES LIBRARY */}
        {activeTab === 'templates' && (
          <TemplateLibrary
            onSelectTemplate={handleSelectTemplate}
            onShowToast={showToast}
          />
        )}

        {/* TAB 4: SAVED DRAFTS & HISTORY */}
        {activeTab === 'drafts' && (
          <DraftsHistory
            drafts={drafts}
            onRestoreDraft={handleRestoreDraft}
            onDeleteDraft={handleDeleteDraft}
            onToggleFavorite={handleToggleFavorite}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-950/60 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-medium">
            <span>Powered by</span>
            <span className="font-bold text-blue-600 dark:text-blue-400">Gemini 2.5 Flash</span>
            <span>& AI LinkedIn Algorithm Optimizer</span>
          </div>
          <div>
            Built with Next.js 16 • React 19 • Tailwind CSS
          </div>
        </div>
      </footer>
    </div>
  );
}