# Time Waste Calculator
See exactly how much of your life you're giving to a screen — and what you could do instead.
No signup. No install. Just drag and face the truth.

---

## Live Demo
https://time-waste-calculator.vercel.app/

---

## Features
- **Daily screen time slider** — set hours per day from 0.5h to 16h
- **Age input** — calculates based on years remaining until age 80
- **Waking day bar** — visual % of your waking hours consumed by screen time
- **Stats cascade** — hours per week, per year, and per year expressed in full days
- **Lifetime total** — total hours (or years) you'll spend on a screen over your remaining life
- **What you could do instead** — yearly hours converted to books, languages, movies, and marathons
- Fully responsive (mobile-friendly)
- Full keyboard accessibility
- No authentication
- No ads
- No watermarks

---

## Stats Breakdown
| Stat | Description |
|---|---|
| Per week | Daily hours × 7 |
| Per year | Daily hours × 365 |
| Per year in days | Yearly hours ÷ 24 |
| Lifetime total | Daily hours × 365 × years remaining |

---

## Equivalents (yearly hours)
| Activity | Assumption |
|---|---|
| Books you could read | 6 hours per book |
| Languages you could learn | 600 hours per language |
| Movies you could watch | 2 hours per movie |
| Marathons you could train for | 500 hours per marathon |

---

## Tech Stack
- React 19 (Vite)
- CSS custom properties (Apple-inspired dark UI, no framework)
- Vercel (static deploy)

---

## How It Works
1. Drag the **Daily screen time** slider to your average daily usage
2. Set your **age** with the second slider
3. See your weekly, yearly, and lifetime totals update instantly
4. Check the **waking day bar** to see what fraction of your conscious life goes to screens
5. Scroll down to see what you could accomplish with that time instead

> All calculations happen client-side. No data is sent anywhere.

---

## Privacy
Everything runs **locally in your browser**.
No data is stored, logged, or sent to any server.

---

## Installation
```bash
# Clone the repo
git clone https://github.com/berkinyilmaz/time-waste-calculator.git

# Install dependencies
cd time-waste-calculator
npm install

# Run locally
npm run dev
```
