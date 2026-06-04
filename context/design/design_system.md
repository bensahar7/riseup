# RiseUp Prototype — Design System
> Canonical, build-ready spec derived from the working prototype (`prototype/index.html` + `prototype/calculator.html`) and the screenshot analysis in this folder.
> Use this when building any new screen so everything stays consistent. RTL Hebrew, mobile-first.

---

## 0. How to use this file
- **Tokens** (§2) are the source of truth. Paste the `:root` block into any new screen.
- **Components** (§4) are copy-paste ready with their classes and specs.
- **Patterns** (§5) cover layout, RTL, and mobile behavior.
- ⚠️ **Known drift:** `index.html` and `calculator.html` were authored separately and a few hex values diverged (coral, gold, ink, muted, pill-border). §2 lists the **canonical** value; both files should converge on it.

---

## 1. Design language (one paragraph)
A warm, spacious, **gamified cash-flow coach** rendered inside an iOS device frame. Single-column feed of soft white cards floating on a near-white page via shadow (not borders). One big, **light-weight** metric per card. A deliberately un-banklike palette — emerald as the hero/positive, **coral (not red)** for negatives, gold for progress, periwinkle/indigo for illustration & promos, magenta as a decorative accent. Conversational, question-led Hebrew copy. Fully mirrored RTL. Rounded geometric Hebrew sans (**Heebo**).

---

## 2. Tokens (canonical `:root`)

```css
:root{
  /* surfaces & neutrals */
  --bg:#ffffff;             /* page background */
  --surface:#ffffff;        /* card background (shadow separates it, not fill) */
  --ink:#1a1a1a;            /* primary text / figures */
  --muted:#8a8f98;          /* secondary labels, captions */
  --line:#ededed;           /* hairline dividers, nav borders */
  --pill-border:#e7e7e7;    /* outline pills & inputs */

  /* brand / semantic */
  --green:#00c06d;          /* HERO positive, reward, primary CTA */
  --green-deep:#00a65e;     /* pressed/!value emphasis, slider stroke */
  --green-tint:#eaf8f1;     /* selected row fill */
  --green-soft:#d9f3e6;     /* selected icon-chip fill */
  --coral:#f2693f;          /* negatives & alerts (NOT a true red) */
  --coral-tint:#fdeee8;     /* warning background */
  --gold:#ffcf0a;           /* progress bar fill (use as FILL, not text) */
  --magenta:#ea73eb;        /* decorative accent (clover/sparkle) */
  --banner:#dde9f7;         /* periwinkle: onboarding banner + illustration band */
  --indigo:#5e7aff;         /* illustrated insight cards + their CTA */
  --badge:#f4521d;          /* notification/count badge */

  /* elevation */
  --card-shadow:0 6px 22px rgba(20,20,40,.06);
}
```

**Drift to fix** (`index.html` legacy values → replace with canonical):
| Token | index.html (legacy) | calculator.html / canonical |
|---|---|---|
| `--ink` | `#1c1c1e` | **`#1a1a1a`** |
| `--muted` | `#8e939b` | **`#8a8f98`** |
| `--coral` | `#ff673e` | **`#f2693f`** |
| `--gold` | `#fbcc09` (+`--gold-text #f9c400`) | **`#ffcf0a`** |
| `--pill-border` | `#e6e6e6` | **`#e7e7e7`** |

> Gold is a **fill-only** color — it fails contrast as text on white (~1.4:1). For a gold *value/label*, use `--ink` or a darkened gold (`#c79a00`). See §6.

---

## 3. Typography
- **Family:** `Heebo` (Google Fonts), fallback `-apple-system, system-ui, sans-serif`. Weights loaded: 300–900.
- **Hero metric:** `300` (light) at 46–64px — the signature move; airy, non-aggressive. Currency glyph slightly smaller than the number.
- **Card title (h2):** `700–800`, 18–23px.
- **Section label:** `800`, 18px.
- **Value:** `800`, 21–24px.
- **Body / pill:** `500–700`, 14–16px.
- **Caption / label:** `500–600`, 11.5–13px, `--muted`.
- Headings are tight, single-line; numbers may use `letter-spacing:-1px` at large sizes.

---

## 4. Components (build-ready)

### 4.1 Device frame + notch
```css
.device{width:393px;background:var(--bg);border-radius:44px;overflow:hidden;
  box-shadow:0 30px 70px rgba(0,0,0,.35),0 0 0 11px #0c0c0e,0 0 0 13px #2a2a2e;position:relative;direction:rtl}
.notch{position:absolute;top:11px;left:50%;transform:translateX(-50%);width:118px;height:34px;background:#000;border-radius:20px;z-index:20}
.screen{height:820px;display:flex;flex-direction:column} /* or overflow-y:auto for simple feeds */
```
- Width **393px** (iPhone). Goes full-bleed on real phones — see §5.

### 4.2 Status bar
Left: time (`9:27`, weight 700). Right: 4 signal bars → **`5G`** label (weight 700, 15px) → battery glyph. Container is `direction:ltr`.

### 4.3 Top app bar (home) / Nav bar (sub-screens)
- **Home app bar:** two clusters. Leading-left cluster = **message-square bubble** + **4-point sparkle**. Trailing-right cluster = **search** + **funnel** + **hamburger**. Hairline bottom border.
- **Sub-screen nav:** back chevron (start) + bold title + the same two icons (message + sparkle) pushed to the end via `margin-inline-start:auto`.
- Canonical icon SVGs (outlined, `stroke-width:1.7`, round caps/joins, `currentColor`):
```html
<!-- message: square speech bubble -->
<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
<!-- sparkle: clean 4-point (no plus accent) -->
<path d="M12 4.5c.7 4.4 1.9 5.6 6.3 6.3-4.4.7-5.6 1.9-6.3 6.3-.7-4.4-1.9-5.6-6.3-6.3 4.4-.7 5.6-1.9 6.3-6.3z"/>
```
- Right-cluster icons use `stroke-width:1.6`. Icon size 24–25px.

### 4.4 Period / month selector
`‹  מאי 2026  (9.6 עד 10.5) ⌄  ›` — chevrons at both ends, bold month + muted date-range + dropdown caret. Note the period is a **custom cash-flow cycle**, not a calendar month.

### 4.5 Card (container)
```css
.card{background:#fff;border-radius:20px;box-shadow:var(--card-shadow);overflow:hidden;margin:22px 18px 0}
```
- Kebab (⋮) at leading-left; optional eyebrow/greeting at trailing-right; bold title; then content. Separated by **shadow, not border**. Inner padding ~18px. Vertical gutter between cards ~22px; side gutters 16–18px.

### 4.6 Hero metric
```css
.hero{display:flex;align-items:baseline;justify-content:center;gap:10px;direction:rtl}
.hero .shek{font-size:34–46px;font-weight:300}
.hero .num{font-size:52–64px;font-weight:300;letter-spacing:-1px}
```
- Color encodes sign: **`--green` positive**, **`--coral` negative**. Always pair color with a `+`/`-` sign (don't rely on color alone).

### 4.7 Pill button (inline, low-emphasis)
```css
.pill{display:flex;align-items:center;gap:8px;border:1px solid var(--pill-border);background:#fff;
  border-radius:999px;padding:9px 16px;font-size:15px;font-weight:600;width:max-content}
```
Leading chevron + label. Used for "reveal more" / drill-down.

### 4.8 Illustrated insight / promo card
White card, `overflow:hidden`. **Illustration band** (`height:104px`, `background:var(--banner)`) holding an inline SVG scene (light-blue blob `#9bcafe`, house with `--indigo` walls + navy `#132ca2` roof + `#e7eeff` openings, sprout). Decorative white circular **×** close button top-left. Centered body: bold title + `--muted` body copy. Full-width **indigo CTA**:
```css
.pcta{display:block;width:100%;background:var(--indigo);color:#fff;border:none;border-radius:13px;
  padding:14px;font-size:16px;font-weight:800;text-align:center}
```

### 4.9 Segmented toggle (scenario switch)
```css
.seg{display:flex;background:#f3f4f6;border-radius:999px;padding:5px;gap:4px}
.seg button{flex:1;min-height:48px;border:none;background:transparent;font-weight:800;color:var(--muted);border-radius:999px}
.seg button.on{background:#fff;color:var(--ink);box-shadow:0 2px 8px rgba(0,0,0,.1)}
```
Optional second line `.cap` (11px, muted; green-deep when active).

### 4.10 Progress / affordability bar
- Track `#f1f1f1`, full-radius. Fill anchored **right** (RTL), `--green`, flips to `--coral` past a threshold. Transitions on width + background.
- **Threshold tick:** 2.5px darkened-gold (`#c79a00`) vertical line; its label sits **below** the bar in `--muted` (never gold-on-white above it). Give the bar `margin:22px 2px 28px` so the label clears neighbors.

### 4.11 Range slider (capital input)
```css
input[type=range]{appearance:none;width:100%;height:7px;border-radius:999px;background:#eee;direction:rtl}
/* thumb: 22–24px white circle, 2px var(--green) border, soft shadow */
```
- Fill the track via JS: `linear-gradient(to left, var(--green) {pct}%, #eee {pct}%)` (RTL fills from the right). Pair with a label + a live value (`--green-deep`).

### 4.12 Selectable list row (expense item)
```css
.item{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;box-shadow:var(--card-shadow);
  padding:12px 14px;min-height:48px}
.item.on{background:var(--green-tint)}
```
- Leading **check circle** (26px; filled `--green` + white ✓ when on). **Icon chip** (40px rounded-12 square, `#f4f5f7`→`--green-soft` when on). Label + optional muted sub. Trailing **amount** (800). Whole row is the tap target.
- Icons are outlined line-icons (stroke 1.8) in a shared `ICONS` map.

### 4.13 Warning (soft alert)
```css
.warn{display:none;gap:9px;background:var(--coral-tint);border-radius:14px;padding:12px 14px;
  color:var(--coral);font-weight:700;line-height:1.45}
.warn.show{display:flex}
```
Triangle icon + short coaching sentence. Soft, non-alarming — matches the coral-not-red ethos.

### 4.14 Primary button (full-width)
```css
.cta{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:52px;
  background:var(--green);color:#fff;border:none;border-radius:16px;font-size:17px;font-weight:800;
  box-shadow:0 6px 16px rgba(0,192,109,.3)}
.cta:active{transform:translateY(1px)}
```
Green by default; the insight card uses an **indigo** variant (§4.8).

### 4.15 Scalloped achievement badge (gamification)
Green scalloped/flower SVG with rotated white label and an overlaid `--badge` circular count. Decorative brand-personality element; use sparingly (one per screen max).

---

## 5. Layout & interaction patterns
- **Single-column card feed**, top-anchored chrome (status → app/nav bar → period selector) then a scrollable stack.
- **RTL:** `direction:rtl` on the frame; everything mirrors. Leading = right, trailing = left. Kebabs sit leading-left; "next/back" chevrons are mirrored. Numbers/currency runs use `direction:rtl` wrappers; put a space between `₪` and digits.
- **Mobile-first / real-device:** below 430px the frame goes full-bleed:
```css
@media (max-width:430px){
  body{padding:0}
  .device{width:100%;min-height:100vh;border-radius:0;box-shadow:none}
  .screen{height:100vh}
}
```
- **Touch targets ≥ 48px** (toggle buttons, list rows, back button, CTA).
- **Motion:** gentle `.15–.3s` transitions; pressed state = `translateY(1px)`. Bar fills animate width + color.
- **Copy voice:** conversational, question-led, second person, *בגובה העיניים* (plain, non-judgmental). Frame money as a journey ("צמיחה", "להיות בטוב עם הכסף"). Avoid the word "תקציב/budget" and cold banking jargon.

---

## 6. Accessibility checklist
- **Gold is fill-only.** Never gold text on white (~1.4:1). For values, use `--ink` or `#c79a00`.
- **Coral** (~3.1:1) is OK for large hero numbers; for small alert text pair it with an icon + sign so meaning isn't color-only.
- Keep small `--muted` captions ≥ 11.5px; verify against white.
- **₪ spacing:** always a gap between the shekel glyph and digits.
- Maintain the sign (`+`/`-`) on signed figures — never rely on color alone.
- RTL mirroring is itself a localization win — keep it correct on every new component.

---

## 7. Component inventory (what's built, where)
| Component | index.html | calculator.html |
|---|---|---|
| Device frame + notch + status bar | ✅ | ✅ |
| App bar (2-left / 3-right icons) | ✅ | nav: back + title + 2 icons |
| Period selector | ✅ | — |
| Cash-flow card (hero metric, pill, alert) | ✅ | — |
| Variable-expenses card + scalloped badge | ✅ | — |
| Illustrated insight/promo card (indigo) | ✅ | — |
| Result card (hero price, pay pill, ratio) | — | ✅ |
| Affordability bar + threshold tick | — | ✅ |
| Equity range slider | — | ✅ |
| Scenario segmented toggle | — | ✅ |
| Selectable expense rows (icon chip + check) | — | ✅ |
| Soft warning | — | ✅ |
| Full-width primary button | indigo CTA | (green CTA pattern available) |

> Components referenced in the source app but not yet built: onboarding "steps/grow" periwinkle banner, cash-flow chart/forecast, bottom tab bar. Add from §4 conventions when needed.
