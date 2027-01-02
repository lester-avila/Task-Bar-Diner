import type {
  ActiveStyles,
  ArcadeCabinetTheme,
  BarCounterStyleId,
  BarDecorId,
  BarDishType,
  BarLightingId,
  BarWallId,
  CrewCustomization,
  DailyLedger,
  DecorId,
  DishMasteryCounts,
  DishType,
  FloorId,
  PayrollRosterItem,
  RecipeId,
  ResolvedWeather,
  RooftopFloorId,
  RooftopGreeneryId,
  RooftopLightingId,
  RooftopStyleState,
  StaffColorPresetId,
  StaffHatId,
  StorefrontThemeId,
  StyleOwnership,
  TableDesignId,
  TimeOfDay,
  UniformId,
  UpgradeState,
  UtilityLineItem,
  WallPlaqueId,
  WallpaperId,
  WeatherSetting,
} from './types';

export const STRIP_CSS_HEIGHT = 160;
export const TWO_FLOOR_STRIP_CSS_HEIGHT = 320;
export const ARCADE_FLOOR_LOGICAL_HEIGHT = 60; // 60 logical px room + 8px joist = 68 logical px (136px CSS)
export const ARCADE_FLOOR_TOTAL_HEIGHT = ARCADE_FLOOR_LOGICAL_HEIGHT + 8; // 68 logical px
export const ARCADE_FLOOR_STRIP_CSS_HEIGHT = ARCADE_FLOOR_TOTAL_HEIGHT * 2; // 136px CSS
export const ROOFTOP_LOGICAL_HEIGHT = 44; // 88px CSS open-air rooftop strip
export const THREE_FLOOR_STRIP_CSS_HEIGHT = 408;
export const PIXEL_SCALE = 2;
export const LOGICAL_HEIGHT = STRIP_CSS_HEIGHT / PIXEL_SCALE; // 80 logical pixels for Floor 1
export const SECOND_FLOOR_LOGICAL_HEIGHT = 72; // 72 logical pixels for Floor 2 Bar & Lounge
export const FLOOR_DIVIDER_HEIGHT = 8; // 8 logical pixels architectural beam between floors
export const TWO_FLOOR_LOGICAL_HEIGHT =
  SECOND_FLOOR_LOGICAL_HEIGHT + FLOOR_DIVIDER_HEIGHT + LOGICAL_HEIGHT; // 160 logical px = 320px CSS
export const THREE_FLOOR_LOGICAL_HEIGHT =
  ROOFTOP_LOGICAL_HEIGHT + TWO_FLOOR_LOGICAL_HEIGHT; // 204 logical px = 408px CSS
export const FOUR_FLOOR_LOGICAL_HEIGHT =
  ROOFTOP_LOGICAL_HEIGHT + ARCADE_FLOOR_TOTAL_HEIGHT + TWO_FLOOR_LOGICAL_HEIGHT; // 272 logical px = 544px CSS
export const FOUR_FLOOR_STRIP_CSS_HEIGHT = FOUR_FLOOR_LOGICAL_HEIGHT * PIXEL_SCALE; // 544px CSS

export function getDinerLogicalHeight(
  secondFloorUnlocked: boolean,
  hasArcadeFloor: boolean,
  rooftopUnlocked: boolean
): number {
  let h = LOGICAL_HEIGHT;
  if (secondFloorUnlocked) {
    h += SECOND_FLOOR_LOGICAL_HEIGHT + FLOOR_DIVIDER_HEIGHT;
    if (hasArcadeFloor) h += ARCADE_FLOOR_TOTAL_HEIGHT;
    if (rooftopUnlocked) h += ROOFTOP_LOGICAL_HEIGHT;
  }
  return h;
}

export function getDinerCssHeight(
  secondFloorUnlocked: boolean,
  hasArcadeFloor: boolean,
  rooftopUnlocked: boolean
): number {
  return (
    getDinerLogicalHeight(secondFloorUnlocked, hasArcadeFloor, rooftopUnlocked) *
    PIXEL_SCALE
  );
}

// Dedicated floor vertical lanes (seating rows shifted up toward counters; clear front walkway aisles)
export const FLOOR1_TABLE_Y = 59;
export const FLOOR1_SEAT_Y = 64;
export const FLOOR1_WALK_Y = 76;
export const FLOOR1_WAITER_Y = 53;

export const FLOOR2_STOOL_TOP_Y = 48;
export const FLOOR2_SEAT_Y = 52;
export const FLOOR2_WALK_Y = 66;

export const ARCADE_PLAY_Y = 47;
export const ARCADE_WALK_Y = 55;

declare const __APP_VERSION__: string | undefined;

export const APP_VERSION =
  typeof __APP_VERSION__ === 'string' && __APP_VERSION__.trim() ? __APP_VERSION__ : '1.5.6';

export const STORAGE_KEY = 'cozy_strip_diner_save_v1';
export const DEFAULT_DINER_NAME = 'Cozy Strip Diner';

// ---------------------------------------------------------------------------
// REAL-WORLD TIME & WEATHER SYNC
// ---------------------------------------------------------------------------

export function getTimeOfDay(date = new Date()): TimeOfDay {
  const hour = date.getHours();
  if (hour >= 6 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 20) return 'sunset';
  return 'night';
}

export function resolveWeather(setting: WeatherSetting, nowMs = Date.now()): ResolvedWeather {
  if (setting === 'sunny' || setting === 'rainy') return setting;
  // Auto weather gently cycles in 20-minute blocks (~30% rainy, ~70% sunny)
  const block = Math.floor(nowMs / (20 * 60 * 1000));
  const hash = (block * 2654435761) >>> 0;
  return hash % 10 < 3 ? 'rainy' : 'sunny';
}

// ---------------------------------------------------------------------------
// DISH MASTERY STARS & VIP REGULARS
// ---------------------------------------------------------------------------

export const MASTERY_STAR_THRESHOLDS = [15, 50, 120] as const;
export const BAR_MASTERY_STAR_THRESHOLDS = [10, 30, 75] as const;

export function isBarRecipe(recipe?: RecipeId): boolean {
  return (
    recipe === 'craft_beer' ||
    recipe === 'mojito' ||
    recipe === 'fries' ||
    recipe === 'negroni' ||
    recipe === 'wings' ||
    recipe === 'sliders'
  );
}

export function getMasteryThresholds(recipe?: RecipeId): readonly [number, number, number] {
  return isBarRecipe(recipe) ? BAR_MASTERY_STAR_THRESHOLDS : MASTERY_STAR_THRESHOLDS;
}

export function getDishMasteryStars(servedCount: number, recipe?: RecipeId): 0 | 1 | 2 | 3 {
  const thresholds = getMasteryThresholds(recipe);
  if (servedCount >= thresholds[2]) return 3;
  if (servedCount >= thresholds[1]) return 2;
  if (servedCount >= thresholds[0]) return 1;
  return 0;
}

export function getDishMasteryBonusPct(servedCount: number, recipe?: RecipeId): number {
  const stars = getDishMasteryStars(servedCount, recipe);
  if (stars === 3) return 50;
  if (stars === 2) return 25;
  if (stars === 1) return 10;
  return 0;
}

export function createInitialDishMastery(): DishMasteryCounts {
  return {
    burger: 0,
    ramen: 0,
    coffee: 0,
    craft_beer: 0,
    mojito: 0,
    fries: 0,
    negroni: 0,
    wings: 0,
    sliders: 0,
  };
}

export const VIP_REGULAR_SPAWN_CHANCE = 0.085;
export const GOLDEN_REVIEW_DURATION_SEC = 60;
export const GOLDEN_REVIEW_MULTIPLIER = 1.5;
export const SLEEPY_DEV_TIP_MULTIPLIER = 2.15;
export const COZY_REGULAR_XP_BURST = 32;

// ---------------------------------------------------------------------------
// FOCUS / POMODORO COMPANION
// ---------------------------------------------------------------------------

export const FOCUS_BLOCK_SECONDS = {
  '25m': 25 * 60,
  '50m': 50 * 60,
} as const;
export const BREAK_RUSH_DURATION_SEC = 5 * 60; // 5-minute celebratory Break Rush (25m focus)
export const BREAK_RUSH_DEEP_DURATION_SEC = 10 * 60; // 10-minute Deep Break Rush (50m focus)
export const BREAK_RUSH_MIN_BONUS_PCT = 15; // Guaranteed floor for 25m Break Rush
export const BREAK_RUSH_DEEP_MIN_BONUS_PCT = 25; // Guaranteed floor for 50m Deep Break Rush
export const BREAK_RUSH_MULTIPLIER = 2;
export const BREAK_RUSH_DEEP_MULTIPLIER = 2.5;

// ---------------------------------------------------------------------------
// STAFF CUSTOMIZATION ("CREW")
// ---------------------------------------------------------------------------

export interface StaffHatOption {
  id: StaffHatId;
  label: string;
}

export const STAFF_HAT_OPTIONS: StaffHatOption[] = [
  { id: 'default', label: 'Classic' },
  { id: 'beanie', label: 'Beanie' },
  { id: 'cap', label: 'Cap' },
  { id: 'beret', label: 'Beret' },
  { id: 'headband', label: 'Band' },
  { id: 'crown', label: 'Crown' },
];

export interface StaffColorPreset {
  id: StaffColorPresetId;
  label: string;
  primary: string;
  accent: string;
}

export const STAFF_COLOR_PRESETS: StaffColorPreset[] = [
  { id: 'classic', label: 'Classic', primary: '#D44D3D', accent: '#FAF0DF' },
  { id: 'crimson', label: 'Crimson', primary: '#B8343E', accent: '#FFD166' },
  { id: 'sage', label: 'Sage', primary: '#4D8B62', accent: '#E8F7DC' },
  { id: 'cobalt', label: 'Cobalt', primary: '#3A66A8', accent: '#9BE3FF' },
  { id: 'amber', label: 'Amber', primary: '#CC7A24', accent: '#FFE685' },
  { id: 'plum', label: 'Plum', primary: '#7A438A', accent: '#F2B8FF' },
];

export function getStaffColorPreset(id: StaffColorPresetId): StaffColorPreset {
  return STAFF_COLOR_PRESETS.find((p) => p.id === id) ?? STAFF_COLOR_PRESETS[0];
}

export function createInitialCrew(): CrewCustomization {
  return {
    chef: { name: 'Chef Marco', hat: 'default', color: 'classic' },
    waiter: { name: 'Sam', hat: 'default', color: 'classic' },
    bouncer: { name: 'Big Lou', hat: 'default', color: 'classic' },
  };
}

// ---------------------------------------------------------------------------
// 4F ROOFTOP GARDEN & FRANCHISE PRESTIGE
// ---------------------------------------------------------------------------

export const ROOFTOP_UNLOCK_LEVEL = 12;
export const ROOFTOP_UNLOCK_COST = 1600;
export const ROOFTOP_HERB_BONUS_PCT = 10; // x1.10 passive multiplicative recipe payout
export const FRESH_HARVEST_BONUS_PCT = 15; // x1.15 active multiplicative recipe payout on herb harvest
export const FRESH_HARVEST_DURATION_SEC = 40;
export const HERB_HARVEST_COOLDOWN_SEC = 55;
export const AUTO_HARVESTER_COST = 980;

// ---------------------------------------------------------------------------
// v1.4.0: WAITER EXPRESS TRAY, TAKEOUT WINDOW & SLEEPY DINER CAT
// ---------------------------------------------------------------------------

export interface WaiterTrayTier {
  level: number;
  cost: number;
  capacity: number;
  label: string;
}

export const WAITER_TRAY_TIERS: WaiterTrayTier[] = [
  { level: 0, cost: 0, capacity: 1, label: 'Single Plate' },
  { level: 1, cost: 280, capacity: 2, label: 'Express Tray (2×)' },
  { level: 2, cost: 680, capacity: 3, label: 'Master Tray (3×)' },
];

export const MAX_WAITER_TRAY_LEVEL = 2;

export function getWaiterTrayTier(level: number): WaiterTrayTier {
  return (
    WAITER_TRAY_TIERS[Math.min(Math.max(0, level), WAITER_TRAY_TIERS.length - 1)] ??
    WAITER_TRAY_TIERS[0]
  );
}

export function getNextWaiterTrayCost(level: number): number | null {
  return WAITER_TRAY_TIERS[level + 1]?.cost ?? null;
}

export interface TakeoutWindowTier {
  level: number;
  cost: number;
  feeBonusPct: number;
  spawnIntervalSec: number;
  label: string;
}

export const TAKEOUT_WINDOW_TIERS: TakeoutWindowTier[] = [
  { level: 0, cost: 0, feeBonusPct: 0, spawnIntervalSec: 0, label: 'Closed' },
  { level: 1, cost: 340, feeBonusPct: 15, spawnIntervalSec: 17, label: 'Takeout Hatch (+15%)' },
  { level: 2, cost: 690, feeBonusPct: 18, spawnIntervalSec: 13.5, label: 'Express Pickup (+18%)' },
  { level: 3, cost: 1240, feeBonusPct: 22, spawnIntervalSec: 10.5, label: 'Courier Hub (+22%)' },
];

export const MAX_TAKEOUT_WINDOW_LEVEL = 3;

export function getTakeoutWindowTier(level: number): TakeoutWindowTier {
  return (
    TAKEOUT_WINDOW_TIERS[Math.min(Math.max(0, level), TAKEOUT_WINDOW_TIERS.length - 1)] ??
    TAKEOUT_WINDOW_TIERS[0]
  );
}

export function getNextTakeoutWindowCost(level: number): number | null {
  return TAKEOUT_WINDOW_TIERS[level + 1]?.cost ?? null;
}

export const DINER_CAT_COST = 380;
export const DINER_CAT_PET_COOLDOWN_SEC = 18;
export const DINER_CAT_MOOD_BOOST = 14;

// ---------------------------------------------------------------------------
// LATE-GAME MONEY SINKS: 4F PLANTERS, WALL PLAQUES & "FEED THE BLOCK" DRIVE
// ---------------------------------------------------------------------------

export interface RooftopPlanterTier {
  level: number;
  cost: number;
  bonusPct: number; // multiplicative recipe bonus on top of base 4F herb garden
  label: string;
}

export const ROOFTOP_PLANTER_TIERS: RooftopPlanterTier[] = [
  { level: 0, cost: 0, bonusPct: 0, label: 'Base Herb Boxes' },
  { level: 1, cost: 3000, bonusPct: 3, label: 'Cedar Planters' },
  { level: 2, cost: 6000, bonusPct: 6, label: 'Blooming Buds' },
  { level: 3, cost: 10000, bonusPct: 9, label: 'Lush Herb Beds' },
  { level: 4, cost: 15000, bonusPct: 12, label: 'Fairy Vine Glow' },
  { level: 5, cost: 20000, bonusPct: 15, label: 'Botanical Crown' },
];

export const MAX_ROOFTOP_PLANTER_LEVEL = 5;

export function getRooftopPlanterTier(level: number): RooftopPlanterTier {
  return (
    ROOFTOP_PLANTER_TIERS[Math.min(Math.max(0, level), ROOFTOP_PLANTER_TIERS.length - 1)] ??
    ROOFTOP_PLANTER_TIERS[0]
  );
}

export function getNextRooftopPlanterCost(level: number): number | null {
  return ROOFTOP_PLANTER_TIERS[level + 1]?.cost ?? null;
}

export interface WallPlaqueDefinition {
  id: WallPlaqueId;
  name: string;
  cost: number;
  mountLabel: string;
  description: string;
  accentColor: string;
}

export const WALL_PLAQUES: WallPlaqueDefinition[] = [
  {
    id: 'golden_spatula',
    name: 'Golden Spatula',
    cost: 5000,
    mountLabel: '1F Kitchen Wall',
    description: 'Framed 24k pixel spatula honoring tireless grill mastery.',
    accentColor: '#FFE169',
  },
  {
    id: 'platinum_record',
    name: 'Platinum Record',
    cost: 12000,
    mountLabel: '2F Lounge Wall',
    description: 'Framed platinum lounge vinyl spinning late-night vibes.',
    accentColor: '#DCE6F0',
  },
  {
    id: 'block_legend',
    name: 'Block Legend Award',
    cost: 25000,
    mountLabel: '1F Upper Wall',
    description: 'Gilded neighborhood crest — the ultimate diner flex.',
    accentColor: '#FFD166',
  },
];

export const DONATION_BASE_COST = 10000;
export const DONATION_STEP_COST = 2500;
export const DONATION_MEALS_PER_DRIVE = 100;

export interface CharityMilestone {
  tier: number;
  mealsRequired: number;
  title: string;
}

export const CHARITY_MILESTONES: CharityMilestone[] = [
  { tier: 1, mealsRequired: 500, title: 'Block Friend' },
  { tier: 2, mealsRequired: 1000, title: 'Neighborhood Hero' },
  { tier: 3, mealsRequired: 2000, title: 'City Legend' },
  { tier: 4, mealsRequired: 3500, title: 'Golden Heart' },
];

export function getCharityMilestone(mealsDonated: number): {
  tier: number;
  title: string | null;
  nextTarget: number;
} {
  const meals = Math.max(0, Math.floor(mealsDonated));
  if (meals < 500) {
    return { tier: 0, title: null, nextTarget: 500 };
  }
  if (meals < 1000) {
    return { tier: 1, title: 'Block Friend', nextTarget: 1000 };
  }
  if (meals < 2000) {
    return { tier: 2, title: 'Neighborhood Hero', nextTarget: 2000 };
  }
  if (meals < 3500) {
    return { tier: 3, title: 'City Legend', nextTarget: 3500 };
  }
  const extraSteps = Math.floor((meals - 3500) / 1000);
  const tier = 4 + extraSteps;
  const title = extraSteps > 0 ? `Golden Heart ${extraSteps + 1}` : 'Golden Heart';
  const nextTarget = 3500 + (extraSteps + 1) * 1000;
  return { tier, title, nextTarget };
}

export function getNextDonationCost(donationTier: number, prestigeLevel = 0): number {
  const base = DONATION_BASE_COST + Math.max(0, Math.floor(donationTier)) * DONATION_STEP_COST;
  const prestigeMult = 1 + Math.max(0, Math.floor(prestigeLevel)) * 0.35;
  return Math.round(base * prestigeMult);
}

// ---------------------------------------------------------------------------
// v1.5.0: 3F RETRO ARCADE FLOOR (SELF-SERVE TOKEN & CABINET LOOP)
// ---------------------------------------------------------------------------

export const ARCADE_UNLOCK_LEVEL = 10;
export const ARCADE_UNLOCK_COST = 2500;
export const MIN_ARCADE_CABINETS = 2;
export const MAX_ARCADE_CABINETS = 6;
export const ARCADE_CABINET_COSTS = [900, 1650, 2750, 4200];
export const CLAW_MACHINE_COST = 3600;
export const DANCE_PAD_COST = 2800;
export const PINBALL_MACHINE_COST = 3100;
export const BASKETBALL_HOOP_COST = 3400;
export const ARCADE_JACKPOT_CHANCE = 0.22;
export const CLAW_JACKPOT_CHANCE = 0.34;
export const CLAW_PAYOUT_MULTIPLIER = 1.6;
export const DANCE_PAD_PAYOUT_MULTIPLIER = 1.35;
export const PINBALL_PAYOUT_MULTIPLIER = 1.45;
export const BASKETBALL_PAYOUT_MULTIPLIER = 1.4;
export const BASKETBALL_SWISH_BONUS_PCT = 25;
export const ARCADE_MOOD_BOOST = 1;
export const ARCADE_JACKPOT_MOOD_BOOST = 2;

// v1.5.1 / v1.5.2: 3F Arcade Decor Perks
export const ARCADE_NEON_SIGN_COST = 1800;
export const ARCADE_NEON_ARRIVAL_BONUS = 1.1; // +10% Arcade arrival rate
export const HIGH_SCORE_BOARD_COST = 2200;
export const HIGH_SCORE_BOARD_JACKPOT_BONUS = 0.05; // +5% High-Score Jackpot chance
export const ARCADE_POSTERS_COST = 1400;
export const ARCADE_POSTERS_PAYOUT_BONUS_PCT = 5; // +5% Arcade payout
export const GACHAPON_TOWER_COST = 1950;
export const GACHAPON_TIP_CHANCE = 0.45; // 45% chance of bonus capsule tip on exit
export const GACHAPON_TIP_MIN = 4;
export const GACHAPON_TIP_MAX = 10;
export const NEON_PALM_COST = 2100;
export const NEON_PALM_REPLAY_BONUS_CHANCE = 0.15; // +15% dwell patience -> 15% chance to play a 2nd round

export interface ArcadeCarpetTier {
  level: number;
  cost: number;
  moodStabilityPct: number; // +2% per level slower Mood drain while gamers active
  payoutBonusPct: number; // +4% per level Arcade token payout bonus
  label: string;
}

export const ARCADE_CARPET_TIERS: ArcadeCarpetTier[] = [
  { level: 0, cost: 0, moodStabilityPct: 0, payoutBonusPct: 0, label: 'Plain Indigo' },
  { level: 1, cost: 1100, moodStabilityPct: 2, payoutBonusPct: 4, label: 'Confetti Specks' },
  { level: 2, cost: 2400, moodStabilityPct: 4, payoutBonusPct: 8, label: 'Neon Diamonds' },
  { level: 3, cost: 4200, moodStabilityPct: 6, payoutBonusPct: 12, label: 'Pulsing Synth Grid' },
];

export const MAX_ARCADE_CARPET_LEVEL = 3;

export function getArcadeCarpetTier(level: number): ArcadeCarpetTier {
  return (
    ARCADE_CARPET_TIERS[Math.min(Math.max(0, level), ARCADE_CARPET_TIERS.length - 1)] ??
    ARCADE_CARPET_TIERS[0]
  );
}

export function getNextArcadeCarpetCost(level: number): number | null {
  return ARCADE_CARPET_TIERS[level + 1]?.cost ?? null;
}

// v1.5.1: 4F Rooftop Atmosphere & Honey Add-On
export const TELESCOPE_COST = 2400;
export const FIRE_PIT_COST = 2800;
export const BEEHIVE_BOX_COST = 3200;
export const GOLDEN_HONEY_BONUS_PCT = 4; // +4% multiplicative recipe payout when Beehive Box owned
export const GOLDEN_HONEY_DROP_INTERVAL_SEC = 45;

// ---------------------------------------------------------------------------
// v1.5.5: SCALING DAILY STAFF SALARIES, 3F ARCADE UPKEEP & DAY CLOCK
// ---------------------------------------------------------------------------

export const DAY_DURATION_SEC = 180; // 3 minutes of active open time = 1 in-game day

export const DAILY_UTILITY_F1 = 5;
export const DAILY_UTILITY_F2 = 10;
export const DAILY_UTILITY_F3_ARCADE = 12;
export const DAILY_UTILITY_F3_ARCADE_MAX = 20;
export const DAILY_UTILITY_F4_ROOFTOP = 8;

export function getChefDailyWage(chefSpeedLevel: number): number {
  return Math.round(8 + Math.max(0, chefSpeedLevel - 1) * 2.5);
}

export function getWaiterDailyWage(waiterTrayLevel: number, chefSpeedLevel: number): number {
  return Math.round(
    5 + Math.max(0, waiterTrayLevel) * 2 + Math.max(0, chefSpeedLevel - 1) * 0.5
  );
}

export function getBartenderDailyWage(barMenuLevel: number, barSpeedLevel: number): number {
  const highestBarTier = Math.max(1, barMenuLevel, barSpeedLevel);
  return Math.round(10 + (highestBarTier - 1) * 2);
}

export function getBouncerDailyWage(barSeatCount: number): number {
  return Math.min(24, 14 + Math.max(0, barSeatCount - MIN_BAR_SEATS) * 2);
}

export function getGuitaristDailyWage(rooftopPlanterLevel: number): number {
  return 8 + Math.max(0, Math.min(MAX_ROOFTOP_PLANTER_LEVEL, rooftopPlanterLevel));
}

export function getChiefMechanicDailyWage(exterminatorLevel: number): number {
  return Math.min(26, 12 + Math.max(0, exterminatorLevel - 1) * 2);
}

export function getArcadeMachineCount(upgrades: UpgradeState): number {
  if (!upgrades.secondFloorUnlocked || !upgrades.hasArcadeFloor) return 0;
  const cabCount = Math.max(
    MIN_ARCADE_CABINETS,
    Math.min(MAX_ARCADE_CABINETS, upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS)
  );
  return (
    cabCount +
    (upgrades.hasClawMachine ? 1 : 0) +
    (upgrades.hasDancePad ? 1 : 0) +
    (upgrades.hasPinballMachine ? 1 : 0) +
    (upgrades.hasBasketballHoop ? 1 : 0)
  );
}

export function getArcadeUtilityCost(upgrades: UpgradeState): number {
  const machines = getArcadeMachineCount(upgrades);
  const extraMachines = Math.max(0, machines - 5);
  return Math.min(DAILY_UTILITY_F3_ARCADE_MAX, DAILY_UTILITY_F3_ARCADE + extraMachines * 2);
}

export function getAutomationMoodSupport(upgrades: UpgradeState): {
  automationScore: number;
  passiveRecoveryBonusPerSec: number;
  maxUnsatSoftCap: number;
} {
  let score = 0;
  const bots = upgrades.robotHired ? Math.max(1, upgrades.tidyBotCount || 1) : 0;
  if (bots >= 2) score += 1.25;
  else if (bots === 1) score += 0.6;
  if (upgrades.secondFloorUnlocked && upgrades.bouncerPermanent) score += 1.0;
  if (upgrades.sonicRepellerOwned) score += 1.0;
  if (
    upgrades.secondFloorUnlocked &&
    upgrades.hasArcadeFloor &&
    (upgrades.arcadeCarpetLevel ?? 0) >= MAX_ARCADE_CARPET_LEVEL
  ) {
    score += 0.85;
  }
  if (upgrades.rooftopUnlocked && upgrades.hasFirePit) score += 0.9;

  const passiveRecoveryBonusPerSec = Number((score * 0.12).toFixed(2));
  // Soft Mood floor: with active automation and healthy care, Unsatisfaction caps softly (Mood never stalls at 0%)
  const maxUnsatSoftCap =
    score >= 1.5 ? Math.max(38, Math.round(92 - score * 11)) : 100;

  return {
    automationScore: score,
    passiveRecoveryBonusPerSec,
    maxUnsatSoftCap,
  };
}

export function createEmptyDailyLedger(): DailyLedger {
  return {
    revenue: {
      f1DinerCoins: 0,
      f1TakeoutCoins: 0,
      f2BarCoins: 0,
      f3ArcadeCoins: 0,
      f4RooftopCoins: 0,
      vipAndJackpotTips: 0,
    },
    expenses: {
      staffSalaries: 0,
      utilities: 0,
      manualRepairs: 0,
      tempStaffAndTraps: 0,
      walkoutPenalties: 0,
      donations: 0,
      upgradesSpent: 0,
    },
  };
}

export function computeProjectedDailyExpenses(
  upgrades: UpgradeState,
  dayNumber = 2
): {
  roster: PayrollRosterItem[];
  totalSalaries: number;
  utilities: UtilityLineItem[];
  totalUtilities: number;
  day1GrandOpeningDiscount: boolean;
  totalProjectedDailyExpenses: number;
} {
  const chefWage = getChefDailyWage(upgrades.chefSpeedLevel);
  const waiterWage = getWaiterDailyWage(
    upgrades.waiterTrayLevel ?? 0,
    upgrades.chefSpeedLevel
  );
  const roster: PayrollRosterItem[] = [
    {
      key: 'chef',
      role: '1F Line Chef',
      tierBadge: `Lv.${upgrades.chefSpeedLevel}`,
      floorTag: '1F',
      count: Math.max(1, upgrades.chefCount),
      wagePerDay: chefWage,
      subtotal: Math.max(1, upgrades.chefCount) * chefWage,
      active: true,
    },
    {
      key: 'waiter',
      role: '1F Floor Waiter',
      tierBadge:
        (upgrades.waiterTrayLevel ?? 0) > 0
          ? `Lv.${upgrades.chefSpeedLevel} · Tray ${upgrades.waiterTrayLevel}`
          : `Lv.${upgrades.chefSpeedLevel}`,
      floorTag: '1F',
      count: Math.max(1, upgrades.waiterCount),
      wagePerDay: waiterWage,
      subtotal: Math.max(1, upgrades.waiterCount) * waiterWage,
      active: true,
    },
  ];

  if (upgrades.secondFloorUnlocked) {
    const btCount = Math.max(1, upgrades.bartenderCount);
    const btTier = Math.max(1, upgrades.barMenuLevel, upgrades.barSpeedLevel);
    const btWage = getBartenderDailyWage(upgrades.barMenuLevel, upgrades.barSpeedLevel);
    roster.push({
      key: 'bartender',
      role: '2F Bartender',
      tierBadge: `Bar Lv.${btTier}`,
      floorTag: '2F',
      count: btCount,
      wagePerDay: btWage,
      subtotal: btCount * btWage,
      active: true,
    });
    if (upgrades.bouncerPermanent) {
      const bouncerWage = getBouncerDailyWage(upgrades.barSeatCount);
      roster.push({
        key: 'bouncer',
        role: '2F VIP Bouncer',
        tierBadge: `${upgrades.barSeatCount} Stools`,
        floorTag: '2F',
        count: 1,
        wagePerDay: bouncerWage,
        subtotal: bouncerWage,
        active: true,
      });
    }
  }

  if (upgrades.rooftopUnlocked) {
    const active = Boolean(upgrades.rooftopGuitarist);
    const planterLv = upgrades.rooftopPlanterLevel ?? 0;
    const guitaristWage = getGuitaristDailyWage(planterLv);
    roster.push({
      key: 'guitarist',
      role: '4F Acoustic Guitarist',
      tierBadge: planterLv > 0 ? `Planter Lv.${planterLv}` : 'Patio',
      floorTag: '4F',
      count: active ? 1 : 0,
      wagePerDay: guitaristWage,
      subtotal: active ? guitaristWage : 0,
      active,
      note: active ? 'Playing live sets on 4F Patio' : 'Off-duty (toggled off · $0/day)',
    });
  }

  if (upgrades.repairmanPermanent) {
    const mechWage = getChiefMechanicDailyWage(upgrades.exterminatorLevel);
    roster.push({
      key: 'mechanic',
      role: 'Chief Mechanic',
      tierBadge: `Ext Lv.${upgrades.exterminatorLevel}`,
      floorTag: 'All',
      count: 1,
      wagePerDay: mechWage,
      subtotal: mechWage,
      active: true,
      note: 'Permanent 1F & 2F tune-ups',
    });
  }

  const totalSalaries = roster.reduce((sum, item) => sum + item.subtotal, 0);

  const arcadeUnlocked = Boolean(upgrades.secondFloorUnlocked && upgrades.hasArcadeFloor);
  const arcadeMachines = getArcadeMachineCount(upgrades);
  const arcadeUtilCost = arcadeUnlocked ? getArcadeUtilityCost(upgrades) : DAILY_UTILITY_F3_ARCADE;
  const arcadeExtra = Math.max(0, arcadeUtilCost - DAILY_UTILITY_F3_ARCADE);

  const utilities: UtilityLineItem[] = [
    {
      floorTag: '1F',
      label: '1F Diner Power & Gas',
      cost: DAILY_UTILITY_F1,
      unlocked: true,
    },
    {
      floorTag: '2F',
      label: '2F Bar & Lounge Lights',
      cost: DAILY_UTILITY_F2,
      unlocked: Boolean(upgrades.secondFloorUnlocked),
    },
    {
      floorTag: '3F',
      label: '3F Retro Arcade CRTs',
      detail: arcadeUnlocked
        ? arcadeExtra > 0
          ? `${arcadeMachines} machines ($${DAILY_UTILITY_F3_ARCADE} + $${arcadeExtra} upkeep)`
          : `${arcadeMachines} machines (base rate)`
        : undefined,
      cost: arcadeUtilCost,
      unlocked: arcadeUnlocked,
    },
    {
      floorTag: '4F',
      label: '4F Rooftop Lighting & Water',
      cost: DAILY_UTILITY_F4_ROOFTOP,
      unlocked: Boolean(upgrades.secondFloorUnlocked && upgrades.rooftopUnlocked),
    },
  ];

  const totalUtilities = utilities.reduce((sum, u) => sum + (u.unlocked ? u.cost : 0), 0);
  const day1GrandOpeningDiscount = dayNumber <= 1;
  const rawTotal = totalSalaries + totalUtilities;
  const totalProjectedDailyExpenses = day1GrandOpeningDiscount
    ? Math.round(rawTotal * 0.5)
    : rawTotal;

  return {
    roster,
    totalSalaries,
    utilities,
    totalUtilities,
    day1GrandOpeningDiscount,
    totalProjectedDailyExpenses,
  };
}

export const ARCADE_CABINET_THEMES: ArcadeCabinetTheme[] = [
  'spaceship',
  'fighter',
  'racing',
  'pinball',
  'spaceship',
  'fighter',
];

export interface ArcadeRevenueTier {
  level: number;
  cost: number;
  basePayout: number;
  jackpotBonus: number;
  label: string;
}

export const ARCADE_REVENUE_TIERS: ArcadeRevenueTier[] = [
  { level: 1, cost: 0, basePayout: 20, jackpotBonus: 38, label: 'Quarter Slots' },
  { level: 2, cost: 1200, basePayout: 28, jackpotBonus: 56, label: 'CRT Overclock' },
  { level: 3, cost: 2400, basePayout: 36, jackpotBonus: 80, label: 'Token Multiplier' },
  { level: 4, cost: 4200, basePayout: 46, jackpotBonus: 112, label: 'VIP Token Card' },
  { level: 5, cost: 6800, basePayout: 58, jackpotBonus: 150, label: 'Golden Joystick' },
];

export const MAX_ARCADE_REVENUE_LEVEL = 5;

export function getArcadeRevenueTier(level: number): ArcadeRevenueTier {
  return (
    ARCADE_REVENUE_TIERS[Math.min(Math.max(0, level - 1), ARCADE_REVENUE_TIERS.length - 1)] ??
    ARCADE_REVENUE_TIERS[0]
  );
}

export function getNextArcadeCabinetCost(currentCount: number): number | null {
  return ARCADE_CABINET_COSTS[currentCount - MIN_ARCADE_CABINETS] ?? null;
}

export function getNextArcadeRevenueCost(currentLevel: number): number | null {
  return ARCADE_REVENUE_TIERS[currentLevel]?.cost ?? null;
}

export interface RooftopDecorOption<T extends string> {
  id: T;
  label: string;
  swatchA: string;
  swatchB: string;
}

export const ROOFTOP_LIGHTING_OPTIONS: RooftopDecorOption<RooftopLightingId>[] = [
  { id: 'fairy', label: 'Fairy Lights', swatchA: '#FFF3B8', swatchB: '#F5B942' },
  { id: 'lanterns', label: 'Paper Lanterns', swatchA: '#E55B45', swatchB: '#FFD891' },
];

export const ROOFTOP_FLOOR_OPTIONS: RooftopDecorOption<RooftopFloorId>[] = [
  { id: 'wood', label: 'Wooden Deck', swatchA: '#7B4A2B', swatchB: '#5A341D' },
  { id: 'stone', label: 'Stone Terrace', swatchA: '#948C84', swatchB: '#66605A' },
];

export const ROOFTOP_GREENERY_OPTIONS: RooftopDecorOption<RooftopGreeneryId>[] = [
  { id: 'herbs', label: 'Potted Herbs', swatchA: '#55A65B', swatchB: '#B55B3C' },
  { id: 'bonsai', label: 'Bonsai Corner', swatchA: '#3D8456', swatchB: '#4D6A8A' },
];

export function createInitialRooftopStyle(): RooftopStyleState {
  return {
    lighting: 'fairy',
    floor: 'wood',
    greenery: 'herbs',
  };
}

export const PRESTIGE_MIN_LEVEL = 12;
export const PRESTIGE_TIP_BONUS_PER_LEVEL_PCT = 25; // +25% permanent Branch Tip Multiplier

export interface StorefrontThemePreset {
  id: StorefrontThemeId;
  label: string;
  tagline: string;
  awningA: string;
  awningB: string;
  trim: string;
  accent: string;
  defaultWallpaper: WallpaperId;
  defaultFloor: FloorId;
  defaultTableDesign: TableDesignId;
}

export const STOREFRONT_THEMES: StorefrontThemePreset[] = [
  {
    id: 'retro_diner',
    label: 'Retro Diner',
    tagline: 'Red-cream awning & classic chrome glow',
    awningA: '#C84B3B',
    awningB: '#FAF0DF',
    trim: '#D99438',
    accent: '#FFE27A',
    defaultWallpaper: 'cream',
    defaultFloor: 'checker',
    defaultTableDesign: 'classic',
  },
  {
    id: 'tokyo_ramen',
    label: 'Tokyo Ramen',
    tagline: 'Indigo noren curtains & lantern warmth',
    awningA: '#2D4369',
    awningB: '#F2E5C6',
    trim: '#C84B3B',
    accent: '#FF9E57',
    defaultWallpaper: 'brick',
    defaultFloor: 'wood',
    defaultTableDesign: 'slate',
  },
  {
    id: 'cozy_bakery',
    label: 'Cozy Bakery',
    tagline: 'Rose-buttercream awning & pastry charm',
    awningA: '#D47B8B',
    awningB: '#FFF6E8',
    trim: '#E8B872',
    accent: '#FFD6DF',
    defaultWallpaper: 'mint',
    defaultFloor: 'mint_tile',
    defaultTableDesign: 'sakura',
  },
];

export function getStorefrontTheme(id: StorefrontThemeId): StorefrontThemePreset {
  return STOREFRONT_THEMES.find((t) => t.id === id) ?? STOREFRONT_THEMES[0];
}

export interface DishDefinition {
  id: DishType;
  name: string;
  basePrice: number;
  baseXp: number;
  unlockMenuLevel: number;
  accentColor: string;
}

export const DISHES: Record<DishType, DishDefinition> = {
  burger: {
    id: 'burger',
    name: 'Classic Burger',
    basePrice: 6,
    baseXp: 10,
    unlockMenuLevel: 1,
    accentColor: '#E5953B',
  },
  ramen: {
    id: 'ramen',
    name: 'Tonkotsu Ramen',
    basePrice: 9,
    baseXp: 14,
    unlockMenuLevel: 2,
    accentColor: '#D95D48',
  },
  coffee: {
    id: 'coffee',
    name: 'House Coffee',
    basePrice: 12,
    baseXp: 18,
    unlockMenuLevel: 3,
    accentColor: '#A66F45',
  },
};

export const DISH_ORDER: DishType[] = ['burger', 'ramen', 'coffee'];

// ---------------------------------------------------------------------------
// 2ND FLOOR BAR & LOUNGE MENU (Drinks, Cocktails & Fingerfoods)
// ---------------------------------------------------------------------------

export const STAIRS_UNLOCK_LEVEL = 6;
export const STAIRS_MIN_SPACE_LEVEL = 3; // Side Wing (636px CSS / 318 logical px) ensures room for stairs, bar, speakers & dance floor
export const STAIRS_UNLOCK_COST = 650;

// 2nd Floor Bar Challenges & Bouncer Security
export const BAR_RUDE_UNLOCK_LEVEL = 7; // Rowdy bar attendees begin at Lv.7
export const BAR_TRASH_UNLOCK_LEVEL = 9; // Empty bottles, broken glass & vomit begin on 2F at Lv.9
export const MAX_BAR_TRASH = 6;

export const BOUNCER_HIRE_COST = 32; // Temp bouncer shift
export const BOUNCER_SHIFT_DURATION_SEC = 75;
export const BOUNCER_MAX_SHIFT_SEC = 240;
export const BOUNCER_PERMANENT_COST = 680; // Permanent 2F lounge bouncer
export const BOUNCER_MOVE_SPEED = 42;
export const BOUNCER_PATIENCE_BONUS = 1.28; // +28% 2F patience while bouncer is on duty

export function getBarRudeSpawnChance(level: number, rushActive = false): number {
  if (level < BAR_RUDE_UNLOCK_LEVEL) return 0;
  const base = Math.min(0.32, 0.18 + (level - BAR_RUDE_UNLOCK_LEVEL) * 0.035);
  return Math.min(0.42, base + (rushActive ? 0.1 : 0));
}

export function getBarTrashChance(level: number, hasDartboard = false): number {
  if (level < BAR_TRASH_UNLOCK_LEVEL) return 0;
  const base = Math.min(0.48, 0.24 + (level - BAR_TRASH_UNLOCK_LEVEL) * 0.045);
  return hasDartboard ? base * 0.8 : base;
}

export interface BarDishDefinition {
  id: BarDishType;
  name: string;
  shortName: string;
  category: 'drink' | 'cocktail' | 'fingerfood';
  basePrice: number;
  baseXp: number;
  unlockBarMenuLevel: number;
  accentColor: string;
}

export const BAR_DISHES: Record<BarDishType, BarDishDefinition> = {
  craft_beer: {
    id: 'craft_beer',
    name: 'Amber Draft',
    shortName: 'Draft Beer',
    category: 'drink',
    basePrice: 10,
    baseXp: 15,
    unlockBarMenuLevel: 1,
    accentColor: '#E6A73C',
  },
  mojito: {
    id: 'mojito',
    name: 'Mint Mojito',
    shortName: 'Mojito',
    category: 'cocktail',
    basePrice: 13,
    baseXp: 19,
    unlockBarMenuLevel: 2,
    accentColor: '#56C896',
  },
  fries: {
    id: 'fries',
    name: 'Truffle Fries',
    shortName: 'Fries',
    category: 'fingerfood',
    basePrice: 15,
    baseXp: 17,
    unlockBarMenuLevel: 3,
    accentColor: '#F2C14E',
  },
  negroni: {
    id: 'negroni',
    name: 'Ruby Cocktail',
    shortName: 'Cocktail',
    category: 'cocktail',
    basePrice: 18,
    baseXp: 23,
    unlockBarMenuLevel: 4,
    accentColor: '#E35B6B',
  },
  wings: {
    id: 'wings',
    name: 'Crispy Wings',
    shortName: 'Wings',
    category: 'fingerfood',
    basePrice: 20,
    baseXp: 21,
    unlockBarMenuLevel: 5,
    accentColor: '#D66B36',
  },
  sliders: {
    id: 'sliders',
    name: 'Bistro Tapas',
    shortName: 'Tapas',
    category: 'fingerfood',
    basePrice: 24,
    baseXp: 26,
    unlockBarMenuLevel: 6,
    accentColor: '#C87D4B',
  },
};

export const BAR_DISH_ORDER: BarDishType[] = [
  'craft_beer',
  'mojito',
  'fries',
  'negroni',
  'wings',
  'sliders',
];

export interface BarMenuTier {
  level: number;
  cost: number;
  multiplier: number;
  title: string;
  description: string;
  unlocksDish?: BarDishType;
}

export const BAR_MENU_TIERS: BarMenuTier[] = [
  { level: 1, cost: 0, multiplier: 1.0, title: 'House Taps', description: 'Chilled Amber Draft on tap.' },
  { level: 2, cost: 180, multiplier: 1.08, title: 'Unlock Mojito', description: 'Adds Mint Mojito & +8% bar prices.', unlocksDish: 'mojito' },
  { level: 3, cost: 290, multiplier: 1.15, title: 'Unlock Fries', description: 'Adds Truffle Fries & +15% bar prices.', unlocksDish: 'fries' },
  { level: 4, cost: 430, multiplier: 1.24, title: 'Unlock Cocktail', description: 'Adds Ruby Cocktail & +24% bar prices.', unlocksDish: 'negroni' },
  { level: 5, cost: 610, multiplier: 1.33, title: 'Unlock Wings', description: 'Adds Crispy Wings & +33% bar prices.', unlocksDish: 'wings' },
  { level: 6, cost: 840, multiplier: 1.42, title: 'Unlock Tapas', description: 'Adds Bistro Tapas & +42% bar prices.', unlocksDish: 'sliders' },
  { level: 7, cost: 1120, multiplier: 1.52, title: 'Craft Bitters', description: '+52% bar & lounge prices.' },
  { level: 8, cost: 1480, multiplier: 1.62, title: 'Top-Shelf Pour', description: '+62% bar & lounge prices.' },
  { level: 9, cost: 1920, multiplier: 1.72, title: 'Artisan Garnish', description: '+72% bar & lounge prices.' },
  { level: 10, cost: 2050, multiplier: 1.84, title: 'Late-Night Bites', description: '+84% bar & lounge prices.' },
  { level: 11, cost: 2560, multiplier: 1.96, title: 'Reserve Cellar', description: '+96% bar & lounge prices.' },
  { level: 12, cost: 3180, multiplier: 2.1, title: 'Signature Lounge', description: '+110% bar & lounge prices.' },
];

export interface BarSpeedTier {
  level: number;
  cost: number;
  label: string;
  mixTimeSec: number;
  valueMultiplier: number;
}

export const BAR_SPEED_TIERS: BarSpeedTier[] = [
  { level: 1, cost: 0, label: 'Basic Rail', mixTimeSec: 3.1, valueMultiplier: 1.0 },
  { level: 2, cost: 170, label: 'Chilled Glasses', mixTimeSec: 2.85, valueMultiplier: 1.05 },
  { level: 3, cost: 290, label: 'Speed Pourers', mixTimeSec: 2.62, valueMultiplier: 1.1 },
  { level: 4, cost: 450, label: 'Brass Shaker', mixTimeSec: 2.4, valueMultiplier: 1.15 },
  { level: 5, cost: 660, label: 'Craft Ice Wells', mixTimeSec: 2.2, valueMultiplier: 1.2 },
  { level: 6, cost: 930, label: 'Dual Draft Line', mixTimeSec: 2.02, valueMultiplier: 1.25 },
  { level: 7, cost: 1280, label: 'Copper Still', mixTimeSec: 1.86, valueMultiplier: 1.3 },
  { level: 8, cost: 1710, label: 'Flair Station', mixTimeSec: 1.7, valueMultiplier: 1.36 },
  { level: 9, cost: 2250, label: 'Master Barback', mixTimeSec: 1.56, valueMultiplier: 1.42 },
  { level: 10, cost: 2400, label: 'Velvet Reserve', mixTimeSec: 1.42, valueMultiplier: 1.5 },
];

export interface SoundSystemTier {
  level: number; // 0 = not installed yet
  cost: number;
  label: string;
  tipBonusPct: number; // boosts both floors!
  moodRecoveryPct: number; // speeds unsatisfaction decay
}

export const SOUND_SYSTEM_TIERS: SoundSystemTier[] = [
  { level: 0, cost: 0, label: 'No Speakers', tipBonusPct: 0, moodRecoveryPct: 0 },
  { level: 1, cost: 190, label: 'Bookshelf Pair', tipBonusPct: 5, moodRecoveryPct: 12 },
  { level: 2, cost: 310, label: 'Warm Monitors', tipBonusPct: 10, moodRecoveryPct: 20 },
  { level: 3, cost: 470, label: 'Vintage Tube Amp', tipBonusPct: 15, moodRecoveryPct: 28 },
  { level: 4, cost: 680, label: 'Subwoofer Stack', tipBonusPct: 20, moodRecoveryPct: 36 },
  { level: 5, cost: 950, label: 'Vinyl DJ Deck', tipBonusPct: 26, moodRecoveryPct: 45 },
  { level: 6, cost: 1290, label: 'Acoustic Panels', tipBonusPct: 32, moodRecoveryPct: 54 },
  { level: 7, cost: 1710, label: 'Club Line Array', tipBonusPct: 38, moodRecoveryPct: 64 },
  { level: 8, cost: 2230, label: 'Neon EQ Rig', tipBonusPct: 45, moodRecoveryPct: 75 },
  { level: 9, cost: 2860, label: 'Spatial Surround', tipBonusPct: 52, moodRecoveryPct: 88 },
  { level: 10, cost: 2980, label: 'Golden Hi-Fi', tipBonusPct: 60, moodRecoveryPct: 100 },
];

export interface DanceFloorTier {
  level: number; // 0 = not installed yet
  cost: number;
  label: string;
  barValueBonusPct: number;
  danceTipBase: number; // coins dropped per dance groove!
  patienceBonusPct: number;
}

export const DANCE_FLOOR_TIERS: DanceFloorTier[] = [
  { level: 0, cost: 0, label: 'Lounge Rug', barValueBonusPct: 0, danceTipBase: 0, patienceBonusPct: 0 },
  { level: 1, cost: 220, label: 'Parquet Patch', barValueBonusPct: 6, danceTipBase: 2, patienceBonusPct: 4 },
  { level: 2, cost: 360, label: 'Glow Tiles', barValueBonusPct: 12, danceTipBase: 3, patienceBonusPct: 8 },
  { level: 3, cost: 540, label: 'Checker LEDs', barValueBonusPct: 18, danceTipBase: 4, patienceBonusPct: 12 },
  { level: 4, cost: 780, label: 'Neon Grid', barValueBonusPct: 24, danceTipBase: 6, patienceBonusPct: 16 },
  { level: 5, cost: 1090, label: 'Mirror Disco Ball', barValueBonusPct: 30, danceTipBase: 7, patienceBonusPct: 20 },
  { level: 6, cost: 1480, label: 'Spotlights', barValueBonusPct: 36, danceTipBase: 9, patienceBonusPct: 24 },
  { level: 7, cost: 1960, label: 'Prism Pulse', barValueBonusPct: 42, danceTipBase: 11, patienceBonusPct: 28 },
  { level: 8, cost: 2550, label: 'Starlight Floor', barValueBonusPct: 48, danceTipBase: 13, patienceBonusPct: 32 },
  { level: 9, cost: 3260, label: 'Velvet Stage', barValueBonusPct: 54, danceTipBase: 14, patienceBonusPct: 36 },
  { level: 10, cost: 3380, label: 'Electric Club', barValueBonusPct: 60, danceTipBase: 16, patienceBonusPct: 42 },
];

export const MIN_BAR_SEATS = 3;
export const MAX_BAR_SEATS = 8;
export const BAR_SEAT_COSTS = [240, 410, 650, 980, 1380];

export const MAX_BARTENDERS = 2;
export const BARTENDER_HIRE_COSTS = [480];

export function getUnlockedBarDishes(barMenuLevel: number): BarDishType[] {
  return BAR_DISH_ORDER.filter((id) => barMenuLevel >= BAR_DISHES[id].unlockBarMenuLevel);
}

export function getBarSpeedTier(level: number): BarSpeedTier {
  return (
    BAR_SPEED_TIERS[Math.min(Math.max(0, level - 1), BAR_SPEED_TIERS.length - 1)] ??
    BAR_SPEED_TIERS[0]
  );
}

export function getSoundSystemTier(level: number): SoundSystemTier {
  return (
    SOUND_SYSTEM_TIERS[Math.min(Math.max(0, level), SOUND_SYSTEM_TIERS.length - 1)] ??
    SOUND_SYSTEM_TIERS[0]
  );
}

export function getDanceFloorTier(level: number): DanceFloorTier {
  return (
    DANCE_FLOOR_TIERS[Math.min(Math.max(0, level), DANCE_FLOOR_TIERS.length - 1)] ??
    DANCE_FLOOR_TIERS[0]
  );
}

export function getNextBarSeatCost(currentCount: number): number | null {
  return BAR_SEAT_COSTS[currentCount - MIN_BAR_SEATS] ?? null;
}

export function getNextBartenderCost(currentCount: number): number | null {
  return BARTENDER_HIRE_COSTS[currentCount - 1] ?? null;
}

export function getBarMixTimeSec(
  barSpeedLevel: number,
  barCondition: number,
  repairmanActive = false,
  prepLevel = 1
): number {
  const base = getBarSpeedTier(barSpeedLevel).mixTimeSec;
  const prepMult = 1 - getPrepSpeedBonusPct(prepLevel) / 100;
  const wearPenalty = barCondition <= 0 ? 1.35 : barCondition < 40 ? 1.15 : 1.0;
  const tunedMult = repairmanActive ? REPAIRMAN_SPEED_BOOST : 1.0;
  // Prep Lv.7-20 gently lowers the mix-time floor from 0.60s down to 0.48s so late Prep never feels wasted
  const mixFloor = Math.max(0.48, 0.6 - Math.max(0, prepLevel - 6) * 0.0085);
  return Math.max(mixFloor, Number((base * prepMult * wearPenalty * tunedMult).toFixed(2)));
}

// ---------------------------------------------------------------------------
// FLOOR 1 UPGRADE TIERS
// ---------------------------------------------------------------------------

export interface ChefSpeedTier {
  level: number;
  cookTimeSec: number;
  waiterSpeed: number;
  cost: number;
  label: string;
}

export const CHEF_SPEED_TIERS: ChefSpeedTier[] = [
  { level: 1, cookTimeSec: 3.4, waiterSpeed: 40, cost: 0, label: 'Home Cook' },
  { level: 2, cookTimeSec: 3.18, waiterSpeed: 43, cost: 55, label: 'Kitchen Hand' },
  { level: 3, cookTimeSec: 2.98, waiterSpeed: 45, cost: 95, label: 'Line Prep' },
  { level: 4, cookTimeSec: 2.8, waiterSpeed: 47, cost: 155, label: 'Fry Cook' },
  { level: 5, cookTimeSec: 2.64, waiterSpeed: 49, cost: 240, label: 'Grill Hand' },
  { level: 6, cookTimeSec: 2.48, waiterSpeed: 52, cost: 350, label: 'Sizzle Pro' },
  { level: 7, cookTimeSec: 2.34, waiterSpeed: 54, cost: 490, label: 'Station Lead' },
  { level: 8, cookTimeSec: 2.2, waiterSpeed: 56, cost: 680, label: 'Sous Chef' },
  { level: 9, cookTimeSec: 2.08, waiterSpeed: 59, cost: 920, label: 'Wok Specialist' },
  { level: 10, cookTimeSec: 1.96, waiterSpeed: 61, cost: 1020, label: 'Senior Chef' },
  { level: 11, cookTimeSec: 1.84, waiterSpeed: 63, cost: 1300, label: 'Head Chef' },
  { level: 12, cookTimeSec: 1.72, waiterSpeed: 66, cost: 1660, label: 'Exec Chef' },
  { level: 13, cookTimeSec: 1.6, waiterSpeed: 68, cost: 2100, label: 'Master Cook' },
  { level: 14, cookTimeSec: 1.5, waiterSpeed: 71, cost: 2620, label: 'Veteran Chef' },
  { level: 15, cookTimeSec: 1.4, waiterSpeed: 74, cost: 3240, label: 'Diner Legend' },
];

export interface MenuTier {
  level: number;
  cost: number;
  multiplier: number;
  title: string;
  description: string;
  unlocksDish?: DishType;
}

export const MENU_TIERS: MenuTier[] = [
  { level: 1, cost: 0, multiplier: 1.0, title: 'Diner Classics', description: 'Serving sizzling Classic Burgers.' },
  { level: 2, cost: 75, multiplier: 1.08, title: 'Unlock Ramen', description: 'Adds Tonkotsu Ramen & +8% dish value.', unlocksDish: 'ramen' },
  { level: 3, cost: 140, multiplier: 1.15, title: 'Unlock Coffee', description: 'Adds House Coffee & +15% dish value.', unlocksDish: 'coffee' },
  { level: 4, cost: 225, multiplier: 1.22, title: 'Fresh Produce', description: '+22% base dish value.' },
  { level: 5, cost: 340, multiplier: 1.29, title: 'Toasted Buns', description: '+29% base dish value.' },
  { level: 6, cost: 490, multiplier: 1.36, title: 'House Broth', description: '+36% base dish value.' },
  { level: 7, cost: 680, multiplier: 1.43, title: 'Small-Batch Beans', description: '+43% base dish value.' },
  { level: 8, cost: 920, multiplier: 1.5, title: 'Secret Sauce', description: '+50% base dish value.' },
  { level: 9, cost: 1220, multiplier: 1.57, title: 'Butcher Cuts', description: '+57% base dish value.' },
  { level: 10, cost: 1320, multiplier: 1.64, title: 'Artisan Noodles', description: '+64% base dish value.' },
  { level: 11, cost: 1680, multiplier: 1.71, title: 'Single Origin', description: '+71% base dish value.' },
  { level: 12, cost: 2120, multiplier: 1.78, title: 'Weekend Specials', description: '+78% base dish value.' },
  { level: 13, cost: 2640, multiplier: 1.85, title: 'Chef Tasting', description: '+85% base dish value.' },
  { level: 14, cost: 3260, multiplier: 1.92, title: 'Local Favorite', description: '+92% base dish value.' },
  { level: 15, cost: 3980, multiplier: 2.0, title: 'Neighborhood Icon', description: '+100% base dish value.' },
];

export interface DecorDefinition {
  id: DecorId;
  name: string;
  cost: number;
  perkLabel: string;
  description: string;
}

export const DECOR_ITEMS: DecorDefinition[] = [
  {
    id: 'plant',
    name: 'Potted Plant',
    cost: 90,
    perkLabel: '+8% Patience',
    description: 'Warm terracotta fern that keeps guests relaxed.',
  },
  {
    id: 'aquarium',
    name: 'Mini Aquarium',
    cost: 160,
    perkLabel: '-20% Unhappy',
    description: 'Soothing wall tank that softens bad-mood penalties.',
  },
  {
    id: 'neon',
    name: 'Neon Sign',
    cost: 190,
    perkLabel: '+8% Tips',
    description: 'Glowing retro diner sign on the back wall.',
  },
  {
    id: 'bookshelf',
    name: 'Cozy Bookshelf',
    cost: 230,
    perkLabel: '+10% Wait & XP',
    description: 'Corner reads that keep waiting guests content.',
  },
  {
    id: 'espresso',
    name: 'Brass Espresso',
    cost: 310,
    perkLabel: '-8% Cook Time',
    description: 'Gleaming counter machine that speeds kitchen prep.',
  },
  {
    id: 'jukebox',
    name: 'Retro Jukebox',
    cost: 340,
    perkLabel: '+10% Coins',
    description: 'Classic glowing jukebox with floating notes.',
  },
  {
    id: 'fireplace',
    name: 'Warm Hearth',
    cost: 450,
    perkLabel: '-20% Wear & +6%',
    description: 'Crackling nook that protects gear & boosts tips.',
  },
  {
    id: 'chandelier',
    name: 'Brass Chandelier',
    cost: 620,
    perkLabel: '+12% & -20% Mess',
    description: 'Warm ceiling pendant that keeps dining tidy & luxe.',
  },
];

export interface StyleOption<T extends string> {
  id: T;
  name: string;
  cost: number;
  swatch: string;
  swatchAccent: string;
}

export const WALLPAPER_OPTIONS: StyleOption<WallpaperId>[] = [
  { id: 'cream', name: 'Cream Stripe', cost: 0, swatch: '#F2DFC2', swatchAccent: '#EAD3B1' },
  { id: 'mint', name: 'Mint Diner', cost: 110, swatch: '#D6ECE4', swatchAccent: '#B7D9CD' },
  { id: 'brick', name: 'Warm Brick', cost: 220, swatch: '#B8694F', swatchAccent: '#8F4934' },
  { id: 'midnight', name: 'Night Café', cost: 390, swatch: '#334059', swatchAccent: '#465878' },
];

export const FLOOR_OPTIONS: StyleOption<FloorId>[] = [
  { id: 'checker', name: 'Warm Check', cost: 0, swatch: '#EFE2CC', swatchAccent: '#7A5646' },
  { id: 'wood', name: 'Honey Oak', cost: 125, swatch: '#C99663', swatchAccent: '#9F6D3F' },
  { id: 'mint_tile', name: 'Mint Check', cost: 250, swatch: '#EEF4F0', swatchAccent: '#5C9688' },
  { id: 'marble', name: 'Bistro Tile', cost: 430, swatch: '#E8E3DA', swatchAccent: '#4B4747' },
];

export const TABLE_DESIGN_OPTIONS: StyleOption<TableDesignId>[] = [
  { id: 'classic', name: 'Classic Oak', cost: 0, swatch: '#D59352', swatchAccent: '#C84B3B' },
  { id: 'picnic', name: 'Gingham Red', cost: 135, swatch: '#FAF0DF', swatchAccent: '#D94D3E' },
  { id: 'slate', name: 'Slate Bistro', cost: 270, swatch: '#56606B', swatchAccent: '#E6BE63' },
  { id: 'sakura', name: 'Sakura Café', cost: 460, swatch: '#F5E4E0', swatchAccent: '#D97B8B' },
];

export const UNIFORM_OPTIONS: StyleOption<UniformId>[] = [
  { id: 'bistro', name: 'Classic Green', cost: 0, swatch: '#375A52', swatchAccent: '#C84438' },
  { id: 'diner_red', name: 'Cherry Diner', cost: 120, swatch: '#9E3439', swatchAccent: '#F2C75C' },
  { id: 'matcha', name: 'Matcha Café', cost: 240, swatch: '#5E8550', swatchAccent: '#FAF0DF' },
  { id: 'gold', name: 'Royal Navy', cost: 410, swatch: '#2D3F63', swatchAccent: '#F4C95D' },
];

// ---------------------------------------------------------------------------
// 2ND FLOOR BAR & LOUNGE LOOKS, STYLES & DECOR PERKS
// ---------------------------------------------------------------------------

export const BAR_WALL_OPTIONS: StyleOption<BarWallId>[] = [
  { id: 'velvet', name: 'Velvet Plum', cost: 0, swatch: '#251C33', swatchAccent: '#C4943A' },
  { id: 'speakeasy', name: 'Speakeasy Oak', cost: 260, swatch: '#3D261C', swatchAccent: '#D9A04C' },
  { id: 'cyber_neon', name: 'Neon Synth', cost: 440, swatch: '#141A33', swatchAccent: '#FF6AC1' },
  { id: 'rooftop_gold', name: 'Art Deco Gold', cost: 680, swatch: '#16302B', swatchAccent: '#F2C75C' },
];

export const BAR_COUNTER_OPTIONS: StyleOption<BarCounterStyleId>[] = [
  { id: 'mahogany', name: 'Mahogany Bar', cost: 0, swatch: '#4B242E', swatchAccent: '#C94E6D' },
  { id: 'brass_marble', name: 'Marble & Brass', cost: 280, swatch: '#ECE6DA', swatchAccent: '#3D8C6C' },
  { id: 'neon_glass', name: 'Prism Glass', cost: 480, swatch: '#1D2940', swatchAccent: '#6CE5F0' },
  { id: 'velvet_noir', name: 'Obsidian VIP', cost: 740, swatch: '#1E1D24', swatchAccent: '#E8B848' },
];

export const BAR_LIGHTING_OPTIONS: StyleOption<BarLightingId>[] = [
  { id: 'fairy', name: 'Fairy Bulbs', cost: 0, swatch: '#FF8CD1', swatchAccent: '#7CE8FF' },
  { id: 'edison', name: 'Edison Drops', cost: 240, swatch: '#F4B942', swatchAccent: '#FFE9A8' },
  { id: 'neon_tubes', name: 'Neon Tubes', cost: 420, swatch: '#68E1FD', swatchAccent: '#FF6EC7' },
  { id: 'chandelier_lounge', name: 'Crystal Glow', cost: 660, swatch: '#FFF5D6', swatchAccent: '#E8B848' },
];

export interface BarDecorDefinition {
  id: BarDecorId;
  name: string;
  cost: number;
  perkLabel: string;
  description: string;
}

export const BAR_DECOR_ITEMS: BarDecorDefinition[] = [
  {
    id: 'neon_cocktail',
    name: 'Cocktail Neon',
    cost: 260,
    perkLabel: '+8% 2F Bar Tips',
    description: 'Glowing martini neon mounted on the lounge wall.',
  },
  {
    id: 'velvet_rope',
    name: 'VIP Velvet Rope',
    cost: 380,
    perkLabel: '+14% 2F Patience',
    description: 'Brass stanchions & velvet rope keeping the lounge classy.',
  },
  {
    id: 'dartboard',
    name: 'Lounge Darts',
    cost: 490,
    perkLabel: '-20% 2F Trash',
    description: 'Entertains bar patrons so they leave fewer messes.',
  },
  {
    id: 'bottle_display',
    name: 'Top-Shelf Tower',
    cost: 640,
    perkLabel: '+12% 2F Bar Tips',
    description: 'Illuminated golden bottle crown & crystal glassware.',
  },
];

export interface TableTier {
  level: number;
  cost: number;
  label: string;
  patienceMultiplier: number;
  tipMultiplier: number;
}

export const TABLE_TIERS: TableTier[] = [
  { level: 1, cost: 0, label: 'Oak Tables', patienceMultiplier: 1.0, tipMultiplier: 1.0 },
  { level: 2, cost: 75, label: 'Vinyl Cushions', patienceMultiplier: 1.06, tipMultiplier: 1.04 },
  { level: 3, cost: 135, label: 'Checked Linen', patienceMultiplier: 1.11, tipMultiplier: 1.08 },
  { level: 4, cost: 220, label: 'Padded Booths', patienceMultiplier: 1.16, tipMultiplier: 1.12 },
  { level: 5, cost: 340, label: 'Warm Lanterns', patienceMultiplier: 1.21, tipMultiplier: 1.16 },
  { level: 6, cost: 495, label: 'Refinished Tops', patienceMultiplier: 1.26, tipMultiplier: 1.2 },
  { level: 7, cost: 700, label: 'Plush Seating', patienceMultiplier: 1.31, tipMultiplier: 1.24 },
  { level: 8, cost: 965, label: 'Corner Nooks', patienceMultiplier: 1.36, tipMultiplier: 1.28 },
  { level: 9, cost: 1310, label: 'Candlelit Tops', patienceMultiplier: 1.41, tipMultiplier: 1.32 },
  { level: 10, cost: 1450, label: 'Brass Trim', patienceMultiplier: 1.46, tipMultiplier: 1.36 },
  { level: 11, cost: 1860, label: 'Walnut Craft', patienceMultiplier: 1.51, tipMultiplier: 1.4 },
  { level: 12, cost: 2360, label: 'Bistro Reserve', patienceMultiplier: 1.56, tipMultiplier: 1.44 },
];

export interface StoveTier {
  level: number;
  cost: number;
  label: string;
  cookSpeedMultiplier: number;
  valueMultiplier: number;
}

export const STOVE_TIERS: StoveTier[] = [
  { level: 1, cost: 0, label: 'Diner Range', cookSpeedMultiplier: 1.0, valueMultiplier: 1.0 },
  { level: 2, cost: 80, label: 'Tuned Burners', cookSpeedMultiplier: 0.97, valueMultiplier: 1.04 },
  { level: 3, cost: 145, label: 'Cast Iron Grill', cookSpeedMultiplier: 0.94, valueMultiplier: 1.08 },
  { level: 4, cost: 235, label: 'Heavy Griddle', cookSpeedMultiplier: 0.91, valueMultiplier: 1.12 },
  { level: 5, cost: 360, label: 'Double Hood', cookSpeedMultiplier: 0.89, valueMultiplier: 1.16 },
  { level: 6, cost: 525, label: 'Stainless Pro', cookSpeedMultiplier: 0.86, valueMultiplier: 1.2 },
  { level: 7, cost: 740, label: 'Even Heat Core', cookSpeedMultiplier: 0.84, valueMultiplier: 1.24 },
  { level: 8, cost: 1020, label: 'Brass Valves', cookSpeedMultiplier: 0.81, valueMultiplier: 1.28 },
  { level: 9, cost: 1380, label: 'Copper Hearth', cookSpeedMultiplier: 0.79, valueMultiplier: 1.32 },
  { level: 10, cost: 1520, label: 'High-BTU Line', cookSpeedMultiplier: 0.77, valueMultiplier: 1.36 },
  { level: 11, cost: 1960, label: 'Artisan Range', cookSpeedMultiplier: 0.75, valueMultiplier: 1.4 },
  { level: 12, cost: 2480, label: 'Master Flame', cookSpeedMultiplier: 0.73, valueMultiplier: 1.44 },
];

export const ROBOT_HIRE_COST = 480;
export const ROBOT_2_HIRE_COST = 820;
export const MAX_ROBOTS = 2;
export const MAX_MESS_SPOTS = 8;

export const CLEANER_HIRE_COST = 26;
export const CLEANER_SHIFT_DURATION_SEC = 75;
export const CLEANER_CLEAN_TIME_SEC = 2.5;
export const CLEANER_MOVE_SPEED = 32;
export const CLEANER_MAX_SHIFT_SEC = 240;

export const REPAIRMAN_HIRE_COST = 24;
export const REPAIRMAN_SHIFT_DURATION_SEC = 90;
export const REPAIRMAN_REPAIR_TIME_SEC = 2.2;
export const REPAIRMAN_MOVE_SPEED = 36;
export const REPAIRMAN_MAX_SHIFT_SEC = 240;
export const REPAIRMAN_PERMANENT_COST = 820; // Permanent Chief Mechanic across 1F & 2F
export const REPAIRMAN_WEAR_REDUCTION = 0.65; // -35% equipment wear while Repairman is on shift
export const REPAIRMAN_SPEED_BOOST = 0.92; // +8% cook & bar mix speed ("Tuned Up") while on shift

export const AWAY_MIN_SECONDS = 120; // 2 minutes away before Welcome Back earnings kick in
export const AWAY_MAX_SECONDS = 14400; // Cap offline accrual at 4 hours
export const AWAY_RATE_MULTIPLIER = 0.3; // Cozy 30% passive rate with zero penalties while away

export interface RobotTier {
  level: number;
  cost: number;
  label: string;
  cleanTimeSec: number;
  moveSpeed: number;
}

export const ROBOT_TIERS: RobotTier[] = [
  { level: 1, cost: 0, label: 'TidyBot Mk.1', cleanTimeSec: 2.9, moveSpeed: 30 },
  { level: 2, cost: 240, label: 'Soft Roller', cleanTimeSec: 2.6, moveSpeed: 33 },
  { level: 3, cost: 390, label: 'Turbo Brush', cleanTimeSec: 2.35, moveSpeed: 36 },
  { level: 4, cost: 580, label: 'Dual Squeegee', cleanTimeSec: 2.12, moveSpeed: 39 },
  { level: 5, cost: 820, label: 'Foam Vac', cleanTimeSec: 1.92, moveSpeed: 43 },
  { level: 6, cost: 1120, label: 'Steam Mop', cleanTimeSec: 1.72, moveSpeed: 46 },
  { level: 7, cost: 1490, label: 'Hydro Sweep', cleanTimeSec: 1.54, moveSpeed: 50 },
  { level: 8, cost: 1940, label: 'Quiet Glide', cleanTimeSec: 1.38, moveSpeed: 53 },
  { level: 9, cost: 2480, label: 'Spotless Core', cleanTimeSec: 1.24, moveSpeed: 57 },
  { level: 10, cost: 2620, label: 'AutoShine Pro', cleanTimeSec: 1.1, moveSpeed: 61 },
];

export function getRobotTier(level: number): RobotTier {
  return (
    ROBOT_TIERS[Math.min(Math.max(0, level - 1), ROBOT_TIERS.length - 1)] ??
    ROBOT_TIERS[0]
  );
}

export function getRobotCleanTimeSec(level: number, robotCondition: number): number {
  const base = getRobotTier(level).cleanTimeSec;
  const wearPenalty = robotCondition <= 0 ? 1.45 : robotCondition < 40 ? 1.18 : 1.0;
  return Number((base * wearPenalty).toFixed(2));
}

export function getRobotSpotlessAuraPct(
  robotHired: boolean,
  robotLevel: number,
  cleanliness: number
): number {
  if (!robotHired || robotLevel < 5 || cleanliness < 90) return 0;
  return Math.min(12, (robotLevel - 4) * 2);
}

export function getRepairCost(conditionPct: number, maxCost: number): number {
  const missing = Math.max(0, 100 - conditionPct);
  if (missing < 4) return 0;
  return Math.max(2, Math.round((missing / 100) * maxCost));
}

export const MAX_PESTS = 6;
export const MAX_EXTERMINATORS = 1;
export const EXTERMINATOR_HIRE_COST = 34;
export const EXTERMINATOR_SHIFT_DURATION_SEC = 75;
export const EXTERMINATOR_MAX_SHIFT_SEC = 240;
export const EXTERMINATOR_HIRE_COSTS = [EXTERMINATOR_HIRE_COST];
export const PEST_BOUNTY = 2;

// Permanent late-game pest defense for taskbar idling
export const SONIC_REPELLER_COST = 620;
export const SONIC_REPELLER_ZAP_INTERVAL_SEC = 8.0;
export const SONIC_REPELLER_EXT_SYNERGY_SEC = 0.4;
export const SONIC_REPELLER_MIN_ZAP_INTERVAL_SEC = 4.4;
export const SONIC_REPELLER_DETERRENT_MULT = 0.55; // -45% pest spawn rate

export function getSonicRepellerZapIntervalSec(exterminatorLevel: number): number {
  const reduction = Math.max(0, exterminatorLevel - 1) * SONIC_REPELLER_EXT_SYNERGY_SEC;
  return Number(
    Math.max(
      SONIC_REPELLER_MIN_ZAP_INTERVAL_SEC,
      SONIC_REPELLER_ZAP_INTERVAL_SEC - reduction
    ).toFixed(1)
  );
}

export function getExterminatorShiftDurationSec(level: number): number {
  return EXTERMINATOR_SHIFT_DURATION_SEC + Math.max(0, level - 1) * 8;
}

export function getExterminatorDeterrentPct(level: number): number {
  return Math.min(36, Math.max(0, level - 1) * 4);
}

export const BUG_TRAP_COST = 10;
export const BUG_TRAP_COOLDOWN_SEC = 22;
export const BUG_TRAP_CHARGES = 2;

export const RAT_TRAP_COST = 16;
export const RAT_TRAP_COOLDOWN_SEC = 30;
export const RAT_TRAP_CHARGES = 2;

export const TRAP_CATCH_BOUNTY = 1;
export const TRAP_MAX_ACTIVE_PER_KIND = 2;

export interface ExterminatorTier {
  level: number;
  cost: number;
  label: string;
  sprayTimeSec: number;
  moveSpeed: number;
}

export const EXTERMINATOR_TIERS: ExterminatorTier[] = [
  { level: 1, cost: 0, label: 'Pest Patrol', sprayTimeSec: 2.6, moveSpeed: 35 },
  { level: 2, cost: 115, label: 'Fine Nozzle', sprayTimeSec: 2.35, moveSpeed: 38 },
  { level: 3, cost: 195, label: 'Snap Squad', sprayTimeSec: 2.15, moveSpeed: 41 },
  { level: 4, cost: 300, label: 'Perimeter Guard', sprayTimeSec: 1.95, moveSpeed: 45 },
  { level: 5, cost: 440, label: 'Mist Force', sprayTimeSec: 1.78, moveSpeed: 48 },
  { level: 6, cost: 495, label: 'Wide Sprayer', sprayTimeSec: 1.62, moveSpeed: 52 },
  { level: 7, cost: 680, label: 'Rapid Sweep', sprayTimeSec: 1.46, moveSpeed: 55 },
  { level: 8, cost: 905, label: 'Corner Scout', sprayTimeSec: 1.32, moveSpeed: 59 },
  { level: 9, cost: 1175, label: 'Eco Barrier', sprayTimeSec: 1.18, moveSpeed: 63 },
  { level: 10, cost: 1265, label: 'CleanGuard Pro', sprayTimeSec: 1.05, moveSpeed: 67 },
];

export function getNextExterminatorHireCost(currentCount: number): number | null {
  return EXTERMINATOR_HIRE_COSTS[currentCount] ?? null;
}

export function getExterminatorTier(level: number): ExterminatorTier {
  return (
    EXTERMINATOR_TIERS[Math.min(Math.max(0, level - 1), EXTERMINATOR_TIERS.length - 1)] ??
    EXTERMINATOR_TIERS[0]
  );
}

export function getExterminatorSprayTimeSec(level: number, conditionPct: number): number {
  const base = getExterminatorTier(level).sprayTimeSec;
  const wearPenalty = conditionPct <= 0 ? 1.4 : conditionPct < 40 ? 1.18 : 1.0;
  return Number((base * wearPenalty).toFixed(2));
}

// ---------------------------------------------------------------------------
// UNSATISFACTION METER, BIGGER WALKOUT PENALTY & TASKBAR SAFETY FLOOR
// ---------------------------------------------------------------------------

export const RUDE_TIP_MULTIPLIER = 1.25;
export const UNSATISFACTION_WALKOUT_GAIN = 20;
export const WALKOUT_COIN_FLOOR = 15; // Walkouts never soft-lock a working player below $15

export const VIP_UNLOCK_LEVEL = 8;
export const VIP_SPAWN_CHANCE = 0.14;
export const VIP_TIP_MULTIPLIER = 1.6;
export const VIP_XP_BONUS = 10;

export const HAPPY_HOUR_UNLOCK_LEVEL = 10;
export const HAPPY_HOUR_TIP_MULTIPLIER = 1.4;

export const FIVE_STAR_UNLOCK_LEVEL = 12;
export const FIVE_STAR_BONUS_PCT = 10;

export function getWalkoutCoinPenalty(level: number, soundSystemLevel = 0): number {
  // Meaningful tension without wiping out savings while working (capped at $35; -25% with Sound System Lv.3+)
  const base = Math.min(35, Math.round(10 + Math.max(0, level - 1) * 3.5));
  return soundSystemLevel >= 3 ? Math.round(base * 0.75) : base;
}

export interface UnsatisfactionEffects {
  label: string;
  tipMultiplier: number;
  tipPenaltyPct: number;
  arrivalMultiplier: number;
  patienceDrainMultiplier: number;
}

export function getUnsatisfactionEffects(unsatisfaction: number): UnsatisfactionEffects {
  if (unsatisfaction >= 80) {
    return {
      label: 'Review Bomb',
      tipMultiplier: 0.65,
      tipPenaltyPct: 35,
      arrivalMultiplier: 1.55,
      patienceDrainMultiplier: 1.28,
    };
  }
  if (unsatisfaction >= 55) {
    return {
      label: 'Bad Reviews',
      tipMultiplier: 0.78,
      tipPenaltyPct: 22,
      arrivalMultiplier: 1.32,
      patienceDrainMultiplier: 1.16,
    };
  }
  if (unsatisfaction >= 28) {
    return {
      label: 'Grumbling',
      tipMultiplier: 0.9,
      tipPenaltyPct: 10,
      arrivalMultiplier: 1.14,
      patienceDrainMultiplier: 1.06,
    };
  }
  return {
    label: 'Happy',
    tipMultiplier: 1.0,
    tipPenaltyPct: 0,
    arrivalMultiplier: 1.0,
    patienceDrainMultiplier: 1.0,
  };
}

// Dynamic Rush Wave twist (unlocks at Lv.4, staggered after Lv.3 Rude Guests): periodic bursts with higher traffic & +25% bonus tips
export const RUSH_UNLOCK_LEVEL = 4;
export const RUSH_DURATION_SEC = 18;
export const RUSH_TIP_MULTIPLIER = 1.25;
export const RUSH_PACE_MULTIPLIER = 0.7;
export const RUSH_RUDE_BOOST = 0.12;

export function getRushCooldownSec(level: number): number {
  return Math.max(36, 56 - Math.max(0, level - RUSH_UNLOCK_LEVEL) * 3);
}

export function getXpForNextLevel(level: number): number {
  const base = 140 * Math.pow(level, 1.32);
  // Slight +18% breathing room from Lv.6+ once 2F XP joins in
  return Math.round(level >= STAIRS_UNLOCK_LEVEL ? base * 1.18 : base);
}

export function getUnlockedDishes(menuLevel: number): DishType[] {
  return DISH_ORDER.filter((id) => menuLevel >= DISHES[id].unlockMenuLevel);
}

export function getTableTier(tableLevel: number): TableTier {
  return (
    TABLE_TIERS[Math.min(Math.max(0, tableLevel - 1), TABLE_TIERS.length - 1)] ??
    TABLE_TIERS[0]
  );
}

export function getStoveTier(stoveLevel: number): StoveTier {
  return (
    STOVE_TIERS[Math.min(Math.max(0, stoveLevel - 1), STOVE_TIERS.length - 1)] ??
    STOVE_TIERS[0]
  );
}

export const MAX_SMALL_PERK_LEVEL = 20;

export function getTipJarCost(level: number): number | null {
  if (level >= MAX_SMALL_PERK_LEVEL) return null;
  return Math.round(12 * Math.pow(1.36, Math.max(0, level - 1)));
}

export function getPrepCost(level: number): number | null {
  if (level >= MAX_SMALL_PERK_LEVEL) return null;
  return Math.round(14 * Math.pow(1.38, Math.max(0, level - 1)));
}

export function getTipJarBonusPct(level: number): number {
  return Math.max(0, Math.min(MAX_SMALL_PERK_LEVEL - 1, level - 1)) * 3;
}

export function getEffectiveTipJarBonusPct(
  level: number,
  breakRushActive: boolean,
  breakRushDeep = false
): number {
  const base = getTipJarBonusPct(level);
  if (!breakRushActive) return base;
  if (breakRushDeep) {
    return Math.max(
      BREAK_RUSH_DEEP_MIN_BONUS_PCT,
      Math.round(base * BREAK_RUSH_DEEP_MULTIPLIER)
    );
  }
  return Math.max(BREAK_RUSH_MIN_BONUS_PCT, base * BREAK_RUSH_MULTIPLIER);
}

export function getPrepSpeedBonusPct(level: number): number {
  return Number((Math.max(0, Math.min(MAX_SMALL_PERK_LEVEL - 1, level - 1)) * 1.5).toFixed(1));
}

export function getPrepTipBonusPct(level: number): number {
  return Number((Math.max(0, Math.min(MAX_SMALL_PERK_LEVEL - 1, level - 1)) * 0.5).toFixed(1));
}

export function getRudePatienceSec(
  level: number,
  tableLevel: number,
  decor: Partial<Record<DecorId, boolean>> = {},
  danceFloorLevel = 0
): number {
  // Taskbar-friendly window early, capped at 1.85x upgrade scaling so Lv.8+ stays lively
  const basePatience = Math.max(10.8, 15.5 - Math.max(0, level - 3) * 0.42);
  const plantMult = decor.plant ? 1.08 : 1.0;
  const bookMult = decor.bookshelf ? 1.1 : 1.0;
  const danceMult = 1 + getDanceFloorTier(danceFloorLevel).patienceBonusPct / 100;
  const upgradeMult = Math.min(
    1.85,
    getTableTier(tableLevel).patienceMultiplier * plantMult * bookMult * danceMult
  );
  return Number((basePatience * upgradeMult).toFixed(1));
}

export function getRudeSpawnChance(
  level: number,
  dishesServed: number,
  rushActive = false
): number {
  if (level < 3 || dishesServed < 2) return 0;
  const base = Math.min(0.36, 0.13 + (level - 3) * 0.04);
  return Math.min(0.48, base + (rushActive ? RUSH_RUDE_BOOST : 0));
}

export function getSpillChance(level: number, hasChandelier = false): number {
  const base =
    level <= 1 ? 0.16 : level === 2 ? 0.22 : Math.min(0.46, 0.26 + (level - 3) * 0.035);
  return hasChandelier ? base * 0.8 : base;
}

export function getWearMultiplier(
  level: number,
  hasFireplace = false,
  repairmanActive = false
): number {
  const base =
    level <= 1
      ? 0.32
      : level === 2
        ? 0.46
        : level === 3
          ? 0.64
          : level === 4
            ? 0.8
            : level === 5
              ? 0.94
              : Math.min(1.25, 0.96 + (level - 6) * 0.055);
  const fpMult = hasFireplace ? 0.8 : 1.0;
  const rmMult = repairmanActive ? REPAIRMAN_WEAR_REDUCTION : 1.0;
  return base * fpMult * rmMult;
}

export function getPestUnlockStage(level: number): 'none' | 'insects' | 'both' {
  if (level < 4) return 'none';
  if (level === 4) return 'insects';
  return 'both';
}

export function getArrivalPaceMultiplier(level: number): number {
  if (level <= 1) return 1.15;
  if (level <= 3) return 1.04;
  if (level <= 5) return 0.96;
  return Math.max(0.76, 0.92 - (level - 6) * 0.035);
}

export function getChallengeLabel(level: number): string {
  if (level <= 1) return 'Calm start';
  if (level === 2) return 'Cozy service';
  if (level === 3) return 'Rude guests';
  if (level === 4) return 'Bugs & Rush';
  if (level === 5) return 'Rats & insects';
  if (level === 6) return '2F Bar ready';
  if (level === 7) return 'Rowdy 2F bar';
  if (level === 8) return 'VIP guests';
  if (level === 9) return '2F bar trash';
  if (level <= 11) return 'Happy Hour 2F';
  return '5-Star Diner';
}

export function getLevelUnlockMessage(level: number): string | null {
  if (level === 3) return 'RUDE GUESTS ARRIVED!';
  if (level === 4) return 'BUGS & RUSH WAVES ACTIVE!';
  if (level === 5) return 'RATS APPEARED!';
  if (level === STAIRS_UNLOCK_LEVEL) return 'STAIRS TO 2F BAR READY!';
  if (level === BAR_RUDE_UNLOCK_LEVEL) return 'ROWDY 2F GUESTS! BOUNCER READY';
  if (level === VIP_UNLOCK_LEVEL) return 'VIP GUESTS ARRIVED! +60% TIPS';
  if (level === BAR_TRASH_UNLOCK_LEVEL) return '2F BAR TRASH! CLEANER & TIDYBOT HELP';
  if (level === HAPPY_HOUR_UNLOCK_LEVEL) return '2F HAPPY HOUR & 3F ARCADE READY!';
  if (level === FIVE_STAR_UNLOCK_LEVEL) return '5-STAR DINER & ROOFTOP PATIO READY!';
  return null;
}

export function getCookTimeSec(
  chefSpeedLevel: number,
  stoveLevel = 1,
  stoveCondition = 100,
  prepLevel = 1,
  hasEspresso = false,
  repairmanActive = false
): number {
  const tier =
    CHEF_SPEED_TIERS[Math.min(chefSpeedLevel - 1, CHEF_SPEED_TIERS.length - 1)] ??
    CHEF_SPEED_TIERS[0];
  const stove = getStoveTier(stoveLevel);
  const prepMult = 1 - getPrepSpeedBonusPct(prepLevel) / 100;
  const espressoMult = hasEspresso ? 0.92 : 1.0;
  const tunedMult = repairmanActive ? REPAIRMAN_SPEED_BOOST : 1.0;
  const wearPenalty = stoveCondition <= 0 ? 1.3 : stoveCondition < 40 ? 1.14 : 1.0;
  // Prep Lv.7-20 gently lowers the cook-time hard floor from 0.55s down to 0.42s
  const cookFloor = Math.max(0.42, 0.55 - Math.max(0, prepLevel - 6) * 0.009);
  return Math.max(
    cookFloor,
    Number(
      (
        tier.cookTimeSec *
        stove.cookSpeedMultiplier *
        prepMult *
        espressoMult *
        tunedMult *
        wearPenalty
      ).toFixed(2)
    )
  );
}

export function getWaiterSpeed(chefSpeedLevel: number): number {
  const tier =
    CHEF_SPEED_TIERS[Math.min(chefSpeedLevel - 1, CHEF_SPEED_TIERS.length - 1)] ??
    CHEF_SPEED_TIERS[0];
  return tier.waiterSpeed;
}

export function getDishValueRaw(
  dish: DishType,
  upgrades: UpgradeState,
  cleanliness = 100,
  tableCondition = 100,
  pestCount = 0,
  unsatisfaction = 0,
  level = 1,
  masteryServed = 0,
  prestigeLevel = 0,
  breakRushActive = false,
  freshHarvestActive = false,
  breakRushDeep = false
): number {
  const base = DISHES[dish].basePrice;
  const menuTier =
    MENU_TIERS[Math.min(upgrades.menuLevel - 1, MENU_TIERS.length - 1)] ??
    MENU_TIERS[0];
  const tableTier = getTableTier(upgrades.tableLevel);
  const stoveTier = getStoveTier(upgrades.stoveLevel);
  const soundTier = getSoundSystemTier(upgrades.soundSystemLevel ?? 0);

  const bonusPct =
    (menuTier.multiplier - 1) +
    (tableTier.tipMultiplier - 1) +
    (stoveTier.valueMultiplier - 1) +
    getEffectiveTipJarBonusPct(upgrades.tipJarLevel ?? 1, breakRushActive, breakRushDeep) / 100 +
    getPrepTipBonusPct(upgrades.prepLevel ?? 1) / 100 +
    getRobotSpotlessAuraPct(upgrades.robotHired, upgrades.robotLevel ?? 1, cleanliness) / 100 +
    (upgrades.decor.neon ? 0.08 : 0) +
    (upgrades.decor.jukebox ? 0.1 : 0) +
    (upgrades.decor.fireplace ? 0.06 : 0) +
    (upgrades.decor.chandelier ? 0.12 : 0) +
    soundTier.tipBonusPct / 100 +
    (level >= FIVE_STAR_UNLOCK_LEVEL ? FIVE_STAR_BONUS_PCT / 100 : 0);

  const masteryMult = 1 + getDishMasteryBonusPct(masteryServed, dish) / 100;
  const prestigeMult = 1 + Math.max(0, prestigeLevel) * (PRESTIGE_TIP_BONUS_PER_LEVEL_PCT / 100);
  const rooftopMult = upgrades.rooftopUnlocked ? 1 + ROOFTOP_HERB_BONUS_PCT / 100 : 1;
  const planterMult = upgrades.rooftopUnlocked
    ? 1 + getRooftopPlanterTier(upgrades.rooftopPlanterLevel ?? 0).bonusPct / 100
    : 1;
  const honeyMult =
    upgrades.rooftopUnlocked && upgrades.hasBeehiveBox
      ? 1 + GOLDEN_HONEY_BONUS_PCT / 100
      : 1;
  const freshHarvestMult = freshHarvestActive ? 1 + FRESH_HARVEST_BONUS_PCT / 100 : 1;
  const positiveBase =
    base *
    (1 + bonusPct) *
    masteryMult *
    prestigeMult *
    rooftopMult *
    planterMult *
    honeyMult *
    freshHarvestMult;
  let penaltyMult = 1.0;

  if (cleanliness >= 90) penaltyMult *= 1.06;
  else if (cleanliness < 45) penaltyMult *= 0.88;
  else if (cleanliness < 70) penaltyMult *= 0.95;

  if (tableCondition <= 0) penaltyMult *= 0.9;
  else if (tableCondition < 40) penaltyMult *= 0.95;

  if (pestCount > 0) {
    const pestPenalty = Math.max(0.82, 1 - pestCount * 0.03);
    penaltyMult *= pestPenalty;
  }

  penaltyMult *= getUnsatisfactionEffects(unsatisfaction).tipMultiplier;

  const clampedMult = Math.max(0.55, penaltyMult);
  return Math.max(2, positiveBase * clampedMult);
}

export function getDishValue(
  dish: DishType,
  upgrades: UpgradeState,
  cleanliness = 100,
  tableCondition = 100,
  pestCount = 0,
  unsatisfaction = 0,
  level = 1,
  masteryServed = 0,
  prestigeLevel = 0,
  breakRushActive = false,
  freshHarvestActive = false,
  breakRushDeep = false
): number {
  return Math.round(
    getDishValueRaw(
      dish,
      upgrades,
      cleanliness,
      tableCondition,
      pestCount,
      unsatisfaction,
      level,
      masteryServed,
      prestigeLevel,
      breakRushActive,
      freshHarvestActive,
      breakRushDeep
    )
  );
}

export function getBarDishValueRaw(
  dish: BarDishType,
  upgrades: UpgradeState,
  barCondition = 100,
  unsatisfaction = 0,
  level = 1,
  barTrashCount = 0,
  masteryServed = 0,
  prestigeLevel = 0,
  breakRushActive = false,
  freshHarvestActive = false,
  breakRushDeep = false,
  cleanliness = 100
): number {
  const base = BAR_DISHES[dish].basePrice;
  const menuTier =
    BAR_MENU_TIERS[Math.min((upgrades.barMenuLevel ?? 1) - 1, BAR_MENU_TIERS.length - 1)] ??
    BAR_MENU_TIERS[0];
  const speedTier = getBarSpeedTier(upgrades.barSpeedLevel ?? 1);
  const soundTier = getSoundSystemTier(upgrades.soundSystemLevel ?? 0);
  const danceTier = getDanceFloorTier(upgrades.danceFloorLevel ?? 0);
  const barDecor = upgrades.barDecor ?? {
    neon_cocktail: false,
    velvet_rope: false,
    dartboard: false,
    bottle_display: false,
  };

  // Tip Jar contributes 50% passively on 2F (+1.5%/lv), scaling cleanly during Break Rush
  const baseTipJarPct = getTipJarBonusPct(upgrades.tipJarLevel ?? 1);
  const passiveBarTipJarPct = baseTipJarPct * 0.5;
  const effectiveBarTipJarPct = breakRushActive
    ? breakRushDeep
      ? Math.max(
          BREAK_RUSH_DEEP_MIN_BONUS_PCT,
          Math.round(passiveBarTipJarPct * BREAK_RUSH_DEEP_MULTIPLIER)
        )
      : Math.max(BREAK_RUSH_MIN_BONUS_PCT, Math.round(passiveBarTipJarPct * BREAK_RUSH_MULTIPLIER))
    : passiveBarTipJarPct;

  const bonusPct =
    (menuTier.multiplier - 1) +
    (speedTier.valueMultiplier - 1) +
    soundTier.tipBonusPct / 100 +
    danceTier.barValueBonusPct / 100 +
    getPrepTipBonusPct(upgrades.prepLevel ?? 1) / 100 +
    getRobotSpotlessAuraPct(upgrades.robotHired, upgrades.robotLevel ?? 1, cleanliness) / 100 +
    (upgrades.decor.neon ? 0.05 : 0) +
    (upgrades.decor.chandelier ? 0.06 : 0) +
    (barDecor.neon_cocktail ? 0.08 : 0) +
    (barDecor.bottle_display ? 0.12 : 0) +
    (level >= FIVE_STAR_UNLOCK_LEVEL ? FIVE_STAR_BONUS_PCT / 100 : 0) +
    effectiveBarTipJarPct / 100;

  const masteryMult = 1 + getDishMasteryBonusPct(masteryServed, dish) / 100;
  const prestigeMult = 1 + Math.max(0, prestigeLevel) * (PRESTIGE_TIP_BONUS_PER_LEVEL_PCT / 100);
  const rooftopMult = upgrades.rooftopUnlocked ? 1 + ROOFTOP_HERB_BONUS_PCT / 100 : 1;
  const planterMult = upgrades.rooftopUnlocked
    ? 1 + getRooftopPlanterTier(upgrades.rooftopPlanterLevel ?? 0).bonusPct / 100
    : 1;
  const honeyMult =
    upgrades.rooftopUnlocked && upgrades.hasBeehiveBox
      ? 1 + GOLDEN_HONEY_BONUS_PCT / 100
      : 1;
  const freshHarvestMult = freshHarvestActive ? 1 + FRESH_HARVEST_BONUS_PCT / 100 : 1;

  let penaltyMult = 1.0;
  if (barCondition <= 0) penaltyMult *= 0.86;
  else if (barCondition < 40) penaltyMult *= 0.94;
  if (barTrashCount > 0) {
    penaltyMult *= Math.max(0.84, 1 - barTrashCount * 0.03);
  }
  penaltyMult *= getUnsatisfactionEffects(unsatisfaction).tipMultiplier;

  return Math.max(
    4,
    base *
      (1 + bonusPct) *
      masteryMult *
      prestigeMult *
      rooftopMult *
      planterMult *
      honeyMult *
      freshHarvestMult *
      Math.max(0.58, penaltyMult)
  );
}

export function getBarDishValue(
  dish: BarDishType,
  upgrades: UpgradeState,
  barCondition = 100,
  unsatisfaction = 0,
  level = 1,
  barTrashCount = 0,
  masteryServed = 0,
  prestigeLevel = 0,
  breakRushActive = false,
  freshHarvestActive = false,
  breakRushDeep = false,
  cleanliness = 100
): number {
  return Math.round(
    getBarDishValueRaw(
      dish,
      upgrades,
      barCondition,
      unsatisfaction,
      level,
      barTrashCount,
      masteryServed,
      prestigeLevel,
      breakRushActive,
      freshHarvestActive,
      breakRushDeep,
      cleanliness
    )
  );
}

export function getDishXp(dish: DishType, hasBookshelf = false): number {
  const base = DISHES[dish].baseXp;
  return hasBookshelf ? Math.round(base * 1.08) : base;
}

export interface SpaceTier {
  level: number;
  cost: number;
  label: string;
  roomLogicalWidth: number; // CSS width = roomLogicalWidth * PIXEL_SCALE (max 960px CSS = half 1920px screen)
  maxTables: number;
}

export const SPACE_TIERS: SpaceTier[] = [
  { level: 1, cost: 0, label: 'Starter Booth', roomLogicalWidth: 210, maxTables: 2 },
  { level: 2, cost: 85, label: 'Corner Nook', roomLogicalWidth: 264, maxTables: 4 },
  { level: 3, cost: 195, label: 'Side Wing', roomLogicalWidth: 318, maxTables: 6 },
  { level: 4, cost: 390, label: 'Bistro Hall', roomLogicalWidth: 372, maxTables: 8 },
  { level: 5, cost: 720, label: 'Main Dining', roomLogicalWidth: 426, maxTables: 10 },
  { level: 6, cost: 1220, label: 'Grand Diner', roomLogicalWidth: 480, maxTables: 12 },
];

export const MAX_ROOM_LOGICAL_WIDTH = 480; // 960px CSS — 1/2 of a 1920px screen

export function getSpaceTier(spaceLevel: number): SpaceTier {
  return (
    SPACE_TIERS[Math.min(Math.max(0, spaceLevel - 1), SPACE_TIERS.length - 1)] ??
    SPACE_TIERS[0]
  );
}

export function getMinSpaceLevelForTables(tableCount: number): number {
  const match = SPACE_TIERS.find((t) => t.maxTables >= tableCount);
  return match ? match.level : SPACE_TIERS.length;
}

export const MIN_TABLES = 1;
export const MAX_TABLES = 12;
export const TABLE_UPGRADE_COSTS = [45, 95, 165, 255, 370, 520, 700, 920, 1190, 1510, 1890];

export const MAX_CHEFS = 3;
export const CHEF_HIRE_COSTS = [190, 560];

export const MAX_WAITERS = 3;
export const WAITER_HIRE_COSTS = [165, 480];

export function getNextTableCost(currentTableCount: number): number | null {
  const idx = currentTableCount - MIN_TABLES;
  return TABLE_UPGRADE_COSTS[idx] ?? null;
}

export function getNextChefHireCost(currentChefCount: number): number | null {
  const idx = currentChefCount - 1;
  return CHEF_HIRE_COSTS[idx] ?? null;
}

export function getNextWaiterHireCost(currentWaiterCount: number): number | null {
  const idx = currentWaiterCount - 1;
  return WAITER_HIRE_COSTS[idx] ?? null;
}

export function createInitialOwnedStyles(): StyleOwnership {
  return {
    wallpapers: ['cream'],
    floors: ['checker'],
    tables: ['classic'],
    uniforms: ['bistro'],
    barWalls: ['velvet'],
    barCounters: ['mahogany'],
    barLightings: ['fairy'],
  };
}

export function createInitialActiveStyles(): ActiveStyles {
  return {
    wallpaper: 'cream',
    floor: 'checker',
    tableDesign: 'classic',
    uniform: 'bistro',
    barWall: 'velvet',
    barCounter: 'mahogany',
    barLighting: 'fairy',
  };
}

export function createInitialUpgrades(): UpgradeState {
  return {
    chefSpeedLevel: 1,
    menuLevel: 1,
    tableLevel: 1,
    stoveLevel: 1,
    tipJarLevel: 1,
    prepLevel: 1,
    spaceLevel: 1,
    tableCount: MIN_TABLES,
    chefCount: 1,
    waiterCount: 1,
    robotHired: false,
    tidyBotCount: 0,
    robotLevel: 1,
    exterminatorCount: 0,
    exterminatorLevel: 1,
    sonicRepellerOwned: false,
    repairmanPermanent: false,
    decor: {
      plant: false,
      neon: false,
      jukebox: false,
      aquarium: false,
      bookshelf: false,
      espresso: false,
      fireplace: false,
      chandelier: false,
    },
    ownedStyles: createInitialOwnedStyles(),
    activeStyles: createInitialActiveStyles(),
    secondFloorUnlocked: false,
    barMenuLevel: 1,
    barSpeedLevel: 1,
    bartenderCount: 1,
    barSeatCount: MIN_BAR_SEATS,
    soundSystemLevel: 0,
    danceFloorLevel: 0,
    bouncerPermanent: false,
    barDecor: {
      neon_cocktail: false,
      velvet_rope: false,
      dartboard: false,
      bottle_display: false,
    },
    rooftopUnlocked: false,
    rooftopGuitarist: true,
    rooftopStyle: createInitialRooftopStyle(),
    waiterTrayLevel: 0,
    takeoutWindowLevel: 0,
    hasAutoHarvester: false,
    hasDinerCat: false,
    rooftopPlanterLevel: 0,
    wallPlaques: [],
    hasArcadeFloor: false,
    arcadeCabinets: MIN_ARCADE_CABINETS,
    hasClawMachine: false,
    arcadeRevenueLevel: 1,
    hasDancePad: false,
    hasPinballMachine: false,
    hasBasketballHoop: false,
    hasArcadeNeonSign: false,
    hasHighScoreBoard: false,
    arcadeCarpetLevel: 0,
    hasArcadePosters: false,
    hasGachaponTower: false,
    hasNeonPalm: false,
    hasTelescope: false,
    hasFirePit: false,
    hasBeehiveBox: false,
  };
}

export function getRecipeDisplayName(id: RecipeId): string {
  if (id === 'burger' || id === 'ramen' || id === 'coffee') {
    return DISHES[id].name;
  }
  return BAR_DISHES[id].name;
}
