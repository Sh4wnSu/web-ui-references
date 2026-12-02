# Performance and accessibility

- Animate opacity and transform by default. Limit filter blur to small, occasional effects; avoid large animated backdrop filters.
- Keep layout and scroll containers stable; do not animate width/height or every table row for routine entrance.
- Reserve content dimensions and show loading skeletons only when real data is pending.
- Cancel owned Web Animations API animations before replay or navigation; remove finished fill effects.
- Apply prefers-reduced-motion in CSS and JS, including changes during playback. Show final content immediately if motion is reduced or unavailable.
- Do not delay clicks, focus, navigation, or screen-reader announcements for animation. Use aria-current and meaningful heading focus on route changes.
- Prefer CSS custom properties and original native code; no runtime dependency or external asset URL.
- Test rapid navigation, resize, slow devices, keyboard, touch, reduced motion, unsupported View Transition API, and dropped frames before production. The included lab is a reference, not a production performance certification.