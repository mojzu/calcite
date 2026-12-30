# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A public audience. Calcite is shared openly at calcite.mojzu.net and is meant
for anyone who finds it: its creator, who uses it daily, colleagues and
friends, and people meeting Numbat for the first time. Newcomers are a primary
audience, not an edge case, so the interface must explain itself without a
tutorial while never talking down to someone who already writes Numbat fluently.

It is used on desktop and mobile about equally. At a desk: focused calculation
sessions, defining variables and building on earlier results. On a phone:
quick lookups and unit or currency conversions on the go.

## Product Purpose

Calcite is a calculator front end for [Numbat](https://numbat.dev/), a
statically typed language for arithmetic with physical units, currencies and
dimensions. It makes Numbat usable as an everyday calculator: type an
expression, see the result with its units, and refer back to it later.

Success is a newcomer converting `1 km/h to m/s` on their first visit without
reading documentation, and a regular user keeping Calcite open as their default
calculator.

## Positioning

A full Numbat session in the browser, with the language's type checking of
units and dimensions, wrapped in a calculator a non-programmer can pick up. It
browses the units, dimensions, currencies and functions the language knows,
keeps named sessions and works offline.

## Operating Context

- Named sessions shown as tabs, each with its own history and variables.
- A history of inputs and results, input recall with the arrow keys, and
  tap-to-insert shortcuts for keywords, symbols, functions and hexadecimal digits.
- Panels that browse Numbat's units, dimensions, currencies and functions,
  plus the variables defined in the session.
- Scripts: `.nbt` files uploaded into a session, and a session's own `let` and
  `fn` definitions exported as a script.
- An About panel with the version, an update check for the PWA and a reset of
  all app data.

## Capabilities and Constraints

- **No backend.** Calcite is a static PWA published to GitHub Pages. It works
  offline, and all state lives in the browser's `localStorage`.
- **Numbat as it is.** Calcite runs the Numbat WASM build and never forks or
  extends the language; what can be calculated is what Numbat supports.
- **ECB daily rates.** Currency conversion uses the European Central Bank's
  daily reference rates. The rates of the build are bundled with the app. When
  online, the app asks the ECB data API for newer ones and stores them.
  Uploading custom rates is planned but not built.
- **Keyboard-first on desktop.** Everything can be done without a mouse:
  keyboard submit, arrow-key history and focusable controls.
- Terminology follows Numbat: expression, unit, dimension, variable, function,
  script. Calcite adds "session" for a named tab.

## Brand Commitments

- Name: **Calcite**, after the crystalline mineral found in limestone.
- Icon: `public/icon.svg`, an isometric crystal whose three faces set the
  reference colours.
- Personality: precise, handmade, mineral. It should feel like a quality
  scientific field instrument or a well-made notebook: serious and functional,
  but warm and considered.
- Voice: warm utility. Plain, exact and unhurried; never cute, never salesy.
- Anti-references: generic SaaS products, blue accent palettes, purple
  gradients, glowing neon on dark and layouts made of cards everywhere.

## Evidence on Hand

- The live app at `https://calcite.mojzu.net` and its source in this repository.
- Example scripts in `tests/examples/`.
- There are no testimonials, usage figures or press, and none may be invented.

## Product Principles

1. **Teach by being used.** Every panel, shortcut and error helps a newcomer
   learn Numbat while they calculate.
2. **The result is the point.** Expressions and their results outrank every
   piece of chrome.
3. **Full fidelity everywhere.** Mobile gets the layout for how a phone is
   used, not a shrunken desktop.
4. **Built to last.** Offline, dependency-light and free of accounts;
   something a person can rely on for years.
5. **Faithful to Numbat.** Calcite presents the language honestly and never
   hides its rules behind a friendlier imitation.

## Accessibility & Inclusion

Both light and dark themes are first-class and follow `prefers-color-scheme`.
Full keyboard operation on desktop is required; results are announced through
a polite live region.
