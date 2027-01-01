# Changelog

All notable changes to **Cozy Strip Diner** are documented here.

## v1.4.0

### New Features & Upgrades
- **Waiter Express Tray (Multi-Plate Carry — 1F Diner Tab):** Added 2 upgrade tiers (`Lv.0 → Lv.2`) allowing 1F waiters to carry up to **2** or **3** plated dishes from the chef pass counter per trip, visibly stacking the miniature dish sprites on their raised Express Tray and routing deliveries smoothly across seats.
- **Takeout / Delivery Window (1F Right-Side Pickup — 1F Diner Tab):** Added 3 upgrade tiers (`Lv.0 → Lv.3`) that open a cozy pickup hatch inside the right-side entrance (`roomLeftX..roomRightX`) and periodically welcome a dedicated delivery courier (`max 1` active, independent of seating capacity) who picks up boxed orders for a **+15% / +18% / +22%** convenience fee.
- **3F Auto-Harvester / Mini Sprinkler (3F Rooftop & Care Tabs):** Added a brass & teal pixel sprinkler beside the 3F herb planters (with gentle clipped water-mist pixels) that automatically triggers **Fresh Harvest (`×1.15`, 40s active / 55s cooldown)** for hands-off taskbar play.
- **Diner Mascot — Sleepy Pixel Cat (Style Tab):** Added an adoptable `#2c1d18`-outlined sleepy pixel cat with a cozy tufted cushion in the 1F corner (moving up to the 3F terrace once unlocked). Alternates between 2-frame breathing naps and gentle strolls; click to pet for a hop, floating `♥` emote, and instant mood boost (18s cooldown).

### Compatibility & Visual Invariants
- All new `SavedProgress` fields (`waiterTrayLevel`, `takeoutWindowLevel`, `hasAutoHarvester`, `hasDinerCat`, `takeoutOrdersServed`) are optional and safely hydrated from older `CSD1:` saves.
- Maintained strict `?overlay=1` alpha-0 clipping inside `roomLeftX..roomRightX`, `Math.round` pixel alignment, 480 logical px (960px CSS) max width cap, dedicated walking lanes (`floorWalkY`), and painter's-order Y-sorting.

## v1.3.2
- Enhanced pixel-art visual polish across 1F, 2F, and 3F (flickering table candles & warm floor glints, jukebox equalizer bars, neon pulse bounce, floating sunbeam dust motes, rainy window streaks, brass doorbell sway, 2F disco ball pastel light cones, sizzling stove glints, 3★/VIP golden sparkle arcs, and transient empty plates).
- Rebalanced throughput spawn caps, urgent rude-guest kitchen/bar priority, staggered Lv.3–5 unlocks, Prep 2F & tip scaling, 2F Tip Jar synergy, 1F cleanliness isolation, and Robot Lv.5+ Spotless Aura.
