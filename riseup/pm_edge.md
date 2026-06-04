# RiseUp (רייזאפ) — PM Edge Analysis

## Unique Selling Point (USP)
**The only place that turns your entire financial life into one trustworthy number — and walks the path with you (tools + human support + community) so you actually change behavior.** Competitors show charts; RiseUp claims to change your *relationship* with money. Reinforced by trust assets: ISA license, ISO 27001, read-only open banking, "expose fees not hide them," impact-investor backing.

## Monetization Strategy
| Model | Details |
|---|---|
| **Pricing type** | Subscription (B2C) + emerging transactional/commission (mortgage) + service fees (coaching) + B2B licensing |
| **Entry price (IL)** | **₪55/month** (monthly) or **₪528/year** (= ₪44/mo, annual single payment); first month free, no commitment. iOS in-app historically ₪64/mo, ₪619/yr. Older: ₪45/mo. |
| **UK** | £9.99/mo; quarterly £25.99; annual discounted; free trial |
| **Mortgage line** | Advisory fee / lender commission on closed/refinanced mortgages (high-value, one-off) — *(inferred)* |
| **Coaching line** | Paid tracks, single session → full year, up to 12 installments |
| **Enterprise** | Platform licensing / rev-share with banks & investment houses (Meitav Dash, Salt Edge); deposits purchasing groups |
| **Free tier** | No free tier — free *trial* month only. (Competitors Paamonim, Finanda offer genuinely free tiers.) |

## Value Metrics
- Core subscription is **per household** (shareable with a partner), flat — *not* per-account or usage-based. Value is anchored to **money saved** (claims: avg extra savings/month within 3 months; testimonials of ₪97K/yr, ₪150K over 3yrs).
- New lines shift toward **per-outcome** value (mortgage savings of "tens of thousands of shekels"; coaching toward "positive cash flow").
- B2B value metric = partner KPIs: **deposits, AUM, loan-repayment performance.**

## Strategic Bets
1. **Expand revenue per user beyond the flat subscription** — mortgage advisory (2025) + paid financial coaching (late-2025) are the clearest signals. Move up the value chain from "tells you your number" → "executes high-value financial decisions for you."
2. **B2B2C as a growth/efficiency engine** — Salt Edge + bank/investment-house deals; become the intelligence layer inside institutions (post-layoff, capital-efficient scaling).
3. **International (UK)** — transplant the model into a mature open-banking market; likely B2B2C-led given CAC/churn risk in B2C.
4. **AI** — positioning as an "AI-driven financial insights" engine (forecasting, mortgage-mix optimization, conversational support). Likely to deepen as a "financial co-pilot."
5. **Profitability over growth** — the defining 2024 pivot; everything is now filtered through unit economics.

## User Friction & Gaps *(opportunity space for a feature pitch)*
- **Churn / invisible ROI** — paid PFM is episodic ("success breeds cancellation"); no in-product "wins ledger" quantifying what RiseUp saved you. *(reasoning pass; Globes compares to Mint)*
- **Forecast breaks for irregular income & lumpy bills** — self-employed/gig, arnona/school/holidays, life transitions — the most financially fragile users get the least reliable number. *(inferred)*
- **Advice→action gap** — nudges to save/switch/refinance require leaving the app; no in-app execution. *(inferred)* (The mortgage line is an early answer to this.)
- **"Full picture" blind spots** — cash, BNPL, pension, informal debt invisible to open banking; erodes trust. *(inferred)*
- **Onboarding friction & trust** — multi-bank open-banking consent is high-friction and anxiety-inducing for stressed households. *(inferred)*
- **Weak couple/family & business modeling** — money is a household/relationship issue (they market this!) but product is largely single-user; freelancers can't split personal vs business. *(inferred)*
- **No long-horizon planning** — month-to-month only; doesn't serve the big JTBDs (debt-free, down-payment, "can we afford X?"). *(inferred)*
- **WhatsApp fatigue** — financial anxiety next to family chats; important advice buried in threads. *(inferred)*

## Opportunity Seeds (PM hypotheses — for the pitch)

### Seed #1 — Bank coverage gap → manual-entry fallback + alt. monetization
*Source: user/PM observation 2026-06-03, corroborated by homepage bank logos (see below). Needs formal verification with RiseUp.*

- **Observation:** RiseUp appears **not to support בנק ירושלים (Bank of Jerusalem)** — most likely because the bank has **no open-banking API live yet**. Homepage logos list only Hapoalim, Leumi, Discount, Mizrahi-Tefahot, FIBI/Beinleumi, Pagi — **Bank of Jerusalem is absent**, consistent with the gap. *(needs verification)*
- **Why it's a real disadvantage:** Customers of any non-connected institution are **simply excluded** — RiseUp can't onboard them at all, losing the whole household. Per Bank of Jerusalem's own Q1-2026 financial report (31.03.2026, p.8): HQ in Airport City; **"19 branches across the country, serving ~326 thousand customers."** *(verified — bankjerusalem.co.il financial report; PDF saved in `raw/bankjlm.pdf`)* A non-trivial addressable segment locked out purely on connectivity.
- **Two nuances that *strengthen* the case** *(from the same report)*:
  - Bank of Jerusalem **originated as a mortgage bank** ("בנק ירושלים לפיתוח ולמשכנתאות", est. 1963) and still specializes in mortgages, consumer credit, savings/deposits and residential-construction finance. These are **exactly the customers RiseUp's new mortgage line (`/mortgage`) wants** — yet they can't even get through the core-app door.
  - The bank explicitly positions itself as a **"complementary banking solution for customers of all banks, regardless of where the main checking account is held."** So its ~326K are often *secondary* accounts (deposits/savings/mortgage) alongside a primary account elsewhere. That sharpens RiseUp's **"full picture" blind-spot**: even for an *already-connected* user, money parked in a non-integrated bank (savings, a Bank-of-Jerusalem mortgage) is invisible to the תזרים — so a manual/secondary-account capture path adds value beyond just the fully-excluded segment.
- **The gap:** RiseUp's onboarding is **all-or-nothing on open banking**. No API → no product. This is brittle: it makes coverage hostage to third-party banks' API roadmaps, and it silently drops fragile, smaller-bank customers who may need RiseUp *most*.
- **Proposed direction:** Where an API isn't available, offer a **manual / semi-automated data-entry path** (e.g. statement upload/CSV, or guided manual capture of income + key fixed expenses). The AI forecast (תזרים) won't be as accurate/real-time — an explicit, communicated trade-off — but the user still gets *core value* (a directional "how the month ends" number, nudges, coaching, community) instead of a hard "we don't support your bank" wall.
- **Monetization angle:** Since the smart engine is degraded in manual mode, consider a **different payment mechanism** for these users — e.g. a cheaper "lite/manual" tier, or pricing weighted toward the human-coaching / community value (which doesn't depend on the API) rather than the full subscription. Turns an exclusion into a lower-friction entry point that can later upgrade to full open-banking once the bank connects.
- **Strategic fit:** Directly attacks the **onboarding-friction / "full picture" blind-spot** gaps above, expands TAM at near-zero marginal cost, and leans on the API-independent assets (coaching, community) RiseUp is *already* investing in (`/advisory`).

## Funding & Growth Signals
| Signal | Detail |
|---|---|
| **Total raised** | ~$48–50M |
| **Last round** | $30M Series B, April 2022 (Corner Ventures) |
| **Valuation** | ~$130M (PitchBook, per Globes 2024) |
| **Investors** | Corner Ventures, Aleph, Latitude, Sir Ronald Cohen, Jeff Schwartz, Dynamic Loop Capital |
| **Headcount trend** | ~100 → **~50 after April 2024 layoffs** (deliberate, to reach profitability — not a cash crisis) |
| **Customers** | "Tens of thousands" in Israel; among Top-5 IL personal-finance apps by revenue (Sensor Tower Q3–Q4 2025); App Store downloads growing (819 → 1.5K/wk over Q4 2025) |
| **Recent strategic moves** | UK launch (RiseUp Moments UK Ltd); Salt Edge B2B partnership (2025); mortgage advisory + financial coaching lines (2025); deposits purchasing groups |
