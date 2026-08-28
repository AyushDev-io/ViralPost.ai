import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      mode = 'post',
      prompt: userTopic,
      tone = 'Thought Leader',
      audience = 'General Professionals',
      goal = 'Viral Reach & Engagement',
      length = 'medium',
      ctaType = 'question',
      includeEmojis = true,
      includeHashtags = true,
      refineAction,
      existingText
    } = body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key is not configured in .env.local' },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Model selection with fallback support
    let model;
    try {
      model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    } catch {
      model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    }

    // -------------------------------------------------------------
    // MODE 1: VIRAL HOOKS GENERATOR
    // -------------------------------------------------------------
    if (mode === 'hooks') {
      if (!userTopic) {
        return NextResponse.json({ error: 'Please enter a topic to brainstorm hooks!' }, { status: 400 });
      }

      const hooksPrompt = `You are an elite LinkedIn ghostwriter and engagement algorithm specialist.
Analyze this topic: "${userTopic}".

Generate exactly 5 distinct, scroll-stopping viral hooks (the first 1-2 lines of a post that appear before the LinkedIn "...see more" cutoff).
Each hook MUST use a different psychological framework:

1. Pattern Interrupt (Shocking, counter-intuitive statement)
2. The Question / Curiosity Gap (Forces reader to pause)
3. Data / Metric Driven (Numbers, growth, timeframe)
4. Vulnerable Story Opening (A mistake, turning point, or personal milestone)
5. Contrarian / Myth Buster (Why traditional advice is wrong)

Format your response as a valid JSON array of objects with keys:
"id" (1 to 5), "framework" (string), "hook" (the hook text), "whyItWorks" (short 1-sentence explanation).

Respond ONLY with the JSON array, no markdown codeblocks or extra text.`;

      const result = await model.generateContent(hooksPrompt);
      const rawText = result.response.text().trim();
      
      let hooksData = [];
      try {
        const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
        hooksData = JSON.parse(cleanJson);
      } catch (e) {
        // Fallback parsing if JSON formatting fails
        hooksData = [
          { id: 1, framework: 'Pattern Interrupt', hook: `Most people get ${userTopic} completely backwards.`, whyItWorks: 'Creates curiosity through contrarian framing.' },
          { id: 2, framework: 'Data Driven', hook: `I spent 6 months testing ${userTopic}. Here are the exact numbers:`, whyItWorks: 'High perceived value through empirical data.' },
          { id: 3, framework: 'Story Opening', hook: `In 2024, I failed miserably at ${userTopic}. Then I changed one rule:`, whyItWorks: 'Emotional connection and relatable struggle.' },
          { id: 4, framework: 'Curiosity Gap', hook: `The single biggest misconception about ${userTopic} that nobody talks about:`, whyItWorks: 'Teases insider knowledge.' },
          { id: 5, framework: 'Contrarian Take', hook: `Stop listening to the standard advice on ${userTopic}.`, whyItWorks: 'Direct command that breaks feed scrolling.' }
        ];
      }

      return NextResponse.json({ hooks: hooksData });
    }

    // -------------------------------------------------------------
    // MODE 2: REWRITE / REFINE EXISTING POST
    // -------------------------------------------------------------
    if (mode === 'refine') {
      if (!existingText) {
        return NextResponse.json({ error: 'No post text provided to refine.' }, { status: 400 });
      }

      let refinementInstructions = '';
      switch (refineAction) {
        case 'make_punchier':
          refinementInstructions = 'Make the post significantly punchier, faster to read, with shorter 1-sentence lines, stronger active verbs, and zero fluff.';
          break;
        case 'add_whitespace':
          refinementInstructions = 'Optimize the line breaks and whitespace for mobile LinkedIn feeds. Ensure every thought is separated by a blank line with high dwell-time readability.';
          break;
        case 'strengthen_hook':
          refinementInstructions = 'Rewrite the opening 1-3 lines to make them ultra-compelling, scroll-stopping, and cliffhanger-style so users must click "...see more".';
          break;
        case 'fix_grammar':
          refinementInstructions = 'Polishing grammar, tone, vocabulary flow, and rhythm while preserving the original core message and authentic voice.';
          break;
        case 'emojify':
          refinementInstructions = 'Add tasteful, clean, context-appropriate modern emojis (e.g. ✦, ➔, 💡, 📈, 🚀) to structure points cleanly without looking spammy.';
          break;
        case 'simplify':
          refinementInstructions = 'Simplify the vocabulary to a 6th-grade reading level. Remove corporate jargon, complex sentences, and unnecessary buzzwords.';
          break;
        default:
          refinementInstructions = 'Improve clarity, engagement, and viral appeal for LinkedIn.';
      }

      const refinePrompt = `You are a world-class LinkedIn editor.
Original Post:
"""
${existingText}
"""

Task:
${refinementInstructions}

Rules:
- Keep the authentic tone and original topic.
- Format with clean line breaks and plenty of white space.
- Do NOT add meta commentary like "Here is your revised post:". Return ONLY the refined post text.`;

      const result = await model.generateContent(refinePrompt);
      const refinedPost = result.response.text().trim();
      return NextResponse.json({ post: refinedPost });
    }

    // -------------------------------------------------------------
    // MODE 3: MULTI-VARIATION POST GENERATION
    // -------------------------------------------------------------
    if (mode === 'variations') {
      if (!userTopic) {
        return NextResponse.json({ error: 'Please enter a topic first!' }, { status: 400 });
      }

      const variationsPrompt = `You are a top-tier LinkedIn ghostwriter managing accounts with 500,000+ followers.
Topic: "${userTopic}"
Tone: ${tone}
Target Audience: ${audience}
Objective: ${goal}

Generate 2 completely distinct, viral LinkedIn post variations for A/B testing:
- Variation A: Story & Personal Lesson Framework (Emotion, struggle, transformation, takeaway)
- Variation B: Actionable Framework / Listicle Breakdown (Step-by-step masterclass, bullet points, highly saveable)

Format your response as a valid JSON array of objects with keys:
"version" ("A" or "B"), "style" (string), "post" (the full post text).

Respond ONLY with the JSON array, no markdown codeblocks or extra text.`;

      const result = await model.generateContent(variationsPrompt);
      const rawText = result.response.text().trim();
      
      let variationsData = [];
      try {
        const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
        variationsData = JSON.parse(cleanJson);
      } catch (e) {
        // Fallback to single generation if JSON array fails
        variationsData = [
          { version: 'A', style: 'Storytelling Angle', post: rawText }
        ];
      }

      return NextResponse.json({ variations: variationsData });
    }

    // -------------------------------------------------------------
    // MODE 4: STANDARD FULL POST GENERATION (DEFAULT)
    // -------------------------------------------------------------
    if (!userTopic) {
      return NextResponse.json({ error: 'Please enter a topic first!' }, { status: 400 });
    }

    // Length guidance
    let lengthWords = '150-250 words';
    if (length === 'short') lengthWords = '80-140 words (short, punchy, quick scroll)';
    if (length === 'long') lengthWords = '350-500 words (in-depth deep dive, comprehensive breakdown)';

    // CTA guidance
    let ctaInstruction = 'End with a compelling question that prompts the audience to share their perspective in the comments.';
    if (ctaType === 'dm') ctaInstruction = 'End with a Call to Action asking readers to comment a specific keyword or DM you to receive the full resource/cheatsheet.';
    if (ctaType === 'link_comments') ctaInstruction = 'Mention that you dropped the full link / resource in the first comment below.';
    if (ctaType === 'repost') ctaInstruction = 'End by asking readers to repost ♻️ this to their network if they found value in it.';

    const systemPrompt = `You are a premier LinkedIn ghostwriter and content strategist whose posts regularly achieve 100,000+ impressions.

Write a high-converting, viral LinkedIn post based on these exact specifications:
- Topic / Core Idea: "${userTopic}"
- Tone & Voice: ${tone}
- Target Audience: ${audience}
- Primary Objective: ${goal}
- Target Length: ${lengthWords}
- Emojis: ${includeEmojis ? 'Use subtle, tasteful modern emojis (e.g. ✦, ➔, 💡, 📈, 🚀) to structure points.' : 'Do NOT use emojis.'}
- Hashtags: ${includeHashtags ? 'Add 3-5 relevant, high-traffic hashtags at the very bottom.' : 'Do NOT include hashtags.'}

CRITICAL VIRALITY RULES FOR LINKEDIN ALGORITHM:
1. HOOK: The first 1-2 lines must be an irresistible pattern interrupt or curiosity hook. It MUST make the reader click "...see more" (under 210 characters).
2. DWELL TIME & WHITESPACE: Every thought must be a 1-2 sentence paragraph separated by a blank line. Avoid walls of text.
3. AUTHENTICITY: No robotic AI clichés (avoid: "In today's fast-paced world", "Let that sink in", "Delve into", "Leverage synergies", "Supercharge"). Write like a genuine human leader talking directly to a friend.
4. VALUE: Deliver actionable takeaways, frameworks, or deep insights.
5. CALL TO ACTION: ${ctaInstruction}

Output ONLY the final LinkedIn post text. Do NOT include quotes around the post or any conversational intro/outro.`;

    const result = await model.generateContent(systemPrompt);
    const postText = result.response.text().trim();

    return NextResponse.json({ post: postText });

  } catch (error) {
    console.error('Error generating post:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate post. Please check your Gemini API key and try again.' },
      { status: 500 }
    );
  }
}