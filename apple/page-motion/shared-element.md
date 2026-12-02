# Shared element transition

A list card and its detail hero can share a visual identity. On selection, retain the same view-transition-name on exactly one element in each DOM state. Use the native same-document View Transition API to interpolate bounds and crossfade snapshots. Keep unrelated navigation stable and avoid morphing dense text if it becomes illegible. Reverse when returning to the card.

The lab demonstrates model card → detail hero and the reverse with a named model-hero. Native support is feature-detected; unsupported browsers and failed transitions fall back to Fade Up. The shared identity is scoped to the current transition and removed afterward. This is native browser snapshot interpolation, not Apple's proprietary Zoom Transition and not a full FLIP fallback.

Respect reduced motion, skip active transitions on rapid navigation, and avoid assigning duplicate names. Do not defer essential state updates until an animation finishes.