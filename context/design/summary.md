# Hebrew Finance App — Design System Summary
> Analyzed from: 1 screenshot (iOS mobile, RTL Hebrew) | Date: 2026-06-03
> Company name was redacted (black bar) in the header — analysis is brand-agnostic and based only on visible pixels.

## One-Line Design Language
A warm, spacious, gamified **personal cash-flow coach**: a single-column feed of soft white cards with one big metric each, an unusually friendly multi-color accent palette (coral / gold / emerald / magenta), light-weight hero numbers, and conversational question-led Hebrew copy.

## Design System Maturity Score
**Mature (consumer-grade).**
The screen shows a consistent, intentional system: one repeated card pattern, a coherent outlined-icon language, deliberate one-accent-per-state color logic, and confident brand shapes (scalloped badge, clover). Everything on screen feels authored by the same hand. It's not "enterprise design-system" rigorous in the visible evidence (e.g., contrast discipline is uneven), but it's a polished, distinctive product system.

## Strongest Design Decisions
- **Coral instead of red for negatives** + a light-weight hero number — turns bad financial news into something calm and non-shaming. Smart for a behavior-change product.
- **One metric per card** in a scannable feed — makes dense personal-finance data glanceable and emotionally manageable.
- **Distinctive, warm palette** that deliberately rejects "banking blue," giving the product a wellness/habit-app personality that stands out in fintech.
- **Conversational, question-led copy** ("How is May's cash flow expected to end?") that frames the UI as a coach, not a ledger.

## Weakest / Inconsistent Areas
- **Contrast**: gold text/values on white (`#FFCF0A` on `#FFFFFF`, ~1.4:1) and small coral alert text (~3.1:1) are hard to read; rotated white text on the green badge is small and low-contrast.
- **Color overload risk**: coral + gold + green + magenta + periwinkle on one screen flirts with incoherence; it works here but leaves little headroom.
- **Decorative badge legibility**: the scalloped sticker's rotated text trades readability for personality.

## Token Summary
- Accent (coral): `#F2693F` *(est.)*
- Reward (green): `#00C06D` *(est.)*  ·  Progress (gold): `#FFCF0A` *(est.)*  ·  Decorative (magenta): `#EA73EB` *(est.)*
- Surface: `#FFFFFF` page / `#FEFEFE` card, separated by soft shadow (no borders)
- Font: rounded geometric Hebrew sans-serif (Heebo/Assistant/Rubik family — unconfirmed)
- Base spacing unit: ~8px *(est.)*
- Border radius: cards ~16–20px; pills/bars/badges fully rounded *(est.)*
- Shadow: minimal, soft, low-spread

## For Competitive Research
The product strategy reads clearly off the design: this is a **cash-flow coaching / budgeting product, not a bank**. Tells include the custom 10th-to-9th budget period (not a calendar month), the עו״ש vs תזרים framing, gamified "steps/grow" onboarding, an AI sparkle in prime nav position, and an entirely insights/navigation-driven action set (no transfer/transaction CTAs). It competes on emotional reframing and behavior change, not on transactional banking features.

## For Building Something Similar
- Lead each screen with **one color-coded headline metric**; push detail into expandable pills/cards.
- Use **shadow, not borders**, to float cards on white.
- Soften negatives (coral + light weight) instead of alarming red + bold.
- Standardize on **8px spacing** and **full-radius** pills/bars; reserve one custom brand shape for delight.
- For Hebrew/RTL: mirror everything, keep one rounded Hebrew sans, and watch caption contrast.

## For Interview Prep
If discussing this with the team: praise the **emotional design choices** (coral-not-red, light hero number, coaching copy) as on-strategy for behavior change, and the clean card-feed IA. Then raise **accessibility/contrast** as the obvious next hardening step — gold-on-white values and small coral alert text likely miss WCAG AA, and the badge's rotated text sacrifices legibility. A strong, opinionated consumer system with clear room to tighten its contrast tokens.
