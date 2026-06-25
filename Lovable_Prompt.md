# StockSense — Lovable Build Prompt

> Paste this into Lovable to generate the full StockSense web app.

```
Fix the entire app so every single click works. Desktop web app only — 
use a left sidebar for navigation, NOT a bottom nav bar. Min width 1100px.

---

CRITICAL FIXES NEEDED:

1. ROUTING — add all these routes so nothing shows 404:
/ = Dashboard
/onboarding = Onboarding  
/learn = Learn Home
/learn/basics = Flashcards (basics deck)
/learn/valuation = Flashcards (valuation deck)
/learn/risk = Flashcards (risk deck)
/learn/growth = Flashcards (growth deck)
/charts = Chart Explorer
/charts/:ticker = Chart View
/quiz = Quiz Home
/quiz/active = Active Quiz
/leaderboard = Leaderboard
/profile = Profile

2. On first load: if localStorage has no "onboardingComplete" key → go to /onboarding. After finishing onboarding set it and go to /.

3. Every button that should navigate MUST use React Router's useNavigate or <Link>. No dead buttons anywhere.

---

SIDEBAR (on every page except onboarding):
Fixed left, 220px wide, dark background #1A1A2E
Links: 🏠 Home → / | 📚 Learn → /learn | 📊 Charts → /charts | 🏆 Leaderboard → /leaderboard | 👤 Profile → /profile
Active link = neon green left border
Bottom of sidebar: 🔥 5 day streak | ⭐ 340 XP

---

ONBOARDING (/onboarding)
3 steps, progress bar at top showing Step 1/3, 2/3, 3/3.

Step 1 — "What's your vibe with money right now?"
4 big clickable cards: 🤷 No idea | 📱 Heard of stocks | 📈 Checked a chart | 🧠 Know some terms

Step 2 — "What's your main goal?"
🎯 Understand adults | 💸 Learn to invest | 🏆 Beat friends | 📚 School project

Step 3 — "How much time can you give?"
⚡ 5 mins/day | 🔥 15 mins/day | 🚀 No pressure

Clicking any option auto-advances after 300ms. After step 3 → "You're all set 🎉" for 1.5s → localStorage.setItem("onboardingComplete","true") → navigate("/")

---

DASHBOARD (/)
Greeting card: "Hey Naithik 👋", Level 4 · Stock Rookie, XP bar 340/500 animated green fill

Today's Mission — two big clickable cards:
LEFT: "📚 Learn Terms" → navigates to /learn on click
RIGHT: "📊 Charts Explorer" → navigates to /charts on click

Trending stocks row: horizontal scroll chips
RELIANCE ▲2.1% | TCS ▼0.8% | ZOMATO ▲5.3% | INFY ▲1.2% | HDFC ▲0.4% | WIPRO ▼1.1%
Green for positive, red for negative. Each chip clickable → /charts/[ticker]

Quiz of the Day card:
"What does P/E ratio mean?"
4 answer buttons. B is correct.
Clicking correct → green flash + "+15 XP" toast. Clicking wrong → red flash + show correct answer.

Leaderboard preview (right side):
👑 Arjun M. 2,450 XP | 🥈 Priya K. 2,100 XP | 🥉 Rahul S. 1,890 XP
"See full leaderboard →" button → /leaderboard

---

LEARN HOME (/learn)
Heading: "Choose a deck 📚"
4 deck cards in a 2x2 grid. ALL unlocked. ALL clickable. Each navigates to its route.

🟢 Basics → /learn/basics — "Price, Volume, Market Cap" — 6 terms
🔵 Valuation → /learn/valuation — "P/E, EPS, Book Value" — 5 terms  
🟣 Risk → /learn/risk — "Volatility, Beta, Liquidity" — 5 terms
🔴 Growth → /learn/growth — "Revenue Growth, ROE, Debt/Equity" — 6 terms

Each card shows deck name, subtitle, term count, small progress bar.

---

FLASHCARD SESSION (/learn/basics, /learn/valuation, /learn/risk, /learn/growth)

ONE shared FlashcardSession component that reads which deck from the URL.

Top bar: Back arrow → /learn | Deck name | "Card X of Y" | progress bar

One large card centred on screen.

FRONT: Big term name + "Click to flip 👆"
BACK (flip with 3D rotateY animation on click):
- Definition (2 sentences)
- 💡 Analogy in a coloured box
- 📊 Good range value
- Two buttons: "😕 Unsure" and "✅ Got it!"

"Got it!" → confetti burst (canvas-confetti) + "+10 XP" toast floating up → next card
"Unsure" → card goes to back of queue → next card

When all cards done → completion screen:
"Deck Complete! 🎉" + XP earned + badge unlocked
Buttons: "Review again" (resets) | "Take Quiz →" → /quiz/active

FLASHCARD DATA:

BASICS (6 cards):
1. Price | "The current cost to buy one share." | Analogy: "Like a price tag in a store — changes every day based on demand." | Good range: Depends on company
2. Volume | "How many shares were traded today." | Analogy: "Like footfall in a shop — high volume means big action happening." | High = significant news
3. Market Cap | "Price × total shares = total company value." | Analogy: "1000 students each worth ₹100 = school worth ₹1 lakh." | Large cap = stable
4. Dividend | "Profit the company shares directly with you." | Analogy: "A bonus your company pays just for holding their shares." | 2–5% yield = healthy
5. 52-Week High/Low | "Highest and lowest price in the past year." | Analogy: "Knowing a shirt was ₹2000 peak and ₹800 on sale helps you judge today's price." | Near 52-week low can be a bargain
6. Index | "A basket of top stocks showing how the whole market is doing." | Analogy: "Like a school report card for the entire stock market." | NIFTY above 200-day avg = healthy

VALUATION (5 cards):
1. P/E Ratio | "How much you pay for ₹1 of company profit." | Analogy: "Pizza shop earns ₹10/yr, you pay ₹150 for it — P/E is 15." | 15–25 normal, above 40 expensive
2. EPS | "Profit the company made per share." | Analogy: "Company earned ₹500Cr with 100Cr shares — EPS is ₹5." | Higher and growing = great
3. Book Value | "What company is worth if it sold everything and paid all debts." | Analogy: "Sell your laptop, phone, bike, pay off loans — what's left is book value." | Price below 2× book = cheap
4. Price-to-Book | "Stock price compared to actual book value." | Analogy: "Buying a company whose real worth is ₹100/share for only ₹80 — that's below book." | Below 1 = potentially undervalued
5. Free Cash Flow | "Money left after all expenses and investments." | Analogy: "Your salary minus rent, food, bills — actual cash in your wallet." | Positive and growing = very healthy

RISK (5 cards):
1. Volatility | "How wildly the stock price swings." | Analogy: "Calm lake vs stormy sea — high volatility is the storm." | Low = stable, High = risky
2. Beta | "How much the stock moves vs the overall market." | Analogy: "Market moves 1%, beta-2 stock moves 2% — it amplifies everything." | Below 1 = safer, Above 1 = riskier
3. Stop Loss | "A price where you auto-sell to stop losing more." | Analogy: "An alarm that says 'if my score drops 40%, quit the game'." | Typically 5–10% below buy price
4. Liquidity | "How easily you can buy or sell without affecting the price." | Analogy: "Busy marketplace vs tiny village shop — busy = more liquid." | High volume = more liquid
5. Drawdown | "Biggest drop from peak to lowest point." | Analogy: "You were level 100, fell to level 60 — that's a 40% drawdown." | Below 20% = manageable

GROWTH (6 cards):
1. Revenue Growth | "How much more the company earned vs last year." | Analogy: "Chai stall earned ₹10k last year, ₹13k this year = 30% growth." | 15%+ = strong
2. ROE | "How well the company uses shareholder money to make profit." | Analogy: "You gave a friend ₹100, they returned ₹18 profit — that's 18% ROE." | Above 15% = good
3. Debt-to-Equity | "How much debt vs how much shareholders own." | Analogy: "Own a ₹10L flat, borrowed ₹8L for it — D/E is 0.8." | Below 1 = healthy, above 2 = risky
4. Profit Margin | "What % of sales actually becomes profit." | Analogy: "Sell lemonade for ₹10, spend ₹7 making it — margin is 30%." | Above 10% solid, above 20% great
5. CAGR | "Steady yearly growth rate over multiple years." | Analogy: "₹1000 grew to ₹1611 in 4 years — CAGR is 12.7% per year." | Above 15% over 5 years = excellent
6. Operating Leverage | "How much profit grows when sales grow." | Analogy: "Sales up 10% but profit jumps 30% — that's high operating leverage." | Great in growth, risky in decline

---

CHART EXPLORER (/charts)
Heading: "Explore Charts 📊"
Search bar (UI only, no real search needed)
Grid of 8 company cards, ALL clickable → /charts/[ticker]:

RELIANCE → ₹2,847 ▲2.1%
ZOMATO → ₹245 ▲5.3%
TCS → ₹3,456 ▼0.8%
INFY → ₹1,678 ▲1.2%
HDFC → ₹1,923 ▲0.4%
WIPRO → ₹456 ▼1.1%
TATA → ₹789 ▲1.8%
NIFTY → ₹22,450 ▲0.9%

---

CHART VIEW (/charts/:ticker)
Show ZOMATO data by default. All tickers show same layout with ticker-appropriate mock data.

Header: Company name | ticker | price | % change

Recharts LineChart:
- 30 data points (mock dates + prices)
- Green line, dark background, semi-transparent green area fill
- Time tabs: 1W · 1M · 3M · 1Y — each re-renders chart with different length mock data
- Hover tooltip showing date + price

Metrics section "📌 What to look at":
Each row clickable → expands explanation accordion

ZOMATO metrics:
P/E Ratio: 48.2 ⚠️ | "A bit high — investors are betting on future growth"
Expanded: "P/E of 48 means paying ₹48 for every ₹1 of profit. Expensive but normal for early-stage growth companies like Zomato."

Revenue Growth: +22% ✅ | "Growing fast — great sign"
Expanded: "22% more revenue than last year. For a food delivery company still expanding, this is very healthy. Look for 15%+ consistently."

Debt/Equity: 0.1 ✅ | "Almost no debt — financially safe"
Expanded: "For every ₹100 of shareholder money there's only ₹10 of debt. Very low risk. Green flag."

EPS: ₹2.4 ⚠️ | "Low earnings per share — still building"
Expanded: "Each share earned just ₹2.40 last year. Low for a ₹245 stock but normal for growth companies that reinvest profits."

Market Cap: ₹2.1L Cr ✅ | "Large company — more stable"
Expanded: "Total company value of ₹2.1 lakh crore makes Zomato a large-cap stock — generally more stable and lower risk."

---

QUIZ HOME (/quiz)
3 quiz type cards ALL clickable → /quiz/active:
⚡ Quick Fire | 🎯 Multiple Choice | 🔀 Situation Quiz

---

ACTIVE QUIZ (/quiz/active)
Top: "Question X of 5" | timer bar draining left to right, turns red in last 5 seconds

5 questions:
Q1: "What does P/E ratio measure?"
A) Total debt | B) How much you pay per ₹1 of profit ✓ | C) Revenue | D) Share count

Q2: "A P/E of 80 is considered..."
A) Very cheap | B) Very high — investors expect big growth ✓ | C) Normal | D) Company losing money

Q3: "EPS stands for..."
A) Earnings Per Share ✓ | B) Equity Price Score | C) External Profit System | D) Exchange Price Standard

Q4: "High revenue growth means..."
A) Stock will crash | B) Too much debt | C) Company selling more over time ✓ | D) Dividends coming

Q5: "Debt-to-Equity of 0.1 means..."
A) Very little debt ✓ | B) Owes 10× its value | C) 10% shares sold | D) Low revenue

On correct: green flash + "+10 XP" toast + 1.5s delay → next question
On wrong: red flash + correct answer highlights green + 2s delay → next question
Timer hits 0: auto wrong → next question

End screen: score + XP earned + stars (3 stars for 4-5/5, 2 for 3/5, 1 for below)
Buttons: "Try again" (resets) | "Back to home" → /

---

LEADERBOARD (/leaderboard)
Tabs: Global | Friends (both show different mock data, both work)

Global rankings:
1 👑 Arjun M. — 2,450 XP — Market Wizard
2 🥈 Priya K. — 2,100 XP — Stock Nerd
3 🥉 Rahul S. — 1,890 XP — Junior Analyst
4 Sneha T. — 1,650 XP
5 Dev R. — 1,200 XP
6 Aisha B. — 1,100 XP
7 Karan M. — 950 XP
8 Rhea P. — 900 XP
9 Siddharth V. — 870 XP
10 Tanvi L. — 840 XP
--- pinned at bottom ---
12 → You (Naithik) — 820 XP (highlighted green row, always visible)

---

PROFILE (/profile)
Avatar: "N" circle, neon green border
Name: Naithik | Level 4 · Stock Rookie

Stats row: 🔥 5 day streak | ⭐ 340 XP | 📝 12 quizzes | 📚 2/4 decks
XP bar: 340/500 to Level 5

Badges grid (earned = coloured + glow, unearned = grey):
🃏 First Flip ✅ | 🔥 5-Day Streak ✅ | 🎯 Quiz Ace ❌ | 📊 Chart Explorer ❌ | 📈 Valuation Master ❌ | 🧙 Market Wizard ❌

Recent activity:
✅ Completed Basics deck — 2 days ago — +60 XP
🎯 Quiz: 4/5 correct — 3 days ago — +40 XP
📊 Explored ZOMATO chart — 4 days ago — +15 XP
🃏 Started Valuation deck — 5 days ago — +10 XP

---

COLORS:
Background: #0D0D1A | Cards: #1A1A2E | Primary: #00FF87
Purple: #7B2FBE | Blue: #00C2FF | Warning: #FFB800
Success: #39D353 | Danger: #FF4D4D | Text: #FFFFFF | Muted: #8892A4

FONTS (Google Fonts): Space Grotesk (headlines), Inter (body), JetBrains Mono (numbers), Fredoka One (badges)

ANIMATIONS:
Flashcard: CSS 3D flip rotateY 180deg, perspective 1000px
XP bar: animated width on mount
Timer: CSS transition drain
Toast "+XP": float up + fade out
Correct: green pulse | Wrong: red shake
Confetti: canvas-confetti on deck complete
Page transitions: Framer Motion fade+slide

STACK: React 18, React Router v6, Tailwind CSS, Framer Motion, Recharts, canvas-confetti
All data is hardcoded mock. No backend. No API calls. No auth.
```
