# StockSense — Low-Level Design (Simplified)

## What It Is

A **website for teens** to look up stock information and understand what the numbers mean — no login, no server, everything runs in your browser.

---

## How It Works (Big Picture)

```
Your Browser
    ↓ asks for stock data
Yahoo Finance (free API)
    ↓ asks "what does P/E ratio mean?"
Claude AI (Anthropic)
    ↓ saves results temporarily
Browser's short-term memory (sessionStorage)
```

That's it. No database, no login system, no backend server.

---

## The Building Blocks

| Piece | What it does |
|---|---|
| **StockSearch** | Search box — type "Reliance", get ticker `RELIANCE.NS` |
| **StockCard** | Shows the stock's numbers (price, P/E, EPS etc.) |
| **MetricTooltip** | Tap any number → simple explanation pops up |
| **CompareView** | Show 2 stocks side by side |
| **LearnPage** | Glossary of 20 stock terms |
| **QuizWidget** | 2-question quiz after each term |
| **dataService** | The "fetcher" — gets data, checks cache first |
| **explainService** | Asks Claude AI to explain a metric in plain English |
| **tickerMap.json** | A list of ~200 companies → their stock symbols |

---

## The Data It Shows Per Stock

- Price, Currency (INR/USD)
- P/E Ratio, EPS (earnings per share)
- Market Cap, Debt-to-Equity, Revenue Growth

If any number isn't available → shows `—` (never crashes).

---

## Caching (Short-Term Memory)

- Stock data is saved for **15 minutes** — so refreshing doesn't re-fetch
- Metric explanations saved for the **whole browser session**
- Everything wiped when you close the tab

---

## Secrets / Config

One key thing: the **Claude API key is baked into the website bundle** (visible to anyone who inspects the page). This is fine for a school project, but must be fixed before going public by moving it to a serverless function.

---

## Deployment

- Built with **Vite + React**, deployed on **Vercel free tier**
- Push to GitHub → Vercel auto-deploys. Zero cost.

---

## What Happens When Things Break

| Problem | What users see | How it's handled |
|---|---|---|
| Yahoo Finance down | Old data or `—` | Uses cached data, shows "stale" badge |
| Claude API fails | No AI explanation | Falls back to pre-written static text |
| Stock not in list | No search result | Shows "try the NSE symbol directly" |
| Slow internet | Cards load slowly | Skeleton loader shown, 8s timeout |

---

## Shortcuts Taken for v1 (Known Limitations)

1. API key exposed in browser — fix later
2. Uses Yahoo Finance's *unofficial* API — could break anytime
3. Only ~200 companies in the search list
4. No user accounts or saved progress
5. Data lost when tab is closed

---

*Original LLD: StockSense_LLD.docx — Simplified for readability*
