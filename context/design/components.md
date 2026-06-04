# Hebrew Finance App — UI Components
> Analyzed: 2026-06-03
> RTL layout: "leading/start" = right edge, "trailing/end" = left edge.

## Top App Bar
**Evidence**: Fixed bar at the top below the iOS status bar, with a hairline divider beneath.
### Anatomy
- Trailing-left cluster (in RTL, the leading position): message/inbox icon **with a red notification dot**, and a **sparkle/AI icon** (✦).
- Trailing-right cluster: search (magnifier), filter (funnel), hamburger menu (☰).
### Variants / States
- Icons are outlined, single-weight, monochrome dark. Red dot = unread indicator state.
### Specs (est.)
- Bar height ~44px; icon hit areas ~40px square *(est.)*.
### Notes
- Two distinct icon clusters split across the bar; the AI sparkle is given prime placement, signaling an AI/assistant feature.

## Month / Period Selector
**Evidence**: Row below the app bar: `< [chevron]` … `מאי 2026 (10.5 עד 9.6) ⌄` … `[chevron] >`.
### Anatomy
- Left & right chevrons (prev/next period).
- Center: bold month label + year, a lighter date-range sub-label, and a **dropdown caret** making the label tappable.
### States visible
- Default only.
### Specs (est.)
- Single line, ~40px tall row, hairline divider below.
### Notes
- The "month" is a **custom cash-flow period (10 May → 9 June)**, not a calendar month — a domain-specific component.

## Progress / Onboarding Banner
**Evidence**: Rounded periwinkle (`#DDE9F7`) bar: `< … "השלמת 2 צעדים והתחלת לצמוח!" … [magenta clover icon]`.
### Anatomy
- Leading chevron (carousel/back affordance), centered message with a bolded number ("2 צעדים"), trailing decorative icon.
### Variants
- Reads like one slide of a dismissible/scrollable tip or onboarding carousel.
### Specs (est.)
- Full-width inset card, radius ~16px, height ~44px.
### Notes
- Gamified copy ("steps", "started to grow") + playful icon = engagement/streak nudge.

## Card (container)
**Evidence**: Two stacked white cards, soft shadow, large radius.
### Anatomy
- Kebab (⋮ vertical three-dot) menu at the **leading-left** corner.
- Optional greeting / eyebrow text at trailing-right ("היי …", redacted).
- Bold title, then primary content (figure / chart / progress).
### States visible
- Default only.
### Specs (est.)
- Radius ~16–20px; inner padding ~16px; separated by shadow, no border.

## Hero Metric (cash-flow figure)
**Evidence**: Large light-weight coral number "5,830- ₪" centered in card 1.
### Anatomy
- Currency glyph (₪) + signed value, all one coral color, thin weight.
### Notes
- Sign and color both carry the "negative" meaning; size ~40–48px.

## Pill Button (inline expander)
**Evidence**: "ומה מצב העו״ש?" with a small chevron, white fill + hairline border, fully rounded.
### Anatomy
- Label + leading chevron inside a pill.
### Variants
- Reads as a low-emphasis / secondary / "reveal more" control.
### Specs (est.)
- Height ~28–32px; horizontal padding ~12px; radius = full.

## Stat Row (label + value pair)
**Evidence**: In card 2 — "יצא 5,273.4 ₪" (gold) on one side, "מומלץ להוציא עד 0.0 ₪" on the other, with small gray labels above each value.
### Anatomy
- Small gray caption label stacked above a larger emphasized value.
### Notes
- Two stat columns flank the ends of the progress bar.

## Progress / Budget Bar
**Evidence**: Long gold horizontal bar with fully rounded caps, appears ~95–100% filled.
### Anatomy
- Single track, single fill color (gold). No visible remaining/empty segment color (track is at/over capacity).
### States visible
- "Full / at-limit" state (matches the "0 remaining" copy).

## Achievement Badge (gamified sticker)
**Evidence**: Green scalloped/flower-shaped sticker overlapping the bottom-left of card 2, white rotated text inside, with an orange circular **"8"** count badge clipped to its top edge.
### Anatomy
- Scalloped green shape + rotated multi-line white label + arrow (←) + overlaid orange count badge.
### Notes
- Decorative, brand-personality element; the count badge implies pending items/rewards.

## Section Header
**Evidence**: "פירוט שבועי" (Weekly breakdown), bold, trailing-aligned.
### Anatomy
- Standalone bold label introducing the next content block.

## Icons
- Style: **outlined, uniform stroke weight, monochrome**. Consistent across the nav. One filled decorative icon (the magenta clover) breaks the rule intentionally for personality.

## Components referenced in copy but not fully visible
- Cash-flow chart/forecast (implied by card 1 title) — *Not visible in this crop*.
- Avatars, tables, modals, toasts, inputs — *Not visible*.
