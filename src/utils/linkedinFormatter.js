/**
 * LinkedIn Unicode text formatting utility and High-Accuracy Virality Algorithm Engine.
 * Converts standard ASCII text into Unicode Bold, Italic, Monospace, and bullet styles
 * that render natively on LinkedIn feeds.
 */

// Mathematical Alphanumeric Symbols Mapping
const boldMap = {
  a: '𝗮', b: '𝗯', c: '𝗰', d: '𝗱', e: '𝗲', f: '𝗳', g: '𝗴', h: '𝗵', i: '𝗶', j: '𝗷',
  k: '𝗸', l: '𝗹', m: '𝗺', n: '𝗻', o: '𝗼', p: '𝗽', q: '𝗾', r: '𝗿', s: '𝘀', t: '𝘁',
  u: '𝘂', v: '𝘃', w: '𝘄', x: '𝘅', y: '𝘆', z: '𝘇',
  A: '𝗔', B: '𝗕', C: '𝗖', D: '𝗗', E: '𝗘', F: '𝗙', G: '𝗚', H: '𝗛', I: '𝗜', J: '𝗝',
  K: '𝗞', L: '𝗟', M: '𝗠', N: '𝗡', O: '𝗢', P: '𝗣', Q: '𝗤', R: '𝗥', S: '𝗦', T: '𝗧',
  U: '𝗨', V: '𝗩', W: '𝗪', X: '𝗫', Y: '𝗬', Z: '𝗭',
  '0': '𝟬', '1': '𝟭', '2': '𝟮', '3': '𝟯', '4': '𝟰', '5': '𝟱', '6': '𝟲', '7': '𝟳', '8': '𝟴', '9': '𝟵'
};

const italicMap = {
  a: '𝘢', b: '𝘣', c: '𝘤', d: '𝘥', e: '𝘦', f: '𝘧', g: '𝘨', h: '𝘩', i: '𝘪', j: '𝘫',
  k: '𝘬', l: '𝘭', m: '𝘮', n: '𝘯', o: '𝘰', p: '𝘱', q: '𝘲', r: '𝘳', s: '𝘴', t: '𝘵',
  u: '𝘶', v: '𝘷', w: '𝘸', x: '𝘹', y: '𝘺', z: '𝘻',
  A: '𝘈', B: '𝘉', C: '𝘊', D: '𝘋', E: '𝘌', F: '𝘍', G: '𝘎', H: '𝘏', I: '𝘐', J: '𝘑',
  K: '𝘒', L: '𝘓', M: '𝘔', N: '𝘕', O: '𝘖', P: '𝘗', Q: '𝘘', R: '𝘙', S: '𝘚', T: '𝘛',
  U: '𝘜', V: '𝘝', W: '𝘞', X: '𝘟', Y: '𝘠', Z: '𝘡'
};

const monospaceMap = {
  a: '𝚊', b: '𝚋', c: '𝚌', d: '𝚍', e: '𝚎', f: '𝚏', g: '𝚐', h: '𝚑', i: '𝚒', j: '𝚓',
  k: '𝚔', l: '𝚕', m: '𝚖', n: '𝚗', o: '𝚘', p: '𝚙', q: '𝚚', r: '𝚛', s: '𝚜', t: '𝚝',
  u: '𝚞', v: '𝚟', w: '𝚠', x: '𝚡', y: '𝚢', z: '𝚣',
  A: '𝙰', B: '𝙱', C: '𝙲', D: '𝙳', E: '𝙴', F: '𝙵', G: '𝙶', H: '𝙷', I: '𝙸', J: '𝙹',
  K: '𝙺', L: '𝙻', M: '𝙼', N: '𝙽', O: '𝙾', P: '𝙿', Q: '𝚀', R: '𝚁', S: '𝚂', T: '𝚃',
  U: '𝚄', V: '𝚅', W: '𝚆', X: '𝚇', Y: '𝚈', Z: '𝚉',
  '0': '𝟶', '1': '𝟷', '2': '𝟸', '3': '𝟹', '4': '𝟺', '5': '𝟻', '6': '𝟼', '7': '𝟽', '8': '𝟾', '9': '𝟿'
};

const reverseMap = {};
[boldMap, italicMap, monospaceMap].forEach(map => {
  Object.entries(map).forEach(([key, val]) => {
    reverseMap[val] = key;
  });
});

export function toUnicodeBold(text) {
  if (!text) return '';
  return text.split('').map(char => boldMap[char] || char).join('');
}

export function toUnicodeItalic(text) {
  if (!text) return '';
  return text.split('').map(char => italicMap[char] || char).join('');
}

export function toUnicodeMonospace(text) {
  if (!text) return '';
  return text.split('').map(char => monospaceMap[char] || char).join('');
}

export function removeUnicodeFormatting(text) {
  if (!text) return '';
  return text.split('').map(char => reverseMap[char] || char).join('');
}

export function convertMarkdownToLinkedIn(text) {
  if (!text) return '';
  let result = text;
  result = result.replace(/\*\*(.*?)\*\*/g, (_, p1) => toUnicodeBold(p1));
  result = result.replace(/__(.*?)__/g, (_, p1) => toUnicodeBold(p1));
  result = result.replace(/(?:^|\s)\*([^\*]+)\*(?:\s|$)/g, (match, p1) => match.replace(`*${p1}*`, toUnicodeItalic(p1)));
  result = result.replace(/^#{1,6}\s+(.+)$/gm, (_, p1) => toUnicodeBold(p1));
  result = result.replace(/`([^`]+)`/g, (_, p1) => toUnicodeMonospace(p1));
  return result;
}

/**
 * Count syllables in a word (helper for Flesch Reading Ease)
 */
function countSyllables(word) {
  const cleanWord = word.toLowerCase().replace(/[^a-z]/g, '');
  if (cleanWord.length <= 3) return 1;
  const syllableMatches = cleanWord.replace(/(?:[^laeiouy]|ed|es|e)$/, '')
                                   .replace(/^y/, '')
                                   .match(/[aeiouy]{1,2}/g);
  return syllableMatches ? syllableMatches.length : 1;
}

/**
 * High-Accuracy Virality & Algorithm Analyzer (Tuned to LinkedIn 2025/2026 Feed Mechanics)
 */
export function analyzePostVirality(text) {
  if (!text || text.trim().length === 0) {
    return {
      score: 0,
      grade: 'N/A',
      wordCount: 0,
      charCount: 0,
      readingTimeSeconds: 0,
      hookScore: 0,
      whitespaceScore: 0,
      ctaScore: 0,
      readabilityScore: 0,
      hashtagCount: 0,
      mobileFoldWarning: false,
      desktopCutoffIndex: 0,
      mobileCutoffIndex: 0,
      tips: ['Start typing or generate a post to see your algorithmic virality breakdown.']
    };
  }

  const cleanText = removeUnicodeFormatting(text);
  const charCount = cleanText.length;
  const words = cleanText.trim().split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;
  const lines = text.split('\n');
  const nonBlankLines = lines.filter(l => l.trim().length > 0);
  const readingTimeSeconds = Math.max(5, Math.round((wordCount / 200) * 60));

  // Extract Hashtags
  const hashtags = (text.match(/#[\w\u0590-\u05ff]+/g) || []);
  const hashtagCount = hashtags.length;

  // 1. Hook Analysis (First 1-2 lines; Mobile fold ~140 chars, Desktop fold ~210 chars)
  const firstLine = lines[0] ? lines[0].trim() : '';
  const first3Lines = lines.slice(0, 3).join('\n');
  const hookSnippet = (first3Lines.length > 210 ? first3Lines.slice(0, 210) : first3Lines).toLowerCase();
  
  let hookScore = 45; // baseline

  // Strong hook patterns
  if (/\d+/.test(hookSnippet)) hookScore += 12; // Numerical data/proof
  if (/\b(how|why|i failed|i spent|stop|never|secret|mistake|lesson|framework|truth|rule|guide|built|learned|stole|unpopular)\b/i.test(hookSnippet)) hookScore += 15;
  if (/\?/.test(hookSnippet)) hookScore += 10; // Curiosity question
  if (/[:—–-]$/.test(firstLine)) hookScore += 12; // Cliffhanger punctuation
  if (/\b(here's|here is|breakdown|framework|cheatsheet|playbook)\b/i.test(hookSnippet)) hookScore += 10;

  // Length penalty/reward for opening line
  if (firstLine.length > 10 && firstLine.length <= 85) {
    hookScore += 12; // Optimal punchy one-liner
  } else if (firstLine.length > 140) {
    hookScore -= 15; // Too long, gets truncated prematurely on mobile
  }

  hookScore = Math.min(100, Math.max(15, hookScore));

  // 2. Whitespace & Mobile Dwell-Time Rhythm
  let whitespaceScore = 50;
  const blankLines = lines.length - nonBlankLines.length;
  const avgWordsPerLine = wordCount / Math.max(1, nonBlankLines.length);

  if (avgWordsPerLine >= 5 && avgWordsPerLine <= 15) whitespaceScore += 25; // 1-2 sentence paragraphs
  else if (avgWordsPerLine > 24) whitespaceScore -= 25; // Dense block penalty

  if (blankLines >= Math.max(2, Math.floor(nonBlankLines.length / 3))) {
    whitespaceScore += 25; // Good visual breathing room
  } else {
    whitespaceScore -= 10;
  }
  whitespaceScore = Math.min(100, Math.max(20, whitespaceScore));

  // 3. CTA & Comment Interaction Driver
  let ctaScore = 40;
  const lastFourLines = lines.slice(-4).join(' ').toLowerCase();
  if (/\?/.test(lastFourLines)) ctaScore += 25; // Concludes with open question
  if (/\b(thoughts|agree|disagree|comment below|drop a comment|what do you think|repost|save this|curious to hear)\b/i.test(lastFourLines)) {
    ctaScore += 25;
  }
  
  // Hashtag optimization (3-5 is optimal according to LinkedIn algorithm)
  if (hashtagCount >= 3 && hashtagCount <= 5) {
    ctaScore += 10;
  } else if (hashtagCount > 7) {
    ctaScore -= 15; // Algorithm penalty for hashtag stuffing
  }
  ctaScore = Math.min(100, Math.max(20, ctaScore));

  // 4. Flesch Reading Ease & Complexity Score
  let totalSyllables = 0;
  words.forEach(w => { totalSyllables += countSyllables(w); });
  const sentenceCount = Math.max(1, (cleanText.match(/[.!?]+(?:\s|$)/g) || []).length);
  const wordsPerSentence = wordCount / sentenceCount;
  const syllablesPerWord = totalSyllables / Math.max(1, wordCount);

  // Flesch Reading Ease Formula: 206.835 - (1.015 * ASL) - (84.6 * ASW)
  const fleschScore = Math.round(206.835 - (1.015 * wordsPerSentence) - (84.6 * syllablesPerWord));

  let readabilityScore = 60;
  if (fleschScore >= 60) readabilityScore = 95; // 6th-8th grade plain English (best for LinkedIn)
  else if (fleschScore >= 45) readabilityScore = 80;
  else readabilityScore = 55; // Overly complex academic/corporate jargon

  // Sweet spot word count check (120 - 320 words)
  if (wordCount >= 120 && wordCount <= 350) readabilityScore = Math.min(100, readabilityScore + 10);
  else if (wordCount < 40) readabilityScore -= 20;

  readabilityScore = Math.min(100, Math.max(30, readabilityScore));

  // Weighted Overall Virality Calculation
  const totalScore = Math.round(
    (hookScore * 0.35) + 
    (whitespaceScore * 0.25) + 
    (ctaScore * 0.20) + 
    (readabilityScore * 0.20)
  );

  let grade = 'B';
  if (totalScore >= 90) grade = 'A+ (Viral Tier 🔥)';
  else if (totalScore >= 80) grade = 'A (High Engagement ✨)';
  else if (totalScore >= 70) grade = 'B (Good Solid Post 👍)';
  else if (totalScore >= 60) grade = 'C (Needs Spacing/Hook Polish ✍️)';
  else grade = 'D (Low Engagement Risk ⚠️)';

  // Actionable tips tailored to exact deficiencies
  const tips = [];
  if (firstLine.length > 110) {
    tips.push('Your opening line is over 110 characters. Trim it so mobile readers see the full hook before the fold.');
  } else if (hookScore < 70) {
    tips.push('Boost hook impact: start with a counter-intuitive statement, a metric ($ or %), or a cliffhanger colon.');
  }

  if (avgWordsPerLine > 20) {
    tips.push('Paragraphs are dense. Break into 1-2 sentence lines with blank spaces to boost mobile dwell time.');
  }

  if (!/\?/.test(lastFourLines)) {
    tips.push('Add an engaging open question at the end to trigger comments and algorithm distribution.');
  }

  if (hashtagCount === 0) {
    tips.push('Add 3-5 relevant hashtags at the bottom for feed discovery.');
  } else if (hashtagCount > 6) {
    tips.push(`You have ${hashtagCount} hashtags. LinkedIn algorithms penalize posts with >5 hashtags as spam.`);
  }

  if (charCount > 2700) {
    tips.push(`Post is at ${charCount}/3000 characters. Trim slightly to leave room for comments.`);
  }

  if (tips.length === 0) {
    tips.push('Optimal algorithm setup: strong hook, clean dwell-time whitespace, and high discussion potential!');
  }

  return {
    score: totalScore,
    grade,
    wordCount,
    charCount,
    readingTimeSeconds,
    hookScore,
    whitespaceScore,
    ctaScore,
    readabilityScore,
    fleschScore,
    hashtagCount,
    tips
  };
}
