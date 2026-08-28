import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

// Helper function to safely extract JSON from LLM text output
function extractJson(text) {
  try {
    // 1. Try direct parse
    return JSON.parse(text);
  } catch {
    // 2. Try regex extraction of JSON array or object
    const match = text.match(/(\[[\s\S]*\]|\{[\s\S]*\})/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch {}
    }
  }
  return null;
}

// Model Fallback Selector
async function getWorkingModel(genAI, generationConfig = {}) {
  const modelCandidates = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash', 'gemini-1.5-pro'];
  for (const modelName of modelCandidates) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
          temperature: 0.72,
          topP: 0.92,
          maxOutputTokens: 2048,
          ...generationConfig
        }
      });
      return { model, modelName };
    } catch (e) {
      continue;
    }
  }
  return { model: genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }), modelName: 'gemini-1.5-flash' };
}

// Common anti-cliché instruction to guarantee authentic human-like voice
const ANTI_CLICHE_RULES = `
NEGATIVE CONSTRAINTS (STRICTLY FORBIDDEN):
- Never use robotic AI clichés: "In today's fast-paced world", "Let that sink in", "Supercharge", "Unleash", "Game-changer", "Tapestry", "Delve", "Testament to", "Beacon of hope", "Kudos to", "Leverage synergies", "Paradigm shift", "Hustle and grind".
- Avoid cheesy motivational platitudes.
- Write with high intellectual clarity, punchy pacing, and direct conversational tone.`;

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
      stream = false,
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
    const { model } = await getWorkingModel(genAI);

    // -------------------------------------------------------------
    // MODE 1: VIRAL HOOKS GENERATOR (5 ANGLES)
    // -------------------------------------------------------------
    if (mode === 'hooks') {
      if (!userTopic?.trim()) {
        return NextResponse.json({ error: 'Please enter a topic to brainstorm hooks!' }, { status: 400 });
      }

      const hooksPrompt = `You are a premier LinkedIn algorithm and ghostwriting specialist with 10M+ post impressions.
Topic: "${userTopic}"

Generate exactly 5 distinct, scroll-stopping viral hooks (the opening 1-2 lines before the LinkedIn fold cutoff at ~140-200 characters).
Each hook MUST embody a distinct proven psychological angle:

1. Pattern Interrupt (Shocking, counter-intuitive truth)
2. Curiosity Gap / Cliffhanger (Forces the reader to stop scrolling)
3. Data / Metric Driven (Numbers, growth rate, timeframe)
4. Vulnerable Story Opening (A failure, turning point, or personal milestone)
5. Contrarian / Myth Buster (Why conventional wisdom is wrong)

${ANTI_CLICHE_RULES}

Format your output STRICTLY as a valid JSON array of objects with keys:
[
  { "id": 1, "framework": "Pattern Interrupt", "hook": "...", "whyItWorks": "..." },
  ...
]

Return ONLY the raw JSON array.`;

      const result = await model.generateContent(hooksPrompt);
      const rawText = result.response.text().trim();
      const parsedHooks = extractJson(rawText);

      const finalHooks = parsedHooks || [
        { id: 1, framework: 'Pattern Interrupt', hook: `Most people get ${userTopic} completely backwards.`, whyItWorks: 'Breaks feed monotony with contrarian curiosity.' },
        { id: 2, framework: 'Data Driven', hook: `I spent 6 months analyzing ${userTopic}. Here are the exact numbers:`, whyItWorks: 'High perceived value through empirical proof.' },
        { id: 3, framework: 'Story Opening', hook: `In 2024, I failed miserably at ${userTopic}. Then I changed one rule:`, whyItWorks: 'Relatable vulnerability and transformation.' },
        { id: 4, framework: 'Curiosity Gap', hook: `The single biggest misconception about ${userTopic} that nobody talks about:`, whyItWorks: 'Teases insider knowledge.' },
        { id: 5, framework: 'Contrarian Take', hook: `Stop listening to the standard advice on ${userTopic}.`, whyItWorks: 'Direct command that forces a pause.' }
      ];

      return NextResponse.json({ hooks: finalHooks });
    }

    // -------------------------------------------------------------
    // MODE 2: REWRITE / REFINE EXISTING POST
    // -------------------------------------------------------------
    if (mode === 'refine') {
      if (!existingText?.trim()) {
        return NextResponse.json({ error: 'No post text provided to refine.' }, { status: 400 });
      }

      let refinementInstructions = '';
      switch (refineAction) {
        case 'make_punchier':
          refinementInstructions = 'Make the post significantly punchier, faster to read, with short 1-sentence lines, stronger active verbs, and zero fluff.';
          break;
        case 'add_whitespace':
          refinementInstructions = 'Optimize line breaks and whitespace for mobile LinkedIn feeds. Ensure every distinct thought is separated by a blank line for maximum dwell time.';
          break;
        case 'strengthen_hook':
          refinementInstructions = 'Rewrite the opening 1-2 lines to be irresistible and cliffhanger-style so users must click "...see more" on mobile and desktop feeds.';
          break;
        case 'fix_grammar':
          refinementInstructions = 'Polish grammar, cadence, sentence rhythm, and vocabulary while preserving the original authentic voice.';
          break;
        case 'emojify':
          refinementInstructions = 'Add tasteful, clean, context-appropriate modern bullets (e.g. ✦, ➔, 💡, 📈, 🚀) to structure points cleanly.';
          break;
        case 'simplify':
          refinementInstructions = 'Simplify the language to a 6th-grade plain English reading level. Strip corporate jargon and complex academic phrasing.';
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

${ANTI_CLICHE_RULES}

Rules:
- Keep the authentic tone and original topic.
- Format with clean line breaks and plenty of white space.
- Return ONLY the final polished post text.`;

      const result = await model.generateContent(refinePrompt);
      const refinedPost = result.response.text().trim();
      return NextResponse.json({ post: refinedPost });
    }

    // -------------------------------------------------------------
    // MODE 3: MULTI-VARIATION GENERATION (A/B TESTING)
    // -------------------------------------------------------------
    if (mode === 'variations') {
      if (!userTopic?.trim()) {
        return NextResponse.json({ error: 'Please enter a topic first!' }, { status: 400 });
      }

      const variationsPrompt = `You are an elite LinkedIn ghostwriter.
Topic: "${userTopic}"
Tone: ${tone}
Target Audience: ${audience}
Objective: ${goal}

Generate 2 completely distinct, viral LinkedIn post variations for A/B testing:
- Variation A: Story & Personal Struggle Framework (Emotion, key turning point, lessons learned)
- Variation B: Actionable 5-Point Masterclass Framework (Step-by-step framework, bullet points, high bookmark rate)

${ANTI_CLICHE_RULES}

Format your output STRICTLY as a valid JSON array:
[
  { "version": "A", "style": "Storytelling Angle", "post": "..." },
  { "version": "B", "style": "Actionable Framework", "post": "..." }
]

Return ONLY the raw JSON array.`;

      const result = await model.generateContent(variationsPrompt);
      const rawText = result.response.text().trim();
      const parsedVariations = extractJson(rawText);

      const finalVariations = parsedVariations || [
        { version: 'A', style: 'Storytelling Angle', post: rawText }
      ];

      return NextResponse.json({ variations: finalVariations });
    }

    // -------------------------------------------------------------
    // MODE 4: FULL POST GENERATION (WITH OPTIONAL STREAMING)
    // -------------------------------------------------------------
    if (!userTopic?.trim()) {
      return NextResponse.json({ error: 'Please enter a topic first!' }, { status: 400 });
    }

    // Dynamic length calibration
    let lengthInstruction = '140-260 words (optimal sweet spot for mobile LinkedIn feeds)';
    if (length === 'short') lengthInstruction = '80-130 words (quick, punchy scroll)';
    if (length === 'long') lengthInstruction = '320-450 words (comprehensive in-depth deep dive)';

    // Dynamic CTA calibration
    let ctaInstruction = 'End with a thought-provoking open question that prompts readers to comment their perspective.';
    if (ctaType === 'dm') ctaInstruction = 'End by asking readers to comment a specific keyword or DM you to receive the complete breakdown resource.';
    if (ctaType === 'link_comments') ctaInstruction = 'State clearly that the full link/resource is in the first comment below.';
    if (ctaType === 'repost') ctaInstruction = 'End with a subtle invitation to repost ♻️ to help others in their network.';

    const systemPrompt = `You are an industry-leading LinkedIn creator and ghostwriter with over 500,000 followers.

Create a viral, high-converting LinkedIn post based on these parameters:
- Topic / Idea: "${userTopic}"
- Tone & Voice: ${tone}
- Target Audience: ${audience}
- Objective: ${goal}
- Target Length: ${lengthInstruction}
- Emojis: ${includeEmojis ? 'Use subtle, tasteful modern bullets (✦, ➔, 💡, 📈, 🚀) to structure points.' : 'No emojis.'}
- Hashtags: ${includeHashtags ? 'Add 3-5 high-traffic hashtags at the very bottom.' : 'No hashtags.'}

${ANTI_CLICHE_RULES}

CRITICAL VIRALITY RULES:
1. HOOK: The opening line MUST be an irresistible scroll-stopper under 120 characters that forces clicking "...see more".
2. DWELL TIME & WHITESPACE: Format with 1-2 sentence paragraphs separated by blank lines. Never produce large walls of text.
3. CONVERSATIONAL AUTHORITY: Speak directly to the reader like a respected peer, not a generic marketer.
4. ACTIONABLE VALUE: Provide concrete takeaways, steps, or mental models.
5. CALL TO ACTION: ${ctaInstruction}

Output ONLY the final LinkedIn post text.`;

    // Real-Time Streaming Support
    if (stream) {
      const streamResult = await model.generateContentStream(systemPrompt);
      const encoder = new TextEncoder();

      const readable = new ReadableStream({
        async start(controller) {
          try {
            for await (const chunk of streamResult.stream) {
              const chunkText = chunk.text();
              controller.enqueue(encoder.encode(chunkText));
            }
            controller.close();
          } catch (err) {
            controller.error(err);
          }
        }
      });

      return new Response(readable, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Transfer-Encoding': 'chunked',
          'Cache-Control': 'no-cache, no-transform'
        }
      });
    }

    // Standard Non-Streaming Execution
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