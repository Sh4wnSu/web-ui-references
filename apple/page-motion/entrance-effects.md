# Entrance effects

|Preset|Duration (ms)|Initial motion|Use|
|---|---:|---|---|
|Fade|220|Opacity only|Dense content, frequent navigation|
|Fade Up|300|Y +8px|Default professional route entrance|
|Blur Fade|320|Y +5px; blur 3px|Occasional first entrance; avoid dense text|
|Soft Zoom|340|Scale .98|Login-to-workspace or a surface entrance|
|Stagger|320/group|Y +8px; gap 40ms|First dashboard entrance|
|Spring|Physical settling|Y +14px; scale .985|Deliberate content entrance|
|Layered|330/group|Y +10px; blur 1px; gap 40ms|Surface and content at distinct rhythms|
|Cascade|300/group|Y +9px; gap 35ms|Small grid of cards|

Default easing: cubic-bezier(.22,1,.36,1). Values are independent Web suggestions. Use opacity and transform first; blur is optional and expensive. Do not combine multiple strong effects. Prefer a single, coherent animation of each semantic region.

For Spring, reuse the repository's Professional preset k=380, c=38, m=1. Integrate m*x''+c*x'+k*(x-1)=0 starting at x=0, v=0. Sample the actual response into Web Animations API keyframes, preserve natural overshoot, settle when displacement and velocity are sufficiently small. The lab caps sampling at 1800ms and ends with an explicit final frame if necessary; it reports this cap. Slow playback changes time scale, not the physical parameters. This is a sampled spring entrance, not a live retargetable spring simulation; cancellation removes its effect immediately.