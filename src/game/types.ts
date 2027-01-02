export type DishType = 'burger' | 'ramen' | 'coffee';
export type SoundMode = 'normal' | 'quiet' | 'muted';
export type ViewMode = 'full' | 'compact' | 'pill';

export type TimeOfDay = 'morning' | 'afternoon' | 'sunset' | 'night';
export type WeatherSetting = 'auto' | 'sunny' | 'rainy';
export type ResolvedWeather = 'sunny' | 'rainy';

export type VipRegularType = 'sleepy_dev' | 'food_critic' | 'cozy_regular';
export type FocusMode = 'off' | '25m' | '50m';
export type BreakRushTier = 'standard' | 'deep';

export type StaffRole = 'chef' | 'waiter' | 'bouncer';
export type StaffHatId = 'default' | 'beanie' | 'cap' | 'crown' | 'beret' | 'headband';
export type StaffColorPresetId = 'classic' | 'crimson' | 'sage' | 'cobalt' | 'amber' | 'plum';

export interface StaffMemberStyle {
  name: string;
  hat: StaffHatId;
  color: StaffColorPresetId;
}

export interface CrewCustomization {
  chef: StaffMemberStyle;
  waiter: StaffMemberStyle;
  bouncer: StaffMemberStyle;
}

export type StorefrontThemeId = 'retro_diner' | 'tokyo_ramen' | 'cozy_bakery';

export type BarDishType =
  | 'craft_beer'
  | 'mojito'
  | 'fries'
  | 'negroni'
  | 'wings'
  | 'sliders';

export type RecipeId = DishType | BarDishType;
export type DishMasteryCounts = Record<RecipeId, number>;

export type DecorId =
  | 'plant'
  | 'neon'
  | 'jukebox'
  | 'aquarium'
  | 'bookshelf'
  | 'espresso'
  | 'fireplace'
  | 'chandelier';

export type BarDecorId = 'neon_cocktail' | 'velvet_rope' | 'dartboard' | 'bottle_display';
export type WallPlaqueId = 'golden_spatula' | 'platinum_record' | 'block_legend';
export type ArcadeCabinetTheme = 'spaceship' | 'fighter' | 'racing' | 'pinball';
export type FloorLayer = 1 | 2 | 3 | 'arcade';

export type WallpaperId = 'cream' | 'mint' | 'brick' | 'midnight';
export type FloorId = 'checker' | 'wood' | 'mint_tile' | 'marble';
export type TableDesignId = 'classic' | 'picnic' | 'slate' | 'sakura';
export type UniformId = 'bistro' | 'diner_red' | 'matcha' | 'gold';

export type BarWallId = 'velvet' | 'speakeasy' | 'cyber_neon' | 'rooftop_gold';
export type BarCounterStyleId = 'mahogany' | 'brass_marble' | 'neon_glass' | 'velvet_noir';
export type BarLightingId = 'fairy' | 'edison' | 'neon_tubes' | 'chandelier_lounge';

export type CustomerState =
  | 'ENTERING'
  | 'WAITING_FOR_ORDER'
  | 'EATING'
  | 'EXITING';

export type BarCustomerState =
  | 'ENTERING_F1'
  | 'CLIMBING_UP'
  | 'WALKING_TO_SEAT'
  | 'WAITING_FOR_DRINK'
  | 'ENJOYING'
  | 'DANCING'
  | 'WALKING_TO_STAIRS'
  | 'CLIMBING_DOWN'
  | 'EXITING_F1';

export type ChefState = 'IDLE' | 'COOKING';

export type WaiterState = 'IDLE' | 'TO_COUNTER' | 'DELIVERING' | 'RETURNING';

export type RobotState =
  | 'IDLE'
  | 'MOVING_TO_MESS'
  | 'CLIMBING_UP'
  | 'CLIMBING_DOWN'
  | 'CLEANING';

export type CleanerState =
  | 'ENTERING'
  | 'IDLE'
  | 'MOVING_TO_MESS'
  | 'CLIMBING_UP'
  | 'CLIMBING_DOWN'
  | 'CLEANING'
  | 'EXITING';

export type BouncerState =
  | 'ENTERING_F1'
  | 'CLIMBING_UP'
  | 'PATROL'
  | 'MOVING_TO_ROWDY'
  | 'INTERVENING'
  | 'WALKING_TO_EXIT'
  | 'CLIMBING_DOWN'
  | 'EXITING_F1';

export type RepairmanState =
  | 'ENTERING'
  | 'IDLE'
  | 'MOVING_TO_TARGET'
  | 'CLIMBING_UP'
  | 'CLIMBING_DOWN'
  | 'REPAIRING'
  | 'EXITING';

export type RepairTarget = 'stoves' | 'tables' | 'robot' | 'bar' | 'exterminator';

export type PestKind = 'rat' | 'insect';

export type BarTrashKind = 'bottle' | 'broken_glass' | 'vomit' | 'spilled_drink';

export type ExterminatorState = 'ENTERING' | 'IDLE' | 'CHASING' | 'SPRAYING' | 'EXITING';

export interface Customer {
  id: number;
  variant: number;
  x: number;
  y: number;
  seatIndex: number;
  dish: DishType;
  state: CustomerState;
  stateTimer: number;
  eatDuration: number;
  walkPhase: number;
  facing: 'left' | 'right';
  orderPlaced: boolean;
  served: boolean;
  blinkTimer: number;
  happyTimer: number;
  isRude: boolean;
  isVip?: boolean;
  vipRegular?: VipRegularType;
  patience: number;
  maxPatience: number;
  exitMode: 'happy' | 'angry';
  angryPuffTimer: number;
  stuckTimer?: number;
  hopTimer?: number;
  waitDotsTimer?: number;
}

export interface BarCustomer {
  id: number;
  variant: number;
  floor: 1 | 2;
  x: number;
  y: number;
  seatIndex: number;
  dish: BarDishType;
  state: BarCustomerState;
  stateTimer: number;
  enjoyDuration: number;
  danceDuration: number;
  danceTargetX: number;
  danceTipTimer: number;
  walkPhase: number;
  facing: 'left' | 'right';
  orderPlaced: boolean;
  served: boolean;
  isRude: boolean;
  isVip?: boolean;
  patience: number;
  maxPatience: number;
  exitMode: 'happy' | 'angry';
  angryPuffTimer?: number;
  calmedByBouncer?: boolean;
  stuckTimer?: number;
  hopTimer?: number;
  waitDotsTimer?: number;
}

export interface KitchenOrder {
  orderId: number;
  customerId: number;
  seatIndex: number;
  dish: DishType;
}

export interface BarOrder {
  orderId: number;
  customerId: number;
  seatIndex: number;
  dish: BarDishType;
}

export interface ReadyDish {
  orderId: number;
  customerId: number;
  seatIndex: number;
  dish: DishType;
  slotIndex: number;
  claimedByWaiterId: number | null;
  chefId?: number;
  chefStationIndex?: number;
}

export interface ReadyBarDish {
  orderId: number;
  customerId: number;
  seatIndex: number;
  dish: BarDishType;
  bartenderId: number;
  bartenderStationIndex: number;
  remainingSec: number;
}

export interface Chef {
  id: number;
  stationIndex: number;
  variant: number;
  x: number;
  y: number;
  state: ChefState;
  currentOrder: KitchenOrder | null;
  cookElapsed: number;
  cookDuration: number;
  animTimer: number;
  hopTimer?: number;
  boostTimer?: number;
  idleEmoteTimer?: number;
  wipeTimer?: number;
}

export interface Bartender {
  id: number;
  stationIndex: number;
  variant: number;
  x: number;
  y: number;
  state: 'IDLE' | 'MIXING';
  currentOrder: BarOrder | null;
  mixElapsed: number;
  mixDuration: number;
  animTimer: number;
  hopTimer?: number;
  boostTimer?: number;
  idleEmoteTimer?: number;
  wipeTimer?: number;
}

export interface Waiter {
  id: number;
  variant: number;
  homeOffset: number;
  x: number;
  y: number;
  state: WaiterState;
  targetOrderId: number | null;
  carryingDish: ReadyDish | null;
  carryingDishes?: ReadyDish[];
  targetX: number;
  walkPhase: number;
  facing: 'left' | 'right';
  pauseTimer: number;
  hopTimer?: number;
  boostTimer?: number;
  idleEmoteTimer?: number;
  wipeTimer?: number;
}

export type TakeoutCourierState = 'ENTERING' | 'WAITING_AT_WINDOW' | 'EXITING';

export interface TakeoutCourier {
  id: number;
  x: number;
  y: number;
  dish: DishType;
  state: TakeoutCourierState;
  stateTimer: number;
  waitElapsed: number;
  waitDuration: number;
  walkPhase: number;
  facing: 'left' | 'right';
  carryingBox: boolean;
  stuckTimer: number;
  hopTimer?: number;
}

export interface DinerCat {
  floor: 1 | 3;
  x: number;
  y: number;
  cushionX: number;
  targetX: number;
  state: 'SLEEPING' | 'STROLLING';
  stateTimer: number;
  nextActionSec: number;
  walkPhase: number;
  facing: 'left' | 'right';
  hopTimer: number;
  petCooldownSec: number;
}

export interface MessSpot {
  id: number;
  x: number;
  y: number;
  kind: 'spill' | 'crumbs' | 'cup';
  seatIndex: number;
  age: number;
}

export interface BarTrashSpot {
  id: number;
  x: number;
  y: number;
  kind: BarTrashKind;
  age: number;
}

export interface Robot {
  id: number;
  variant: 0 | 1;
  floor: 1 | 2;
  x: number;
  y: number;
  targetMessId: number | null;
  targetBarTrashId: number | null;
  targetX: number;
  targetY: number;
  state: RobotState;
  climbTimer: number;
  cleanElapsed: number;
  cleanDuration: number;
  animTimer: number;
  facing: 'left' | 'right';
  hopTimer?: number;
  boostTimer?: number;
}

export interface Cleaner {
  floor: 1 | 2;
  x: number;
  y: number;
  targetMessId: number | null;
  targetBarTrashId: number | null;
  targetX: number;
  targetY: number;
  state: CleanerState;
  climbTimer: number;
  cleanElapsed: number;
  cleanDuration: number;
  shiftRemainingSec: number;
  shiftDurationSec: number;
  animTimer: number;
  facing: 'left' | 'right';
}

export interface Bouncer {
  floor: 1 | 2;
  x: number;
  y: number;
  targetCustomerId: number | null;
  state: BouncerState;
  climbTimer: number;
  interveneElapsed: number;
  interveneDuration: number;
  isPermanent: boolean;
  shiftRemainingSec: number;
  shiftDurationSec: number;
  animTimer: number;
  facing: 'left' | 'right';
  hopTimer?: number;
  boostTimer?: number;
  idleEmoteTimer?: number;
}

export interface Repairman {
  floor: 1 | 2;
  x: number;
  y: number;
  targetSystem: 'stoves' | 'tables' | 'robot' | 'bar' | null;
  targetX: number;
  targetY: number;
  state: RepairmanState;
  climbTimer: number;
  repairElapsed: number;
  repairDuration: number;
  isPermanent: boolean;
  shiftRemainingSec: number;
  shiftDurationSec: number;
  animTimer: number;
  facing: 'left' | 'right';
}

export interface Pest {
  id: number;
  kind: PestKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 'left' | 'right';
  animTimer: number;
  dirTimer: number;
  targetedById: number | null;
  scared: boolean;
}

export interface PestTrap {
  id: number;
  kind: PestKind;
  x: number;
  y: number;
  chargesLeft: number;
  maxCharges: number;
  snapFlash: number;
}

export interface Exterminator {
  id: number;
  variant: number;
  homeOffset: number;
  x: number;
  y: number;
  targetPestId: number | null;
  state: ExterminatorState;
  sprayElapsed: number;
  sprayDuration: number;
  shiftRemainingSec: number;
  shiftDurationSec: number;
  animTimer: number;
  facing: 'left' | 'right';
}

export interface ConditionState {
  stoves: number; // 0..100
  tables: number; // 0..100
  robot: number; // 0..100
  bar: number; // 0..100 (2nd floor bar, speakers, dance floor)
  exterminator: number; // legacy compatibility
}

export interface StyleOwnership {
  wallpapers: WallpaperId[];
  floors: FloorId[];
  tables: TableDesignId[];
  uniforms: UniformId[];
  barWalls: BarWallId[];
  barCounters: BarCounterStyleId[];
  barLightings: BarLightingId[];
}

export interface ActiveStyles {
  wallpaper: WallpaperId;
  floor: FloorId;
  tableDesign: TableDesignId;
  uniform: UniformId;
  barWall: BarWallId;
  barCounter: BarCounterStyleId;
  barLighting: BarLightingId;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  kind:
    | 'steam'
    | 'coin'
    | 'heart'
    | 'sparkle'
    | 'note'
    | 'crumb'
    | 'anger'
    | 'bubble'
    | 'spray'
    | 'emote_note'
    | 'emote_dots'
    | 'emote_gold_heart'
    | 'emote_gold_star'
    | 'emote_happy'
    | 'emote_wipe';
  color: string;
  size: number;
  floor?: FloorLayer;
}

export interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  floor?: FloorLayer;
}

export interface SparkleArc {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  floor: 1 | 2;
}

export interface EmptyPlate {
  seatIndex: number;
  age: number;
  maxAge: number;
}

export interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

export type RooftopLightingId = 'fairy' | 'lanterns';
export type RooftopFloorId = 'wood' | 'stone';
export type RooftopGreeneryId = 'herbs' | 'bonsai';

export interface RooftopStyleState {
  lighting: RooftopLightingId;
  floor: RooftopFloorId;
  greenery: RooftopGreeneryId;
}

export interface RooftopVisitor {
  id: number;
  variant: number;
  isVip?: boolean;
  vipRegular?: VipRegularType;
  floor?: 2 | 3 | 'arcade';
  x: number;
  y: number;
  targetX: number;
  state:
    | 'WALKING_TO_STAIRS_2F'
    | 'CLIMBING_UP'
    | 'ENTERING'
    | 'RELAXING'
    | 'EXITING'
    | 'CLIMBING_DOWN';
  stateTimer: number;
  relaxDuration: number;
  walkPhase: number;
  facing: 1 | -1;
  baseOrderPayout: number;
  emoteTimer: number;
  stuckTimer?: number;
  hopTimer?: number;
}

export type ArcadeVisitorState =
  | 'CLIMBING_UP'
  | 'WALKING_TO_TOKENS'
  | 'GETTING_TOKENS'
  | 'WALKING_TO_MACHINE'
  | 'PLAYING'
  | 'EXITING'
  | 'CLIMBING_DOWN';

export interface ArcadeVisitor {
  id: number;
  variant: number;
  isVip?: boolean;
  floor: 2 | 'arcade';
  x: number;
  y: number;
  machineIndex: number; // 0..5 = arcade cabinet, -1 = claw machine
  state: ArcadeVisitorState;
  stateTimer: number;
  playDuration: number;
  walkPhase: number;
  facing: 'left' | 'right';
  emoteTimer: number;
  stuckTimer: number;
  hopTimer?: number;
  hasReplayed?: boolean;
}

export interface UpgradeState {
  chefSpeedLevel: number;
  menuLevel: number;
  tableLevel: number;
  stoveLevel: number;
  tipJarLevel: number;
  prepLevel: number;
  spaceLevel: number;
  tableCount: number;
  chefCount: number;
  waiterCount: number;
  robotHired: boolean;
  tidyBotCount: number;
  robotLevel: number;
  exterminatorCount: number;
  exterminatorLevel: number;
  sonicRepellerOwned: boolean;
  repairmanPermanent: boolean;
  decor: Record<DecorId, boolean>;
  ownedStyles: StyleOwnership;
  activeStyles: ActiveStyles;
  // 2nd Floor Bar & Lounge
  secondFloorUnlocked: boolean;
  barMenuLevel: number;
  barSpeedLevel: number;
  bartenderCount: number;
  barSeatCount: number;
  soundSystemLevel: number;
  danceFloorLevel: number;
  bouncerPermanent: boolean;
  barDecor: Record<BarDecorId, boolean>;
  // 3rd Floor Rooftop Patio
  rooftopUnlocked: boolean;
  rooftopGuitarist: boolean;
  rooftopStyle?: RooftopStyleState;
  // v1.4.0 Upgrades
  waiterTrayLevel?: number;
  takeoutWindowLevel?: number;
  hasAutoHarvester?: boolean;
  hasDinerCat?: boolean;
  // Late-game money sinks
  rooftopPlanterLevel?: number;
  wallPlaques?: WallPlaqueId[];
  // v1.5.0 3F Retro Arcade Floor
  hasArcadeFloor?: boolean;
  arcadeCabinets?: number;
  hasClawMachine?: boolean;
  arcadeRevenueLevel?: number;
  // v1.5.1 Expanded Arcade Games, Arcade Decor Perks & 4F Rooftop Atmosphere
  hasDancePad?: boolean;
  hasPinballMachine?: boolean;
  hasBasketballHoop?: boolean;
  hasArcadeNeonSign?: boolean;
  hasHighScoreBoard?: boolean;
  arcadeCarpetLevel?: number;
  hasArcadePosters?: boolean;
  hasGachaponTower?: boolean;
  hasNeonPalm?: boolean;
  hasTelescope?: boolean;
  hasFirePit?: boolean;
  hasBeehiveBox?: boolean;
  // v1.5.4 Establishment Status, Day Clock & Daily Staff Salaries (optional)
  dayNumber?: number;
  dayElapsedSec?: number;
  todayLedger?: DailyLedger;
  dailyStats?: DailyStatsSnapshot;
}

export interface DailyRevenueBreakdown {
  f1DinerCoins: number;
  f1TakeoutCoins: number;
  f2BarCoins: number;
  f3ArcadeCoins: number;
  f4RooftopCoins: number;
  vipAndJackpotTips: number;
}

export interface DailyExpenseBreakdown {
  staffSalaries: number;
  utilities: number;
  manualRepairs: number;
  donations: number;
  upgradesSpent: number;
}

export interface DailyLedger {
  revenue: DailyRevenueBreakdown;
  expenses: DailyExpenseBreakdown;
}

export interface DailyStatsSnapshot {
  dayNumber: number;
  revenueByFloor: DailyRevenueBreakdown;
  expensesByCategory: DailyExpenseBreakdown;
  totalRevenue: number;
  salariesPaid: number;
  utilitiesPaid: number;
  operatingExpenses: number;
  netProfit: number;
}

export interface PayrollToastNotice {
  dayNumber: number;
  payrollPaid: number;
  netProfit: number;
}

export interface PayrollRosterItem {
  key: string;
  role: string;
  floorTag: '1F' | '2F' | '4F' | 'All';
  count: number;
  wagePerDay: number;
  subtotal: number;
  active: boolean;
  note?: string;
}

export interface UtilityLineItem {
  floorTag: '1F' | '2F' | '3F' | '4F';
  label: string;
  cost: number;
  unlocked: boolean;
}

export interface StatusPercentageRow {
  key: string;
  label: string;
  valueText: string;
  kind: 'additive' | 'multiplicative' | 'status' | 'rate';
  active: boolean;
  tone: 'amber' | 'green' | 'purple' | 'cyan' | 'rose' | 'neutral';
  detail?: string;
}

export interface EstablishmentStatusReport {
  dayNumber: number;
  dayElapsedSec: number;
  dayDurationSec: number;
  dayProgressPct: number;
  today: {
    revenueByFloor: DailyRevenueBreakdown;
    expensesByCategory: DailyExpenseBreakdown;
    totalRevenue: number;
    operatingExpensesSoFar: number;
    projectedOperatingExpenses: number;
    netSoFar: number;
    projectedEndOfDayNet: number;
  };
  yesterday: DailyStatsSnapshot | null;
  payroll: {
    roster: PayrollRosterItem[];
    totalSalaries: number;
    utilities: UtilityLineItem[];
    totalUtilities: number;
    totalProjectedDailyExpenses: number;
  };
  percentages: {
    floor1: StatusPercentageRow[];
    floor2: StatusPercentageRow[];
    floor3: StatusPercentageRow[];
    floor4AndGlobal: StatusPercentageRow[];
    effective1FRecipeMult: number;
    effective2FRecipeMult: number;
    effective3FArcadeMult: number;
  };
}

export interface SavedProgress {
  coins: number;
  xp: number;
  level: number;
  dishesServed: number;
  barOrdersServed?: number;
  walkouts: number;
  unsatisfaction?: number;
  condition: ConditionState;
  upgrades: UpgradeState;
  muted: boolean;
  soundMode?: SoundMode;
  lastSavedAt?: number;
  coinCarry?: number;
  // Living Diner & Prestige persisted fields
  dinerName?: string;
  weatherSetting?: WeatherSetting;
  dishMastery?: Partial<DishMasteryCounts>;
  crew?: Partial<CrewCustomization>;
  prestigeLevel?: number;
  storefrontTheme?: StorefrontThemeId;
  lifetimeCustomersServed?: number;
  // v1.3.0 Living Rooftop, Pomodoro persistence & subtle onboarding badges
  focusMode?: FocusMode;
  focusRemainingSec?: number;
  breakRushRemainingSec?: number;
  breakRushTier?: BreakRushTier;
  freshHarvestRemainingSec?: number;
  seenUnlocks?: string[];
  barStools?: number;
  tidyBotCount?: number;
  // v1.4.0 Upgrades (backward-compatible optional fields)
  waiterTrayLevel?: number;
  takeoutWindowLevel?: number;
  hasAutoHarvester?: boolean;
  hasDinerCat?: boolean;
  takeoutOrdersServed?: number;
  // Late-game money sinks (backward-compatible optional fields)
  rooftopPlanterLevel?: number;
  wallPlaques?: WallPlaqueId[];
  mealsDonated?: number;
  donationTier?: number;
  // v1.5.0 3F Retro Arcade Floor (backward-compatible optional fields)
  hasArcadeFloor?: boolean;
  arcadeCabinets?: number;
  hasClawMachine?: boolean;
  arcadeRevenueLevel?: number;
  arcadePlaysCompleted?: number;
  // v1.5.1 Expanded Arcade Games, Arcade Decor Perks & 4F Rooftop Atmosphere (optional)
  hasDancePad?: boolean;
  hasPinballMachine?: boolean;
  hasBasketballHoop?: boolean;
  hasArcadeNeonSign?: boolean;
  hasHighScoreBoard?: boolean;
  arcadeCarpetLevel?: number;
  hasArcadePosters?: boolean;
  hasGachaponTower?: boolean;
  hasNeonPalm?: boolean;
  hasTelescope?: boolean;
  hasFirePit?: boolean;
  hasBeehiveBox?: boolean;
  // v1.5.4 Establishment Status, Day Clock & Daily Staff Salaries (optional)
  dayNumber?: number;
  dayElapsedSec?: number;
  todayLedger?: DailyLedger;
  dailyStats?: DailyStatsSnapshot;
}

export interface DailyRevenueBreakdown {
  f1DinerCoins: number;
  f1TakeoutCoins: number;
  f2BarCoins: number;
  f3ArcadeCoins: number;
  f4RooftopCoins: number;
  vipAndJackpotTips: number;
}

export interface DailyExpenseBreakdown {
  staffSalaries: number;
  utilities: number;
  manualRepairs: number;
  donations: number;
  upgradesSpent: number;
}

export interface DailyLedger {
  revenue: DailyRevenueBreakdown;
  expenses: DailyExpenseBreakdown;
}

export interface DailyStatsSnapshot {
  dayNumber: number;
  revenueByFloor: DailyRevenueBreakdown;
  expensesByCategory: DailyExpenseBreakdown;
  totalRevenue: number;
  salariesPaid: number;
  utilitiesPaid: number;
  operatingExpenses: number;
  netProfit: number;
}

export interface PayrollToastNotice {
  dayNumber: number;
  payrollPaid: number;
  netProfit: number;
}

export interface PayrollRosterItem {
  key: string;
  role: string;
  floorTag: '1F' | '2F' | '4F' | 'All';
  count: number;
  wagePerDay: number;
  subtotal: number;
  active: boolean;
  note?: string;
}

export interface UtilityLineItem {
  floorTag: '1F' | '2F' | '3F' | '4F';
  label: string;
  cost: number;
  unlocked: boolean;
}

export interface StatusPercentageRow {
  key: string;
  label: string;
  valueText: string;
  kind: 'additive' | 'multiplicative' | 'status' | 'rate';
  active: boolean;
  tone: 'amber' | 'green' | 'purple' | 'cyan' | 'rose' | 'neutral';
  detail?: string;
}

export interface EstablishmentStatusReport {
  dayNumber: number;
  dayElapsedSec: number;
  dayDurationSec: number;
  dayProgressPct: number;
  today: {
    revenueByFloor: DailyRevenueBreakdown;
    expensesByCategory: DailyExpenseBreakdown;
    totalRevenue: number;
    operatingExpensesSoFar: number;
    projectedOperatingExpenses: number;
    netSoFar: number;
    projectedEndOfDayNet: number;
  };
  yesterday: DailyStatsSnapshot | null;
  payroll: {
    roster: PayrollRosterItem[];
    totalSalaries: number;
    utilities: UtilityLineItem[];
    totalUtilities: number;
    totalProjectedDailyExpenses: number;
  };
  percentages: {
    floor1: StatusPercentageRow[];
    floor2: StatusPercentageRow[];
    floor3: StatusPercentageRow[];
    floor4AndGlobal: StatusPercentageRow[];
    effective1FRecipeMult: number;
    effective2FRecipeMult: number;
    effective3FArcadeMult: number;
  };
}

export interface HudSnapshot {
  coins: number;
  xp: number;
  xpForNextLevel: number;
  level: number;
  dishesServed: number;
  barOrdersServed: number;
  walkouts: number;
  unsatisfaction: number; // 0..100
  unsatisfactionLabel: string;
  unsatisfactionTipPenaltyPct: number;
  walkoutCoinPenalty: number;
  cleanliness: number; // 0..100
  messCount: number;
  pestCount: number;
  ratCount: number;
  insectCount: number;
  condition: ConditionState;
  upgrades: UpgradeState;
  muted: boolean;
  soundMode: SoundMode;
  paused: boolean;
  welcomeBackNotice: { coins: number; minutes: number } | null;
  unlockedDishes: DishType[];
  dishValues: Record<DishType, number>;
  cookTimeSec: number;
  robotCleanTimeSec: number;
  exterminatorSprayTimeSec: number;
  rudePatienceSec: number;
  tableTipBonusPct: number;
  stoveValueBonusPct: number;
  tipJarBonusPct: number;
  prepSpeedBonusPct: number;
  challengeLabel: string;
  rushActive: boolean;
  rushRemainingSec: number;
  nextChefUpgradeCost: number | null;
  nextMenuUpgradeCost: number | null;
  nextMenuUpgradeLabel: string | null;
  nextTableUpgradeCost: number | null;
  nextStoveUpgradeCost: number | null;
  nextTipJarCost: number | null;
  nextPrepCost: number | null;
  spaceMaxTables: number;
  spaceWidthPx: number;
  nextSpaceUpgradeCost: number | null;
  nextSpaceLabel: string | null;
  nextSpaceMaxTables: number | null;
  nextSpaceWidthPx: number | null;
  tableCapacityFull: boolean;
  nextTableCost: number | null;
  nextChefHireCost: number | null;
  nextWaiterHireCost: number | null;
  waiterTrayLevel: number;
  waiterTrayCapacity: number;
  nextWaiterTrayCost: number | null;
  takeoutWindowLevel: number;
  takeoutFeeBonusPct: number;
  nextTakeoutWindowCost: number | null;
  takeoutOrdersServed: number;
  hasAutoHarvester: boolean;
  canBuyAutoHarvester: boolean;
  hasDinerCat: boolean;
  canBuyDinerCat: boolean;
  catPetReady: boolean;
  // Late-game money sinks HUD state
  rooftopPlanterLevel: number;
  rooftopPlanterBonusPct: number;
  nextRooftopPlanterCost: number | null;
  nextRooftopPlanterLabel: string | null;
  canBuyRooftopPlanter: boolean;
  wallPlaques: WallPlaqueId[];
  mealsDonated: number;
  donationTier: number;
  nextDonationCost: number;
  canDonateMeals: boolean;
  // v1.5.0 3F Retro Arcade HUD state
  hasArcadeFloor: boolean;
  canUnlockArcade: boolean;
  arcadeMilestoneMet: boolean;
  arcadeCabinets: number;
  nextArcadeCabinetCost: number | null;
  hasClawMachine: boolean;
  canBuyClawMachine: boolean;
  arcadeRevenueLevel: number;
  arcadeRevenueLabel: string;
  arcadeBasePayout: number;
  arcadeJackpotBonus: number;
  nextArcadeRevenueCost: number | null;
  nextArcadeRevenueLabel: string | null;
  arcadePlaysCompleted: number;
  activeArcadePlayers: number;
  // v1.5.1 Arcade Games, Decor Perks & 4F Rooftop Atmosphere HUD state
  hasDancePad: boolean;
  canBuyDancePad: boolean;
  hasPinballMachine: boolean;
  canBuyPinballMachine: boolean;
  hasBasketballHoop: boolean;
  canBuyBasketballHoop: boolean;
  hasArcadeNeonSign: boolean;
  canBuyArcadeNeonSign: boolean;
  hasHighScoreBoard: boolean;
  canBuyHighScoreBoard: boolean;
  arcadeCarpetLevel: number;
  arcadeCarpetLabel: string;
  nextArcadeCarpetCost: number | null;
  hasArcadePosters: boolean;
  canBuyArcadePosters: boolean;
  hasGachaponTower: boolean;
  canBuyGachaponTower: boolean;
  hasNeonPalm: boolean;
  canBuyNeonPalm: boolean;
  hasTelescope: boolean;
  canBuyTelescope: boolean;
  hasFirePit: boolean;
  canBuyFirePit: boolean;
  hasBeehiveBox: boolean;
  canBuyBeehiveBox: boolean;
  cleanerActive: boolean;
  cleanerRemainingSec: number;
  repairmanActive: boolean;
  repairmanPermanent: boolean;
  repairmanRemainingSec: number;
  nextRobotUpgradeCost: number | null;
  tidyBotCount: number;
  canHireSecondRobot: boolean;
  sonicRepellerZapIntervalSec: number;
  exterminatorActive: boolean;
  exterminatorRemainingSec: number;
  exterminatorShiftDurationSec: number;
  exterminatorDeterrentPct: number;
  bugTrapCooldownSec: number;
  ratTrapCooldownSec: number;
  activeBugTraps: number;
  activeRatTraps: number;
  nextExterminatorHireCost: number | null;
  nextExterminatorUpgradeCost: number | null;
  sonicRepellerOwned: boolean;
  // 2nd Floor Bar & Lounge HUD state
  secondFloorUnlocked: boolean;
  canUnlockSecondFloor: boolean;
  stairsSpaceMet: boolean;
  hasFiveStarPlaque: boolean;
  unlockedBarDishes: BarDishType[];
  barDishValues: Record<BarDishType, number>;
  barMixTimeSec: number;
  nextBarMenuCost: number | null;
  nextBarMenuLabel: string | null;
  nextBarSpeedCost: number | null;
  nextBarSeatCost: number | null;
  maxBarStoolsForLayout: number;
  nextBartenderCost: number | null;
  nextSoundSystemCost: number | null;
  soundSystemBonusPct: number;
  nextDanceFloorCost: number | null;
  danceFloorBonusPct: number;
  activeDancers: number;
  barTrashCount: number;
  barRudeUnlocked: boolean;
  barTrashUnlocked: boolean;
  bouncerActive: boolean;
  bouncerPermanent: boolean;
  bouncerRemainingSec: number;
  repairCosts: {
    stoves: number;
    tables: number;
    robot: number;
    bar: number;
    exterminator: number;
    total: number;
  };
  needsAttention: boolean;
  canAffordAny: boolean;
  // Living Diner & Prestige HUD state
  dinerName: string;
  timeOfDay: TimeOfDay;
  weatherSetting: WeatherSetting;
  resolvedWeather: ResolvedWeather;
  dishMastery: DishMasteryCounts;
  highestMasteryStars: number;
  masteredRecipeCount: number;
  goldenReviewRemainingSec: number;
  focusMode: FocusMode;
  focusRemainingSec: number;
  breakRushRemainingSec: number;
  breakRushTier: BreakRushTier;
  crew: CrewCustomization;
  rooftopUnlocked: boolean;
  rooftopGuitarist: boolean;
  rooftopStyle: RooftopStyleState;
  freshHarvestRemainingSec: number;
  herbSparkleReady: boolean;
  canUnlockRooftop: boolean;
  rooftopMilestoneMet: boolean;
  prestigeLevel: number;
  prestigeTipBonusPct: number;
  storefrontTheme: StorefrontThemeId;
  canPrestige: boolean;
  lifetimeCustomersServed: number;
  dayNumber: number;
  dayProgressPct: number;
  payrollNotice: PayrollToastNotice | null;
  unseenDots: {
    any: boolean;
    upgrades: boolean;
    bar: boolean;
    style: boolean;
    crew: boolean;
  };
}

export interface DinerLayout {
  width: number;
  height: number; // Floor 1 logical height (80)
  totalLogicalHeight: number; // 80 (1F), 160 (2F), 204 (2F+Roof), 228 (3F Arcade), or 272 (4F full)
  arcadeOffsetY: number; // 0 (no rooftop) or 44 (when 4F rooftop active)
  floor2OffsetY: number; // arcadeOffsetY + (arcadeActive ? 68 : 0)
  floor1OffsetY: number; // floor2OffsetY + (secondFloorActive ? 80 : 0)
  secondFloorActive: boolean;
  arcadeActive: boolean;
  rooftopActive: boolean;
  roomLeftX: number;
  roomRightX: number;
  roomWidth: number;
  doorLeftX: number;
  doorRightX: number;
  counterLeftX: number;
  counterRightX: number;
  stovePositions: number[];
  pickupX: number;
  seatPositions: number[];
  plantX: number;
  neonX: number;
  jukeboxX: number;
  aquariumX: number;
  bookshelfX: number;
  fireplaceX: number;
  chandelierX: number;
  // Floor 1 vertical layout lanes (seating row shifted up, dedicated front walkway aisle)
  floor1TableY: number;
  floor1SeatY: number;
  floor1WalkY: number;
  // 2nd Floor layout anchors
  stairsX: number;
  stairs2FRightX: number;
  barCounterLeftX: number;
  barCounterRightX: number;
  bartenderPositions: number[];
  barSeatPositions: number[];
  floor2StoolTopY: number;
  floor2SeatY: number;
  floor2WalkY: number;
  soundSystemX: number;
  danceFloorLeftX: number;
  danceFloorWidth: number;
  // 3rd Floor Retro Arcade anchors
  arcadeWalkY: number;
  arcadePlayY: number;
  stairs3FLeftX: number;
  tokenMachineX: number;
  gachaponX: number;
  neonPalmX: number;
  clawMachineX: number;
  dancePadX: number;
  pinballX: number;
  basketballX: number;
  arcadeCabinetPositions: number[];
  // 4th Floor Rooftop anchors
  rooftopGuitaristX: number;
  telescopeX: number;
  firePitX: number;
  beehiveX: number;
}
