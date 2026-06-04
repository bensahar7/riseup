# RiseUp (רייזאפ) — Product Suite

## Product Matrix

| Layer | Name | Description | Target User | Status |
|---|---|---|---|---|
| **Core Product** | RiseUp cash-flow app (תזרים) | Connects to all banks/cards via open banking; computes "how much left to spend till month-end"; nudges, weekly target, smart alerts, auto-savings | IL households | Mature (subscription) |
| **Channel** | WhatsApp service | Cash-flow snapshot + nudges + ask-a-question, delivered in WhatsApp; no app needed | IL households | Original wedge, still live |
| **Community** | קהילת RiseUp | Tens of thousands; Facebook group + events; peer advice on saving/investing | Subscribers + prospects | Mature |
| **NEW line** | ייעוץ משכנתא (Mortgage advisory) | AI finds the cheapest mortgage *mix* (תמהיל) + human advisors; new mortgage or refinance | Home buyers / mortgage holders | Launched ~mid-2025 |
| **NEW line** | ליווי כלכלי (Financial coaching) | Human 1:1 guidance tracks, single session → full year, up to 12 installments | Users wanting hand-holding | Launched ~late-2025 |
| **Adjacent** | Deposits purchasing groups (קבוצות רכישה) | Collective bargaining vs banks/pension/insurance to win better terms | IL consumers | Emerging |
| **Enterprise / B2B2C** | RiseUp platform / Salt Edge | AI insights engine embedded in banks & investment houses to grow deposits/AUM/loan performance | Banks, Meitav Dash, fintechs | Growing |
| **International** | RiseUp UK (letsriseup.com) | Same cash-flow app, £9.99/mo, in-app chat support | UK consumers | Early |

## Core Product Deep-Dive
### RiseUp cash-flow app
- **What it does:** Connects (read-only, open banking, no passwords) to all the user's bank accounts and credit cards. Aggregates income, fixed expenses (הוראות קבע), installments (פיצול עסקאות) and card spend, then projects **one number**: how much is safe to spend before month-end without going into overdraft. Updates in real time as transactions land.
- **Key features:** end-of-month forecast; weekly spending target; smart alerts/nudges; automatic savings; expense categorization; ask-a-question (human support); shareable with a partner; multi-platform (iOS, Android, browser, WhatsApp).
- **Differentiator:** **Radical simplification** — "one number" instead of dozens of budget categories; conversational, judgment-free tone; human coaching + community layered on top. Competes on *behavior change and trust*, not feature count.

## Adjacent / New Lines (the strategic story of 2025–26)
### Mortgage advisory (`/mortgage`)
- "המשכנתא הכי משתלמת בשבילך." **AI technology to find the optimal mortgage mix (תמהיל)** — both monthly repayment and total cost over the loan life — plus the "best advisors in the market." Two flows: new mortgage / refinance. Funnel: connect financial info → free advisor call → close to signing.
- **Why it matters:** First clear move into **transactional / commission revenue** and a high-value JTBD. Leverages the open-banking connection they already own. A natural extension once they have the household's full financial picture.

### Financial coaching (`/advisory`)
- "ליווי כלכלי צמוד — יד ביד, כל הדרך לתזרימים חיוביים." Human-led guidance tracks from a **single session to a full year**, up to 12 installments. Built on "the RiseUp תזרים" (their data) + practical action plan from day one.
- **Why it matters:** Productizes/monetizes the human-support layer separately — higher ARPU, and a re-engagement vector against subscription churn.

## Integration Ecosystem
- **Open banking / data:** All major IL banks (Hapoalim, Leumi, Discount, Mizrahi-Tefahot, FIBI/Beinleumi, Pagi) and card issuers (Cal, Isracard, Max, Amex, Pepper, Bank Doar, Harel). Internationally via **Salt Edge**.
- **Delivery:** WhatsApp Business Platform; native iOS/Android apps; web.
- **Partners:** Bank Discount, Bank Leumi (open banking); Meitav Dash (savings/investments); Salt Edge (B2B, 2025).

## Product Gaps / Missing Features *(inferred from model + reasoning pass — see pm_edge.md)*
- **No long-horizon / goal planning** — monthly forecast only; doesn't answer "can we afford a 2nd child / a home in 3 years?" *(inferred)*
- **Forecast weak for irregular income** (self-employed, gig, lumpy bills like arnona/school) — exactly the most fragile segments. *(inferred)*
- **Advice→action gap** — nudges to save/switch require leaving the app; no in-app execution of transfers/switching. *(inferred)*
- **Blind spots in "full picture"** — cash, BNPL, pension, informal debts not captured by open banking. *(inferred)*
- **Thin multi-user / couple & family modeling**, and no personal-vs-business split for freelancers. *(inferred)*
- **No visible "wins ledger"** quantifying ROI (fees avoided, interest saved) to justify the subscription month-to-month. *(inferred)*
