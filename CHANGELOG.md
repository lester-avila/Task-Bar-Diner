# Changelog

All notable changes to **Cozy Strip Diner** are documented here.

## v1.5.0

### New Floor — 3F Retro Arcade (`544px` Full 4-Floor Stack)
- **Option A 4-Floor Vertical Stack:** Reordered the building cleanly to **1F Diner (`160px`) → 2F Bar & Lounge (`160px`) → 3F Retro Arcade (`136px`) → 4F Rooftop Herb Garden (`88px`)** (`272` logical px / `544px` CSS total), with seamless zig-zag staircases (1F left → 2F right → 3F left loft ladder → 4F Rooftop).
- **Self-Serve Retro Arcade Loop:** Zero chefs or waiters needed. Capped `ArcadeVisitor` guests climb the right-side 2F stairs, stop at the **Token Exchange Machine**, play for ~10–14s at glowing CRT cabinets or the **Claw Machine**, emit retro pixel emotes (`★`, `♪`), pay coins + **High-Score Jackpot** bonus tips, give a gentle passive Mood boost, and exit cleanly with progress-based `stuckTimer` protection.
- **Cozy Pixel-Art Arcade Visuals:** Added dark indigo speckled carpet, 2-frame animated glowing CRT arcade cabinets (*Spaceship*, *Pixel Fighter*, *Racing*, *Pinball*) with cyan/magenta/amber floor color bounces (extra cozy during Sunset/Night shifts), a plushie **Claw Machine** centerpiece, and a left-side loft stair/ladder up to the 4F Rooftop.
- **Arcade 3F Upgrades Tab & Backward-Compatible Saves:** Added the dedicated **Arcade 3F** tab in `UpgradesDrawer` (Unlock Arcade, Cabinets `2→6`, Claw Machine, Cabinet Value `Lv. 1–5`). Older `CSD1:` saves migrate cleanly with existing Rooftop unlocks preserved on the 4F terrace.

## v1.4.1

### New Features & Visual Polish
- **In-Game Minimize / Collapse View Modes (`Full` / `1F Compact` / `Pill`):** Added a persistent `viewMode` toggle in the Floating HUD Bar that cycles smoothly between the full multi-floor view, a docked `160px` **1F Compact** view, and a minimal **Pill Bar** (`~36px`) docked above the taskbar — while keeping the `DinerEngine` simulation running live and maintaining 100% alpha-0 transparency in `?overlay=1` mode.
- **Visible Zig-Zag Stairs (2F → Upper Floor):** Added a compact `#2c1d18`-outlined wooden & brushed-metal staircase on the right side of 2F (just past the dance floor, tucked cleanly inside `roomRightX` with a matching 3F deck landing) ready for 3F Rooftop now and the Arcade floor in v1.5.0.
- **Animated 2F↔3F Guest Transitions:** Updated `RooftopVisitor` pathing so patrons visibly stroll across 2F to the right-side stairs, climb up onto the 3F Rooftop terrace, relax & tip, and descend back down the right-side stairs with progress-based `stuckTimer` safeguards.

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
