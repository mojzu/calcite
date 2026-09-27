---
name: Calcite
description: A Numbat calculator on warm limestone, with an amber accent.
colors:
  limestone: "oklch(97% 0.015 80)"
  limestone-well: "oklch(93.5% 0.018 78)"
  graphite-ink: "oklch(19% 0.015 70)"
  result-ink: "oklch(16% 0.015 70)"
  weathered-slate: "oklch(46% 0.015 72)"
  query-slate: "oklch(52% 0.014 74)"
  dust: "oklch(52% 0.012 74)"
  chalk-line: "oklch(87% 0.018 78)"
  chalk-line-subtle: "oklch(92.5% 0.013 79)"
  input-edge: "oklch(82% 0.020 76)"
  sandstone-amber: "oklch(55% 0.11 68)"
  sandstone-amber-hover: "oklch(49% 0.11 68)"
  sandstone-amber-active: "oklch(43% 0.10 68)"
  amber-wash: "oklch(55% 0.11 68 / 0.10)"
  on-amber: "oklch(98% 0.008 80)"
  iron-oxide: "oklch(50% 0.19 25)"
  granite: "oklch(18% 0.015 68)"
  granite-well: "oklch(23% 0.016 68)"
  granite-ink: "oklch(89% 0.015 76)"
  lit-amber: "oklch(72% 0.12 72)"
typography:
  result:
    fontFamily: "Geist Mono, Consolas, Menlo, monospace"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
    fontFeature: "tnum"
  input:
    fontFamily: "Geist Mono, Consolas, Menlo, monospace"
    fontSize: "1rem"
    fontWeight: 400
  query:
    fontFamily: "Geist Mono, Consolas, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
  title:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    letterSpacing: "0.01em"
  body:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
  micro:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "0.6875rem"
rounded:
  sm: "4px"
  md: "8px"
spacing:
  sp-1: "4px"
  sp-2: "8px"
  sp-3: "12px"
  sp-4: "16px"
  sp-5: "20px"
  sp-6: "24px"
  sp-8: "32px"
components:
  button-calculate:
    backgroundColor: "{colors.sandstone-amber}"
    textColor: "{colors.on-amber}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  button-calculate-hover:
    backgroundColor: "{colors.sandstone-amber-hover}"
  shortcut-key:
    backgroundColor: "{colors.limestone-well}"
    textColor: "{colors.weathered-slate}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
  shortcut-key-keyword:
    backgroundColor: "{colors.limestone-well}"
    textColor: "{colors.sandstone-amber-hover}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
  expression-input:
    backgroundColor: "{colors.limestone-well}"
    textColor: "{colors.graphite-ink}"
    typography: "{typography.input}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  session-tab:
    backgroundColor: "{colors.limestone-well}"
    textColor: "{colors.weathered-slate}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px 4px 12px"
  session-tab-active:
    backgroundColor: "{colors.sandstone-amber}"
    textColor: "{colors.on-amber}"
  popup:
    backgroundColor: "{colors.limestone}"
    rounded: "{rounded.md}"
    width: "min(420px, calc(100vw - 2rem))"
---

# Design System: Calcite

## Overview

**Creative North Star: "The Limestone Notebook"**

Calcite is a calculation notebook laid on warm stone. The history reads like
pages written by hand: each query a quiet slate line led by an amber `>`, each
result set beneath it in heavier ink. Surfaces are limestone and linen in light
mode and deep warm granite in dark; the only colour with a voice is a
sandstone amber, used the way a notebook uses its one coloured ink.

The system is flat, hairline-bordered and dense in the manner of a
well-kept notebook rather than a dashboard: one column of work, a tools margin
to the right, and the controls gathered at the foot of the page where the pen
is. Both themes are first-class and follow `prefers-color-scheme`; neither is
derived as an afterthought.

It rejects the generic SaaS look: no blue accents, no purple gradients, no
neon glow on dark, no layouts built from cards.

**Key Characteristics:**

- Warm neutrals tinted towards hue 68–80 in every surface, text and border.
- One amber accent carrying units, keywords, focus, the active session and the
  calculate action.
- Monospace for everything the user types or Numbat returns; Geologica for chrome.
- Flat surfaces separated by 1px lines; the only shadow belongs to dialogs.
- Small, square-shouldered corners (4px), rising to 8px only on dialogs.

## Colors

A warm, low-chroma stone palette with a single sandstone amber.

### Primary

- **Sandstone Amber** (`sandstone-amber`; `lit-amber` in dark): units and
  keywords in results, the `>` query marker, the calculate button, the active
  session tab, focus outlines and hover borders. Deepens to
  `sandstone-amber-hover` and `sandstone-amber-active` on press.
- **Amber Wash** (`amber-wash`): the tint behind keyword shortcuts on hover and
  behind saved sessions' inactive tabs.

### Neutral

- **Limestone** (`limestone`) / **Granite** (`granite`): the page.
- **Limestone Well** (`limestone-well`) / **Granite Well** (`granite-well`): a
  slightly deeper recess for anything that takes input — the expression field,
  shortcuts, tabs and history buttons.
- **Graphite Ink** (`graphite-ink`) / **Granite Ink** (`granite-ink`): body text.
- **Result Ink** (`result-ink`): the heaviest ink, reserved for result values
  and the wordmark.
- **Weathered Slate** (`weathered-slate`) and **Query Slate** (`query-slate`):
  secondary text and past queries.
- **Dust** (`dust`): dim chrome such as the sidebar panel links.
- **Chalk Line** (`chalk-line`, `chalk-line-subtle`, `input-edge`): the
  hairlines that divide the page and edge the input.
- **Iron Oxide** (`iron-oxide`): errors only, with a faint wash behind the
  message.

### Named Rules

**The One Ink Rule.** Amber is the only chromatic colour outside errors. A
second accent hue is never introduced; new emphasis uses weight, ink depth or
the amber wash.

**The Warm Neutral Rule.** No neutral is pure grey. Every surface, text and
line colour carries chroma 0.010–0.020 towards hue 68–80.

## Typography

**Body Font:** Geologica (with system-ui)
**Mono Font:** Geist Mono (with Consolas, Menlo)

**Character:** Geologica is a soft geometric sans that keeps the chrome
friendly; Geist Mono is exact and even, and carries the work itself.

### Hierarchy

- **Result** (Geist Mono 600, 1rem, tabular figures): the result value, the
  most important text on screen. Units and keywords in it take the amber.
- **Input** (Geist Mono 400, 1rem): the expression field. 1rem also stops iOS
  Safari zooming on focus.
- **Query** (Geist Mono 400, 0.875rem): past expressions, in query slate,
  brightening to full ink on hover as a hint they can be reused.
- **Title** (Geologica 600, 1rem, 0.01em tracking): the wordmark and dialog titles.
- **Body** (Geologica 400, 0.875rem): dialog text and panel content.
- **Label** (Geologica 500, 0.75rem): tabs, sidebar links and chrome.
- **Micro** (Geologica, 0.6875rem): the smallest captions.

### Named Rules

**The Mono Is The Work Rule.** Anything the user types or Numbat returns is
set in Geist Mono; anything that frames it is set in Geologica.

**The Fixed Scale Rule.** App UI uses the fixed rem scale (0.6875, 0.75,
0.875, 1rem); no fluid type.

## Layout

A centred column of at most 1060px with a 16px gutter, split into the working
column and a 220px tools sidebar (collapsing to 28px) divided by a hairline.
The working column stacks, top to bottom: session tabs, the scrolling history,
the key-set bar (Numbers · Operators · Functions · Hex, with `clear` and `reset`
at its right), the keys of the chosen set and the input row, so the controls
sit where the thumb and the eye end up.

Spacing follows a 4pt scale (`sp-1`–`sp-8`). History entries are 16px apart,
with each result indented 20px under its query.

At 680px and below the sidebar becomes an overlay, the session tabs become a
native select, and a row of panel buttons (Variables, Units, Dimensions,
Currencies, Functions, Scripts) appears under the input. The keys of each set
fill a fixed two-row grid of 44px keys (five columns for numbers and functions,
seven for operators, three for hex), so switching sets never moves the input.
The input row, history arrows, new-session button and panel buttons are all
44px tall. Bottom padding clears the iOS home indicator.

Keys wrap rather than scroll; nothing in the working column scrolls sideways.

## Elevation & Depth

Flat by default. Depth is tonal: inputs sit in a slightly deeper well than the
page, and hairlines separate regions. The one shadow belongs to dialogs, which
rise over a 40% black scrim.

### Shadow Vocabulary

- **Dialog** (`box-shadow: 0 8px 32px oklch(0 0 0 / 0.20)`): popups only.

### Named Rules

**The Paper Stays Flat Rule.** Nothing on the page itself casts a shadow.
Elevation means a dialog.

## Shapes

Square-shouldered and small. Controls use a 4px radius; dialogs use 8px; the
only circles are small icon buttons. Borders are 1px throughout. The panel
icons are 24px line drawings with 2px round-capped strokes.

## Components

### Buttons

- **Shape:** gently squared (4px).
- **Calculate:** amber fill with near-white ink, 8px × 12px padding, the only
  filled button at rest. Deepens on hover and press over 150ms.
- **Shortcut keys:** mono labels in a well-coloured key with a hairline
  border; the border turns amber on hover and the key fills amber while pressed.
  Keyword and hex keys wear the deeper amber (`sandstone-amber-hover`) as text,
  which holds 4.5:1 on the well, on an amber-tinted border.
- **Key-set tabs:** Geologica labels in weathered slate; the chosen set turns
  to full ink with a 2px amber underline. The tabs are one tab stop (arrow keys
  switch set), each set's keys are one more (arrow keys move between keys), and
  the chosen set is remembered per browser. Numbers is the default; hex is
  never shown until asked for.
- **Text links** (sidebar panels, About): borderless Geologica labels in dust,
  turning amber on hover.
- **Focus:** every control shows a 2px amber outline, offset 2px.

### Session Tabs

Small well-coloured pills with a hairline border and an ellipsised 130px
label. The active tab fills amber; saved (named) sessions are amber-tinted
while inactive, so they are told apart from scratch sessions at a glance. A
close control appears on hover.

### Inputs

- **Expression field:** well-coloured, 1px `input-edge` border, 4px radius,
  mono 1rem. The border turns amber on focus; the placeholder switches to
  Geologica so it reads as a hint rather than as input.
- **History arrows:** a stacked pair of ↑ ↓ keys to the left of the field.

### History (signature component)

Each entry is a query line (`> ` in amber, then the expression in query slate)
and a result line indented beneath it in Geist Mono, with Numbat's formatter
output coloured by token: values in result ink at weight 600, units and
keywords in amber, operators in weathered slate. Errors are iron oxide on a
faint wash. The list is a polite live region.

### Dialogs

Centred, at most 420px wide, limestone with a hairline border, 8px radius and
the dialog shadow. They fade and scale up from 97% over 150ms. A header holds
the title, an optional `?` help button and a × close.

## Do's and Don'ts

### Do:

- **Do** keep every neutral warm (hue 68–80, chroma 0.010–0.020).
- **Do** use Sandstone Amber for the one thing that must be seen: the active
  state, the primary action or a unit in a result.
- **Do** set what the user types and what Numbat returns in Geist Mono.
- **Do** design light and dark together; each token has a value in both.
- **Do** keep transitions short (100–250ms) and honour `prefers-reduced-motion`.
- **Do** hold every piece of text, placeholders included, at 4.5:1 in both
  themes; `text-faint` is for disabled controls only.

### Don't:

- **Don't** use blue accents, purple gradients or neon glows on dark.
- **Don't** wrap content in cards or add shadows to anything but a dialog.
- **Don't** introduce a second accent hue or pure greys.
- **Don't** use a radius larger than 8px.
