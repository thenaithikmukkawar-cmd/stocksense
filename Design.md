# StockSense — Design Document

> Duolingo for stock market education. Built for teenagers. Stupidly simple, ridiculously fun.

---

## 1. The Big Idea

Most stock market apps are built for adults who already know what they're doing. StockSense flips that. It meets teenagers where they are — zero jargon, maximum fun, real stocks.

**One-line pitch:** Learn to read stocks the way you learn a language — one small lesson at a time, with streaks, badges, and a leaderboard to keep you hooked.

---

## 2. Visual Identity

### Color Palette

| Role | Color | Hex |
|---|---|---|
| Primary (electric) | Neon Green | `#00FF87` |
| Background (dark) | Deep Navy | `#0D0D1A` |
| Surface cards | Dark Slate | `#1A1A2E` |
| Accent (pop) | Hot Purple | `#7B2FBE` |
| Accent (energy) | Electric Blue | `#00C2FF` |
| Warning / alert | Amber | `#FFB800` |
| Success | Lime | `#39D353` |
| Danger / loss | Coral Red | `#FF4D4D` |
| Text primary | White | `#FFFFFF` |
| Text muted | Cool Grey | `#8892A4` |

**Vibe:** Dark mode always. Think Spotify meets Robinhood meets a video game HUD.

### Typography

| Use | Font | Weight |
|---|---|---|
| Headlines | **Space Grotesk** | 700–800 |
| Body / UI | **Inter** | 400–600 |
| Numbers / stats | **JetBrains Mono** | 500 |
| Fun labels / badges | **Fredoka One** | 400 |

All fonts available free on Google Fonts.

### Design Principles

- **Cards everywhere** — everything lives in a rounded card (border-radius: 16–24px)
- **Glassmorphism** — frosted-glass effect on key cards (`backdrop-filter: blur`)
- **Micro-animations** — every tap/click has a satisfying bounce or glow
- **XP bars and progress rings** — always visible, always moving
- **Emoji-first icons** — supplement icons with emojis where appropriate (teens love it)
- **No walls of text** — max 2 sentences per explanation, ever

---

## 3. Onboarding Flow

When a new user lands, they don't see a boring sign-up form. They see a **3-question personality quiz** — feels like a BuzzFeed quiz, not a form.

### Screen 1 — "Hey, let's get to know you 👋"

> **Question 1:** What's your vibe with money right now?
> - 🤷 "Literally have no idea what investing is"
> - 📱 "I've heard of stocks but never looked at one"
> - 📈 "I've checked a stock chart once or twice"
> - 🧠 "I know some terms, want to go deeper"

### Screen 2 — "Why are you here?"

> **Question 2:** What's your main goal?
> - 🎯 "Understand what adults are talking about"
> - 💸 "Learn so I can invest when I'm older"
> - 🏆 "Beat my friends on the leaderboard"
> - 📚 "School project / assignment"

### Screen 3 — "How much time can you give?"

> **Question 3:** How do you want to learn?
> - ⚡ "5 mins a day — quick bursts"
> - 🔥 "15 mins a day — I'm serious"
> - 🚀 "Whenever I feel like it — no pressure"

After answering → short animated transition → **Dashboard**.

The app uses these answers to:
- Set the daily XP goal (50 / 100 / flexible)
- Suggest a starting learning path
- Personalise the "Today's challenge" card

---

## 4. Dashboard

The home screen. Everything the user needs at a glance.

### Layout (Mobile-first, 375px base)

```
┌─────────────────────────────┐
│  👋 Hey Naithik  🔥 5-day   │  ← greeting + streak
│  streak                      │
├─────────────────────────────┤
│  [XP Bar ████████░░ 340/500]│  ← level progress
│  Level 4 · Stock Rookie      │
├─────────────────────────────┤
│  📅 Today's Mission          │
│  ┌────────┐  ┌────────────┐  │
│  │ Learn  │  │   Charts   │  │  ← 2 big CTA cards
│  │ Terms  │  │  Explorer  │  │
│  └────────┘  └────────────┘  │
├─────────────────────────────┤
│  📊 Trending Stocks Today    │
│  RELIANCE ▲2.1%  TCS ▼0.8% │  ← live tickers (read-only)
│  ZOMATO ▲5.3%  INFY ▲1.2%  │
├─────────────────────────────┤
│  🏆 Leaderboard Peek         │
│  1. Arjun  2. Priya  3. You │
├─────────────────────────────┤
│  🎯 Quiz of the Day          │
│  "What does P/E ratio mean?"│
└─────────────────────────────┘
```

### Dashboard Cards

| Card | Description |
|---|---|
| **Streak** | Fire emoji + number of consecutive days. Resets to 0 if you miss a day (just like Duolingo) |
| **XP Bar** | Fills up as you complete lessons, quizzes. Level titles: Clueless → Stock Rookie → Chart Reader → Analyst → Market Wizard |
| **Today's Mission** | Two big buttons — Learn Terms or Explore Charts. Highlighted based on onboarding answers |
| **Trending Stocks** | Horizontal scroll of 8–10 stocks with live price change %. Read-only, no trading |
| **Leaderboard Peek** | Top 3 from your friend group / global. Your rank shown even if not top 3 |
| **Quiz of the Day** | One question card. Quick 15-second tap. Earns bonus XP |

---

## 5. Learning Path A — Terms

User taps **"Learn Terms"** → enters the flashcard arena.

### Flashcard Screen

- **20+ terms** split into themed decks:
  - 🟢 Basics (Price, Volume, Market Cap)
  - 🔵 Valuation (P/E, EPS, Book Value)
  - 🟣 Risk (Volatility, Beta, 52-week range)
  - 🔴 Growth (Revenue Growth, ROE, Debt-to-Equity)

### Card Design

```
┌─────────────────────────────┐
│  Deck: Valuation  3/8       │  ← progress
│  ████████░░░░░░░░░░░░░░     │
├─────────────────────────────┤
│                              │
│         P/E Ratio            │  ← term (front)
│                              │
│    [Tap to flip 👆]          │
└─────────────────────────────┘

After tap — flips with 3D card animation:

┌─────────────────────────────┐
│  P/E Ratio                   │
│  ─────────────────────────  │
│  Price divided by earnings.  │
│  Tells you how much you pay  │
│  for ₹1 of profit.           │
│                              │
│  💡 Think of it like:        │
│  "If a ₹100 pizza earns you  │
│  ₹10/year, P/E = 10"         │
│                              │
│  📊 Good range: 15–25        │
│                              │
│  [ 😕 Unsure ] [ ✅ Got it ] │
└─────────────────────────────┘
```

- "Got it" → card leaves the deck, XP added, confetti burst
- "Unsure" → card goes to the back of the deck to repeat
- After completing a deck → unlock badge + bonus quiz

### Term Details Page (tap the term name)

Full breakdown for users who want to go deeper:

- Plain-English definition (2 sentences)
- Real-world analogy (relatable to a 16-year-old)
- Why it matters (1 sentence)
- What a good vs bad value looks like (colour-coded)
- Example with a real Indian company
- 2-question mini quiz at the bottom

---

## 6. Learning Path B — Charts

User taps **"Explore Charts"** → company picker.

### Step 1 — Pick a Company

Search bar + popular picks grid:

```
🔍 Search company...

Popular right now:
┌──────┐ ┌──────┐ ┌──────┐
│ TATA │ │ZOMATO│ │INFY  │
│ ▲3%  │ │ ▲5%  │ │ ▼1%  │
└──────┘ └──────┘ └──────┘
┌──────┐ ┌──────┐ ┌──────┐
│WIPRO │ │HDFC  │ │NIFTY │
│ ▲1%  │ │ ▲0%  │ │ ▲2%  │
└──────┘ └──────┘ └──────┘
```

### Step 2 — The Chart Screen

After selecting a company, the user sees the **Guided Chart View**:

```
┌─────────────────────────────┐
│  ZOMATO  ₹245.30  ▲5.3%    │
│  NSE · Food Delivery        │
├─────────────────────────────┤
│                              │
│   [Price Chart — 1M view]   │
│     📍 nudge points on chart│
│                              │
├─────────────────────────────┤
│  📌 What to look at:        │
│                              │
│  P/E Ratio    48.2    ⚠️    │
│  "A bit high — means people  │
│   are paying a lot for hope" │
│                              │
│  Revenue Growth  +22%   ✅  │
│  "Growing fast — good sign"  │
│                              │
│  Debt/Equity   0.1    ✅    │
│  "Almost no debt — healthy"  │
│                              │
│  EPS           ₹2.4   ⚠️   │
│  "Low profit per share yet"  │
└─────────────────────────────┘
```

### Nudges System

Each metric has a **nudge** — a 1-line verdict in plain English with a colour-coded emoji:
- ✅ Green = healthy / normal range
- ⚠️ Amber = watch out / debatable
- 🔴 Red = concerning

Tapping any metric → `MetricTooltip` expands with a 2-sentence Claude-generated explanation + analogy.

### Chart Interaction

- **Time range tabs:** 1W · 1M · 3M · 1Y
- **Pinch to zoom** on mobile
- **Tap any point** on the chart → shows price + date tooltip
- **Annotated markers** on chart for key events (earnings date, all-time high, 52-week low)

---

## 7. Quiz Mode

Accessible from Dashboard or after any lesson. Full gamified quiz experience.

### Quiz Screen

```
┌─────────────────────────────┐
│  Question 3 of 5   ⏱ 12s  │  ← timer bar drains left to right
│  ████████████░░░░░░░░░░░   │
├─────────────────────────────┤
│                              │
│  "A company has a P/E of    │
│   80. What does this likely  │
│   mean?"                     │
│                              │
├─────────────────────────────┤
│  A) The stock is very cheap  │
│  B) Investors expect high    │
│     future growth      ← ✅  │
│  C) The company is losing    │
│     money                    │
│  D) The stock just crashed   │
└─────────────────────────────┘
```

- **Timer:** 15 seconds per question. Faster answer = more XP
- **Answer feedback:** Correct → green flash + "+10 XP" animation. Wrong → red flash + explanation shown
- **No penalty for wrong answers** — just no XP gained (encourages trying)
- **End screen:** Score card with XP earned, accuracy %, and "Share your score" button

### Quiz Types

| Type | Description |
|---|---|
| **Multiple choice** | Standard 4-option question |
| **True / False** | Quick-fire round, 10 questions, 8 seconds each |
| **Fill the blank** | "A P/E of ___ is considered high for a growth stock" |
| **Match the term** | Drag term to its definition (mobile swipe) |
| **Situation quiz** | "You're looking at two stocks. Stock A has P/E 12, Stock B has P/E 45. Which is cheaper?" |

---

## 8. Gamification System

| Element | How it works |
|---|---|
| **XP (Experience Points)** | Earned for every lesson, quiz, chart view. Daily cap to prevent grinding |
| **Levels** | 10 levels: Clueless → Market Wizard. Each unlocks new content |
| **Streaks** | Daily login + 1 lesson minimum. Miss a day → streak resets. Streak freeze available (earned, not bought) |
| **Badges** | Unlocked for milestones: "First Chart", "5-Day Streak", "Quiz Perfect Score", "Valuation Master" etc. |
| **Leaderboard** | Weekly reset. Global + Friends tabs. Top 3 get animated crown icons |
| **Hearts system** | Start with 5 hearts. Lose 1 per wrong quiz answer. Refill daily (like Duolingo lives) |

### Level Titles

| Level | XP Required | Title |
|---|---|---|
| 1 | 0 | Clueless |
| 2 | 100 | Curious |
| 3 | 250 | Stock Newbie |
| 4 | 500 | Chart Looker |
| 5 | 900 | Term Collector |
| 6 | 1400 | Ratio Reader |
| 7 | 2000 | Market Student |
| 8 | 3000 | Junior Analyst |
| 9 | 4500 | Stock Nerd |
| 10 | 6500 | Market Wizard 🧙 |

---

## 9. Leaderboard

```
┌─────────────────────────────┐
│  🏆 Leaderboard              │
│  [ Global ] [ Friends ]      │
│  This Week · Resets Sunday   │
├─────────────────────────────┤
│  👑 1.  Arjun M.    2,450 XP│
│  🥈 2.  Priya K.    2,100 XP│
│  🥉 3.  Rahul S.    1,890 XP│
│  ─────────────────────────  │
│     4.  Sneha T.    1,650 XP│
│     5.  Dev R.      1,200 XP│
│  ─────────────────────────  │
│  → 12. You          820 XP  │  ← always shows your rank
└─────────────────────────────┘
```

- Top 3 have animated crown / medal icons
- Your row is always pinned at the bottom if not in top 10
- Weekly reset keeps it fair for new users
- "Friends" tab = invite via link or phone number

---

## 10. Pages & Navigation

### Bottom Nav (Mobile)

```
[ 🏠 Home ] [ 📚 Learn ] [ 📊 Charts ] [ 🏆 Leaderboard ] [ 👤 Profile ]
```

### Page Map

| Page | Route | Description |
|---|---|---|
| Onboarding | `/onboarding` | 3-question quiz for new users |
| Dashboard | `/` | Main home screen |
| Learn Terms | `/learn` | Flashcard deck selector |
| Flashcards | `/learn/:deck` | Active flashcard session |
| Term Detail | `/learn/term/:id` | Deep-dive on one term |
| Chart Explorer | `/charts` | Company picker |
| Chart View | `/charts/:ticker` | Guided chart with nudges |
| Quiz | `/quiz` | Quiz mode selector |
| Quiz Active | `/quiz/:id` | Live quiz session |
| Leaderboard | `/leaderboard` | Global + friends rankings |
| Profile | `/profile` | XP, badges, streak history |

---

## 11. Tone of Voice

- Talk like a smart older friend, not a textbook
- Use "you" not "the user"
- Short sentences. Max 15 words per line on UI
- Emojis are okay — 1 per card, not 5
- Never say "portfolio", "asset allocation", "securities" without explaining first
- When something is risky or bad → be honest but not scary: "This ratio is a red flag — here's why"

---

## 12. What This Is NOT

- Not a trading app — users cannot buy or sell anything
- Not a news app — no breaking news, no market commentary
- Not for adults — every design decision is made for a 15-year-old's attention span
- Not overwhelming — maximum 3 things on screen at a time

---

*Owner: Naithik · Last updated: May 2026*
