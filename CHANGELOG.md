# Changelog

All notable changes to **Cozy Strip Diner** are documented here.

## v1.5.6

### 2-Page Welcome Note Window & Quick Guide
- **2-Page Diner Menu Welcome Window (`WelcomeModal.tsx`):** Added a viewport-centered floating 2-page diner-menu book (`z-50`, transparent click-outside backdrop preserving `?overlay=1` transparency) introducing Cozy Strip Diner on the Left Page and detailing **Upgrades**, **Status & Payroll**, **Happy Meter (Mood) & Penalties**, **Repairs & Wear Penalties**, and **Taskbar Controls** on the Right Page, dismissible via **`Let's Open!`**, `×`, or `Escape`.
- **Smart First-Launch Migration:** Added optional `hasSeenWelcomeNote?: boolean` in `SavedProgress` — brand-new diners (`level === 1 && lifetimeCustomersServed === 0`) see the Welcome Note automatically on first launch, while returning veteran saves (`level >= 2 || lifetimeCustomersServed > 5`) migrate smoothly without interruption.
- **Reopenable Help (`?`) Button:** Added a compact `?` (`HelpCircle`) button to `FloatingHudBar.tsx` so players can reopen the 2-Page Welcome Note & How to Play guide anytime.

## v1.5.5

### Scaling Daily Staff Salaries & Full Audit Balance Pass
- **Scaling Daily Staff Salaries:** Replaced flat daily wages with dynamic tier-scaled helpers starting cheaper at Lv. 1 (`getChefDailyWage` `$8`→`$43`, `getWaiterDailyWage` `$5`→`$16`, `getBartenderDailyWage` `$10`→`$32`, `getBouncerDailyWage` `$14`→`$24`, `getGuitaristDailyWage` `$8`→`$13`, `getChiefMechanicDailyWage` `$12`→`$26`), keeping the Day 1 50% Grand Opening waiver. Updated the **Staff Payroll** tab in `StatusWindow` with tier badges (`Lv. X · $Y/day × N`) and added subtle `+$X/day payroll` hints in `UpgradesDrawer`.
- **Uncapped 1F & 2F Spawn Gates (P0):** Removed total-array caps from 1F and 2F spawners so spawn gates strictly check open seats and `ENTERING` guests (`< 3`)—never blocking arrivals behind briskly `EXITING`, seated, or dancing guests across Tables 7–12 and Bar Stools 4–8.
- **3F Arcade Utility Upkeep Scaling (P1):** Added gentle machine upkeep scaling (`$12` base + `$2/day` per machine beyond 5, capped at `$20/day`) with itemized machine breakdown in `StatusWindow`.
- **Charity Milestones & Prestige Scaling (P1):** Added repeatable charity titles (`Block Friend`, `Neighborhood Hero`, `City Legend`, `Golden Heart`, `Golden Heart 2+`) displayed in `StatusWindow`, `UpgradesDrawer`, and the Diner Card PNG snapshot (`snapshot.ts`), with prestige-scaled donation costs.
- **Automation Soft Mood Floor & Prep/Tip Jar 2F Synergies (P2):** Added passive Mood recovery and a soft Mood floor when automated care upgrades (Dual TidyBots, VIP Bouncer, Sonic Repeller, Arcade Carpet Lv. 3, 4F Fire Pit) are active; extended Prep Board Lv. 7–20 to lower 1F cook & 2F mix floors and surfaced 2F Prep & 50% passive Tip Jar pass-through in **All Percentages**.

## v1.5.4

### Establishment Status Window, Live Percentages Breakdown & Daily Staff Salaries
- **Daily Staff Salaries, Floor Utilities & In-Game Day Clock:** Added a 3-minute active in-game Day Clock (`DAY_DURATION_SEC = 180`) with balanced daily wages (1F Chef `$12`, 1F Waiter `$8`, 2F Bartender `$14`, 2F VIP Bouncer `$20`, 4F Acoustic Guitarist `$10` when active, Chief Mechanic `$18`) and floor utilities (`1F $5`, `2F $10`, `3F $12`, `4F $8`). End-of-day payroll safely clamps at `$0` (never causing debt or soft-locks), archives yesterday's summary (`dailyStats`, `dayNumber`, `todayLedger`) in backward-compatible `CSD1:` saves, and pops a non-intrusive Payroll toast (`Day X Payroll: -$Y · Net +$Z`).
- **Live Revenue & Operating Expense Ledger:** Tracked real-time revenue by floor (`1F Diner`, `1F Takeout`, `2F Bar`, `3F Arcade`, `4F Rooftop`, plus `VIP & Jackpot` highlights) and expenses (`Staff Salaries`, `Utilities`, `Manual Repairs`), cleanly separating *CapEx / Upgrades* and *Charity Donations* so daily operating profit stays accurate.
- **Floating Establishment Status Window (`StatusWindow.tsx`):** Added a compact `Status` (`BarChart3`) button right beside `Upgrades` in `FloatingHudBar.tsx` opening a viewport-centered floating modal (`z-50`, pinned header/tabs, scrollable body, `Escape`/`×` to close) with 3 tabs: **Profit & Loss** (Today vs. Yesterday), **Staff Payroll** (itemized roster & utilities), and **All Percentages** (every active 1F/2F/3F/4F/Global percentage & total combined effective recipe multiplier).

## v1.5.1

### Layout, Expanded Arcade Games & 4F Rooftop Atmosphere
- **Unified Left-Side Vertical Stair Column (`1F → 2F → 3F → 4F`):** Aligned every stairwell directly into one clean left-side vertical column inside `roomLeftX`, freeing the entire right side of 2F for the dance floor/lounge window and the right expanse of 3F for expanded arcade attractions, with smooth left-column pathfinding and `stuckTimer` protection across `BarCustomer`, `ArcadeVisitor`, and `RooftopVisitor`.
- **Expanded 3F Retro Arcade Games (`Arcade 3F` Tab):** Added **Dance Pad (DDR)** (`$2,800`, 4-color flashing pads + 2-frame rhythm dance & `♪` emotes), **Pinball Deck** (`$3,100`, tilted glass playfield with pulsing bumpers & silver ball), and **Basketball Hoop (Pop-a-Shot)** (`$3,400`, 2-frame orange basketball arc + `+25%` swish bonus tips), all evenly spaced with zero overlap inside `480` logical px.
- **3F Arcade Decor Perks:** Added glowing **ARCADE Neon Sign** (`+10%` arrival rate + 2px wall bounce), framed **High-Score Leaderboard** (`+5%` High-Score Jackpot chance), and **Retro Arcade Carpet Lv. 0–3** (plain indigo → confetti specks → neon diamonds → pulsing synth grid, `+2%/lv` Mood stability while gamers play).
- **4F Rooftop Atmosphere & Honey Add-On:** Added **Stargazer Telescope** (Night **Shooting Star** streaks + wish tips & Mood nudge), **Cozy Fire Pit** (flickering 2-frame flames + terracotta cushions + `+10%` Sunset/Night/Rainy patio tips), and **Beehive Box** (2 orbiting Sunny-only pixel bees + `×1.04` multiplicative **Golden Honey** recipe value + periodic Sunny honey drops).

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
