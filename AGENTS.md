## ZenoRead architecture

- Keep the microsite in the index route with hash navigation, because the product explicitly requires one scrolling page.
- Initialize browser preferences in effects and use an isolated i18next instance, so SSR remains deterministic and preferences persist.
- Use original SVG geometry in dedicated logo components (LogoSource, ZenoLogoBase, BrandLogo) for the hourglass animation, preserving the brand assets as inline SVG.
- Keep the fixed-speed reading demo in a dedicated component with explicit terminal state and restart behavior.
- Express theme colors as semantic OKLCH tokens in the global stylesheet, so both themes share one design system.
- Use native CSS scroll-snap for section navigation, not scripted scrolling: sections align to `scroll-padding-top` (one header offset) via `scroll-snap-align: start`, with `scroll-snap-stop: always` so one gesture cannot skip a section. Use proximity at every size because mandatory snap demands half a section of scroll and misresolves sections taller than the snapport.
- Size sections with `min-height: 100dvh` minus the appropriate offset (header for the hero at scrollY 0, `scroll-padding-top` for snapped sections), and shrink section padding under `max-height: 750px` so short viewports keep content near the header.
- Reserve the footer height in the download section so its snap coincides with the page bottom, and hide the hero scroll cue below 610px viewport height.
- Animate the hourglass with filter-free staged Web Animations keyframes and clipped opaque sand overlays; map sand fill and clipping direction through rotation parity (`turns % 2`) so diamonds remain crisp and repeated returns leave sand visually above.
- Gate automatic RSVP playback on uninterrupted full-player visibility with a cancellable delay; explicit controls bypass the wait so visitors retain control.

## User preference

Use PNPM instead of NPM.
