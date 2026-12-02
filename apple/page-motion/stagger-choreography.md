# Stagger choreography

Organize motion by semantic groups, not every child element.

|Region|Delay|Duration|
|---|---:|---:|
|Shell/sidebar/account|0|None|
|Page title|0ms|240ms|
|KPI group|40ms|300ms|
|Primary chart|80ms|300ms|
|Table|120ms|300ms|

Target 420ms total for this example. Stagger 20–50ms between a few groups; cap cumulative delay for long lists. The interactive gallery's Stagger preset uses a uniform 320ms group duration and 40ms gaps (440ms total). Cascade optionally reveals individual KPI cards; larger grids should animate visible groups only. Avoid per-row and per-cell entrance effects. Layout should be reserved before animation. Replays are explicit; normal data updates remain local.