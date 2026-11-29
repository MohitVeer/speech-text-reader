# Speech Text Reader

An AAC-style (augmentative and alternative communication) board: a grid of picture-and-phrase tiles that speak their text aloud when activated, plus a slide-down panel for picking a voice and typing custom text to read out.

## Overview

Twelve tiles cover common needs ("I'm Thirsty", "I'm Hurt", "I Want To Go Home", and so on), each paired with an image. Clicking — or now, tabbing to and pressing Enter/Space on — a tile speaks its phrase using the SpeechSynthesis API. A separate panel, toggled open with a button, lets you choose from the voices installed on the system and speak arbitrary typed text instead.

## Why I Built It

The point of this one was working with the SpeechSynthesis half of the Web Speech API (as opposed to the recognition half), plus building a genuinely accessible interaction — the tool's whole premise is helping someone communicate without speaking, so it needed to be operable without a mouse, not just visually laid out to look like it was.

## Features

- 12 clickable phrase tiles arranged in a responsive CSS grid (4 columns down to 1, depending on viewport width)
- Text-to-speech playback of each tile's phrase via `SpeechSynthesisUtterance`
- A collapsible panel with a voice picker populated from the browser's available voices, and a textarea for reading arbitrary text
- Keyboard support: every tile and the panel's close control can be focused and activated with Enter or Space, not just clicked
- A visible fallback message when the browser doesn't support speech synthesis, instead of the page failing to load correctly

## JavaScript Concepts

- Feature detection (`'speechSynthesis' in window`) guarding every speech-dependent code path, including the ones that ran unconditionally at the top level before this fix
- The `SpeechSynthesisUtterance` object and `speechSynthesis.speak()` / `getVoices()`
- The asynchronous `voiceschanged` event, since the voice list isn't always populated the first time `getVoices()` is called
- Reusing one handler function for both `click` and `keydown` so mouse and keyboard trigger identical behavior instead of duplicated logic
- Dynamic `<option>` population, and clearing a `<select>`'s existing options before repopulating it to avoid duplicate entries

## How It Works

The tile data (image path + phrase) lives in a small array and is rendered into `<div class="box">` elements at startup, each wired for both `click` and `keydown`. Speech setup only runs if `speechSynthesis` exists on `window`; otherwise a message is inserted after the heading and the rest of the speech wiring is skipped, leaving the grid itself still visible. `getVoices()` rebuilds the voice `<select>` from scratch each time it runs — since it can fire both immediately and again on `voiceschanged` as the browser finishes loading its voice list — clearing the select first, so voices don't get listed twice.

## How to Run

Open `index.html` in any modern browser. No build step or server is required, though serving it over `http://` or `file://` both work since it's static.

## Technologies

HTML5, CSS3 (Grid layout), vanilla JavaScript, Web Speech API (`SpeechSynthesis`).

## What I Learned

Accessibility for an assistive tool isn't optional polish — a `<div>` with a click handler looks like a button but isn't one to a screen reader or keyboard user, so it needs an explicit `role`, `tabindex`, and a matching keyboard handler to actually behave like one. I also ran into the voice list being populated asynchronously and inconsistently across browsers, which is why the code has to handle both an eager call and the `voiceschanged` event, and why it has to guard against calling either before wiping out prior options.

## Future Improvements

- Tab order through the tile grid follows normal document flow rather than arrow-key grid navigation, which would be more natural for a 4-column layout.
- The voice list is just alphabetical/browser-order with no search or filtering, which gets unwieldy on systems with many installed voices.
