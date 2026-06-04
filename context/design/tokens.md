# Hebrew Finance App — Design Tokens
> Analyzed: 2026-06-03
> Source: 1 mobile screenshot (iOS, RTL Hebrew). Company name redacted with a black bar in the header.
> ⛔ All hex values are eyedropper-sampled from a low-res screenshot and marked *(est.)*. Validate against the real product.

## Color Tokens

### Primary / Brand Palette
| Token (est. name) | Hex (est.) | Used for |
|---|---|---|
| accent-coral | `#F2693F` *(est.)* | Headline cash-flow figure, alert/over-budget text, notification count badge |
| brand-green | `#00C06D` *(est.)* | Scalloped "sticker" badge (gamified achievement element) |
| accent-gold | `#FFCF0A` *(est.)* | "Spent" value, the long horizontal progress/track bar |
| accent-magenta | `#EA73EB` *(est.)* | Small clover/flower icon inside the top progress banner |

### Neutrals
| Token | Hex (est.) | Used for |
|---|---|---|
| background | `#FFFFFF` | Page background (pure white, dominant) |
| surface | `#FEFEFE` *(est.)* | Card backgrounds — barely distinct from page, separated by shadow not fill |
| banner-fill | `#DDE9F7` *(est.)* | Light periwinkle fill of the top "steps" banner |
| border-subtle | `#E7E7E7`–`#EDEDED` *(est.)* | Pill button outline, hairline dividers under nav bars |
| text-primary | near `#1A1A1A` / `#000000` *(est.)* | Headings, body, primary figures |
| text-secondary | `#6B7380`–`#8A8F98` *(est.)* | Greeting ("היי…"), small labels ("יצא", "מומלץ להוציא עד"), date sub-range |

### Semantic Colors
| Token | Hex (est.) | Used for |
|---|---|---|
| alert / negative | `#F2693F` *(est.)* coral | Negative balance, "0 expenses remaining" warning — note: coral, **not** a true red |
| positive / reward | `#00C06D` *(est.)* | Achievement badge (the only green present) |
| notification | `#F26722` *(est.)* | Orange "8" count badge on the green sticker, red dot on the message icon |

### Notes
- Unusually **warm, colorful palette for a finance product** — coral, gold, emerald, magenta all appear on a single screen. There is no conventional banking blue used as a primary; blue appears only as a desaturated banner background.
- The "danger" signal is a soft **coral**, not a harsh red — a deliberate softening of negative financial information.
- *Hover/active/pressed color variants are not visible in a static screenshot — `*Not visible*`.*

## Typography Tokens

### Type Scale (estimated, scaled from a 261px-wide capture)
| Level | Size (est.) | Weight | Usage |
|---|---|---|---|
| display | ~40–48px *(est.)* | 300–400 (light/thin) | Hero cash-flow number "5,830-" |
| h2 / card title | ~18–20px *(est.)* | 700 | "איך צפוי להסתיים התזרים של מאי?", "הוצאות משתנות", "פירוט שבועי" |
| value | ~16–18px *(est.)* | 600–700 | "5,273.4 ₪" gold value |
| body / nav | ~14–15px *(est.)* | 600–700 | Date label "מאי 2026", banner text |
| small / label | ~11–12px *(est.)* | 400 | "היי…", "יצא", "מומלץ להוציא עד", "(10.5 עד 9.6)" |

### Font Family
- Primary: a **rounded geometric Hebrew sans-serif** — even stroke weight, open counters, slightly rounded terminals (consistent with the Heebo / Assistant / Rubik family of Hebrew webfonts). *Exact family not identifiable from the screenshot.*
- Monospace: *Not visible.*

### Line Height / Letter Spacing
- Headings: tight, single-line. *(est.)*
- The hero number is set in a notably **light weight at large size**, the opposite of the typical bold "big number" pattern — gives the figure an airy, non-aggressive feel.

## Spacing System
### Base unit
Gaps look like a **4px / 8px rhythm** *(estimated)*. Card inner padding, gap between label and value, and section spacing all read as multiples of ~8.

| Step | Value (est.) | Where observed |
|---|---|---|
| xs | ~4px | Greeting-to-title gap |
| sm | ~8px | Label-to-value, icon-to-text |
| md | ~16px | Card inner padding |
| lg | ~20–24px | Between stacked cards |
| xl | ~16px | Page side margins (cards inset from screen edges) |

## Border Radius
| Usage | Value (est.) |
|---|---|
| Cards | ~16–20px *(est.)* — generous, soft |
| Banner | ~16px *(est.)* |
| Pill button ("ומה מצב העו״ש?") | full / 999px — true pill |
| Progress bar | full — fully rounded caps |
| Count badge ("8") | full — circular |
| Achievement badge | custom scalloped/flower outline (not a standard radius) |

## Shadows / Elevation
| Level | Description | Where used |
|---|---|---|
| 1 | Very soft, low-spread drop shadow; light gray | All cards and the banner — the *primary* device for separating surfaces from the white page |
| 2 | *Not visible* (no modals/popovers shown) | — |

## Border Style
- Default: hairline ~1px light gray `#E7E7E7` *(est.)* — used on the pill button and as faint dividers below the top nav and date nav. Cards rely on **shadow rather than border**.
