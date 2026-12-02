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

<!-- impeccable:design-map -->
Name: Iris
Colors: primary: iris-peach #f2c9a0; neutral: aluminium-highlight #f6f7f8; primary: iris-peach-deep #e0ad7c; neutral: aluminium #eaebed; neutral: aluminium-recess #dfe1e4 (+11 more in the sidecar)
Fonts: Manrope (display, headline, title); -apple-system (lede, body, label)
Spacing: xs 8px, sm 12px, md 16px, lg 26px, xl 36px, section 88px
Radius: keycap 8px, input 10px, control 12px, field 16px, panel 22px, module 26px, stage 28px, pill 999px
North Star: "The Aluminium Studio"
Rules:
- The Glass-Only Glow Rule. Peach lives inside black glass.
- The No-Hue Ground Rule. The page itself has no colour.
- The Tight Display Rule. Manrope headings are always 750–800 weight with negative tracking (-0.02em to -0.04em).
- The Native Reading Rule. Paragraphs, labels, buttons and form text use the system sans.
- The Machined Edge Rule. Every raised aluminium part carries both Edge and Lift.
- The Press-Down Rule. Hover lifts by 1px and deepens the shadow; active presses down 1px and scales to .99 in 120ms.
Elevation:
- Edge: inset 0 1px 0 rgba(255,255,255,.85)
- Lift: 0 1px 1px rgba(13,13,15,.06), 0 10px 24px -12px rgba(13,13,15,.28)
- Lift Deep: 0 2px 4px rgba(13,13,15,.08), 0 30px 60px -28px rgba(13,13,15,.45)
- Keycap Skirt: inset 0 1px 0 rgba(255,255,255,.85), 0 2px 0 #b4b8be, 0 3px 6px -2px rgba(13,13,15,.2)
- Recess: inset 0 1px 2px rgba(13,13,15,.08)
- Glass Edge: inset 0 1px 0 rgba(255,255,255,.1)
- Puck: inset 0 2px 1px rgba(255,255,255,.2), inset 0 0 0 1px rgba(255,255,255,.05), inset 0 -14px 30px rgba(0,0,0,.7), 0 2px 3px rgba(13,13,15,.25), 0 40px 70px -30px rgba(13,13,15,.65)
Don't:
- Don't put peach on an aluminium surface as a fill, border, tint or text colour.
- Don't introduce a second accent hue, a purple or blue gradient hero, or coloured section backgrounds.
- Don't wrap real screenshots in laptop mockups; the glass frame is the device.
- Don't use large hard offset shadows or flat borderless cards; outside the keycap skirt, depth is soft and machined.
- Don't set uppercase, widely tracked labels or eyebrow lines above headings.
- Don't lay out features as a row of three identical cards; use the bench of varied machined modules.
- Don't set Manrope at light weights or loose tracking.
Full: .impeccable/design-full.md (read a section when you need its detail)
