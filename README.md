# 🚀 ViralPost.ai — AI LinkedIn Post Generator & Creator Studio

> A SaaS-grade LinkedIn Ghostwriter, Algorithm Optimizer, and Content Creation Suite powered by **Next.js 16**, **React 19**, **Tailwind CSS 4**, and **Google Gemini 2.5 Flash**.

---

## ✨ Features Overview

### 1. 📱 Interactive LinkedIn Feed Simulator & Preview
- **Desktop & Mobile Feed Views**: Realistic LinkedIn feed card simulation with author avatar, customizable headline, timestamps (`1h • Edited • 🌐`), connection badges (`• 1st`), reaction counts, and interactive action buttons (👍 Like, 💬 Comment, 🔁 Repost, 🚀 Send).
- **"...see more" Fold Simulator**: Simulates LinkedIn's real desktop/mobile feed cutoff (~210 characters / line 3) so you can test if your opening hook forces readers to click and boost feed dwell-time.
- **Author Profile Customizer**: Customize your display name, headline, and avatar initials.
- **Direct Markdown/Text Editor**: Seamlessly toggle between simulated post view and raw editor.

### 2. 🧠 Multi-Mode AI Post Generation Engine
- **Tone & Persona Selection**: *Thought Leader*, *Storyteller / Vulnerable Founder*, *Contrarian / Hot Take*, *Actionable How-To Framework*, *Data & Metrics*, and *Relatable & Witty*.
- **Audience & Goal Targeting**: Founders & CEOs, Software Engineers & Tech, Marketers & Creators, Job Seekers, and General Professionals.
- **Length Controls**: Short & Punchy (<140 words), Medium Sweet Spot (150-280 words), and Deep Dive (350-500 words).
- **Custom CTAs**: Open discussion questions, "Comment/DM for Resource", "Link in 1st Comment", or "Repost to Network".
- **A/B Variations Generator**: Generate 2 distinct strategic angles (Storytelling vs Framework) simultaneously.
- **Instant AI Refiners**: *Make Punchier*, *Add Whitespace*, *Strengthen Hook*, *Polish Grammar*, *Add Emojis*, and *Simplify Language*.

### 3. 📊 Real-Time Algorithm & Virality Scoring Engine
- **0–100% Live Score**: Evaluates your post against LinkedIn algorithm signals:
  - **Hook Power**: First 210 characters curiosity gap and pattern interrupts.
  - **Whitespace Density**: Mobile line breaks and dwell-time readability.
  - **CTA & Comment Drivers**: Discussion questions and interaction triggers.
  - **Readability & Length**: Character limit tracking (3,000 max) and reading time estimates.
- **Dynamic Optimization Tips**: Real-time suggestions to improve engagement before posting.

### 4. 𝕭 Native Unicode Text Formatter Toolbar
- Convert text into styles that render natively on LinkedIn without Markdown support:
  - **Bold** (`𝗕𝗼𝗹𝗱`)
  - *Italic* (`𝘐𝘵𝘢𝘭𝘪𝘤`)
  - `Monospace` (`𝙼𝚘𝚗𝚘𝚜𝚙𝚊𝚌𝚎`)
  - Bullet styles: `✦`, `➔`, `•`, `💡`
  - 1-Click Markdown to Unicode converter (`**text**` → `𝘁𝗲𝘅𝘁`)
  - 1-Click Copy to Clipboard & Download as TXT

### 5. 🎣 Viral Hooks Lab
- Enter any topic or keyword to generate **5 high-converting psychological hook angles**:
  1. *Pattern Interrupt* (Counter-intuitive shock statement)
  2. *Curiosity Gap / Question* (Forces reader to stop scrolling)
  3. *Data & Metric-Driven* (Numbers, timeframes, empirical proof)
  4. *Vulnerable Story Opening* (Failure to win, turning point)
  5. *Contrarian Myth-Buster* (Why conventional wisdom fails)
- 1-Click injection directly into the Studio Editor.

### 6. 📚 Battle-Tested Template Library & Drafts
- **6+ High-Performing Templates**: Zero-to-Hero Story, Contrarian Hot Take, 5-Step Masterclass, Curated Tool Stack, Behind-the-Scenes Learning, and Async Culture Manifesto.
- **Local Drafts Manager**: Auto-saves drafts to `localStorage` with search, bookmark favorites, and 1-click restore.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Frontend**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **AI Model**: [Google Gemini 2.5 Flash](https://deepmind.google/technologies/gemini/) via `@google/generative-ai`
- **Storage**: Browser `localStorage` for drafts and user profile settings

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/AyushDev-io/linkedin-post-generator.git
cd linkedin-post-generator
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```
Add your Gemini API key (get one for free at [Google AI Studio](https://aistudio.google.com/)):
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

```
linkedin-post-generator/
├── public/                     # Static assets
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── generate/
│   │   │       └── route.js    # Multi-mode Gemini API backend route
│   │   ├── globals.css         # Tailwind & theme stylesheet
│   │   ├── layout.js           # Root layout & SEO metadata
│   │   └── page.js             # Main Studio application workspace
│   ├── components/
│   │   ├── DraftsHistory.jsx   # Local drafts browser & search
│   │   ├── FormattingToolbar.jsx # Unicode bold/italic/bullets formatter
│   │   ├── GeneratorControls.jsx # Tone, audience, length, and generation controls
│   │   ├── HooksStudio.jsx     # 5-angle viral hook generator
│   │   ├── Icons.jsx           # SVG icon components
│   │   ├── LinkedInFeedPreview.jsx # Realistic LinkedIn feed simulator
│   │   ├── Navbar.jsx          # Studio navigation header
│   │   ├── TemplateLibrary.jsx # Curated viral post templates
│   │   ├── Toast.jsx           # Animated floating notifications
│   │   └── ViralityScoreCard.jsx # 0-100% algorithm virality breakdown
│   └── utils/
│       ├── linkedinFormatter.js# Unicode transformer & virality scoring algorithm
│       └── templates.js        # Viral post templates & starter prompts
├── .env.example                # Sample environment variables
├── package.json
└── README.md
```

---

## 📦 Production Build

To build the project for production:
```bash
npm run build
npm run start
```

---

## 📄 License

MIT License. Feel free to use and customize for your own SaaS projects!
