---
name: Iris
description: A machined aluminium studio where Iris, a space-black glass puck with peach eyes, sits on the bench.
colors:
  aluminium-highlight: "#f6f7f8"
  aluminium: "#eaebed"
  aluminium-recess: "#dfe1e4"
  aluminium-edge: "#cdd0d4"
  aluminium-shadow: "#b4b8be"
  ink: "#0d0d0f"
  ink-soft: "#34373c"
  ink-muted: "#565a61"
  glass: "#0b0b0c"
  glass-raised: "#151619"
  glass-lit: "#22242a"
  glass-line: "#2c2f36"
  on-glass: "#e8e9eb"
  on-glass-muted: "#a9acb3"
  iris-peach: "#f2c9a0"
  iris-peach-deep: "#e0ad7c"
typography:
  display:
    fontFamily: "Manrope, 'Helvetica Neue', sans-serif"
    fontSize: "clamp(46px, 7.4vw, 96px)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope, 'Helvetica Neue', sans-serif"
    fontSize: "clamp(34px, 4.6vw, 60px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Manrope, 'Helvetica Neue', sans-serif"
    fontSize: "22px"
    fontWeight: 750
    lineHeight: 1.3
    letterSpacing: "-0.025em"
  lede:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  keycap: "8px"
  input: "10px"
  control: "12px"
  field: "16px"
  panel: "22px"
  module: "26px"
  stage: "28px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "26px"
  xl: "36px"
  section: "88px"
components:
  button-primary:
    backgroundColor: "{colors.glass}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.aluminium-highlight}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-small:
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "38px"
  tag:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.iris-peach}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  keycap:
    backgroundColor: "{colors.aluminium-highlight}"
    textColor: "{colors.ink}"
    rounded: "{rounded.keycap}"
    padding: "0 9px"
    height: "34px"
  segmented-control:
    backgroundColor: "{colors.aluminium-recess}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    padding: "4px"
  segmented-control-active:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  panel:
    backgroundColor: "{colors.aluminium-highlight}"
    rounded: "{rounded.panel}"
    padding: "32px"
  module:
    backgroundColor: "{colors.aluminium-highlight}"
    textColor: "{colors.ink}"
    rounded: "{rounded.module}"
    padding: "26px"
  module-dark:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.on-glass}"
    rounded: "{rounded.module}"
    padding: "26px"
  input-desk:
    backgroundColor: "#0d0e10"
    textColor: "#ffffff"
    rounded: "{rounded.input}"
    padding: "12px"
  quiet-button:
    backgroundColor: "{colors.glass-raised}"
    textColor: "{colors.on-glass}"
    rounded: "{rounded.input}"
    padding: "0 12px"
    height: "34px"
  nav:
    backgroundColor: "{colors.aluminium}"
    textColor: "{colors.ink-soft}"
    height: "64px"
---

# Design System: Iris

## Overview

**Creative North Star: "The Aluminium Studio"**

Iris is shown as a physical object that lives on a Mac, not a chatbot in a browser tab. Every page is a machined bench of pale anodised aluminium under soft daylight, with a faint brushed grain multiplied over the whole ground. On that bench sits one object made of a different material: space-black glass, the Iris puck, with two peach eyes. Everything that belongs to Iris itself (the puck, the notch, the dark modules, screenshots, the footer, the release desk) is cut from that glass. Everything that belongs to the page is aluminium.

The system is restrained in colour and generous in material. There is almost no hue: a cool grey aluminium ramp, a near-black ink, a black glass ramp, and a single warm accent that only ever appears as light inside the glass. Depth comes from machining, not from colour: a bright 1px top edge, a soft drop shadow beneath, recessed wells, raised keycaps, a dial with a conic brushed face, and a notch cut out of the nav bar.

Type is confident and tight. Manrope at 800 with negative tracking carries every heading; the system sans carries everything you read. Motion is one exponential ease-out applied to things that are already visible: the puck hovers, blinks, tracks the pointer, smiles, squashes and sleeps; the screenshot drum turns on scroll and drag; keycaps press down.

**Key Characteristics:**
- Two materials only: brushed aluminium for the page, space-black glass for Iris.
- One accent, Iris peach, that glows and never fills aluminium.
- Machined edges: a 1px white top edge plus a soft, low, diffuse shadow on every raised aluminium part.
- Pills for actions, generously rounded rectangles for containers, a notch for identity.
- Manrope 800 with tight tracking for display; system sans for reading.
- Motion from an already-visible state on `cubic-bezier(.16,1,.3,1)`; reduced motion freezes everything.

## Colors

A near-achromatic studio: cool aluminium greys and black glass, lit by a single warm peach.

### Primary
- **Iris Peach** (`iris-peach`): the colour of Iris's eyes. It appears only on or inside black glass: the eyes of the puck, the nav notch and the Iris face mark, the dial readout, the voice waveform, the selected voice chip, tags, footer link hover, focus rings on dark surfaces, and the primary button on the release desk. It glows (rgba(242,201,160,.55) halo) rather than sitting flat.
- **Deep Peach** (`iris-peach-deep`): the border of a peach-filled button on the release desk. Never used alone.

### Neutral (aluminium)
- **Aluminium Highlight** (`aluminium-highlight`): the top of every raised aluminium gradient (panels, modules, buttons) and the mobile menu sheet.
- **Aluminium** (`aluminium`): the page ground, under a radial highlight at top centre and the brushed grain at 22% multiply.
- **Aluminium Recess** (`aluminium-recess`): sunk wells such as segmented-control tracks and install-route rails.
- **Aluminium Edge** (`aluminium-edge`): every 1px hairline and border on aluminium; list and table dividers.
- **Aluminium Shadow** (`aluminium-shadow`): keycap skirts, inactive dial ticks, scrollbar thumbs, link underlines at rest.

### Neutral (ink)
- **Ink** (`ink`): headings, strong text, active controls, the light-surface focus ring, the dial pointer.
- **Soft Ink** (`ink-soft`): paragraph text and nav links.
- **Muted Ink** (`ink-muted`): metadata, step numbers, captions, notes, inactive segments.

### Neutral (glass)
- **Glass** (`glass`): the puck body, dark modules, footer, release desk ground, primary button base, tags.
- **Raised Glass** (`glass-raised`): quiet buttons, unselected chips and panels on the release desk.
- **Lit Glass** (`glass-lit`): the top of radial glass gradients (stages, install card, screenshot frames) and hover on glass controls.
- **Glass Line** (`glass-line`): hairlines and borders on glass.
- **On Glass** (`on-glass`) and **On Glass Muted** (`on-glass-muted`): primary and secondary text on glass. Headings on glass are pure white.

### Named Rules
**The Glass-Only Glow Rule.** Peach lives inside black glass. It never fills, tints or borders an aluminium surface, and it is never used for text on aluminium.

**The No-Hue Ground Rule.** The page itself has no colour. Aluminium greys and ink carry all structure; if a surface needs emphasis, it changes material (to glass), not hue.

## Typography

**Display Font:** Manrope, self-hosted variable 200–800 (with Helvetica Neue, sans-serif)
**Body Font:** System sans: -apple-system, SF Pro Text, Segoe UI, system-ui
**Label/Mono Font:** ui-monospace, SF Mono, Menlo for inline code only; keycaps use the system sans.

**Character:** A heavy, tightly tracked geometric grotesk for the object's voice, against the Mac's own text face for reading, so the page sounds like Iris and reads like macOS.

### Hierarchy
- **Display** (800, clamp(46px, 7.4vw, 96px), 0.98, -0.04em): the one h1 per page, balanced, about 12ch wide on the home hero. Release pages cap at clamp(46px, 6vw, 80px).
- **Headline** (800, clamp(34px, 4.6vw, 60px), 1.02, -0.04em): section heads. Sub-pages step down to fixed 28–46px at the same weight and tracking.
- **Title** (750, 22px, 1.3, -0.025em): module, caption and card titles. The base h3 is 19px at -0.02em; step lists use 18px.
- **Lede** (400, 18–21px, 1.5): one line or short paragraph under a heading, 40–60ch.
- **Body** (400, 16px, 1.6): paragraph text in Soft Ink, `text-wrap: pretty`, 65–72ch max.
- **Label** (600, 13–15px): buttons (15px, -0.01em), chips, scene tabs and small buttons (13px). Sentence case, never uppercase, no wide tracking.

Numbers that change (versions, sizes, dates, step counts) use tabular numerals.

### Named Rules
**The Tight Display Rule.** Manrope headings are always 750–800 weight with negative tracking (-0.02em to -0.04em). Never set Manrope light or at default tracking.

**The Native Reading Rule.** Paragraphs, labels, buttons and form text use the system sans. Manrope appears outside headings only for the brand mark, step numbers, readouts and short strong labels.

## Layout

Content sits in a centred 1200px column (1280px for the nav) with 36px side padding, dropping to 20px under 640px. Standard sections use 88px vertical padding (56px on phones). The home page is a centred vertical story: hero and puck, then a pinned screenshot drum, then a bench of modules, then setup. Home sections are separated by large top margins (120–140px, 88–96px on phones) rather than rules.

The bench of modules is a 6-column grid with 16px gaps, arranged as 4+2, 3+3, 4+2 spans; it becomes 2 columns under 980px and 1 column under 680px. Two-column splits (download hero, iPhone intro, setup) use uneven fractions near 0.9fr / 1.1fr with 56–64px gaps and stack under 980px. Step and feature lists run in 3 columns divided by 1px aluminium-edge rules and stack under 860px.

Breakpoints: 980px (grids stack), 860px (nav collapses into a sheet, 3-column lists stack), 680px (modules single-column, drum arrows hidden), 640px (tight gutters), 490px (release desk compaction). The nav is sticky at 64px and anchors use 88px scroll padding.

## Elevation & Depth

Depth is machined. Raised aluminium parts get a vertical highlight-to-base gradient, a 1px white inner top edge and a soft, low, diffuse drop shadow; recessed parts get a darker fill with a small inner shadow. Glass parts get a radial gradient lit from the top centre, a faint white inner top edge and a deeper, longer shadow. The only hard-edged shadow is the 1–2px solid skirt under keycaps and step icons, which reads as the side of a physical key; every other drop shadow is soft.

### Shadow Vocabulary
- **Edge** (`box-shadow: inset 0 1px 0 rgba(255,255,255,.85)`): the machined top edge on every raised aluminium part. Always paired with Lift.
- **Lift** (`box-shadow: 0 1px 1px rgba(13,13,15,.06), 0 10px 24px -12px rgba(13,13,15,.28)`): resting elevation for buttons, panels, modules, drum arrows.
- **Lift Deep** (`box-shadow: 0 2px 4px rgba(13,13,15,.08), 0 30px 60px -28px rgba(13,13,15,.45)`): hover on aluminium buttons, and the resting shadow of glass stages, dark modules and the mobile nav sheet.
- **Keycap Skirt** (`box-shadow: inset 0 1px 0 rgba(255,255,255,.85), 0 2px 0 #b4b8be, 0 3px 6px -2px rgba(13,13,15,.2)`): keycaps and step icons; collapses to an inset shadow when pressed.
- **Recess** (`box-shadow: inset 0 1px 2px rgba(13,13,15,.08)`): segmented-control tracks and the drafting field.
- **Glass Edge** (`box-shadow: inset 0 1px 0 rgba(255,255,255,.1)`): the top edge on glass stages and modules.
- **Puck** (`box-shadow: inset 0 2px 1px rgba(255,255,255,.2), inset 0 0 0 1px rgba(255,255,255,.05), inset 0 -14px 30px rgba(0,0,0,.7), 0 2px 3px rgba(13,13,15,.25), 0 40px 70px -30px rgba(13,13,15,.65)`): the hero puck only, with a separate elliptical contact shadow beneath it.

### Named Rules
**The Machined Edge Rule.** Every raised aluminium part carries both Edge and Lift. A surface with one and not the other reads as a sticker, not a part.

**The Press-Down Rule.** Hover lifts by 1px and deepens the shadow; active presses down 1px and scales to .99 in 120ms. Depth responds to the hand.

## Shapes

Actions are pills (999px). Containers are generously rounded rectangles that read as milled aluminium: panels 22px, modules 26px, glass stages and the install card 24–28px, the phone story frame 44px. Inner wells and fields are 16px, small controls and notices 12px, inputs 10px, keycaps 8px. Iris's own body is a rounded block with a 1.18 aspect ratio and a radius of about 31% of its width, used at every size from the 18px face mark to the hero puck.

The notch is the signature silhouette: a black glass tab hanging from the top edge with 15–16px bottom radii and concave fillets on both shoulders. It appears in the nav bar, atop the download stage, and as the expanding notch module.

Borders are 1px hairlines: aluminium-edge on aluminium, glass-line on glass. Dashed borders appear only on the release desk dropzone.

## Components

### Buttons
Tactile, pill-shaped, and always physically lit.
- **Shape:** full pill (999px), 48px tall, 24px side padding; small variant 38px tall, 16px padding, 13px label.
- **Primary (dark):** a black glass pill, gradient from #26272b to Glass at 55%, black border, white 15px/600 label, faint white inner edge and a long dark drop shadow. This is the download action.
- **Secondary (aluminium):** gradient from #fbfbfc to #e6e8eb, aluminium-edge border, ink label, Edge + Lift.
- **Hover / Active:** translate up 1px with Lift Deep over 500ms on the house ease; active translates down 1px and scales .99 in 120ms. Dark hover lightens the gradient.
- **Quiet (release desk):** 34px tall, 10px radius, Raised Glass fill, glass-line border, 13px label; hover moves to Lit Glass.
- **On the release desk:** the primary inverts to a peach pill (gradient #f6d8b8 to Iris Peach, Deep Peach border, ink label), because the whole desk is glass.
- **Text link:** 15px/600 ink with a 1px aluminium-shadow underline at 5px offset that darkens to ink on hover; an arrow icon follows.

### Chips
- **Tag:** Glass pill, peach 12px/650 label, 4px 10px padding. On the release desk it inverts to peach fill with ink text.
- **Voice chips:** pills on glass, Raised Glass fill with glass-line border; the checked chip fills peach with ink text.

### Segmented Control
A recessed aluminium track (Aluminium Recess, aluminium-edge border, Recess shadow, 4px padding) holding pill segments in Muted Ink 13–14px/600. The active segment rises: a white-to-#eef0f2 pill with Edge and a 1–3px shadow, in Ink. Used for the screenshot scene picker and the release platform switch; the iPhone install routes use the same pattern at 20px/16px radii.

### Cards / Containers
- **Panel:** aluminium highlight-to-base gradient, 22px radius, aluminium-edge border, Edge + Lift, 32px padding (24px on phones).
- **Module:** the bench unit. 26px radius, 26px padding (20px on phones), 20px internal gap, gradient from Aluminium Highlight to #e6e8ea, Edge + Lift.
- **Dark module / glass stage:** radial gradient from Lit Glass at top centre to Glass, black border, Glass Edge + Lift Deep, white headings and On Glass Muted text, peach focus ring.
- **Screenshot frame:** real app screenshots inset 1.4% in a glass frame at 22px radius (18px when flat), never a laptop mockup.

### Keycaps
Physical keys: 34px square minimum, 8px radius, gradient #fdfdfd to #e4e6e9, aluminium-edge border, Keycap Skirt. Pressing moves the cap down 2px and swaps the skirt for an inset shadow in 80ms. A small 22px variant sits inline in text. On glass, caps turn graphite (#3a3c42 to #26282d) with white labels.

### Inputs / Fields
- **Drafting field (aluminium):** #fbfbfc fill, 16px radius, aluminium-edge border, Recess shadow, 18px/1.5 text with a blinking 2px ink caret.
- **Desk input (glass):** #0d0e10 fill, 10px radius, #3a3d45 border, white 14px text, #8d9098 placeholder.
- **Focus:** 2px solid ink outline at 3px offset on aluminium; the outline turns peach inside any glass region.
- **Status:** errors and successes on the desk are 12px-radius tinted glass notes (#2a1714 and #15201a fills with matching borders).

### Navigation
A sticky 64px aluminium bar, frosted (blur 16px, saturate 1.4) over a highlight-to-aluminium gradient, with an aluminium-edge bottom hairline. The brand mark is the Iris face plus "Iris" in Manrope 800 22px with an 11px byline. A 156px black glass notch hangs from the top centre with two small blinking peach eyes. Links are 14px/550 Soft Ink, hovering to Ink; the download action is a small dark pill. Under 860px the notch shrinks to 104px and links fold into a full-width aluminium sheet with Lift Deep and 16px rows divided by Aluminium Recess hairlines.

### Footer
The dark end of the bench: a full-width Glass band with a 30px white brand mark, On Glass links that turn peach on hover, and a glass-line rule above the bottom row.

### The Iris Puck
Iris's body in space-black glass: a 1.18-ratio rounded block (31% radius) with a radial top light, a soft specular highlight, inner shadows and a separate elliptical contact shadow. Two peach pill eyes glow through a drop-shadow. The eyes track the pointer, blink every few seconds, become happy arches on hover, squash with the body on press, and close to slits with drifting "z" marks after 14s idle. The body hovers 10px on a 7s loop. Smaller instances (the Iris face mark at 18–96px, the draggable floating Iris) share the geometry and eye glow.

### Screenshot Drum
Real app screens arranged on a 3D cylinder that turns as the section is scrolled (sticky under the nav) or dragged, with arrow buttons, a segmented scene picker and a live caption below. On narrow or reduced-motion views it flattens into a horizontal scroll-snap row.

### Provider Dial
A brushed aluminium knob: conic gradient face, ink pointer, a turned centre cap, a ring of ticks that turn Ink when active, and a glass readout window above with the provider name in glowing peach Manrope.

## Do's and Don'ts

### Do:
- **Do** build every new surface from the two materials: aluminium (`aluminium` ground, `aluminium-highlight` raised) for the page, glass (`glass` to `glass-lit`) for anything that is Iris or shows Iris.
- **Do** pair Edge with Lift on every raised aluminium part, and use Lift Deep for hover and for glass stages.
- **Do** keep peach inside glass, and switch focus rings to peach whenever the region is glass.
- **Do** use pills (999px) for actions and 22–28px radii for containers.
- **Do** set headings in Manrope 750–800 with -0.02em to -0.04em tracking and body in the system sans at 16px/1.6.
- **Do** animate on `cubic-bezier(.16,1,.3,1)` from an already-visible state, and freeze loops, the puck and the drum under `prefers-reduced-motion`.
- **Do** show real Iris screenshots in glass frames, and label illustrative demos as illustrations.
- **Do** use tabular numerals for versions, sizes, dates and step numbers.

### Don't:
- **Don't** put peach on an aluminium surface as a fill, border, tint or text colour.
- **Don't** introduce a second accent hue, a purple or blue gradient hero, or coloured section backgrounds.
- **Don't** wrap real screenshots in laptop mockups; the glass frame is the device. (The illustrative iPhone story frame is a glass object, not a screenshot holder.)
- **Don't** use large hard offset shadows or flat borderless cards; outside the keycap skirt, depth is soft and machined.
- **Don't** set uppercase, widely tracked labels or eyebrow lines above headings.
- **Don't** lay out features as a row of three identical cards; use the bench of varied machined modules.
- **Don't** set Manrope at light weights or loose tracking.
