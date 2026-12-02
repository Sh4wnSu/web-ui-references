# Page transitions

Keep the shell mounted. Change only the main content when navigation changes.

|Event|Recommended transition|
|---|---|
|Initial load|Grouped Stagger once, with stable layout|
|Successful sign-in|Subtle Zoom or Fade Up|
|Sidebar route change|Fade Up (180–260ms) or Crossfade (180–240ms)|
|Top-level tabs|Short Crossfade, or no motion for instant switches|
|List to detail|Shared element Zoom if there is a clear visual origin|
|Back navigation|Reverse the spatial relationship if a shared origin still exists|
|Data refresh, filter, sort, pagination|Local update; never replay the whole page|

Use document.startViewTransition for same-document crossfade when supported; otherwise use a short new-content fade. A named main-content snapshot keeps the shell visually stable. Cancel/skip any active transition when a new route wins. Keep focus meaningful and update the current navigation state. For actual SPAs integrate with the router's committed route identity, not every render. The lab uses local navigation state, not a full router or browser history.