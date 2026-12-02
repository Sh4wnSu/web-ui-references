# Apple-inspired Page Motion

Design the entrance of the main content, not the entire application shell. Keep navigation, toolbar, account footer and scroll context stable. Motion should clarify hierarchy and spatial relationships.

- [Eight entrance effects](entrance-effects.md)
- [Route and tab transitions](page-transitions.md)
- [Stagger choreography](stagger-choreography.md)
- [Shared element transitions](shared-element.md)
- [Performance and accessibility](performance.md)
- [Existing physical spring presets](../navigation/motion/README.md)
- [CSS tokens](../../design-tokens/page-motion.css) · [JSON tokens](../../design-tokens/page-motion.json)
- [Interactive gallery](../../examples/page-motion/index.html)

Default for a professional workspace: subtle Fade Up; use grouped Stagger for first entrance, critically damped or high-damping Spring for a deliberate entrance, Crossfade for lightweight route changes. Do not replay entrance motion when data changes, a component rerenders, or the viewport resizes. All examples are original Web approximations, not Apple's proprietary animation engine. No external links or runtime dependencies.