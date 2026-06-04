# Hebrew Finance App — Accessibility Observations
> Analyzed: 2026-06-03
> Only what's visible is evaluated. Contrast ratios are estimates from sampled hex values.

## Color Contrast
| Element | Foreground (est.) | Background (est.) | Contrast est. | Pass/Fail (est.) |
|---|---|---|---|---|
| Card title (dark on white) | `#1A1A1A` | `#FFFFFF` | ~16:1 | ✅ |
| Hero number (coral on white) | `#F2693F` | `#FFFFFF` | ~3.1:1 | ⚠️ large text only — fails for normal text |
| Alert text "0 הוצאות משתנות" (coral) | `#F2693F` | `#FFFFFF` | ~3.1:1 | ⚠️ small text → likely **fails** WCAG AA (needs ≥4.5:1) |
| Gold value "5,273.4 ₪" | `#FFCF0A` | `#FFFFFF` | ~1.4:1 | ❌ very poor — gold on white is hard to read |
| Secondary/label gray text | `#8A8F98` | `#FFFFFF` | ~3:1 | ⚠️ borderline for small captions |
| Banner text (dark on periwinkle) | `#1A1A1A` | `#DDE9F7` | ~13:1 | ✅ |
| White badge text on green | `#FFFFFF` | `#00C06D` | ~2.3:1 | ⚠️ small rotated text → likely fails |

## Visual Hierarchy
Strong and mostly **size/weight-driven** (bold titles vs light hero number vs small gray labels), which holds up without color. **However, the negative/over-budget state is communicated largely by coral color + a minus sign**; a colorblind user relies on the "-" sign and the "0 remaining" text rather than color alone — partially redundant, acceptable.

## Interactive Target Sizes
- Top-bar icons, chevrons, pill button and kebab menus all appear to sit near or above a ~40–44px touch target *(est.)* — reasonable for mobile.
- The month dropdown caret and the banner chevron are small; tap area may be tight *(est.)*.

## Focus Indicators
*Not visible* — no keyboard focus states observable in a touch screenshot.

## Text Sizing
- Body/title sizing looks comfortable. The risk areas are the **small gray captions** ("יצא", "מומלץ להוציא עד", date range) and the **rotated text inside the green badge**, which are small and/or low-contrast.

## Observations
- **Lowest-contrast risk: gold text/values on white** (`#FFCF0A` on `#FFFFFF`) — readable as a bar fill but weak as text.
- The choice of **coral instead of true red** for negatives is friendlier but pushes the alert color *down* the contrast scale; pairing it with the sign/number (as done) is the right mitigation.
- RTL layout appears correctly mirrored, which is itself an accessibility/localization positive for Hebrew users.
