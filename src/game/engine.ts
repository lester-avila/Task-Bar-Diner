import {
  ARCADE_CARPET_TIERS,
  ARCADE_FLOOR_LOGICAL_HEIGHT,
  ARCADE_JACKPOT_CHANCE,
  ARCADE_JACKPOT_MOOD_BOOST,
  ARCADE_MOOD_BOOST,
  ARCADE_NEON_ARRIVAL_BONUS,
  ARCADE_NEON_SIGN_COST,
  ARCADE_POSTERS_COST,
  ARCADE_POSTERS_PAYOUT_BONUS_PCT,
  ARCADE_REVENUE_TIERS,
  ARCADE_UNLOCK_COST,
  ARCADE_UNLOCK_LEVEL,
  AUTO_HARVESTER_COST,
  BAR_COUNTER_OPTIONS,
  BAR_DECOR_ITEMS,
  BAR_DISHES,
  BAR_LIGHTING_OPTIONS,
  BAR_MENU_TIERS,
  BAR_RUDE_UNLOCK_LEVEL,
  BAR_SPEED_TIERS,
  BAR_TRASH_UNLOCK_LEVEL,
  BAR_WALL_OPTIONS,
  BASKETBALL_HOOP_COST,
  BASKETBALL_PAYOUT_MULTIPLIER,
  BASKETBALL_SWISH_BONUS_PCT,
  BEEHIVE_BOX_COST,
  BOUNCER_HIRE_COST,
  BOUNCER_MAX_SHIFT_SEC,
  BOUNCER_MOVE_SPEED,
  BOUNCER_PATIENCE_BONUS,
  BOUNCER_PERMANENT_COST,
  BOUNCER_SHIFT_DURATION_SEC,
  BREAK_RUSH_DEEP_DURATION_SEC,
  BREAK_RUSH_DEEP_MIN_BONUS_PCT,
  BREAK_RUSH_DEEP_MULTIPLIER,
  BREAK_RUSH_DURATION_SEC,
  BREAK_RUSH_MIN_BONUS_PCT,
  BREAK_RUSH_MULTIPLIER,
  BUG_TRAP_CHARGES,
  BUG_TRAP_COOLDOWN_SEC,
  BUG_TRAP_COST,
  CHEF_SPEED_TIERS,
  CLEANER_CLEAN_TIME_SEC,
  CLEANER_HIRE_COST,
  CLEANER_MAX_SHIFT_SEC,
  CLEANER_MOVE_SPEED,
  CLEANER_SHIFT_DURATION_SEC,
  CLAW_JACKPOT_CHANCE,
  CLAW_MACHINE_COST,
  CLAW_PAYOUT_MULTIPLIER,
  computeProjectedDailyExpenses,
  COZY_REGULAR_XP_BURST,
  createEmptyDailyLedger,
  createInitialActiveStyles,
  createInitialCrew,
  createInitialDishMastery,
  createInitialOwnedStyles,
  createInitialRooftopStyle,
  createInitialUpgrades,
  DANCE_FLOOR_TIERS,
  DANCE_PAD_COST,
  DANCE_PAD_PAYOUT_MULTIPLIER,
  DAY_DURATION_SEC,
  DECOR_ITEMS,
  DEFAULT_DINER_NAME,
  DINER_CAT_COST,
  DINER_CAT_MOOD_BOOST,
  DINER_CAT_PET_COOLDOWN_SEC,
  DONATION_MEALS_PER_DRIVE,
  EXTERMINATOR_HIRE_COST,
  EXTERMINATOR_MAX_SHIFT_SEC,
  EXTERMINATOR_TIERS,
  FIRE_PIT_COST,
  FIVE_STAR_BONUS_PCT,
  FIVE_STAR_UNLOCK_LEVEL,
  FLOOR1_WAITER_Y,
  FLOOR_OPTIONS,
  FOCUS_BLOCK_SECONDS,
  FRESH_HARVEST_BONUS_PCT,
  FRESH_HARVEST_DURATION_SEC,
  GACHAPON_TIP_CHANCE,
  GACHAPON_TIP_MAX,
  GACHAPON_TIP_MIN,
  GACHAPON_TOWER_COST,
  getArcadeCarpetTier,
  getArrivalPaceMultiplier,
  getArcadeRevenueTier,
  getAutomationMoodSupport,
  getBarDishValue,
  getBarDishValueRaw,
  getBarMixTimeSec,
  getBarRudeSpawnChance,
  getBarSpeedTier,
  getBarTrashChance,
  getChallengeLabel,
  getCharityMilestone,
  getCookTimeSec,
  getDanceFloorTier,
  getDishMasteryBonusPct,
  getDishMasteryStars,
  getDishValue,
  getDishValueRaw,
  getDishXp,
  getEffectiveTipJarBonusPct,
  getExterminatorDeterrentPct,
  getExterminatorShiftDurationSec,
  getExterminatorSprayTimeSec,
  getExterminatorTier,
  getLevelUnlockMessage,
  getMinSpaceLevelForTables,
  getNextArcadeCabinetCost,
  getNextArcadeCarpetCost,
  getNextArcadeRevenueCost,
  getNextBarSeatCost,
  getNextBartenderCost,
  getNextChefHireCost,
  getNextDonationCost,
  getNextRooftopPlanterCost,
  getNextTableCost,
  getNextTakeoutWindowCost,
  getNextWaiterHireCost,
  getNextWaiterTrayCost,
  getPestUnlockStage,
  getPrepCost,
  getPrepSpeedBonusPct,
  getPrepTipBonusPct,
  getRecipeDisplayName,
  getRepairCost,
  getRobotCleanTimeSec,
  getRobotSpotlessAuraPct,
  getRobotTier,
  getRooftopPlanterTier,
  getRudePatienceSec,
  getRudeSpawnChance,
  getRushCooldownSec,
  getSonicRepellerZapIntervalSec,
  getSoundSystemTier,
  getSpaceTier,
  getSpillChance,
  getStorefrontTheme,
  getStoveTier,
  getTableTier,
  getTakeoutWindowTier,
  getTimeOfDay,
  getTipJarBonusPct,
  getTipJarCost,
  getUnlockedBarDishes,
  getUnlockedDishes,
  getUnsatisfactionEffects,
  getWaiterSpeed,
  getWaiterTrayTier,
  getWalkoutCoinPenalty,
  getWearMultiplier,
  getXpForNextLevel,
  GOLDEN_HONEY_BONUS_PCT,
  GOLDEN_HONEY_DROP_INTERVAL_SEC,
  GOLDEN_REVIEW_DURATION_SEC,
  GOLDEN_REVIEW_MULTIPLIER,
  HAPPY_HOUR_TIP_MULTIPLIER,
  HAPPY_HOUR_UNLOCK_LEVEL,
  HERB_HARVEST_COOLDOWN_SEC,
  HIGH_SCORE_BOARD_COST,
  HIGH_SCORE_BOARD_JACKPOT_BONUS,
  MAX_ARCADE_CABINETS,
  MAX_ARCADE_CARPET_LEVEL,
  MAX_ARCADE_REVENUE_LEVEL,
  MAX_BAR_SEATS,
  MAX_BAR_TRASH,
  MAX_BARTENDERS,
  MAX_CHEFS,
  MAX_EXTERMINATORS,
  MAX_MESS_SPOTS,
  MAX_PESTS,
  MAX_ROBOTS,
  MAX_ROOFTOP_PLANTER_LEVEL,
  MAX_SMALL_PERK_LEVEL,
  MAX_TABLES,
  MAX_TAKEOUT_WINDOW_LEVEL,
  MAX_WAITERS,
  MAX_WAITER_TRAY_LEVEL,
  MENU_TIERS,
  MIN_ARCADE_CABINETS,
  MIN_BAR_SEATS,
  MIN_TABLES,
  NEON_PALM_COST,
  NEON_PALM_REPLAY_BONUS_CHANCE,
  PEST_BOUNTY,
  PINBALL_MACHINE_COST,
  PINBALL_PAYOUT_MULTIPLIER,
  PIXEL_SCALE,
  PRESTIGE_MIN_LEVEL,
  PRESTIGE_TIP_BONUS_PER_LEVEL_PCT,
  RAT_TRAP_CHARGES,
  RAT_TRAP_COOLDOWN_SEC,
  RAT_TRAP_COST,
  AWAY_MAX_SECONDS,
  AWAY_MIN_SECONDS,
  AWAY_RATE_MULTIPLIER,
  REPAIRMAN_HIRE_COST,
  REPAIRMAN_MAX_SHIFT_SEC,
  REPAIRMAN_MOVE_SPEED,
  REPAIRMAN_PERMANENT_COST,
  REPAIRMAN_REPAIR_TIME_SEC,
  REPAIRMAN_SHIFT_DURATION_SEC,
  resolveWeather,
  ROBOT_2_HIRE_COST,
  ROBOT_HIRE_COST,
  ROBOT_TIERS,
  ROOFTOP_FLOOR_OPTIONS,
  ROOFTOP_GREENERY_OPTIONS,
  ROOFTOP_HERB_BONUS_PCT,
  ROOFTOP_LIGHTING_OPTIONS,
  ROOFTOP_LOGICAL_HEIGHT,
  ROOFTOP_PLANTER_TIERS,
  ROOFTOP_UNLOCK_COST,
  ROOFTOP_UNLOCK_LEVEL,
  RUDE_TIP_MULTIPLIER,
  RUSH_DURATION_SEC,
  RUSH_PACE_MULTIPLIER,
  RUSH_TIP_MULTIPLIER,
  RUSH_UNLOCK_LEVEL,
  SLEEPY_DEV_TIP_MULTIPLIER,
  SONIC_REPELLER_COST,
  SONIC_REPELLER_DETERRENT_MULT,
  SONIC_REPELLER_ZAP_INTERVAL_SEC,
  SOUND_SYSTEM_TIERS,
  SPACE_TIERS,
  STAFF_COLOR_PRESETS,
  STAFF_HAT_OPTIONS,
  STAIRS_MIN_SPACE_LEVEL,
  STAIRS_UNLOCK_COST,
  STAIRS_UNLOCK_LEVEL,
  STORAGE_KEY,
  STOREFRONT_THEMES,
  STOVE_TIERS,
  TABLE_DESIGN_OPTIONS,
  TABLE_TIERS,
  TELESCOPE_COST,
  TRAP_CATCH_BOUNTY,
  TRAP_MAX_ACTIVE_PER_KIND,
  UNIFORM_OPTIONS,
  UNSATISFACTION_WALKOUT_GAIN,
  VIP_REGULAR_SPAWN_CHANCE,
  VIP_SPAWN_CHANCE,
  VIP_TIP_MULTIPLIER,
  VIP_UNLOCK_LEVEL,
  VIP_XP_BONUS,
  WALKOUT_COIN_FLOOR,
  WALL_PLAQUES,
  WALLPAPER_OPTIONS,
} from './config';
import {
  computeDinerLayout,
  computeReadyDishPositions,
  getMaxBarStoolsForLayout,
  renderDinerScene,
} from './renderer';
import { soundEngine } from './sound';
import { CUSTOMER_VARIANT_COUNT } from './sprites';
import type {
  ArcadeVisitor,
  BarCounterStyleId,
  BarCustomer,
  BarDecorId,
  BarDishType,
  BarLightingId,
  BarOrder,
  BarTrashKind,
  BarTrashSpot,
  BarWallId,
  Bartender,
  Bouncer,
  BreakRushTier,
  Chef,
  Cleaner,
  ConditionState,
  CrewCustomization,
  Customer,
  DailyLedger,
  DailyStatsSnapshot,
  DecorId,
  DinerCat,
  DinerLayout,
  DishMasteryCounts,
  DishType,
  EmptyPlate,
  EstablishmentStatusReport,
  Exterminator,
  FloatingText,
  FloorId,
  FloorLayer,
  FocusMode,
  HudSnapshot,
  KitchenOrder,
  MessSpot,
  Particle,
  PayrollToastNotice,
  Pest,
  PestKind,
  PestTrap,
  ReadyBarDish,
  ReadyDish,
  RecipeId,
  Repairman,
  RepairTarget,
  ResolvedWeather,
  Robot,
  RooftopStyleState,
  RooftopVisitor,
  SavedProgress,
  ShootingStar,
  SoundMode,
  SparkleArc,
  StaffMemberStyle,
  StaffRole,
  StatusPercentageRow,
  StorefrontThemeId,
  TableDesignId,
  TakeoutCourier,
  TimeOfDay,
  UniformId,
  UpgradeState,
  VipRegularType,
  Waiter,
  WallPlaqueId,
  WallpaperId,
  WeatherSetting,
} from './types';

type HudListener = (snapshot: HudSnapshot) => void;

export class DinerEngine {
  private logicalWidth: number;
  private layout: DinerLayout;
  private time = 0;
  private nextCustomerId = 1;
  private nextOrderId = 1;
  private nextMessId = 1;
  private nextPestId = 1;
  private nextTrapId = 1;
  private nextBarCustomerId = 1;
  private nextBarOrderId = 1;
  private nextBarTrashId = 1;

  private _coins = 30;
  private coinSpendBucket:
    | 'upgradesSpent'
    | 'manualRepairs'
    | 'tempStaffAndTraps'
    | 'walkoutPenalties'
    | 'donations'
    | 'ignore' = 'upgradesSpent';
  private get coins(): number {
    return this._coins;
  }
  private set coins(next: number) {
    const delta = next - this._coins;
    if (delta < 0 && this.coinSpendBucket !== 'ignore') {
      const prev = this.todayLedger.expenses[this.coinSpendBucket] ?? 0;
      this.todayLedger.expenses[this.coinSpendBucket] = prev + -delta;
    }
    this._coins = next;
  }
  private coinCarry = 0;
  private dayNumber = 1;
  private dayElapsedSec = 0;
  private lastEmittedDayProgressPct = 0;
  private todayLedger: DailyLedger = createEmptyDailyLedger();
  private yesterdayStats: DailyStatsSnapshot | null = null;
  private payrollNotice: PayrollToastNotice | null = null;
  private payrollNoticeTimer = 0;
  private hasSeenWelcomeNote = false;
  private xp = 0;
  private level = 1;
  private dishesServed = 0;
  private barOrdersServed = 0;
  private walkouts = 0;
  private unsatisfaction = 0; // 0..100
  private lastEmittedUnsat = 0;
  private condition: ConditionState = {
    stoves: 100,
    tables: 100,
    robot: 100,
    bar: 100,
    exterminator: 100,
  };
  private upgrades: UpgradeState = createInitialUpgrades();
  private muted = false;
  private soundMode: SoundMode = 'normal';
  private paused = false;
  private welcomeBackNotice: { coins: number; minutes: number } | null = null;
  private saveDirty = false;
  private saveDebounceTimer = 0;

  // Living Diner & Prestige state
  private dinerName = DEFAULT_DINER_NAME;
  private weatherSetting: WeatherSetting = 'auto';
  private timeOfDay: TimeOfDay = getTimeOfDay();
  private resolvedWeather: ResolvedWeather = resolveWeather('auto');
  private clockSyncTimer = 0;
  private dishMastery: DishMasteryCounts = createInitialDishMastery();
  private goldenReviewRemainingSec = 0;
  private lastEmittedGoldenSec = 0;
  private focusMode: FocusMode = 'off';
  private focusRemainingSec = 0;
  private lastEmittedFocusSec = 0;
  private breakRushRemainingSec = 0;
  private lastEmittedBreakSec = 0;
  private breakRushTier: BreakRushTier = 'standard';
  private crew: CrewCustomization = createInitialCrew();
  private prestigeLevel = 0;
  private storefrontTheme: StorefrontThemeId = 'retro_diner';
  private lifetimeCustomersServed = 0;
  private rooftopNoteTimer = 1.8;
  private nextRooftopVisitorId = 1;
  private rooftopVisitors: RooftopVisitor[] = [];
  private herbSparkleReady = true;
  private herbCooldownSec = 0;
  private freshHarvestRemainingSec = 0;
  private lastEmittedHarvestSec = 0;
  private focusSaveTickTimer = 0;
  private seenUnlocks = new Set<string>();

  private customers: Customer[] = [];
  private orderQueue: KitchenOrder[] = [];
  private readyDishes: ReadyDish[] = [];
  private readyBarDishes: ReadyBarDish[] = [];
  private messSpots: MessSpot[] = [];
  private robots: Robot[] = [];
  private cleaner: Cleaner | null = null;
  private lastEmittedCleanerSec = 0;
  private repairman: Repairman | null = null;
  private lastEmittedRepairmanSec = 0;
  private pests: Pest[] = [];
  private pestTraps: PestTrap[] = [];
  private bugTrapCooldown = 0;
  private ratTrapCooldown = 0;
  private lastEmittedTrapKey = '';
  private exterminators: Exterminator[] = [];
  private lastEmittedExtSec = 0;
  private sonicRepellerTimer = SONIC_REPELLER_ZAP_INTERVAL_SEC;
  private particles: Particle[] = [];
  private floatingTexts: FloatingText[] = [];
  private sparkleArcs: SparkleArc[] = [];
  private emptyPlates: EmptyPlate[] = [];
  private takeoutCourier: TakeoutCourier | null = null;
  private nextCourierId = 1;
  private takeoutSpawnTimer = 5.5;
  private takeoutOrdersServed = 0;
  private dinerCat: DinerCat | null = null;
  private mealsDonated = 0;
  private donationTier = 0;

  // 3rd Floor Retro Arcade runtime
  private arcadeVisitors: ArcadeVisitor[] = [];
  private nextArcadeVisitorId = 1;
  private arcadeSpawnTimer = 1.6;
  private arcadePlaysCompleted = 0;

  // 4th Floor Rooftop Atmosphere transient timers
  private shootingStars: ShootingStar[] = [];
  private shootingStarCooldown = 14;
  private honeyHarvestTimer = GOLDEN_HONEY_DROP_INTERVAL_SEC;

  private chefs: Chef[] = [];
  private waiters: Waiter[] = [];

  // 2nd Floor Bar & Lounge runtime
  private bartenders: Bartender[] = [];
  private barCustomers: BarCustomer[] = [];
  private barOrderQueue: BarOrder[] = [];
  private barTrash: BarTrashSpot[] = [];
  private bouncer: Bouncer | null = null;
  private lastEmittedBouncerSec = 0;
  private barSpawnTimer = 2.0;
  private soundNoteTimer = 1.4;

  private spawnTimer = 0.6;
  private pestSpawnTimer = 20;
  private rushActive = false;
  private rushRemainingSec = 0;
  private rushCooldownSec = 32;
  private lastEmittedRushSec = 0;
  private steamTimer = 0;
  private jukeboxTimer = 0;
  private doorBellShake = 0;
  private rightDoorBellShake = 0;
  private serviceBellPulse = 0;

  private listeners = new Set<HudListener>();

  constructor(initialLogicalWidth = 640) {
    this.logicalWidth = initialLogicalWidth;
    this.loadProgress();
    soundEngine.setMode(this.soundMode);
    this.timeOfDay = getTimeOfDay();
    this.resolvedWeather = resolveWeather(this.weatherSetting);

    this.layout = computeDinerLayout(
      this.logicalWidth,
      this.upgrades.tableCount,
      this.upgrades.chefCount,
      this.upgrades.spaceLevel,
      this.upgrades.secondFloorUnlocked,
      this.upgrades.barSeatCount,
      this.upgrades.bartenderCount,
      this.upgrades.rooftopUnlocked,
      Boolean(this.upgrades.hasArcadeFloor),
      this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS,
      Boolean(this.upgrades.hasClawMachine),
      {
        hasDancePad: Boolean(this.upgrades.hasDancePad),
        hasPinballMachine: Boolean(this.upgrades.hasPinballMachine),
        hasBasketballHoop: Boolean(this.upgrades.hasBasketballHoop),
        hasGachaponTower: Boolean(this.upgrades.hasGachaponTower),
      }
    );

    this.syncStaffCounts();
    this.syncBartenders();
    this.syncRobot();
    this.syncRepairman();
    this.syncExterminators();
    this.syncBouncer();
    this.syncDinerCat();
    this.trimBloatedGuestQueues();
    this.clampAllEntitiesToRoomBounds();

    this.spawnCustomer(this.layout.doorLeftX + 10);

    if (this.welcomeBackNotice) {
      this.floatingTexts.push({
        x: Math.round(this.layout.width / 2),
        y: 26,
        vy: -8,
        text: `WELCOME BACK! +$${this.welcomeBackNotice.coins}`,
        color: '#FFE169',
        life: 2.6,
        maxLife: 2.6,
        floor: 1,
      });
    }
  }

  private syncRepairman(): void {
    if (!this.upgrades.repairmanPermanent) return;
    if (!this.repairman) {
      const homeX = Math.min(this.layout.roomRightX - 24, this.layout.doorLeftX + 22);
      const walkY = this.layout.floor1WalkY - 1;
      this.repairman = {
        x: homeX,
        y: walkY,
        floor: 1,
        climbTimer: 0,
        targetSystem: null,
        targetX: homeX,
        targetY: walkY,
        state: 'IDLE',
        repairElapsed: 0,
        repairDuration: REPAIRMAN_REPAIR_TIME_SEC,
        isPermanent: true,
        shiftRemainingSec: 999999,
        shiftDurationSec: 999999,
        animTimer: 0,
        facing: 'right',
      };
    } else {
      this.repairman.isPermanent = true;
      this.repairman.shiftRemainingSec = 999999;
      if (this.repairman.state === 'EXITING') {
        this.repairman.state = 'IDLE';
      }
    }
    this.refreshStaffSpeeds();
  }

  private syncRobot(): void {
    const targetCount = this.upgrades.robotHired
      ? Math.max(1, Math.min(MAX_ROBOTS, this.upgrades.tidyBotCount || 1))
      : 0;
    this.upgrades.tidyBotCount = targetCount;
    this.upgrades.robotHired = targetCount >= 1;

    if (targetCount === 0) {
      this.robots = [];
      return;
    }

    const cleanDuration = getRobotCleanTimeSec(
      this.upgrades.robotLevel,
      this.condition.robot
    );

    while (this.robots.length < targetCount) {
      const idx = this.robots.length;
      const variant: 0 | 1 = idx === 1 ? 1 : 0;
      const spawnOnFloor2 = variant === 1 && this.upgrades.secondFloorUnlocked;
      const homeX = spawnOnFloor2
        ? Math.min(this.layout.roomRightX - 24, this.layout.stairsX + 26)
        : variant === 1
          ? Math.max(this.layout.doorLeftX + 24, this.layout.doorRightX - 24)
          : Math.min(this.layout.roomRightX - 24, this.layout.doorLeftX + 24);
      const homeY = spawnOnFloor2 ? this.layout.floor2WalkY : this.layout.floor1WalkY;
      this.robots.push({
        id: idx + 1,
        variant,
        x: homeX,
        y: homeY,
        floor: spawnOnFloor2 ? 2 : 1,
        targetMessId: null,
        targetBarTrashId: null,
        climbTimer: 0,
        targetX: homeX,
        targetY: homeY,
        state: 'IDLE',
        cleanElapsed: 0,
        cleanDuration,
        animTimer: idx * 0.7,
        facing: variant === 1 ? 'left' : 'right',
      });
    }

    if (this.robots.length > targetCount) {
      this.robots.length = targetCount;
    }

    for (const bot of this.robots) {
      bot.cleanDuration = cleanDuration;
    }
  }

  private syncExterminators(): void {
    const sprayDuration = getExterminatorSprayTimeSec(
      this.upgrades.exterminatorLevel,
      100
    );
    for (const ext of this.exterminators) {
      ext.sprayDuration = sprayDuration;
    }
  }

  private syncBouncer(): void {
    if (!this.upgrades.secondFloorUnlocked || !this.upgrades.bouncerPermanent) {
      return;
    }
    if (!this.bouncer) {
      const postX = Math.min(
        this.layout.barCounterLeftX - 8,
        Math.max(this.layout.stairsX + 26, this.layout.roomLeftX + 42)
      );
      this.bouncer = {
        x: postX,
        y: this.layout.floor2WalkY,
        floor: 2,
        climbTimer: 0,
        state: 'PATROL',
        targetCustomerId: null,
        interveneElapsed: 0,
        interveneDuration: 0.55,
        isPermanent: true,
        shiftRemainingSec: 999999,
        shiftDurationSec: 999999,
        animTimer: 0,
        facing: 'right',
      };
    } else {
      this.bouncer.isPermanent = true;
      this.bouncer.shiftRemainingSec = 999999;
      if (
        this.bouncer.state === 'EXITING_F1' ||
        this.bouncer.state === 'CLIMBING_DOWN' ||
        this.bouncer.state === 'WALKING_TO_EXIT'
      ) {
        this.bouncer.state = this.bouncer.floor === 2 ? 'PATROL' : 'ENTERING_F1';
      }
    }
  }

  private isBouncerActive(): boolean {
    return (
      this.bouncer !== null &&
      this.bouncer.state !== 'EXITING_F1' &&
      this.bouncer.state !== 'CLIMBING_DOWN' &&
      this.bouncer.state !== 'WALKING_TO_EXIT'
    );
  }

  private isRepairmanOnDuty(): boolean {
    return this.repairman !== null && this.repairman.state !== 'EXITING';
  }

  private refreshStaffSpeeds(): void {
    const tuned = this.isRepairmanOnDuty();
    const cookDuration = getCookTimeSec(
      this.upgrades.chefSpeedLevel,
      this.upgrades.stoveLevel,
      this.condition.stoves,
      this.upgrades.prepLevel,
      this.upgrades.decor.espresso,
      tuned
    );
    for (const chef of this.chefs) {
      chef.cookDuration = cookDuration;
    }
    const mixDuration = getBarMixTimeSec(
      this.upgrades.barSpeedLevel,
      this.condition.bar,
      tuned,
      this.upgrades.prepLevel
    );
    for (const bt of this.bartenders) {
      bt.mixDuration = mixDuration;
    }
  }

  private syncBartenders(): void {
    if (!this.upgrades.secondFloorUnlocked) {
      this.bartenders = [];
      return;
    }
    const mixDuration = getBarMixTimeSec(
      this.upgrades.barSpeedLevel,
      this.condition.bar,
      this.isRepairmanOnDuty(),
      this.upgrades.prepLevel
    );
    while (this.bartenders.length < this.upgrades.bartenderCount) {
      const idx = this.bartenders.length;
      const bx = this.layout.bartenderPositions[idx] ?? this.layout.bartenderPositions[0] ?? 180;
      this.bartenders.push({
        id: idx + 1,
        stationIndex: idx,
        variant: idx,
        x: bx,
        y: 34,
        state: 'IDLE',
        currentOrder: null,
        mixElapsed: 0,
        mixDuration,
        animTimer: idx * 0.6,
      });
    }
    if (this.bartenders.length > this.upgrades.bartenderCount) {
      this.bartenders.length = this.upgrades.bartenderCount;
    }
    this.bartenders.forEach((bt, idx) => {
      bt.stationIndex = idx;
      bt.x = this.layout.bartenderPositions[idx] ?? bt.x;
      bt.mixDuration = mixDuration;
    });
  }

  private syncStaffCounts(): void {
    const cookDuration = getCookTimeSec(
      this.upgrades.chefSpeedLevel,
      this.upgrades.stoveLevel,
      this.condition.stoves,
      this.upgrades.prepLevel,
      this.upgrades.decor.espresso,
      this.isRepairmanOnDuty()
    );

    while (this.chefs.length < this.upgrades.chefCount) {
      const idx = this.chefs.length;
      const sx = this.layout.stovePositions[idx] ?? this.layout.stovePositions[0] ?? 180;
      this.chefs.push({
        id: idx + 1,
        stationIndex: idx,
        variant: idx,
        x: sx,
        y: 34,
        state: 'IDLE',
        currentOrder: null,
        cookElapsed: 0,
        cookDuration,
        animTimer: idx * 0.7,
      });
    }
    if (this.chefs.length > this.upgrades.chefCount) {
      this.chefs.length = this.upgrades.chefCount;
    }

    this.chefs.forEach((chef, idx) => {
      chef.stationIndex = idx;
      chef.x = this.layout.stovePositions[idx] ?? chef.x;
      chef.cookDuration = cookDuration;
    });

    const homeOffsets = [0, -16, 16];
    const baselineY = [FLOOR1_WAITER_Y, FLOOR1_WAITER_Y + 1, FLOOR1_WAITER_Y - 1];
    while (this.waiters.length < this.upgrades.waiterCount) {
      const idx = this.waiters.length;
      const offset = homeOffsets[idx] ?? 0;
      const homeX = Math.max(
        this.layout.counterLeftX + 12,
        Math.min(this.layout.counterRightX - 12, this.layout.pickupX + offset)
      );
      this.waiters.push({
        id: idx + 1,
        variant: idx,
        homeOffset: offset,
        x: homeX,
        y: baselineY[idx] ?? FLOOR1_WAITER_Y,
        state: 'IDLE',
        targetOrderId: null,
        carryingDish: null,
        carryingDishes: [],
        targetX: homeX,
        walkPhase: idx * 0.8,
        facing: idx % 2 === 0 ? 'left' : 'right',
        pauseTimer: 0,
      });
    }
    if (this.waiters.length > this.upgrades.waiterCount) {
      this.waiters.length = this.upgrades.waiterCount;
    }
  }

  private syncDinerCat(): void {
    if (!this.upgrades.hasDinerCat) {
      this.dinerCat = null;
      return;
    }
    const targetFloor: 1 | 3 = this.upgrades.rooftopUnlocked ? 3 : 1;
    const cushionX =
      targetFloor === 3
        ? this.clampToRoomX(this.layout.roomLeftX + 18, 12)
        : this.clampToRoomX(this.layout.roomLeftX + 16, 12);
    const catY = targetFloor === 3 ? ROOFTOP_LOGICAL_HEIGHT - 8 : this.layout.floor1TableY - 4;
    if (!this.dinerCat || this.dinerCat.floor !== targetFloor) {
      this.dinerCat = {
        floor: targetFloor,
        x: cushionX,
        y: catY,
        cushionX,
        targetX: cushionX,
        state: 'SLEEPING',
        stateTimer: 0,
        nextActionSec: 11 + Math.random() * 6,
        walkPhase: 0,
        facing: 'right',
        hopTimer: 0,
        petCooldownSec: this.dinerCat?.petCooldownSec ?? 0,
      };
    } else {
      this.dinerCat.cushionX = cushionX;
      this.dinerCat.y = catY;
      this.dinerCat.x = this.clampToRoomX(this.dinerCat.x, 10);
      this.dinerCat.targetX = this.clampToRoomX(this.dinerCat.targetX, 10);
    }
  }

  private clampToRoomX(x: number, pad = 10): number {
    const minX = this.layout.roomLeftX + pad;
    const maxX = Math.max(minX, this.layout.roomRightX - pad);
    return Math.max(minX, Math.min(maxX, x));
  }

  private trimBloatedGuestQueues(): void {
    const maxF1Seats = Math.max(1, this.layout.seatPositions.length);
    const maxF1Total = maxF1Seats + 6;

    // 1F: keep seated diners first, cap entering to 3 and exiting to 3
    const f1Seated = this.customers.filter(
      (c) => c.state === 'WAITING_FOR_ORDER' || c.state === 'EATING'
    );
    const f1Entering = this.customers.filter((c) => c.state === 'ENTERING').slice(0, 3);
    const f1Exiting = this.customers.filter((c) => c.state === 'EXITING').slice(0, 3);
    const keptF1 = [...f1Seated, ...f1Entering, ...f1Exiting].slice(0, maxF1Total);
    if (keptF1.length !== this.customers.length) {
      const keptIds = new Set(keptF1.map((c) => c.id));
      this.customers = keptF1;
      this.orderQueue = this.orderQueue.filter((o) => keptIds.has(o.customerId));
    }

    // 2F: keep seated bar patrons first, up to 4 dancers, up to 3 entering, and up to 3 leaving
    const maxF2Seats = Math.max(1, this.layout.barSeatPositions.length);
    const maxF2Dancers = 4;
    const f2Seated = this.barCustomers.filter(
      (bc) => bc.state === 'WAITING_FOR_DRINK' || bc.state === 'ENJOYING'
    );
    const f2Dancers = this.barCustomers
      .filter((bc) => bc.state === 'DANCING')
      .slice(0, maxF2Dancers);
    const f2Entering = this.barCustomers
      .filter(
        (bc) =>
          bc.state === 'ENTERING_F1' ||
          bc.state === 'CLIMBING_UP' ||
          bc.state === 'WALKING_TO_SEAT'
      )
      .slice(0, 3);
    const f2Leaving = this.barCustomers
      .filter(
        (bc) =>
          bc.state === 'WALKING_TO_STAIRS' ||
          bc.state === 'CLIMBING_DOWN' ||
          bc.state === 'EXITING_F1'
      )
      .slice(0, 3);
    const keptF2 = [...f2Seated, ...f2Dancers, ...f2Entering, ...f2Leaving].slice(
      0,
      maxF2Seats + maxF2Dancers + 6
    );
    if (keptF2.length !== this.barCustomers.length) {
      const keptIds = new Set(keptF2.map((bc) => bc.id));
      this.barCustomers = keptF2;
      this.barOrderQueue = this.barOrderQueue.filter((o) => keptIds.has(o.customerId));
      this.readyBarDishes = this.readyBarDishes.filter((d) => keptIds.has(d.customerId));
    }

    // 4F: cap simultaneous rooftop strolling/VIP guests to max 4 (strictly <= 5)
    if (this.rooftopVisitors.length > 4) {
      const relaxing = this.rooftopVisitors.filter((v) => v.state === 'RELAXING');
      const moving = this.rooftopVisitors.filter((v) => v.state !== 'RELAXING');
      this.rooftopVisitors = [...relaxing, ...moving].slice(0, 4);
    }

    // 3F Arcade: cap simultaneous arcade visitors to arcadeCabinets + 2
    const maxArcade = Math.max(
      MIN_ARCADE_CABINETS,
      this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS
    ) + 2;
    if (this.arcadeVisitors.length > maxArcade) {
      this.arcadeVisitors = this.arcadeVisitors.slice(0, maxArcade);
    }
  }

  private clampAllEntitiesToRoomBounds(): void {
    const minX = this.layout.roomLeftX + 10;
    const maxX = Math.max(minX, this.layout.roomRightX - 10);
    const danceMinX = Math.max(minX, this.layout.danceFloorLeftX + 6);
    const danceMaxX = Math.min(
      maxX,
      Math.max(danceMinX, this.layout.danceFloorLeftX + this.layout.danceFloorWidth - 6)
    );

    this.chefs.forEach((chef, idx) => {
      const target = this.layout.stovePositions[idx] ?? chef.x;
      chef.x = this.clampToRoomX(target, 12);
    });
    this.bartenders.forEach((bt, idx) => {
      const target = this.layout.bartenderPositions[idx] ?? bt.x;
      bt.x = this.clampToRoomX(target, 12);
    });
    for (const waiter of this.waiters) {
      waiter.x = this.clampToRoomX(waiter.x, 10);
      waiter.targetX = this.clampToRoomX(waiter.targetX, 10);
    }

    const maxSeatIdx = Math.max(0, this.layout.seatPositions.length - 1);
    for (const c of this.customers) {
      c.seatIndex = Math.max(0, Math.min(maxSeatIdx, c.seatIndex));
      if (c.state === 'WAITING_FOR_ORDER' || c.state === 'EATING') {
        const seatX = this.layout.seatPositions[c.seatIndex];
        if (seatX !== undefined) c.x = this.clampToRoomX(seatX - 7, 8);
        c.y = this.layout.floor1SeatY;
      } else {
        c.x = Math.max(this.layout.roomLeftX - 18, Math.min(this.layout.roomRightX + 18, c.x));
      }
    }

    const maxBarSeatIdx = Math.max(0, this.layout.barSeatPositions.length - 1);
    for (const bc of this.barCustomers) {
      bc.seatIndex = Math.max(0, Math.min(maxBarSeatIdx, bc.seatIndex));
      bc.danceTargetX = Math.max(danceMinX, Math.min(danceMaxX, bc.danceTargetX));
      if (bc.state === 'WAITING_FOR_DRINK' || bc.state === 'ENJOYING') {
        const sx = this.layout.barSeatPositions[bc.seatIndex];
        if (sx !== undefined) bc.x = this.clampToRoomX(sx, 8);
        bc.y = this.layout.floor2SeatY;
      } else if (bc.state === 'DANCING') {
        bc.x = Math.max(danceMinX, Math.min(danceMaxX, bc.x));
      } else if (bc.floor === 2) {
        bc.x = this.clampToRoomX(bc.x, 10);
      } else {
        bc.x = Math.max(this.layout.roomLeftX - 18, Math.min(this.layout.roomRightX + 18, bc.x));
      }
    }

    for (const m of this.messSpots) {
      m.x = this.clampToRoomX(m.x, 14);
    }
    for (const bt of this.barTrash) {
      bt.x = this.clampToRoomX(bt.x, 14);
    }
    for (const robot of this.robots) {
      robot.x = this.clampToRoomX(robot.x, 12);
      robot.targetX = this.clampToRoomX(robot.targetX, 12);
    }
    if (this.dinerCat) {
      this.syncDinerCat();
    }
    if (this.takeoutCourier) {
      this.takeoutCourier.x = this.clampToRoomX(this.takeoutCourier.x, 8);
    }
    for (const av of this.arcadeVisitors) {
      av.x = this.clampToRoomX(av.x, 10);
    }
    for (const rv of this.rooftopVisitors) {
      rv.x = this.clampToRoomX(rv.x, 10);
      rv.targetX = this.clampToRoomX(rv.targetX, 14);
    }
    if (this.cleaner && this.cleaner.state !== 'ENTERING' && this.cleaner.state !== 'EXITING') {
      this.cleaner.x = this.clampToRoomX(this.cleaner.x, 12);
      this.cleaner.targetX = this.clampToRoomX(this.cleaner.targetX, 12);
    }
    if (this.repairman && this.repairman.state !== 'ENTERING' && this.repairman.state !== 'EXITING') {
      this.repairman.x = this.clampToRoomX(this.repairman.x, 12);
      this.repairman.targetX = this.clampToRoomX(this.repairman.targetX, 12);
    }
    if (this.bouncer && this.bouncer.state !== 'ENTERING_F1' && this.bouncer.state !== 'EXITING_F1') {
      this.bouncer.x = this.clampToRoomX(this.bouncer.x, 12);
    }
    for (const ext of this.exterminators) {
      if (ext.state !== 'ENTERING' && ext.state !== 'EXITING') {
        ext.x = this.clampToRoomX(ext.x, 12);
      }
    }
    for (const p of this.pests) {
      p.x = this.clampToRoomX(p.x, 12);
    }
    for (const t of this.pestTraps) {
      t.x = this.clampToRoomX(t.x, 14);
    }
    for (const v of this.rooftopVisitors) {
      v.x = this.clampToRoomX(v.x, 10);
      v.targetX = this.clampToRoomX(v.targetX, 14);
    }
  }

  private recomputeLayout(prevWidth?: number): void {
    const oldWidth = prevWidth ?? this.layout.width;
    this.layout = computeDinerLayout(
      this.logicalWidth,
      this.upgrades.tableCount,
      this.upgrades.chefCount,
      this.upgrades.spaceLevel,
      this.upgrades.secondFloorUnlocked,
      this.upgrades.barSeatCount,
      this.upgrades.bartenderCount,
      this.upgrades.rooftopUnlocked,
      Boolean(this.upgrades.hasArcadeFloor),
      this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS,
      Boolean(this.upgrades.hasClawMachine),
      {
        hasDancePad: Boolean(this.upgrades.hasDancePad),
        hasPinballMachine: Boolean(this.upgrades.hasPinballMachine),
        hasBasketballHoop: Boolean(this.upgrades.hasBasketballHoop),
        hasGachaponTower: Boolean(this.upgrades.hasGachaponTower),
      }
    );

    this.chefs.forEach((chef, idx) => {
      chef.x = this.layout.stovePositions[idx] ?? chef.x;
    });
    this.bartenders.forEach((bt, idx) => {
      bt.x = this.layout.bartenderPositions[idx] ?? bt.x;
    });

    const readyPositions = computeReadyDishPositions(this.layout, this.readyDishes);
    for (const waiter of this.waiters) {
      const homeX = Math.max(
        this.layout.counterLeftX + 12,
        Math.min(this.layout.counterRightX - 12, this.layout.pickupX + waiter.homeOffset)
      );
      if (waiter.state === 'IDLE') {
        waiter.x = homeX;
        waiter.targetX = homeX;
      } else if (waiter.state === 'TO_COUNTER') {
        waiter.targetX =
          (waiter.targetOrderId !== null ? readyPositions.get(waiter.targetOrderId) : undefined) ??
          this.layout.pickupX;
      } else if (waiter.state === 'RETURNING') {
        waiter.targetX = homeX;
      } else if (waiter.state === 'DELIVERING' && waiter.carryingDish) {
        const seatX = this.layout.seatPositions[waiter.carryingDish.seatIndex];
        if (seatX !== undefined) waiter.targetX = seatX;
      }
    }

    const deltaX = this.layout.width / Math.max(1, oldWidth);
    for (const c of this.customers) {
      if (c.state === 'WAITING_FOR_ORDER' || c.state === 'EATING') {
        const seatX = this.layout.seatPositions[c.seatIndex];
        if (seatX !== undefined) c.x = seatX - 7;
        c.y = this.layout.floor1SeatY;
      } else {
        c.x = Math.max(-16, Math.min(this.layout.width + 18, c.x * deltaX));
      }
    }

    for (const bc of this.barCustomers) {
      if (bc.state === 'WAITING_FOR_DRINK' || bc.state === 'ENJOYING') {
        const sx = this.layout.barSeatPositions[bc.seatIndex];
        if (sx !== undefined) bc.x = sx;
        bc.y = this.layout.floor2SeatY;
      } else if (bc.state === 'DANCING') {
        bc.x = Math.max(
          this.layout.danceFloorLeftX + 6,
          Math.min(this.layout.danceFloorLeftX + this.layout.danceFloorWidth - 6, bc.x)
        );
      }
    }

    for (const m of this.messSpots) {
      m.x = Math.max(this.layout.doorLeftX + 18, Math.min(this.layout.doorRightX - 18, m.x * deltaX));
    }
    for (const bt of this.barTrash) {
      bt.x = Math.max(
        this.layout.roomLeftX + 18,
        Math.min(this.layout.roomRightX - 18, bt.x * deltaX)
      );
    }
    for (const robot of this.robots) {
      if (robot.state !== 'CLIMBING_UP' && robot.state !== 'CLIMBING_DOWN') {
        robot.x = Math.max(
          this.layout.doorLeftX + 14,
          Math.min(this.layout.doorRightX - 14, robot.x * deltaX)
        );
        if (robot.targetMessId !== null) {
          const target = this.messSpots.find((m) => m.id === robot.targetMessId);
          if (target) {
            robot.targetX = target.x;
            robot.targetY = target.y;
          }
        } else if (robot.targetBarTrashId !== null) {
          const target = this.barTrash.find((t) => t.id === robot.targetBarTrashId);
          if (target) {
            robot.targetX = target.x;
            robot.targetY = target.y;
          }
        }
      }
    }
    if (
      this.cleaner &&
      this.cleaner.state !== 'ENTERING' &&
      this.cleaner.state !== 'EXITING' &&
      this.cleaner.state !== 'CLIMBING_UP' &&
      this.cleaner.state !== 'CLIMBING_DOWN'
    ) {
      this.cleaner.x = Math.max(
        this.layout.doorLeftX + 14,
        Math.min(this.layout.doorRightX - 14, this.cleaner.x * deltaX)
      );
    }
    if (
      this.bouncer &&
      this.bouncer.state !== 'ENTERING_F1' &&
      this.bouncer.state !== 'EXITING_F1' &&
      this.bouncer.state !== 'CLIMBING_UP' &&
      this.bouncer.state !== 'CLIMBING_DOWN'
    ) {
      this.bouncer.x = Math.max(
        this.layout.roomLeftX + 16,
        Math.min(this.layout.roomRightX - 16, this.bouncer.x * deltaX)
      );
    }
    if (
      this.repairman &&
      this.repairman.state !== 'ENTERING' &&
      this.repairman.state !== 'EXITING' &&
      this.repairman.state !== 'CLIMBING_UP' &&
      this.repairman.state !== 'CLIMBING_DOWN'
    ) {
      this.repairman.x = Math.max(
        this.layout.doorLeftX + 14,
        Math.min(this.layout.doorRightX - 14, this.repairman.x * deltaX)
      );
    }
    for (const p of this.pests) {
      p.x = Math.max(this.layout.doorLeftX + 14, Math.min(this.layout.doorRightX - 14, p.x * deltaX));
    }
    for (const t of this.pestTraps) {
      t.x = Math.max(this.layout.doorLeftX + 16, Math.min(this.layout.doorRightX - 16, t.x * deltaX));
    }
    for (const ext of this.exterminators) {
      if (ext.state !== 'ENTERING' && ext.state !== 'EXITING') {
        ext.x = Math.max(
          this.layout.doorLeftX + 14,
          Math.min(this.layout.doorRightX - 14, ext.x * deltaX)
        );
      }
    }
    this.clampAllEntitiesToRoomBounds();
  }

  public subscribe(listener: HudListener): () => void {
    this.listeners.add(listener);
    listener(this.getHudSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emitHud(): void {
    const snap = this.getHudSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  public getFloor1Cleanliness(): number {
    return Math.max(0, Math.min(100, Math.round(100 - this.messSpots.length * 12.5)));
  }

  public getCleanliness(): number {
    const barTrashWeight = this.barTrash.reduce(
      (sum, t) => sum + (t.kind === 'vomit' ? 1.5 : 1.0),
      0
    );
    return Math.max(
      0,
      Math.min(100, Math.round(100 - this.messSpots.length * 12.5 - barTrashWeight * 9))
    );
  }

  public getRepairCosts(): HudSnapshot['repairCosts'] {
    const stoves = getRepairCost(this.condition.stoves, 24);
    const tables = getRepairCost(this.condition.tables, 20);
    const robot = this.upgrades.robotHired ? getRepairCost(this.condition.robot, 20) : 0;
    const bar = this.upgrades.secondFloorUnlocked ? getRepairCost(this.condition.bar, 28) : 0;
    return {
      stoves,
      tables,
      robot,
      bar,
      exterminator: 0,
      total: stoves + tables + robot + bar,
    };
  }

  public getHudSnapshot(): HudSnapshot {
    const nextChefTier = CHEF_SPEED_TIERS[this.upgrades.chefSpeedLevel] ?? null;
    const nextMenuTier = MENU_TIERS[this.upgrades.menuLevel] ?? null;
    const nextTableTier = TABLE_TIERS[this.upgrades.tableLevel] ?? null;
    const nextStoveTier = STOVE_TIERS[this.upgrades.stoveLevel] ?? null;
    const nextRobotTier = this.upgrades.robotHired
      ? (ROBOT_TIERS[this.upgrades.robotLevel] ?? null)
      : null;
    const nextExterminatorTier = EXTERMINATOR_TIERS[this.upgrades.exterminatorLevel] ?? null;
    const nextTableCost = getNextTableCost(this.upgrades.tableCount);
    const nextChefHireCost = getNextChefHireCost(this.upgrades.chefCount);
    const nextWaiterHireCost = getNextWaiterHireCost(this.upgrades.waiterCount);

    const activeExt = this.exterminators[0] ?? null;
    const exterminatorActive = activeExt !== null && activeExt.state !== 'EXITING';
    const exterminatorRemainingSec =
      activeExt && activeExt.state !== 'EXITING' ? Math.ceil(activeExt.shiftRemainingSec) : 0;
    const nextExterminatorHireCost = EXTERMINATOR_HIRE_COST;

    const repairmanActive =
      this.upgrades.repairmanPermanent ||
      (this.repairman !== null && this.repairman.state !== 'EXITING');
    const repairmanRemainingSec =
      this.repairman && !this.repairman.isPermanent && this.repairman.state !== 'EXITING'
        ? Math.ceil(this.repairman.shiftRemainingSec)
        : 0;

    const bouncerActive = this.isBouncerActive();
    const bouncerRemainingSec =
      this.bouncer && bouncerActive && !this.bouncer.isPermanent
        ? Math.ceil(this.bouncer.shiftRemainingSec)
        : 0;

    const unlockedDecorAvailable =
      DECOR_ITEMS.some((item) => !this.upgrades.decor[item.id] && this.coins >= item.cost) ||
      (this.upgrades.secondFloorUnlocked &&
        BAR_DECOR_ITEMS.some(
          (item) => !this.upgrades.barDecor[item.id] && this.coins >= item.cost
        ));

    const cleanliness = this.getCleanliness();
    const repairCosts = this.getRepairCosts();
    const ratCount = this.pests.filter((p) => p.kind === 'rat').length;
    const insectCount = this.pests.length - ratCount;
    const unsatRounded = Math.round(this.unsatisfaction);
    const unsatEffects = getUnsatisfactionEffects(unsatRounded);

    const needsAttention =
      cleanliness < 60 ||
      this.barTrash.length > 0 ||
      this.pests.length > 0 ||
      unsatRounded >= 55 ||
      this.condition.stoves < 40 ||
      this.condition.tables < 40 ||
      (this.upgrades.robotHired && this.condition.robot < 40) ||
      (this.upgrades.secondFloorUnlocked && this.condition.bar < 40);

    const nextTipJarCost = getTipJarCost(this.upgrades.tipJarLevel);
    const nextPrepCost = getPrepCost(this.upgrades.prepLevel);

    const currentSpaceTier = getSpaceTier(this.upgrades.spaceLevel);
    const nextSpaceTier = SPACE_TIERS[this.upgrades.spaceLevel] ?? null;
    const tableCapacityFull =
      this.upgrades.tableCount >= currentSpaceTier.maxTables &&
      this.upgrades.tableCount < MAX_TABLES;

    const activeBugTraps = this.pestTraps.filter((t) => t.kind === 'insect').length;
    const activeRatTraps = this.pestTraps.filter((t) => t.kind === 'rat').length;

    // 2nd Floor Bar & Lounge tiers
    const nextBarMenuTier = BAR_MENU_TIERS[this.upgrades.barMenuLevel] ?? null;
    const nextBarSpeedTier = BAR_SPEED_TIERS[this.upgrades.barSpeedLevel] ?? null;
    const nextSoundTier = SOUND_SYSTEM_TIERS[this.upgrades.soundSystemLevel + 1] ?? null;
    const nextDanceTier = DANCE_FLOOR_TIERS[this.upgrades.danceFloorLevel + 1] ?? null;
    const maxBarStoolsForLayout = getMaxBarStoolsForLayout(this.layout);
    const nextBarSeatCost =
      this.upgrades.barSeatCount >= maxBarStoolsForLayout
        ? null
        : getNextBarSeatCost(this.upgrades.barSeatCount);
    const nextBartenderCost = getNextBartenderCost(this.upgrades.bartenderCount);
    const stairsSpaceMet = this.upgrades.spaceLevel >= STAIRS_MIN_SPACE_LEVEL;
    const canUnlockSecondFloor =
      !this.upgrades.secondFloorUnlocked &&
      this.level >= STAIRS_UNLOCK_LEVEL &&
      stairsSpaceMet &&
      this.coins >= STAIRS_UNLOCK_COST;

    const canAffordBouncer =
      this.upgrades.secondFloorUnlocked &&
      !this.upgrades.bouncerPermanent &&
      ((this.coins >= BOUNCER_HIRE_COST &&
        (!this.bouncer || this.bouncer.shiftRemainingSec < BOUNCER_MAX_SHIFT_SEC)) ||
        this.coins >= BOUNCER_PERMANENT_COST);

    const canAffordBar =
      this.upgrades.secondFloorUnlocked &&
      ((nextBarMenuTier !== null && this.coins >= nextBarMenuTier.cost) ||
        (nextBarSpeedTier !== null && this.coins >= nextBarSpeedTier.cost) ||
        (nextBarSeatCost !== null && this.coins >= nextBarSeatCost) ||
        (nextBartenderCost !== null && this.coins >= nextBartenderCost) ||
        (nextSoundTier !== null && this.coins >= nextSoundTier.cost) ||
        (nextDanceTier !== null && this.coins >= nextDanceTier.cost) ||
        canAffordBouncer);

    const canAffordChef = nextChefTier !== null && this.coins >= nextChefTier.cost;
    const canAffordMenu = nextMenuTier !== null && this.coins >= nextMenuTier.cost;
    const canAffordTableUp = nextTableTier !== null && this.coins >= nextTableTier.cost;
    const canAffordStoveUp = nextStoveTier !== null && this.coins >= nextStoveTier.cost;
    const canAffordTipJar = nextTipJarCost !== null && this.coins >= nextTipJarCost;
    const canAffordPrep = nextPrepCost !== null && this.coins >= nextPrepCost;
    const canAffordSpace = nextSpaceTier !== null && this.coins >= nextSpaceTier.cost;
    const canAffordTable =
      !tableCapacityFull && nextTableCost !== null && this.coins >= nextTableCost;
    const canAffordHireChef = nextChefHireCost !== null && this.coins >= nextChefHireCost;
    const canAffordHireWaiter = nextWaiterHireCost !== null && this.coins >= nextWaiterHireCost;
    const waiterTrayLevel = Math.max(
      0,
      Math.min(MAX_WAITER_TRAY_LEVEL, this.upgrades.waiterTrayLevel ?? 0)
    );
    const waiterTrayCapacity = getWaiterTrayTier(waiterTrayLevel).capacity;
    const nextWaiterTrayCost = getNextWaiterTrayCost(waiterTrayLevel);
    const canAffordWaiterTray = nextWaiterTrayCost !== null && this.coins >= nextWaiterTrayCost;
    const takeoutWindowLevel = Math.max(
      0,
      Math.min(MAX_TAKEOUT_WINDOW_LEVEL, this.upgrades.takeoutWindowLevel ?? 0)
    );
    const takeoutFeeBonusPct = getTakeoutWindowTier(takeoutWindowLevel).feeBonusPct;
    const nextTakeoutWindowCost = getNextTakeoutWindowCost(takeoutWindowLevel);
    const canAffordTakeout = nextTakeoutWindowCost !== null && this.coins >= nextTakeoutWindowCost;
    const hasAutoHarvester = Boolean(this.upgrades.hasAutoHarvester);
    const canBuyAutoHarvester =
      this.upgrades.rooftopUnlocked && !hasAutoHarvester && this.coins >= AUTO_HARVESTER_COST;
    const hasDinerCat = Boolean(this.upgrades.hasDinerCat);
    const canBuyDinerCat = !hasDinerCat && this.coins >= DINER_CAT_COST;
    const rooftopPlanterLevel = Math.max(
      0,
      Math.min(MAX_ROOFTOP_PLANTER_LEVEL, this.upgrades.rooftopPlanterLevel ?? 0)
    );
    const rooftopPlanterBonusPct = getRooftopPlanterTier(rooftopPlanterLevel).bonusPct;
    const nextRooftopPlanterCost = getNextRooftopPlanterCost(rooftopPlanterLevel);
    const nextRooftopPlanterLabel =
      ROOFTOP_PLANTER_TIERS[rooftopPlanterLevel + 1]?.label ?? null;
    const canBuyRooftopPlanter =
      this.upgrades.rooftopUnlocked &&
      nextRooftopPlanterCost !== null &&
      this.coins >= nextRooftopPlanterCost;
    const wallPlaques: WallPlaqueId[] = [...(this.upgrades.wallPlaques ?? [])];
    const charityInfo = getCharityMilestone(this.mealsDonated);
    const nextDonationCost = getNextDonationCost(this.donationTier, this.prestigeLevel);
    const canDonateMeals = this.coins >= nextDonationCost;

    // 3rd Floor Retro Arcade HUD state
    const hasArcadeFloor = Boolean(
      this.upgrades.secondFloorUnlocked && this.upgrades.hasArcadeFloor
    );
    const arcadeMilestoneMet =
      this.level >= ARCADE_UNLOCK_LEVEL || Boolean(this.upgrades.rooftopUnlocked);
    const canUnlockArcade =
      this.upgrades.secondFloorUnlocked &&
      !hasArcadeFloor &&
      arcadeMilestoneMet &&
      this.coins >= ARCADE_UNLOCK_COST;
    const arcadeCabinets = Math.max(
      MIN_ARCADE_CABINETS,
      Math.min(MAX_ARCADE_CABINETS, this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS)
    );
    const nextArcadeCabinetCost = hasArcadeFloor
      ? getNextArcadeCabinetCost(arcadeCabinets)
      : null;
    const hasClawMachine = hasArcadeFloor && Boolean(this.upgrades.hasClawMachine);
    const canBuyClawMachine =
      hasArcadeFloor && !hasClawMachine && this.coins >= CLAW_MACHINE_COST;
    const arcadeRevenueLevel = Math.max(
      1,
      Math.min(MAX_ARCADE_REVENUE_LEVEL, this.upgrades.arcadeRevenueLevel ?? 1)
    );
    const arcadeRevTier = getArcadeRevenueTier(arcadeRevenueLevel);
    const nextArcadeRevenueCost = hasArcadeFloor
      ? getNextArcadeRevenueCost(arcadeRevenueLevel)
      : null;
    const nextArcadeRevenueLabel =
      ARCADE_REVENUE_TIERS[arcadeRevenueLevel]?.label ?? null;

    // v1.5.1 Expanded Arcade Games, Arcade Decor Perks & 4F Rooftop Atmosphere
    const hasDancePad = hasArcadeFloor && Boolean(this.upgrades.hasDancePad);
    const canBuyDancePad = hasArcadeFloor && !hasDancePad && this.coins >= DANCE_PAD_COST;
    const hasPinballMachine = hasArcadeFloor && Boolean(this.upgrades.hasPinballMachine);
    const canBuyPinballMachine =
      hasArcadeFloor && !hasPinballMachine && this.coins >= PINBALL_MACHINE_COST;
    const hasBasketballHoop = hasArcadeFloor && Boolean(this.upgrades.hasBasketballHoop);
    const canBuyBasketballHoop =
      hasArcadeFloor && !hasBasketballHoop && this.coins >= BASKETBALL_HOOP_COST;
    const hasArcadeNeonSign = hasArcadeFloor && Boolean(this.upgrades.hasArcadeNeonSign);
    const canBuyArcadeNeonSign =
      hasArcadeFloor && !hasArcadeNeonSign && this.coins >= ARCADE_NEON_SIGN_COST;
    const hasHighScoreBoard = hasArcadeFloor && Boolean(this.upgrades.hasHighScoreBoard);
    const canBuyHighScoreBoard =
      hasArcadeFloor && !hasHighScoreBoard && this.coins >= HIGH_SCORE_BOARD_COST;
    const arcadeCarpetLevel = Math.max(
      0,
      Math.min(MAX_ARCADE_CARPET_LEVEL, this.upgrades.arcadeCarpetLevel ?? 0)
    );
    const arcadeCarpetLabel = getArcadeCarpetTier(arcadeCarpetLevel).label;
    const nextArcadeCarpetCost = hasArcadeFloor
      ? getNextArcadeCarpetCost(arcadeCarpetLevel)
      : null;
    const hasArcadePosters = hasArcadeFloor && Boolean(this.upgrades.hasArcadePosters);
    const canBuyArcadePosters =
      hasArcadeFloor && !hasArcadePosters && this.coins >= ARCADE_POSTERS_COST;
    const hasGachaponTower = hasArcadeFloor && Boolean(this.upgrades.hasGachaponTower);
    const canBuyGachaponTower =
      hasArcadeFloor && !hasGachaponTower && this.coins >= GACHAPON_TOWER_COST;
    const hasNeonPalm = hasArcadeFloor && Boolean(this.upgrades.hasNeonPalm);
    const canBuyNeonPalm =
      hasArcadeFloor && !hasNeonPalm && this.coins >= NEON_PALM_COST;
    const hasTelescope = this.upgrades.rooftopUnlocked && Boolean(this.upgrades.hasTelescope);
    const canBuyTelescope =
      this.upgrades.rooftopUnlocked && !hasTelescope && this.coins >= TELESCOPE_COST;
    const hasFirePit = this.upgrades.rooftopUnlocked && Boolean(this.upgrades.hasFirePit);
    const canBuyFirePit =
      this.upgrades.rooftopUnlocked && !hasFirePit && this.coins >= FIRE_PIT_COST;
    const hasBeehiveBox = this.upgrades.rooftopUnlocked && Boolean(this.upgrades.hasBeehiveBox);
    const canBuyBeehiveBox =
      this.upgrades.rooftopUnlocked && !hasBeehiveBox && this.coins >= BEEHIVE_BOX_COST;

    const canAffordArcade =
      canUnlockArcade ||
      (hasArcadeFloor &&
        ((nextArcadeCabinetCost !== null && this.coins >= nextArcadeCabinetCost) ||
          canBuyClawMachine ||
          canBuyDancePad ||
          canBuyPinballMachine ||
          canBuyBasketballHoop ||
          canBuyArcadeNeonSign ||
          canBuyHighScoreBoard ||
          canBuyArcadePosters ||
          canBuyGachaponTower ||
          canBuyNeonPalm ||
          (nextArcadeCarpetCost !== null && this.coins >= nextArcadeCarpetCost) ||
          (nextArcadeRevenueCost !== null && this.coins >= nextArcadeRevenueCost)));
    const canAffordCleaner =
      this.coins >= CLEANER_HIRE_COST &&
      (!this.cleaner || this.cleaner.shiftRemainingSec < CLEANER_MAX_SHIFT_SEC);
    const canAffordRepairman =
      (!this.upgrades.repairmanPermanent &&
        this.coins >= REPAIRMAN_HIRE_COST &&
        (!this.repairman || this.repairman.shiftRemainingSec < REPAIRMAN_MAX_SHIFT_SEC)) ||
      (!this.upgrades.repairmanPermanent && this.coins >= REPAIRMAN_PERMANENT_COST);
    const tidyBotCount = this.upgrades.robotHired
      ? Math.max(1, Math.min(MAX_ROBOTS, this.upgrades.tidyBotCount || 1))
      : 0;
    const canHireSecondRobot =
      this.upgrades.robotHired && tidyBotCount < MAX_ROBOTS && this.coins >= ROBOT_2_HIRE_COST;
    const canAffordRobot =
      (!this.upgrades.robotHired && this.coins >= ROBOT_HIRE_COST) ||
      canHireSecondRobot ||
      (nextRobotTier !== null && this.coins >= nextRobotTier.cost);
    const canAffordExterminator =
      (this.coins >= EXTERMINATOR_HIRE_COST &&
        (!activeExt || activeExt.shiftRemainingSec < EXTERMINATOR_MAX_SHIFT_SEC)) ||
      (nextExterminatorTier !== null && this.coins >= nextExterminatorTier.cost) ||
      (!this.upgrades.sonicRepellerOwned && this.coins >= SONIC_REPELLER_COST);
    const canAffordTrap =
      (this.bugTrapCooldown <= 0 &&
        activeBugTraps < TRAP_MAX_ACTIVE_PER_KIND &&
        this.coins >= BUG_TRAP_COST) ||
      (this.ratTrapCooldown <= 0 &&
        activeRatTraps < TRAP_MAX_ACTIVE_PER_KIND &&
        this.coins >= RAT_TRAP_COST);
    const canAffordRepair =
      (repairCosts.stoves > 0 && this.coins >= repairCosts.stoves) ||
      (repairCosts.tables > 0 && this.coins >= repairCosts.tables) ||
      (repairCosts.robot > 0 && this.coins >= repairCosts.robot) ||
      (repairCosts.bar > 0 && this.coins >= repairCosts.bar);

    const currentTableTier = getTableTier(this.upgrades.tableLevel);
    const currentStoveTier = getStoveTier(this.upgrades.stoveLevel);
    const currentSoundTier = getSoundSystemTier(this.upgrades.soundSystemLevel);
    const currentDanceTier = getDanceFloorTier(this.upgrades.danceFloorLevel);

    const breakRushActive = this.breakRushRemainingSec > 0;
    const breakRushDeep = breakRushActive && this.breakRushTier === 'deep';
    const masteryEntries = Object.entries(this.dishMastery) as [RecipeId, number][];
    const highestMasteryStars = masteryEntries.reduce(
      (best, [recipeId, count]) => Math.max(best, getDishMasteryStars(count, recipeId)),
      0
    );
    const masteredRecipeCount = masteryEntries.filter(
      ([recipeId, count]) => getDishMasteryStars(count, recipeId) === 3
    ).length;

    const lateGameAutomationMet =
      this.upgrades.robotHired &&
      this.upgrades.bouncerPermanent &&
      (this.upgrades.sonicRepellerOwned || this.upgrades.repairmanPermanent);
    const rooftopMilestoneMet =
      this.upgrades.secondFloorUnlocked &&
      (this.level >= ROOFTOP_UNLOCK_LEVEL || lateGameAutomationMet);
    const canUnlockRooftop =
      !this.upgrades.rooftopUnlocked &&
      rooftopMilestoneMet &&
      this.coins >= ROOFTOP_UNLOCK_COST;
    const canPrestige = this.level >= PRESTIGE_MIN_LEVEL || this.upgrades.rooftopUnlocked;

    return {
      coins: this.coins,
      xp: this.xp,
      xpForNextLevel: getXpForNextLevel(this.level),
      level: this.level,
      dishesServed: this.dishesServed,
      barOrdersServed: this.barOrdersServed,
      walkouts: this.walkouts,
      unsatisfaction: unsatRounded,
      unsatisfactionLabel: unsatEffects.label,
      unsatisfactionTipPenaltyPct: unsatEffects.tipPenaltyPct,
      walkoutCoinPenalty: getWalkoutCoinPenalty(this.level, this.upgrades.soundSystemLevel),
      cleanliness,
      messCount: this.messSpots.length,
      barTrashCount: this.barTrash.length,
      pestCount: this.pests.length,
      ratCount,
      insectCount,
      condition: {
        stoves: Math.round(this.condition.stoves),
        tables: Math.round(this.condition.tables),
        robot: Math.round(this.condition.robot),
        bar: Math.round(this.condition.bar),
        exterminator: Math.round(this.condition.exterminator),
      },
      upgrades: {
        ...this.upgrades,
        decor: { ...this.upgrades.decor },
        barDecor: { ...this.upgrades.barDecor },
        ownedStyles: {
          wallpapers: [...this.upgrades.ownedStyles.wallpapers],
          floors: [...this.upgrades.ownedStyles.floors],
          tables: [...this.upgrades.ownedStyles.tables],
          uniforms: [...this.upgrades.ownedStyles.uniforms],
          barWalls: [...this.upgrades.ownedStyles.barWalls],
          barCounters: [...this.upgrades.ownedStyles.barCounters],
          barLightings: [...this.upgrades.ownedStyles.barLightings],
        },
        activeStyles: { ...this.upgrades.activeStyles },
      },
      muted: this.muted,
      soundMode: this.soundMode,
      paused: this.paused,
      welcomeBackNotice: this.welcomeBackNotice,
      unlockedDishes: getUnlockedDishes(this.upgrades.menuLevel),
      dishValues: {
        burger: getDishValue(
          'burger',
          this.upgrades,
          this.getFloor1Cleanliness(),
          this.condition.tables,
          this.pests.length,
          unsatRounded,
          this.level,
          this.dishMastery.burger,
          this.prestigeLevel,
          breakRushActive,
          this.freshHarvestRemainingSec > 0,
          breakRushDeep
        ),
        ramen: getDishValue(
          'ramen',
          this.upgrades,
          this.getFloor1Cleanliness(),
          this.condition.tables,
          this.pests.length,
          unsatRounded,
          this.level,
          this.dishMastery.ramen,
          this.prestigeLevel,
          breakRushActive,
          this.freshHarvestRemainingSec > 0,
          breakRushDeep
        ),
        coffee: getDishValue(
          'coffee',
          this.upgrades,
          this.getFloor1Cleanliness(),
          this.condition.tables,
          this.pests.length,
          unsatRounded,
          this.level,
          this.dishMastery.coffee,
          this.prestigeLevel,
          breakRushActive,
          this.freshHarvestRemainingSec > 0,
          breakRushDeep
        ),
      },
      cookTimeSec: getCookTimeSec(
        this.upgrades.chefSpeedLevel,
        this.upgrades.stoveLevel,
        this.condition.stoves,
        this.upgrades.prepLevel,
        this.upgrades.decor.espresso,
        repairmanActive
      ),
      robotCleanTimeSec: getRobotCleanTimeSec(
        this.upgrades.robotLevel,
        this.condition.robot
      ),
      exterminatorSprayTimeSec: getExterminatorSprayTimeSec(
        this.upgrades.exterminatorLevel,
        100
      ),
      exterminatorShiftDurationSec: getExterminatorShiftDurationSec(
        this.upgrades.exterminatorLevel
      ),
      exterminatorDeterrentPct: getExterminatorDeterrentPct(
        this.upgrades.exterminatorLevel
      ),
      rudePatienceSec: getRudePatienceSec(
        this.level,
        this.upgrades.tableLevel,
        this.upgrades.decor,
        this.upgrades.danceFloorLevel
      ),
      tableTipBonusPct: Math.round((currentTableTier.tipMultiplier - 1) * 100),
      stoveValueBonusPct: Math.round((currentStoveTier.valueMultiplier - 1) * 100),
      tipJarBonusPct: getEffectiveTipJarBonusPct(
        this.upgrades.tipJarLevel,
        breakRushActive,
        breakRushDeep
      ),
      prepSpeedBonusPct: getPrepSpeedBonusPct(this.upgrades.prepLevel),
      challengeLabel: getChallengeLabel(this.level),
      rushActive: this.rushActive,
      rushRemainingSec: Math.ceil(this.rushRemainingSec),
      nextChefUpgradeCost: nextChefTier ? nextChefTier.cost : null,
      nextMenuUpgradeCost: nextMenuTier ? nextMenuTier.cost : null,
      nextMenuUpgradeLabel: nextMenuTier ? nextMenuTier.title : null,
      nextTableUpgradeCost: nextTableTier ? nextTableTier.cost : null,
      nextStoveUpgradeCost: nextStoveTier ? nextStoveTier.cost : null,
      nextTipJarCost,
      nextPrepCost,
      spaceMaxTables: currentSpaceTier.maxTables,
      spaceWidthPx: currentSpaceTier.roomLogicalWidth * PIXEL_SCALE,
      nextSpaceUpgradeCost: nextSpaceTier ? nextSpaceTier.cost : null,
      nextSpaceLabel: nextSpaceTier ? nextSpaceTier.label : null,
      nextSpaceMaxTables: nextSpaceTier ? nextSpaceTier.maxTables : null,
      nextSpaceWidthPx: nextSpaceTier ? nextSpaceTier.roomLogicalWidth * PIXEL_SCALE : null,
      tableCapacityFull,
      nextTableCost,
      nextChefHireCost,
      nextWaiterHireCost,
      waiterTrayLevel,
      waiterTrayCapacity,
      nextWaiterTrayCost,
      takeoutWindowLevel,
      takeoutFeeBonusPct,
      nextTakeoutWindowCost,
      takeoutOrdersServed: this.takeoutOrdersServed,
      hasAutoHarvester,
      canBuyAutoHarvester,
      hasDinerCat,
      canBuyDinerCat,
      catPetReady: Boolean(this.dinerCat && this.dinerCat.petCooldownSec <= 0),
      rooftopPlanterLevel,
      rooftopPlanterBonusPct,
      nextRooftopPlanterCost,
      nextRooftopPlanterLabel,
      canBuyRooftopPlanter,
      wallPlaques,
      mealsDonated: this.mealsDonated,
      donationTier: this.donationTier,
      charityTier: charityInfo.tier,
      charityMilestoneTitle: charityInfo.title,
      charityNextTarget: charityInfo.nextTarget,
      nextDonationCost,
      canDonateMeals,
      hasArcadeFloor,
      canUnlockArcade,
      arcadeMilestoneMet,
      arcadeCabinets,
      nextArcadeCabinetCost,
      hasClawMachine,
      canBuyClawMachine,
      arcadeRevenueLevel,
      arcadeRevenueLabel: arcadeRevTier.label,
      arcadeBasePayout: arcadeRevTier.basePayout,
      arcadeJackpotBonus: arcadeRevTier.jackpotBonus,
      nextArcadeRevenueCost,
      nextArcadeRevenueLabel,
      arcadePlaysCompleted: this.arcadePlaysCompleted,
      activeArcadePlayers: this.arcadeVisitors.filter((v) => v.floor === 'arcade').length,
      hasDancePad,
      canBuyDancePad,
      hasPinballMachine,
      canBuyPinballMachine,
      hasBasketballHoop,
      canBuyBasketballHoop,
      hasArcadeNeonSign,
      canBuyArcadeNeonSign,
      hasHighScoreBoard,
      canBuyHighScoreBoard,
      arcadeCarpetLevel,
      arcadeCarpetLabel,
      nextArcadeCarpetCost,
      hasArcadePosters,
      canBuyArcadePosters,
      hasGachaponTower,
      canBuyGachaponTower,
      hasNeonPalm,
      canBuyNeonPalm,
      hasTelescope,
      canBuyTelescope,
      hasFirePit,
      canBuyFirePit,
      hasBeehiveBox,
      canBuyBeehiveBox,
      cleanerActive: this.cleaner !== null && this.cleaner.state !== 'EXITING',
      cleanerRemainingSec:
        this.cleaner && this.cleaner.state !== 'EXITING'
          ? Math.ceil(this.cleaner.shiftRemainingSec)
          : 0,
      repairmanActive,
      repairmanPermanent: this.upgrades.repairmanPermanent,
      repairmanRemainingSec,
      nextRobotUpgradeCost: nextRobotTier ? nextRobotTier.cost : null,
      tidyBotCount,
      canHireSecondRobot,
      sonicRepellerZapIntervalSec: getSonicRepellerZapIntervalSec(this.upgrades.exterminatorLevel),
      exterminatorActive,
      exterminatorRemainingSec,
      bugTrapCooldownSec: Math.ceil(this.bugTrapCooldown),
      ratTrapCooldownSec: Math.ceil(this.ratTrapCooldown),
      activeBugTraps,
      activeRatTraps,
      nextExterminatorHireCost,
      nextExterminatorUpgradeCost: nextExterminatorTier ? nextExterminatorTier.cost : null,
      sonicRepellerOwned: this.upgrades.sonicRepellerOwned,
      secondFloorUnlocked: this.upgrades.secondFloorUnlocked,
      canUnlockSecondFloor,
      stairsSpaceMet,
      hasFiveStarPlaque: this.level >= FIVE_STAR_UNLOCK_LEVEL,
      barRudeUnlocked: this.level >= BAR_RUDE_UNLOCK_LEVEL,
      barTrashUnlocked: this.level >= BAR_TRASH_UNLOCK_LEVEL,
      bouncerActive,
      bouncerPermanent: this.upgrades.bouncerPermanent,
      bouncerRemainingSec,
      unlockedBarDishes: getUnlockedBarDishes(this.upgrades.barMenuLevel),
      barDishValues: {
        craft_beer: getBarDishValue('craft_beer', this.upgrades, this.condition.bar, unsatRounded, this.level, this.barTrash.length, this.dishMastery.craft_beer, this.prestigeLevel, breakRushActive, this.freshHarvestRemainingSec > 0, breakRushDeep, cleanliness),
        mojito: getBarDishValue('mojito', this.upgrades, this.condition.bar, unsatRounded, this.level, this.barTrash.length, this.dishMastery.mojito, this.prestigeLevel, breakRushActive, this.freshHarvestRemainingSec > 0, breakRushDeep, cleanliness),
        fries: getBarDishValue('fries', this.upgrades, this.condition.bar, unsatRounded, this.level, this.barTrash.length, this.dishMastery.fries, this.prestigeLevel, breakRushActive, this.freshHarvestRemainingSec > 0, breakRushDeep, cleanliness),
        negroni: getBarDishValue('negroni', this.upgrades, this.condition.bar, unsatRounded, this.level, this.barTrash.length, this.dishMastery.negroni, this.prestigeLevel, breakRushActive, this.freshHarvestRemainingSec > 0, breakRushDeep, cleanliness),
        wings: getBarDishValue('wings', this.upgrades, this.condition.bar, unsatRounded, this.level, this.barTrash.length, this.dishMastery.wings, this.prestigeLevel, breakRushActive, this.freshHarvestRemainingSec > 0, breakRushDeep, cleanliness),
        sliders: getBarDishValue('sliders', this.upgrades, this.condition.bar, unsatRounded, this.level, this.barTrash.length, this.dishMastery.sliders, this.prestigeLevel, breakRushActive, this.freshHarvestRemainingSec > 0, breakRushDeep, cleanliness),
      },
      barMixTimeSec: getBarMixTimeSec(
        this.upgrades.barSpeedLevel,
        this.condition.bar,
        repairmanActive,
        this.upgrades.prepLevel
      ),
      nextBarMenuCost: nextBarMenuTier ? nextBarMenuTier.cost : null,
      nextBarMenuLabel: nextBarMenuTier ? nextBarMenuTier.title : null,
      nextBarSpeedCost: nextBarSpeedTier ? nextBarSpeedTier.cost : null,
      nextBarSeatCost,
      maxBarStoolsForLayout,
      nextBartenderCost,
      nextSoundSystemCost: nextSoundTier ? nextSoundTier.cost : null,
      soundSystemBonusPct: currentSoundTier.tipBonusPct,
      nextDanceFloorCost: nextDanceTier ? nextDanceTier.cost : null,
      danceFloorBonusPct: currentDanceTier.barValueBonusPct,
      activeDancers: this.barCustomers.filter((c) => c.state === 'DANCING').length,
      repairCosts,
      needsAttention,
      canAffordAny:
        canAffordChef ||
        canAffordMenu ||
        canAffordTableUp ||
        canAffordStoveUp ||
        canAffordTipJar ||
        canAffordPrep ||
        canAffordSpace ||
        canAffordTable ||
        canAffordHireChef ||
        canAffordHireWaiter ||
        canAffordWaiterTray ||
        canAffordTakeout ||
        canBuyAutoHarvester ||
        canBuyDinerCat ||
        canBuyRooftopPlanter ||
        canBuyTelescope ||
        canBuyFirePit ||
        canBuyBeehiveBox ||
        canAffordCleaner ||
        canAffordRepairman ||
        canAffordRobot ||
        canAffordExterminator ||
        canAffordTrap ||
        canAffordRepair ||
        canUnlockSecondFloor ||
        canUnlockRooftop ||
        canAffordArcade ||
        canAffordBar ||
        unlockedDecorAvailable,
      dinerName: this.dinerName,
      timeOfDay: this.timeOfDay,
      weatherSetting: this.weatherSetting,
      resolvedWeather: this.resolvedWeather,
      dishMastery: { ...this.dishMastery },
      highestMasteryStars,
      masteredRecipeCount,
      goldenReviewRemainingSec: Math.ceil(this.goldenReviewRemainingSec),
      focusMode: this.focusMode,
      focusRemainingSec: Math.ceil(this.focusRemainingSec),
      breakRushRemainingSec: Math.ceil(this.breakRushRemainingSec),
      breakRushTier: this.breakRushTier,
      crew: {
        chef: { ...this.crew.chef },
        waiter: { ...this.crew.waiter },
        bouncer: { ...this.crew.bouncer },
      },
      rooftopUnlocked: this.upgrades.rooftopUnlocked,
      rooftopGuitarist: this.upgrades.rooftopGuitarist,
      rooftopStyle: this.getRooftopStyle(),
      freshHarvestRemainingSec: Math.ceil(this.freshHarvestRemainingSec),
      herbSparkleReady: this.upgrades.rooftopUnlocked && this.herbSparkleReady,
      canUnlockRooftop,
      rooftopMilestoneMet,
      prestigeLevel: this.prestigeLevel,
      prestigeTipBonusPct: this.prestigeLevel * PRESTIGE_TIP_BONUS_PER_LEVEL_PCT,
      storefrontTheme: this.storefrontTheme,
      canPrestige,
      lifetimeCustomersServed: Math.max(
        this.lifetimeCustomersServed,
        this.dishesServed + this.barOrdersServed
      ),
      dayNumber: this.dayNumber,
      dayProgressPct: Math.min(
        100,
        Math.round((this.dayElapsedSec / DAY_DURATION_SEC) * 100)
      ),
      payrollNotice: this.payrollNotice ? { ...this.payrollNotice } : null,
      hasSeenWelcomeNote: this.hasSeenWelcomeNote,
      unseenDots: this.computeUnseenDots(
        canUnlockSecondFloor,
        canUnlockRooftop,
        highestMasteryStars
      ),
    };
  }

  private getRooftopStyle(): RooftopStyleState {
    const base = createInitialRooftopStyle();
    const s = this.upgrades.rooftopStyle;
    if (!s) return base;
    return {
      lighting: ROOFTOP_LIGHTING_OPTIONS.some((o) => o.id === s.lighting)
        ? s.lighting
        : base.lighting,
      floor: ROOFTOP_FLOOR_OPTIONS.some((o) => o.id === s.floor) ? s.floor : base.floor,
      greenery: ROOFTOP_GREENERY_OPTIONS.some((o) => o.id === s.greenery)
        ? s.greenery
        : base.greenery,
    };
  }

  private computeUnseenDots(
    canUnlockSecondFloor: boolean,
    canUnlockRooftop: boolean,
    highestMasteryStars: number
  ): { any: boolean; upgrades: boolean; bar: boolean; style: boolean; crew: boolean } {
    const floor2Dot =
      !this.upgrades.secondFloorUnlocked &&
      canUnlockSecondFloor &&
      !this.seenUnlocks.has('floor_2f');
    const floor3Dot =
      !this.upgrades.rooftopUnlocked && canUnlockRooftop && !this.seenUnlocks.has('floor_3f');
    const masteryDot = highestMasteryStars >= 1 && !this.seenUnlocks.has('mastery_1star');
    const crewDot =
      (this.upgrades.secondFloorUnlocked || this.level >= 3) &&
      !this.seenUnlocks.has('crew_unlock');
    const rooftopStyleDot =
      this.upgrades.rooftopUnlocked && !this.seenUnlocks.has('rooftop_style');

    const upgrades = floor3Dot || masteryDot;
    const bar = floor2Dot;
    const style = rooftopStyleDot;
    const crew = crewDot;
    return {
      any: upgrades || bar || style || crew,
      upgrades,
      bar,
      style,
      crew,
    };
  }

  public markTabSeen(tab: 'upgrades' | 'bar' | 'style' | 'crew'): void {
    let changed = false;
    const addKey = (key: string) => {
      if (!this.seenUnlocks.has(key)) {
        this.seenUnlocks.add(key);
        changed = true;
      }
    };
    const highestMasteryStars = Math.max(
      0,
      ...(Object.entries(this.dishMastery) as [RecipeId, number][]).map(([recipeId, count]) =>
        getDishMasteryStars(count, recipeId)
      )
    );
    const stairsSpaceMet = this.upgrades.spaceLevel >= STAIRS_MIN_SPACE_LEVEL;
    const canUnlockSecondFloor =
      !this.upgrades.secondFloorUnlocked &&
      this.level >= STAIRS_UNLOCK_LEVEL &&
      stairsSpaceMet &&
      this.coins >= STAIRS_UNLOCK_COST;
    const lateGameAuto =
      this.upgrades.robotHired &&
      this.upgrades.bouncerPermanent &&
      (this.upgrades.sonicRepellerOwned || this.upgrades.repairmanPermanent);
    const canUnlockRooftop =
      !this.upgrades.rooftopUnlocked &&
      this.upgrades.secondFloorUnlocked &&
      (this.level >= ROOFTOP_UNLOCK_LEVEL || lateGameAuto) &&
      this.coins >= ROOFTOP_UNLOCK_COST;

    if (tab === 'upgrades') {
      if (canUnlockRooftop) addKey('floor_3f');
      if (highestMasteryStars >= 1) addKey('mastery_1star');
      if (canUnlockSecondFloor) addKey('floor_2f');
    } else if (tab === 'bar') {
      if (canUnlockSecondFloor) addKey('floor_2f');
    } else if (tab === 'crew') {
      if (this.upgrades.secondFloorUnlocked || this.level >= 3) addKey('crew_unlock');
    } else if (tab === 'style') {
      if (this.upgrades.rooftopUnlocked) addKey('rooftop_style');
    }

    if (changed) {
      this.saveProgress();
      this.emitHud();
    }
  }

  public getLayout(): DinerLayout {
    return this.layout;
  }

  public getTotalLogicalHeight(): number {
    return this.layout.totalLogicalHeight;
  }

  public resize(logicalWidth: number): void {
    const prevWidth = this.layout.width;
    this.logicalWidth = logicalWidth;
    this.recomputeLayout(prevWidth);
  }

  public toggleMute(): void {
    soundEngine.unlock();
    // 3-step workday volume cycle: normal -> quiet -> muted -> normal
    if (this.soundMode === 'normal') {
      this.soundMode = 'quiet';
    } else if (this.soundMode === 'quiet') {
      this.soundMode = 'muted';
    } else {
      this.soundMode = 'normal';
    }
    this.muted = this.soundMode === 'muted';
    soundEngine.setMode(this.soundMode);
    if (this.soundMode !== 'muted') {
      soundEngine.playServeTick();
    }
    this.saveProgress();
    this.emitHud();
  }

  public togglePause(): void {
    soundEngine.unlock();
    this.paused = !this.paused;
    soundEngine.playStyleSwap();
    this.floatingTexts.push({
      x: Math.round(this.layout.width / 2),
      y: 26,
      vy: -9,
      text: this.paused ? 'CLOSED · PAUSED' : 'OPEN FOR BUSINESS!',
      color: this.paused ? '#FFD166' : '#8FF2A6',
      life: 1.4,
      maxLife: 1.4,
      floor: 1,
    });
    this.flushSaveNow();
    this.emitHud();
  }

  public dismissWelcomeBack(): void {
    if (!this.welcomeBackNotice) return;
    this.welcomeBackNotice = null;
    this.emitHud();
  }

  public setDinerName(name: string): void {
    const cleaned = name.trim().slice(0, 28) || DEFAULT_DINER_NAME;
    this.dinerName = cleaned;
    this.saveProgress();
    this.emitHud();
  }

  public cycleWeather(): void {
    soundEngine.unlock();
    const order: WeatherSetting[] = ['auto', 'sunny', 'rainy'];
    const next = order[(order.indexOf(this.weatherSetting) + 1) % order.length];
    this.weatherSetting = next;
    this.resolvedWeather = resolveWeather(this.weatherSetting);
    soundEngine.playStyleSwap();
    this.saveProgress();
    this.emitHud();
  }

  public dismissPayrollNotice(): void {
    if (!this.payrollNotice) return;
    this.payrollNotice = null;
    this.payrollNoticeTimer = 0;
    this.emitHud();
  }

  public dismissWelcomeNote(): void {
    if (this.hasSeenWelcomeNote) return;
    this.hasSeenWelcomeNote = true;
    this.saveProgress(true);
    this.emitHud();
  }

  private getLedgerTotalRevenue(rev: DailyLedger['revenue']): number {
    return (
      rev.f1DinerCoins +
      rev.f1TakeoutCoins +
      rev.f2BarCoins +
      rev.f3ArcadeCoins +
      rev.f4RooftopCoins
    );
  }

  public getStatusReport(): EstablishmentStatusReport {
    const payroll = computeProjectedDailyExpenses(this.upgrades, this.dayNumber);
    const totalRevenue = this.getLedgerTotalRevenue(this.todayLedger.revenue);
    const tempOps = this.todayLedger.expenses.tempStaffAndTraps ?? 0;
    const walkoutOps = this.todayLedger.expenses.walkoutPenalties ?? 0;
    const operatingExpensesSoFar =
      this.todayLedger.expenses.staffSalaries +
      this.todayLedger.expenses.utilities +
      this.todayLedger.expenses.manualRepairs +
      tempOps +
      walkoutOps;
    const projectedOperatingExpenses =
      this.todayLedger.expenses.manualRepairs +
      tempOps +
      walkoutOps +
      payroll.totalProjectedDailyExpenses;

    const cleanliness = this.getCleanliness();
    const f1Cleanliness = this.getFloor1Cleanliness();
    const unsatEffects = getUnsatisfactionEffects(this.unsatisfaction);
    const breakRushActive = this.breakRushRemainingSec > 0;
    const breakRushDeep = breakRushActive && this.breakRushTier === 'deep';
    const freshHarvestActive = this.freshHarvestRemainingSec > 0;
    const goldenReviewActive = this.goldenReviewRemainingSec > 0;
    const isHappyHour =
      this.upgrades.secondFloorUnlocked &&
      this.rushActive &&
      this.level >= HAPPY_HOUR_UNLOCK_LEVEL;

    // --- 1F Diner Multipliers ---
    const menuTier =
      MENU_TIERS[Math.min(this.upgrades.menuLevel - 1, MENU_TIERS.length - 1)] ?? MENU_TIERS[0];
    const tableTier = getTableTier(this.upgrades.tableLevel);
    const stoveTier = getStoveTier(this.upgrades.stoveLevel);
    const soundTier = getSoundSystemTier(this.upgrades.soundSystemLevel ?? 0);
    const danceTier = getDanceFloorTier(this.upgrades.danceFloorLevel ?? 0);
    const tipJarPct = getEffectiveTipJarBonusPct(
      this.upgrades.tipJarLevel ?? 1,
      breakRushActive,
      breakRushDeep
    );
    const prepTipPct = getPrepTipBonusPct(this.upgrades.prepLevel ?? 1);
    const spotlessAuraPct = getRobotSpotlessAuraPct(
      this.upgrades.robotHired,
      this.upgrades.robotLevel ?? 1,
      f1Cleanliness
    );
    const f1DecorPct = Math.round(
      ((this.upgrades.decor.neon ? 0.08 : 0) +
        (this.upgrades.decor.jukebox ? 0.1 : 0) +
        (this.upgrades.decor.fireplace ? 0.06 : 0) +
        (this.upgrades.decor.chandelier ? 0.12 : 0)) *
        100
    );
    const f1Unlocked = getUnlockedDishes(this.upgrades.menuLevel);
    const f1AvgMasteryPct = Math.round(
      f1Unlocked.reduce(
        (sum, d) => sum + getDishMasteryBonusPct(this.dishMastery[d] ?? 0, d),
        0
      ) / Math.max(1, f1Unlocked.length)
    );
    const planterBonusPct = this.upgrades.rooftopUnlocked
      ? getRooftopPlanterTier(this.upgrades.rooftopPlanterLevel ?? 0).bonusPct
      : 0;
    const honeyBonusPct =
      this.upgrades.rooftopUnlocked && this.upgrades.hasBeehiveBox ? GOLDEN_HONEY_BONUS_PCT : 0;
    const takeoutTier = getTakeoutWindowTier(this.upgrades.takeoutWindowLevel ?? 0);
    const prestigePct = Math.max(0, this.prestigeLevel) * PRESTIGE_TIP_BONUS_PER_LEVEL_PCT;

    const f1AddPct =
      (menuTier.multiplier - 1) * 100 +
      (tableTier.tipMultiplier - 1) * 100 +
      (stoveTier.valueMultiplier - 1) * 100 +
      tipJarPct +
      prepTipPct +
      spotlessAuraPct +
      f1DecorPct +
      soundTier.tipBonusPct +
      (this.level >= FIVE_STAR_UNLOCK_LEVEL ? FIVE_STAR_BONUS_PCT : 0);

    const f1CleanMult =
      f1Cleanliness >= 90 ? 1.06 : f1Cleanliness < 45 ? 0.88 : f1Cleanliness < 70 ? 0.95 : 1.0;
    const f1TableWearMult =
      this.condition.tables <= 0 ? 0.9 : this.condition.tables < 40 ? 0.95 : 1.0;
    const f1PestMult =
      this.pests.length > 0 ? Math.max(0.82, 1 - this.pests.length * 0.03) : 1.0;
    const f1PenaltyMult = Math.max(
      0.55,
      f1CleanMult * f1TableWearMult * f1PestMult * unsatEffects.tipMultiplier
    );
    const effective1FRecipeMult = Number(
      (
        (1 + f1AddPct / 100) *
        (1 + f1AvgMasteryPct / 100) *
        (1 + prestigePct / 100) *
        (this.upgrades.rooftopUnlocked ? 1 + ROOFTOP_HERB_BONUS_PCT / 100 : 1) *
        (1 + planterBonusPct / 100) *
        (1 + honeyBonusPct / 100) *
        (freshHarvestActive ? 1 + FRESH_HARVEST_BONUS_PCT / 100 : 1) *
        (goldenReviewActive ? GOLDEN_REVIEW_MULTIPLIER : 1) *
        f1PenaltyMult
      ).toFixed(2)
    );

    const floor1: StatusPercentageRow[] = [
      {
        key: 'tip-jar',
        label: breakRushActive
          ? `Tip Jar (Break Rush ${breakRushDeep ? '2.5×' : '2×'})`
          : 'Tip Jar',
        valueText: `+${tipJarPct}%`,
        kind: 'additive',
        active: tipJarPct > 0,
        tone: breakRushActive ? 'amber' : 'green',
        detail: `Lv.${this.upgrades.tipJarLevel}`,
      },
      {
        key: 'table-tips',
        label: 'Table Tips',
        valueText: `+${Math.round((tableTier.tipMultiplier - 1) * 100)}%`,
        kind: 'additive',
        active: tableTier.tipMultiplier > 1,
        tone: 'green',
        detail: tableTier.label,
      },
      {
        key: 'menu-stove',
        label: 'Menu & Stove Value',
        valueText: `+${Math.round(((menuTier.multiplier - 1) + (stoveTier.valueMultiplier - 1)) * 100)}%`,
        kind: 'additive',
        active: menuTier.multiplier > 1 || stoveTier.valueMultiplier > 1,
        tone: 'green',
        detail: `Menu Lv.${this.upgrades.menuLevel} · Stove Lv.${this.upgrades.stoveLevel}`,
      },
      {
        key: 'prep-decor-aura',
        label: '1F Decor, Prep & Aura',
        valueText: `+${Number((f1DecorPct + prepTipPct + spotlessAuraPct).toFixed(1))}%`,
        kind: 'additive',
        active: f1DecorPct + prepTipPct + spotlessAuraPct > 0,
        tone: 'cyan',
        detail: `Decor +${f1DecorPct}% · Prep +${prepTipPct}% · Bot Aura +${spotlessAuraPct}%`,
      },
      {
        key: 'f1-mastery',
        label: '1F Dish Mastery (Avg)',
        valueText: `×${(1 + f1AvgMasteryPct / 100).toFixed(2)} (+${f1AvgMasteryPct}%)`,
        kind: 'multiplicative',
        active: f1AvgMasteryPct > 0,
        tone: 'amber',
      },
      {
        key: 'fresh-harvest',
        label: 'Fresh Harvest Buff',
        valueText: freshHarvestActive
          ? `×1.15 (${Math.ceil(this.freshHarvestRemainingSec)}s)`
          : this.upgrades.rooftopUnlocked
            ? '×1.00 (Idle)'
            : 'Locked (4F)',
        kind: 'multiplicative',
        active: freshHarvestActive,
        tone: freshHarvestActive ? 'green' : 'neutral',
      },
      {
        key: 'rooftop-herbs',
        label: '4F Rooftop Herbs',
        valueText: this.upgrades.rooftopUnlocked ? `×1.${ROOFTOP_HERB_BONUS_PCT}` : 'Locked (4F)',
        kind: 'multiplicative',
        active: this.upgrades.rooftopUnlocked,
        tone: this.upgrades.rooftopUnlocked ? 'green' : 'neutral',
      },
      {
        key: 'rooftop-planters',
        label: '4F Planter Tiers',
        valueText:
          planterBonusPct > 0
            ? `×1.${String(planterBonusPct).padStart(2, '0')} (Lv.${this.upgrades.rooftopPlanterLevel ?? 0})`
            : '×1.00',
        kind: 'multiplicative',
        active: planterBonusPct > 0,
        tone: planterBonusPct > 0 ? 'green' : 'neutral',
      },
      {
        key: 'beehive-honey',
        label: 'Beehive Golden Honey',
        valueText: honeyBonusPct > 0 ? `×1.0${honeyBonusPct}` : '×1.00',
        kind: 'multiplicative',
        active: honeyBonusPct > 0,
        tone: honeyBonusPct > 0 ? 'amber' : 'neutral',
      },
      {
        key: 'takeout-fee',
        label: 'Takeout Window Fee',
        valueText:
          takeoutTier.feeBonusPct > 0
            ? `+${takeoutTier.feeBonusPct}% (Lv.${this.upgrades.takeoutWindowLevel ?? 0})`
            : 'Closed',
        kind: 'multiplicative',
        active: takeoutTier.feeBonusPct > 0,
        tone: takeoutTier.feeBonusPct > 0 ? 'cyan' : 'neutral',
      },
    ];

    // --- 2F Bar Multipliers ---
    const barMenuTier =
      BAR_MENU_TIERS[
        Math.min((this.upgrades.barMenuLevel ?? 1) - 1, BAR_MENU_TIERS.length - 1)
      ] ?? BAR_MENU_TIERS[0];
    const barSpeedTier = getBarSpeedTier(this.upgrades.barSpeedLevel ?? 1);
    const baseTipJarPct = getTipJarBonusPct(this.upgrades.tipJarLevel ?? 1);
    const passiveBarTipJarPct = baseTipJarPct * 0.5;
    const effectiveBarTipJarPct = breakRushActive
      ? breakRushDeep
        ? Math.max(
            BREAK_RUSH_DEEP_MIN_BONUS_PCT,
            Math.round(passiveBarTipJarPct * BREAK_RUSH_DEEP_MULTIPLIER)
          )
        : Math.max(
            BREAK_RUSH_MIN_BONUS_PCT,
            Math.round(passiveBarTipJarPct * BREAK_RUSH_MULTIPLIER)
          )
      : passiveBarTipJarPct;
    const barDecorPct = Math.round(
      ((this.upgrades.barDecor.neon_cocktail ? 0.08 : 0) +
        (this.upgrades.barDecor.bottle_display ? 0.12 : 0) +
        (this.upgrades.decor.neon ? 0.05 : 0) +
        (this.upgrades.decor.chandelier ? 0.06 : 0)) *
        100
    );
    const f2Unlocked = getUnlockedBarDishes(this.upgrades.barMenuLevel ?? 1);
    const f2AvgMasteryPct = Math.round(
      f2Unlocked.reduce(
        (sum, d) => sum + getDishMasteryBonusPct(this.dishMastery[d] ?? 0, d),
        0
      ) / Math.max(1, f2Unlocked.length)
    );
    const f2AddPct =
      (barMenuTier.multiplier - 1) * 100 +
      (barSpeedTier.valueMultiplier - 1) * 100 +
      soundTier.tipBonusPct +
      danceTier.barValueBonusPct +
      prepTipPct +
      getRobotSpotlessAuraPct(
        this.upgrades.robotHired,
        this.upgrades.robotLevel ?? 1,
        cleanliness
      ) +
      barDecorPct +
      effectiveBarTipJarPct +
      (this.level >= FIVE_STAR_UNLOCK_LEVEL ? FIVE_STAR_BONUS_PCT : 0);

    const f2BarWearMult =
      this.condition.bar <= 0 ? 0.86 : this.condition.bar < 40 ? 0.94 : 1.0;
    const f2TrashMult =
      this.barTrash.length > 0 ? Math.max(0.84, 1 - this.barTrash.length * 0.03) : 1.0;
    const f2PenaltyMult = Math.max(
      0.58,
      f2BarWearMult * f2TrashMult * unsatEffects.tipMultiplier
    );
    const effective2FRecipeMult = this.upgrades.secondFloorUnlocked
      ? Number(
          (
            (1 + f2AddPct / 100) *
            (1 + f2AvgMasteryPct / 100) *
            (1 + prestigePct / 100) *
            (this.upgrades.rooftopUnlocked ? 1 + ROOFTOP_HERB_BONUS_PCT / 100 : 1) *
            (1 + planterBonusPct / 100) *
            (1 + honeyBonusPct / 100) *
            (freshHarvestActive ? 1 + FRESH_HARVEST_BONUS_PCT / 100 : 1) *
            (goldenReviewActive ? GOLDEN_REVIEW_MULTIPLIER : 1) *
            (isHappyHour ? HAPPY_HOUR_TIP_MULTIPLIER : 1) *
            f2PenaltyMult
          ).toFixed(2)
        )
      : 1;

    const floor2: StatusPercentageRow[] = [
      {
        key: 'bar-tip-jar',
        label: '2F Bar Tip Jar (50% pass-through)',
        valueText: `+${Number(effectiveBarTipJarPct.toFixed(1))}%`,
        kind: 'additive',
        active: this.upgrades.secondFloorUnlocked && effectiveBarTipJarPct > 0,
        tone: breakRushActive ? 'amber' : 'purple',
        detail: breakRushActive
          ? `Break Rush ${breakRushDeep ? '2.5×' : '2×'} active`
          : `Active passively (50% of +${baseTipJarPct}% Tip Jar)`,
      },
      {
        key: 'bar-prep-synergy',
        label: 'Prep Board 2F Mix & Tips',
        valueText: `-${getPrepSpeedBonusPct(this.upgrades.prepLevel)}% mix · +${prepTipPct}% tips`,
        kind: 'rate',
        active: this.upgrades.secondFloorUnlocked && this.upgrades.prepLevel > 1,
        tone: 'cyan',
        detail:
          this.upgrades.prepLevel >= 7
            ? `Lv.${this.upgrades.prepLevel} lowers cook/mix floors`
            : `Lv.${this.upgrades.prepLevel} applies to both 1F & 2F`,
      },
      {
        key: 'bar-menu-speed',
        label: 'Bar Menu & Counter Value',
        valueText: `+${Math.round(((barMenuTier.multiplier - 1) + (barSpeedTier.valueMultiplier - 1)) * 100)}%`,
        kind: 'additive',
        active:
          this.upgrades.secondFloorUnlocked &&
          (barMenuTier.multiplier > 1 || barSpeedTier.valueMultiplier > 1),
        tone: 'purple',
        detail: `Menu Lv.${this.upgrades.barMenuLevel} · Bar Lv.${this.upgrades.barSpeedLevel}`,
      },
      {
        key: 'sound-dance',
        label: 'Sound System & Dance Floor',
        valueText: `+${soundTier.tipBonusPct + danceTier.barValueBonusPct}%`,
        kind: 'additive',
        active: soundTier.tipBonusPct + danceTier.barValueBonusPct > 0,
        tone: 'purple',
        detail: `Sound +${soundTier.tipBonusPct}% · Dance +${danceTier.barValueBonusPct}%`,
      },
      {
        key: 'bar-decor',
        label: '2F Bar Decor Bonus',
        valueText: `+${barDecorPct}%`,
        kind: 'additive',
        active: this.upgrades.secondFloorUnlocked && barDecorPct > 0,
        tone: 'purple',
      },
      {
        key: 'happy-hour',
        label: 'Happy Hour Bonus',
        valueText: isHappyHour
          ? '+40% (ACTIVE)'
          : this.level >= HAPPY_HOUR_UNLOCK_LEVEL
            ? '+40% on Rush'
            : `Unlocks Lv.${HAPPY_HOUR_UNLOCK_LEVEL}`,
        kind: 'multiplicative',
        active: isHappyHour,
        tone: isHappyHour ? 'amber' : 'neutral',
      },
      {
        key: 'f2-mastery',
        label: '2F Bar Dish Mastery (Avg)',
        valueText: `×${(1 + f2AvgMasteryPct / 100).toFixed(2)} (+${f2AvgMasteryPct}%)`,
        kind: 'multiplicative',
        active: this.upgrades.secondFloorUnlocked && f2AvgMasteryPct > 0,
        tone: 'amber',
      },
    ];

    // --- 3F Arcade Multipliers ---
    const arcadeActive = Boolean(this.upgrades.secondFloorUnlocked && this.upgrades.hasArcadeFloor);
    const carpetTier = getArcadeCarpetTier(this.upgrades.arcadeCarpetLevel ?? 0);
    const postersPct =
      arcadeActive && this.upgrades.hasArcadePosters ? ARCADE_POSTERS_PAYOUT_BONUS_PCT : 0;
    const neonArrivalPct =
      arcadeActive && this.upgrades.hasArcadeNeonSign
        ? Math.round((ARCADE_NEON_ARRIVAL_BONUS - 1) * 100)
        : 0;
    const boardJackpotPct =
      arcadeActive && this.upgrades.hasHighScoreBoard
        ? Math.round(HIGH_SCORE_BOARD_JACKPOT_BONUS * 100)
        : 0;
    const palmDwellPct = arcadeActive && this.upgrades.hasNeonPalm ? 15 : 0;
    const effective3FArcadeMult = arcadeActive
      ? Number(
          (
            (1 + carpetTier.payoutBonusPct / 100) *
            (1 + postersPct / 100) *
            (1 + prestigePct / 100) *
            (goldenReviewActive ? GOLDEN_REVIEW_MULTIPLIER : 1)
          ).toFixed(2)
        )
      : 1;

    const floor3: StatusPercentageRow[] = [
      {
        key: 'arcade-carpet',
        label: `Neon Carpet (Lv.${this.upgrades.arcadeCarpetLevel ?? 0})`,
        valueText: `+${carpetTier.payoutBonusPct}% pay · +${carpetTier.moodStabilityPct}% calm`,
        kind: 'multiplicative',
        active: arcadeActive && carpetTier.payoutBonusPct > 0,
        tone: 'cyan',
        detail: carpetTier.label,
      },
      {
        key: 'arcade-posters',
        label: 'Vintage Game Posters',
        valueText: postersPct > 0 ? `+${postersPct}% payout` : '+0%',
        kind: 'multiplicative',
        active: postersPct > 0,
        tone: 'cyan',
      },
      {
        key: 'arcade-neon',
        label: 'ARCADE Neon Arrival Rate',
        valueText: neonArrivalPct > 0 ? `+${neonArrivalPct}% traffic` : '+0%',
        kind: 'rate',
        active: neonArrivalPct > 0,
        tone: 'cyan',
      },
      {
        key: 'arcade-board',
        label: 'High-Score Board Jackpot',
        valueText:
          boardJackpotPct > 0
            ? `+${boardJackpotPct}% (${Math.round((ARCADE_JACKPOT_CHANCE + HIGH_SCORE_BOARD_JACKPOT_BONUS) * 100)}% total)`
            : `${Math.round(ARCADE_JACKPOT_CHANCE * 100)}% base`,
        kind: 'rate',
        active: boardJackpotPct > 0,
        tone: 'amber',
      },
      {
        key: 'arcade-palm',
        label: 'Neon Palm Dwell Patience',
        valueText: palmDwellPct > 0 ? `+${palmDwellPct}% (2nd round)` : '+0%',
        kind: 'rate',
        active: palmDwellPct > 0,
        tone: 'green',
      },
      {
        key: 'arcade-gacha',
        label: 'Coin-Op Gachapon',
        valueText:
          arcadeActive && this.upgrades.hasGachaponTower
            ? `${Math.round(GACHAPON_TIP_CHANCE * 100)}% · +$${GACHAPON_TIP_MIN}–$${GACHAPON_TIP_MAX}`
            : 'Not installed',
        kind: 'rate',
        active: Boolean(arcadeActive && this.upgrades.hasGachaponTower),
        tone: 'purple',
      },
    ];

    // --- 4F Rooftop & Global Multipliers ---
    const isCozyFireTime =
      this.timeOfDay === 'sunset' ||
      this.timeOfDay === 'night' ||
      this.resolvedWeather === 'rainy';
    const firePitActive = Boolean(this.upgrades.rooftopUnlocked && this.upgrades.hasFirePit);
    const autoSupport = getAutomationMoodSupport(this.upgrades);
    const moodStabilityTotalPct =
      soundTier.moodRecoveryPct +
      (this.upgrades.decor.aquarium ? 20 : 0) +
      (arcadeActive ? carpetTier.moodStabilityPct : 0);

    const floor4AndGlobal: StatusPercentageRow[] = [
      {
        key: 'fire-pit',
        label: '4F Fire Pit Patio Tips',
        valueText: firePitActive
          ? isCozyFireTime
            ? '+35% (ACTIVE)'
            : '+35% Eve/Rain · +15% visits'
          : 'Not installed',
        kind: 'multiplicative',
        active: firePitActive,
        tone: firePitActive && isCozyFireTime ? 'amber' : firePitActive ? 'green' : 'neutral',
      },
      {
        key: 'mood-stability',
        label: 'Mood & Calm Stability',
        valueText: `${100 - Math.round(this.unsatisfaction)}% Mood · +${moodStabilityTotalPct}% calm`,
        kind: 'status',
        active: this.unsatisfaction < 28,
        tone:
          this.unsatisfaction >= 55
            ? 'rose'
            : this.unsatisfaction >= 28
              ? 'amber'
              : 'green',
        detail:
          unsatEffects.tipPenaltyPct > 0
            ? `-${unsatEffects.tipPenaltyPct}% tip penalty (${unsatEffects.label})`
            : autoSupport.maxUnsatSoftCap < 100
              ? `Soft Mood floor ≥ ${100 - autoSupport.maxUnsatSoftCap}% · +${autoSupport.passiveRecoveryBonusPerSec}/s auto-calm`
              : 'No tip penalty (Happy)',
      },
      {
        key: 'cleanliness',
        label: 'Diner Cleanliness',
        valueText:
          cleanliness >= 90
            ? `${cleanliness}% (+6% Spotless)`
            : `${cleanliness}%`,
        kind: 'status',
        active: cleanliness >= 70,
        tone: cleanliness >= 90 ? 'green' : cleanliness < 45 ? 'rose' : 'amber',
      },
      {
        key: 'five-star-golden',
        label: '5-Star Plaque & Golden Review',
        valueText: `${this.level >= FIVE_STAR_UNLOCK_LEVEL ? '+10% 5★' : 'Lv.12 5★'}${goldenReviewActive ? ` · ×1.50 (${Math.ceil(this.goldenReviewRemainingSec)}s)` : ''}`,
        kind: 'multiplicative',
        active: this.level >= FIVE_STAR_UNLOCK_LEVEL || goldenReviewActive,
        tone: goldenReviewActive ? 'amber' : this.level >= FIVE_STAR_UNLOCK_LEVEL ? 'green' : 'neutral',
      },
      {
        key: 'prestige-branch',
        label: 'Prestige Branch Bonus',
        valueText: prestigePct > 0 ? `+${prestigePct}% (Branch #${this.prestigeLevel + 1})` : '+0% (Branch #1)',
        kind: 'multiplicative',
        active: prestigePct > 0,
        tone: prestigePct > 0 ? 'amber' : 'neutral',
      },
      {
        key: 'combined-mult',
        label: 'Total Combined Recipe Multiplier',
        valueText: this.upgrades.secondFloorUnlocked
          ? `1F ×${effective1FRecipeMult.toFixed(2)} · 2F ×${effective2FRecipeMult.toFixed(2)}`
          : `1F ×${effective1FRecipeMult.toFixed(2)}`,
        kind: 'multiplicative',
        active: true,
        tone: 'amber',
        detail: arcadeActive ? `3F Arcade ×${effective3FArcadeMult.toFixed(2)}` : undefined,
      },
    ];

    const charityInfo = getCharityMilestone(this.mealsDonated);
    return {
      dayNumber: this.dayNumber,
      dayElapsedSec: this.dayElapsedSec,
      dayDurationSec: DAY_DURATION_SEC,
      dayProgressPct: Math.min(100, Math.round((this.dayElapsedSec / DAY_DURATION_SEC) * 100)),
      charityMilestoneTitle: charityInfo.title,
      mealsDonated: this.mealsDonated,
      today: {
        revenueByFloor: { ...this.todayLedger.revenue },
        expensesByCategory: { ...this.todayLedger.expenses },
        totalRevenue,
        operatingExpensesSoFar,
        projectedOperatingExpenses,
        netSoFar: totalRevenue - operatingExpensesSoFar,
        projectedEndOfDayNet: totalRevenue - projectedOperatingExpenses,
      },
      yesterday: this.yesterdayStats
        ? {
            ...this.yesterdayStats,
            revenueByFloor: { ...this.yesterdayStats.revenueByFloor },
            expensesByCategory: { ...this.yesterdayStats.expensesByCategory },
          }
        : null,
      payroll,
      percentages: {
        floor1,
        floor2,
        floor3,
        floor4AndGlobal,
        effective1FRecipeMult,
        effective2FRecipeMult,
        effective3FArcadeMult,
      },
    };
  }

  private settleEndOfDay(): void {
    const payroll = computeProjectedDailyExpenses(this.upgrades, this.dayNumber);
    const totalDue = payroll.totalProjectedDailyExpenses;
    const paidTotal = Math.min(this.coins, totalDue);
    const rawTotal = Math.max(1, payroll.totalSalaries + payroll.totalUtilities);
    const salariesPaid = Math.min(
      paidTotal,
      Math.round(paidTotal * (payroll.totalSalaries / rawTotal))
    );
    const utilitiesPaid = Math.max(0, paidTotal - salariesPaid);

    // Safely clamp at 0 so players never go into debt or hit a soft-lock
    this.coinSpendBucket = 'ignore';
    this.coins = Math.max(0, this.coins - totalDue);
    this.coinSpendBucket = 'upgradesSpent';

    this.todayLedger.expenses.staffSalaries += salariesPaid;
    this.todayLedger.expenses.utilities += utilitiesPaid;

    const totalRevenue = this.getLedgerTotalRevenue(this.todayLedger.revenue);
    const operatingExpenses =
      this.todayLedger.expenses.staffSalaries +
      this.todayLedger.expenses.utilities +
      this.todayLedger.expenses.manualRepairs +
      (this.todayLedger.expenses.tempStaffAndTraps ?? 0) +
      (this.todayLedger.expenses.walkoutPenalties ?? 0);
    const netProfit = totalRevenue - operatingExpenses;

    const finishedDay = this.dayNumber;
    this.yesterdayStats = {
      dayNumber: finishedDay,
      revenueByFloor: { ...this.todayLedger.revenue },
      expensesByCategory: { ...this.todayLedger.expenses },
      totalRevenue,
      salariesPaid,
      utilitiesPaid,
      operatingExpenses,
      netProfit,
    };

    this.payrollNotice = {
      dayNumber: finishedDay,
      payrollPaid: paidTotal,
      netProfit,
    };
    this.payrollNoticeTimer = 6.5;

    this.dayNumber += 1;
    this.dayElapsedSec = 0;
    this.lastEmittedDayProgressPct = 0;
    this.todayLedger = createEmptyDailyLedger();

    const netPrefix =
      netProfit >= 0
        ? `+$${netProfit.toLocaleString()}`
        : `-$${Math.abs(netProfit).toLocaleString()}`;
    this.floatingTexts.push({
      x: Math.round(this.layout.width / 2),
      y: 20,
      vy: -6,
      text: `DAY ${finishedDay} PAYROLL -$${paidTotal} · NET ${netPrefix}`,
      color: netProfit >= 0 ? '#FFE27A' : '#FF9478',
      life: 2.6,
      maxLife: 2.6,
      floor: 1,
    });
    soundEngine.playServeTick();
    this.saveProgress();
    this.emitHud();
  }

  public cycleFocusMode(): void {
    soundEngine.unlock();
    const order: FocusMode[] = ['off', '25m', '50m'];
    const next = order[(order.indexOf(this.focusMode) + 1) % order.length];
    this.setFocusMode(next);
  }

  public setFocusMode(mode: FocusMode): void {
    soundEngine.unlock();
    this.focusMode = mode;
    if (mode === 'off') {
      this.focusRemainingSec = 0;
      this.lastEmittedFocusSec = 0;
    } else {
      this.focusRemainingSec = FOCUS_BLOCK_SECONDS[mode];
      this.lastEmittedFocusSec = this.focusRemainingSec;
      this.floatingTexts.push({
        x: Math.round(this.layout.width / 2),
        y: 24,
        vy: -8,
        text: `FOCUS ${mode.toUpperCase()} STARTED`,
        color: '#89E7FF',
        life: 1.5,
        maxLife: 1.5,
        floor: 1,
      });
    }
    soundEngine.playStyleSwap();
    this.saveProgress();
    this.emitHud();
  }

  public updateCrewMember(role: StaffRole, patch: Partial<StaffMemberStyle>): void {
    const current = this.crew[role];
    const nextName =
      typeof patch.name === 'string'
        ? patch.name.slice(0, 18) || current.name
        : current.name;
    const nextHat =
      patch.hat && STAFF_HAT_OPTIONS.some((h) => h.id === patch.hat) ? patch.hat : current.hat;
    const nextColor =
      patch.color && STAFF_COLOR_PRESETS.some((c) => c.id === patch.color)
        ? patch.color
        : current.color;
    this.crew = {
      ...this.crew,
      [role]: { name: nextName, hat: nextHat, color: nextColor },
    };
    soundEngine.playStyleSwap();
    this.saveProgress();
    this.emitHud();
  }

  public unlockRooftop(): boolean {
    soundEngine.unlock();
    if (this.upgrades.rooftopUnlocked) return false;
    const lateGameAuto =
      this.upgrades.robotHired &&
      this.upgrades.bouncerPermanent &&
      (this.upgrades.sonicRepellerOwned || this.upgrades.repairmanPermanent);
    if (!this.upgrades.secondFloorUnlocked) return false;
    if (this.level < ROOFTOP_UNLOCK_LEVEL && !lateGameAuto) return false;
    if (this.coins < ROOFTOP_UNLOCK_COST) return false;

    this.coins -= ROOFTOP_UNLOCK_COST;
    this.upgrades.rooftopUnlocked = true;
    this.upgrades.rooftopGuitarist = true;
    this.upgrades.rooftopStyle = this.getRooftopStyle();
    this.herbSparkleReady = true;
    this.herbCooldownSec = 0;
    this.seenUnlocks.add('floor_3f');
    this.recomputeLayout();
    this.syncDinerCat();
    soundEngine.playLoungeChord();
    this.spawnBurst(Math.round(this.layout.width / 2), 24, 'sparkle', '#8FF2A6', 14, 3);
    this.floatingTexts.push({
      x: Math.round(this.layout.width / 2),
      y: 22,
      vy: -8,
      text: '3F ROOFTOP GARDEN! +10% RECIPES',
      color: '#8FF2A6',
      life: 2.2,
      maxLife: 2.2,
      floor: 3,
    });
    this.saveProgress(true);
    this.emitHud();
    return true;
  }

  public toggleRooftopGuitarist(): void {
    if (!this.upgrades.rooftopUnlocked) return;
    soundEngine.unlock();
    this.upgrades.rooftopGuitarist = !this.upgrades.rooftopGuitarist;
    if (this.upgrades.rooftopGuitarist) {
      soundEngine.playGuitarStrum();
    } else {
      soundEngine.playStyleSwap();
    }
    this.saveProgress();
    this.emitHud();
  }

  public setRooftopStyle(patch: Partial<RooftopStyleState>): void {
    if (!this.upgrades.rooftopUnlocked) return;
    soundEngine.unlock();
    const cur = this.getRooftopStyle();
    const next: RooftopStyleState = {
      lighting:
        patch.lighting && ROOFTOP_LIGHTING_OPTIONS.some((o) => o.id === patch.lighting)
          ? patch.lighting
          : cur.lighting,
      floor:
        patch.floor && ROOFTOP_FLOOR_OPTIONS.some((o) => o.id === patch.floor)
          ? patch.floor
          : cur.floor,
      greenery:
        patch.greenery && ROOFTOP_GREENERY_OPTIONS.some((o) => o.id === patch.greenery)
          ? patch.greenery
          : cur.greenery,
    };
    this.upgrades.rooftopStyle = next;
    this.seenUnlocks.add('rooftop_style');
    soundEngine.playStyleSwap();
    this.saveProgress();
    this.emitHud();
  }

  public prestigeNewBranch(themeId: StorefrontThemeId): boolean {
    soundEngine.unlock();
    if (this.level < PRESTIGE_MIN_LEVEL && !this.upgrades.rooftopUnlocked) return false;
    const theme = getStorefrontTheme(themeId);

    this.prestigeLevel += 1;
    this.storefrontTheme = theme.id;

    // Reset diner expansion & economy back to cozy 1-table starter booth
    // while KEEPING Dish Mastery Stars, Crew customization, Diner Name, and lifetime served!
    this.coinSpendBucket = 'ignore';
    this.coins = 30;
    this.coinSpendBucket = 'upgradesSpent';
    this.coinCarry = 0;
    this.xp = 0;
    this.level = 1;
    this.dishesServed = 0;
    this.barOrdersServed = 0;
    this.walkouts = 0;
    this.unsatisfaction = 0;
    this.lastEmittedUnsat = 0;
    this.condition = { stoves: 100, tables: 100, robot: 100, bar: 100, exterminator: 100 };

    const freshUpgrades = createInitialUpgrades();
    // Apply matching storefront theme style preset automatically & unlock those swatches
    freshUpgrades.ownedStyles.wallpapers = Array.from(
      new Set([...freshUpgrades.ownedStyles.wallpapers, theme.defaultWallpaper])
    );
    freshUpgrades.ownedStyles.floors = Array.from(
      new Set([...freshUpgrades.ownedStyles.floors, theme.defaultFloor])
    );
    freshUpgrades.ownedStyles.tables = Array.from(
      new Set([...freshUpgrades.ownedStyles.tables, theme.defaultTableDesign])
    );
    freshUpgrades.activeStyles.wallpaper = theme.defaultWallpaper;
    freshUpgrades.activeStyles.floor = theme.defaultFloor;
    freshUpgrades.activeStyles.tableDesign = theme.defaultTableDesign;
    this.upgrades = freshUpgrades;

    this.customers = [];
    this.orderQueue = [];
    this.readyDishes = [];
    this.readyBarDishes = [];
    this.messSpots = [];
    this.robots = [];
    this.cleaner = null;
    this.lastEmittedCleanerSec = 0;
    this.repairman = null;
    this.lastEmittedRepairmanSec = 0;
    this.pests = [];
    this.pestTraps = [];
    this.bugTrapCooldown = 0;
    this.ratTrapCooldown = 0;
    this.lastEmittedTrapKey = '';
    this.exterminators = [];
    this.lastEmittedExtSec = 0;
    this.sonicRepellerTimer = SONIC_REPELLER_ZAP_INTERVAL_SEC;
    this.bartenders = [];
    this.barCustomers = [];
    this.barOrderQueue = [];
    this.barTrash = [];
    this.bouncer = null;
    this.lastEmittedBouncerSec = 0;
    this.particles = [];
    this.floatingTexts = [];
    this.sparkleArcs = [];
    this.emptyPlates = [];
    this.takeoutCourier = null;
    this.takeoutSpawnTimer = 5.5;
    this.takeoutOrdersServed = 0;
    this.dinerCat = null;
    // Keep lifetime mealsDonated (preserving Charity Milestone titles) while resetting branch donation tier & today's ledger
    this.donationTier = 0;
    this.todayLedger = createEmptyDailyLedger();
    this.dayElapsedSec = 0;
    this.lastEmittedDayProgressPct = 0;
    this.payrollNotice = null;
    this.payrollNoticeTimer = 0;
    this.rooftopVisitors = [];
    this.arcadeVisitors = [];
    this.arcadePlaysCompleted = 0;
    this.arcadeSpawnTimer = 1.6;
    this.shootingStars = [];
    this.shootingStarCooldown = 14;
    this.honeyHarvestTimer = GOLDEN_HONEY_DROP_INTERVAL_SEC;
    this.chefs = [];
    this.waiters = [];
    this.rushActive = false;
    this.rushRemainingSec = 0;
    this.rushCooldownSec = 32;
    this.lastEmittedRushSec = 0;
    this.goldenReviewRemainingSec = 0;
    this.lastEmittedGoldenSec = 0;
    this.paused = false;

    this.layout = computeDinerLayout(
      this.logicalWidth,
      this.upgrades.tableCount,
      this.upgrades.chefCount,
      this.upgrades.spaceLevel,
      false,
      this.upgrades.barSeatCount,
      this.upgrades.bartenderCount,
      false
    );
    this.syncStaffCounts();
    this.syncBartenders();
    this.syncRobot();
    this.syncRepairman();
    this.syncExterminators();
    this.syncBouncer();

    this.spawnTimer = 0.5;
    this.pestSpawnTimer = 20;
    this.spawnCustomer(this.layout.doorLeftX + 10);

    soundEngine.playLevelUp();
    this.spawnBurst(Math.round(this.layout.width / 2), 34, 'sparkle', '#FFE27A', 16, 1);
    this.floatingTexts.push({
      x: Math.round(this.layout.width / 2),
      y: 22,
      vy: -8,
      text: `BRANCH #${this.prestigeLevel + 1} · +${this.prestigeLevel * PRESTIGE_TIP_BONUS_PER_LEVEL_PCT}% TIPS!`,
      color: '#FFE27A',
      life: 2.5,
      maxLife: 2.5,
      floor: 1,
    });
    this.saveProgress(true);
    this.emitHud();
    return true;
  }

  public exportSaveString(): string {
    this.flushSaveNow();
    const payload = this.buildSavePayload();
    const json = JSON.stringify(payload);
    try {
      const bytes = new TextEncoder().encode(json);
      let binary = '';
      for (const b of bytes) binary += String.fromCharCode(b);
      return `CSD1:${window.btoa(binary)}`;
    } catch {
      return json;
    }
  }

  public importSaveString(rawInput: string): boolean {
    const trimmed = rawInput.trim();
    if (!trimmed) return false;
    try {
      let jsonText = trimmed;
      if (trimmed.startsWith('CSD1:')) {
        const binary = window.atob(trimmed.slice(5));
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        jsonText = new TextDecoder().decode(bytes);
      }
      const parsed = JSON.parse(jsonText) as Partial<SavedProgress>;
      if (typeof parsed !== 'object' || parsed === null || typeof parsed.coins !== 'number') {
        return false;
      }
      // Stamp current time so importing doesn't trigger spurious away-time bonuses
      parsed.lastSavedAt = Date.now();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));

      this.customers = [];
      this.orderQueue = [];
      this.readyDishes = [];
      this.readyBarDishes = [];
      this.messSpots = [];
      this.pests = [];
      this.pestTraps = [];
      this.exterminators = [];
      this.barCustomers = [];
      this.barOrderQueue = [];
      this.barTrash = [];
      this.cleaner = null;
      this.repairman = null;
      this.bouncer = null;
      this.robots = [];
      this.sparkleArcs = [];
      this.emptyPlates = [];
      this.takeoutCourier = null;
      this.takeoutSpawnTimer = 5.5;
      this.dinerCat = null;
      this.rooftopVisitors = [];
      this.arcadeVisitors = [];
      this.shootingStars = [];
      this.welcomeBackNotice = null;
      this.payrollNotice = null;
      this.payrollNoticeTimer = 0;
      this.paused = false;

      this.loadProgress();
      soundEngine.setMode(this.soundMode);
      this.timeOfDay = getTimeOfDay();
      this.resolvedWeather = resolveWeather(this.weatherSetting);

      this.layout = computeDinerLayout(
        this.logicalWidth,
        this.upgrades.tableCount,
        this.upgrades.chefCount,
        this.upgrades.spaceLevel,
        this.upgrades.secondFloorUnlocked,
        this.upgrades.barSeatCount,
        this.upgrades.bartenderCount,
        this.upgrades.rooftopUnlocked,
        Boolean(this.upgrades.hasArcadeFloor),
        this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS,
        Boolean(this.upgrades.hasClawMachine),
        {
          hasDancePad: Boolean(this.upgrades.hasDancePad),
          hasPinballMachine: Boolean(this.upgrades.hasPinballMachine),
          hasBasketballHoop: Boolean(this.upgrades.hasBasketballHoop),
        }
      );
      this.syncStaffCounts();
      this.syncBartenders();
      this.syncRobot();
      this.syncRepairman();
      this.syncExterminators();
      this.syncBouncer();
      this.syncDinerCat();
      this.trimBloatedGuestQueues();
      this.clampAllEntitiesToRoomBounds();
      this.spawnCustomer(this.layout.doorLeftX + 10);

      soundEngine.playUpgradeChime();
      this.floatingTexts.push({
        x: Math.round(this.layout.width / 2),
        y: 26,
        vy: -10,
        text: 'SAVE LOADED!',
        color: '#8FF2A6',
        life: 1.5,
        maxLife: 1.5,
        floor: 1,
      });
      this.emitHud();
      return true;
    } catch {
      return false;
    }
  }

  private addCoinsWithCarry(exactAmount: number): number {
    const whole = Math.floor(exactAmount);
    this.coinCarry += exactAmount - whole;
    const bonusWhole = Math.floor(this.coinCarry + 1e-9);
    this.coinCarry = Math.max(0, this.coinCarry - bonusWhole);
    const total = whole + bonusWhole;
    this.coins += total;
    return total;
  }

  private grantXpAndCheckLevel(xpGain: number): boolean {
    this.xp += xpGain;
    let leveledUp = false;
    while (this.xp >= getXpForNextLevel(this.level)) {
      this.xp -= getXpForNextLevel(this.level);
      this.level += 1;
      leveledUp = true;
      const bonus = 10 + this.level * 3;
      this.coins += bonus;
      this.todayLedger.revenue.f1DinerCoins += bonus;
      const unlockMsg = getLevelUnlockMessage(this.level);
      this.floatingTexts.push({
        x: Math.round(this.layout.width / 2),
        y: 26,
        vy: -10,
        text: unlockMsg ? `LV.${this.level}! ${unlockMsg}` : `LEVEL ${this.level}! +$${bonus}`,
        color: unlockMsg ? '#FFD166' : '#8FF2A6',
        life: 2.2,
        maxLife: 2.2,
        floor: 1,
      });
    }
    return leveledUp;
  }

  // -------------------------------------------------------------------------
  // FLOOR 1 UPGRADES
  // -------------------------------------------------------------------------

  public buyChefSpeedUpgrade(): boolean {
    soundEngine.unlock();
    const nextTier = CHEF_SPEED_TIERS[this.upgrades.chefSpeedLevel];
    if (!nextTier || this.coins < nextTier.cost) return false;

    this.coins -= nextTier.cost;
    this.upgrades.chefSpeedLevel += 1;
    this.refreshStaffSpeeds();

    soundEngine.playUpgradeChime();
    const anchorX = this.layout.stovePositions[0] ?? this.layout.pickupX;
    this.spawnBurst(anchorX, 26, 'sparkle', '#FFE07D', 7, 1);
    this.floatingTexts.push({
      x: anchorX,
      y: 16,
      vy: -12,
      text: 'CHEF SPEED UP!',
      color: '#FFE169',
      life: 1.15,
      maxLife: 1.15,
      floor: 1,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyMenuUpgrade(): boolean {
    soundEngine.unlock();
    const nextTier = MENU_TIERS[this.upgrades.menuLevel];
    if (!nextTier || this.coins < nextTier.cost) return false;

    this.coins -= nextTier.cost;
    this.upgrades.menuLevel += 1;
    soundEngine.playUpgradeChime();
    this.spawnBurst(this.layout.pickupX, 34, 'sparkle', '#FFB562', 8, 1);
    const label = nextTier.unlocksDish
      ? `${nextTier.unlocksDish.toUpperCase()}!`
      : 'MENU UP!';
    this.floatingTexts.push({
      x: this.layout.pickupX,
      y: 22,
      vy: -12,
      text: label,
      color: '#FFE169',
      life: 1.25,
      maxLife: 1.25,
      floor: 1,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyTableUpgrade(): boolean {
    soundEngine.unlock();
    const nextTier = TABLE_TIERS[this.upgrades.tableLevel];
    if (!nextTier || this.coins < nextTier.cost) return false;

    this.coins -= nextTier.cost;
    this.upgrades.tableLevel += 1;
    soundEngine.playDecorPlace();

    const newMax = getRudePatienceSec(
      this.level,
      this.upgrades.tableLevel,
      this.upgrades.decor,
      this.upgrades.danceFloorLevel
    );
    for (const c of this.customers) {
      if (c.isRude && c.state === 'WAITING_FOR_ORDER') {
        const gain = Math.max(1.5, newMax - c.maxPatience);
        c.maxPatience = newMax;
        c.patience = Math.min(c.maxPatience, c.patience + gain);
      }
    }

    const midSeat =
      this.layout.seatPositions[Math.floor(this.layout.seatPositions.length / 2)] ??
      Math.round(this.layout.width / 2);
    this.spawnBurst(midSeat + 4, 60, 'sparkle', '#FFE07D', 9, 1);
    this.floatingTexts.push({
      x: midSeat + 4,
      y: 50,
      vy: -11,
      text: `${nextTier.label.toUpperCase()}!`,
      color: '#FFE169',
      life: 1.3,
      maxLife: 1.3,
      floor: 1,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyStoveUpgrade(): boolean {
    soundEngine.unlock();
    const nextTier = STOVE_TIERS[this.upgrades.stoveLevel];
    if (!nextTier || this.coins < nextTier.cost) return false;

    this.coins -= nextTier.cost;
    this.upgrades.stoveLevel += 1;
    this.refreshStaffSpeeds();

    soundEngine.playUpgradeChime();
    const anchorX = this.layout.stovePositions[0] ?? this.layout.pickupX;
    this.spawnBurst(anchorX, 29, 'sparkle', '#75E7FF', 9, 1);
    this.floatingTexts.push({
      x: anchorX,
      y: 15,
      vy: -12,
      text: `${nextTier.label.toUpperCase()}!`,
      color: '#8FF2E1',
      life: 1.3,
      maxLife: 1.3,
      floor: 1,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buySpaceUpgrade(): boolean {
    soundEngine.unlock();
    const nextTier = SPACE_TIERS[this.upgrades.spaceLevel];
    if (!nextTier || this.coins < nextTier.cost) return false;

    this.coins -= nextTier.cost;
    this.upgrades.spaceLevel += 1;
    this.recomputeLayout();
    soundEngine.playUpgradeChime();

    this.spawnBurst(this.layout.roomLeftX + 12, 42, 'sparkle', '#FFE07D', 8, 1);
    this.spawnBurst(this.layout.roomRightX - 12, 42, 'sparkle', '#FFE07D', 8, 1);
    this.floatingTexts.push({
      x: Math.round(this.layout.width / 2),
      y: 24,
      vy: -10,
      text: `${nextTier.label.toUpperCase()}! MAX ${nextTier.maxTables} TABLES`,
      color: '#8FF2E1',
      life: 1.8,
      maxLife: 1.8,
      floor: 1,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyExtraTable(): boolean {
    soundEngine.unlock();
    const spaceTier = getSpaceTier(this.upgrades.spaceLevel);
    if (this.upgrades.tableCount >= spaceTier.maxTables) {
      return false;
    }
    const cost = getNextTableCost(this.upgrades.tableCount);
    if (cost === null || this.coins < cost || this.upgrades.tableCount >= MAX_TABLES) {
      return false;
    }

    this.coins -= cost;
    this.upgrades.tableCount += 1;
    this.recomputeLayout();
    soundEngine.playDecorPlace();

    const newSeatX =
      this.layout.seatPositions[this.layout.seatPositions.length - 1] ??
      Math.round(this.layout.width / 2);
    this.spawnBurst(newSeatX + 6, 62, 'sparkle', '#FFE07D', 9, 1);
    this.floatingTexts.push({
      x: newSeatX + 4,
      y: 52,
      vy: -11,
      text: '+1 TABLE!',
      color: '#FFE169',
      life: 1.25,
      maxLife: 1.25,
      floor: 1,
    });

    this.spawnTimer = Math.min(this.spawnTimer, 0.5);
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public hireExtraChef(): boolean {
    soundEngine.unlock();
    const cost = getNextChefHireCost(this.upgrades.chefCount);
    if (cost === null || this.coins < cost || this.upgrades.chefCount >= MAX_CHEFS) {
      return false;
    }

    this.coins -= cost;
    this.upgrades.chefCount += 1;
    this.recomputeLayout();
    this.syncStaffCounts();
    soundEngine.playUpgradeChime();

    const newChefX =
      this.layout.stovePositions[this.upgrades.chefCount - 1] ?? this.layout.pickupX;
    this.spawnBurst(newChefX, 27, 'sparkle', '#8FF2E1', 9, 1);
    this.floatingTexts.push({
      x: newChefX,
      y: 16,
      vy: -11,
      text: '+1 CHEF!',
      color: '#8FF2E1',
      life: 1.25,
      maxLife: 1.25,
      floor: 1,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public hireExtraWaiter(): boolean {
    soundEngine.unlock();
    const cost = getNextWaiterHireCost(this.upgrades.waiterCount);
    if (cost === null || this.coins < cost || this.upgrades.waiterCount >= MAX_WAITERS) {
      return false;
    }

    this.coins -= cost;
    this.upgrades.waiterCount += 1;
    this.syncStaffCounts();
    soundEngine.playUpgradeChime();

    const newWaiter = this.waiters[this.waiters.length - 1];
    const wx = newWaiter ? newWaiter.x : this.layout.pickupX;
    this.spawnBurst(wx, 48, 'sparkle', '#8FF2A6', 9, 1);
    this.floatingTexts.push({
      x: wx,
      y: 38,
      vy: -11,
      text: '+1 WAITER!',
      color: '#8FF2A6',
      life: 1.25,
      maxLife: 1.25,
      floor: 1,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyWaiterTrayUpgrade(): boolean {
    soundEngine.unlock();
    const cur = Math.max(0, Math.min(MAX_WAITER_TRAY_LEVEL, this.upgrades.waiterTrayLevel ?? 0));
    const cost = getNextWaiterTrayCost(cur);
    if (cost === null || this.coins < cost || cur >= MAX_WAITER_TRAY_LEVEL) return false;

    this.coins -= cost;
    this.upgrades.waiterTrayLevel = cur + 1;
    const tier = getWaiterTrayTier(this.upgrades.waiterTrayLevel);
    soundEngine.playUpgradeChime();

    const anchorX = this.waiters[0]?.x ?? this.layout.pickupX;
    this.spawnBurst(anchorX, 46, 'sparkle', '#FFE07D', 9, 1);
    this.floatingTexts.push({
      x: anchorX,
      y: 34,
      vy: -11,
      text: `${tier.label.toUpperCase()}!`,
      color: '#FFE07D',
      life: 1.4,
      maxLife: 1.4,
      floor: 1,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyTakeoutWindowUpgrade(): boolean {
    soundEngine.unlock();
    const cur = Math.max(
      0,
      Math.min(MAX_TAKEOUT_WINDOW_LEVEL, this.upgrades.takeoutWindowLevel ?? 0)
    );
    const cost = getNextTakeoutWindowCost(cur);
    if (cost === null || this.coins < cost || cur >= MAX_TAKEOUT_WINDOW_LEVEL) return false;

    this.coins -= cost;
    this.upgrades.takeoutWindowLevel = cur + 1;
    const tier = getTakeoutWindowTier(this.upgrades.takeoutWindowLevel);
    this.takeoutSpawnTimer = Math.min(this.takeoutSpawnTimer, 2.5);
    soundEngine.playDecorPlace();

    const hatchX = this.clampToRoomX(this.layout.doorRightX - 10, 14);
    this.spawnBurst(hatchX, 34, 'sparkle', '#7CE8FF', 10, 1);
    this.floatingTexts.push({
      x: hatchX,
      y: 22,
      vy: -10,
      text: `${tier.label.toUpperCase()}!`,
      color: '#7CE8FF',
      life: 1.5,
      maxLife: 1.5,
      floor: 1,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyAutoHarvester(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.rooftopUnlocked ||
      this.upgrades.hasAutoHarvester ||
      this.coins < AUTO_HARVESTER_COST
    ) {
      return false;
    }

    this.coins -= AUTO_HARVESTER_COST;
    this.upgrades.hasAutoHarvester = true;
    soundEngine.playUpgradeChime();

    const sx = this.clampToRoomX(this.layout.roomLeftX + 34, 14);
    this.spawnBurst(sx, 26, 'bubble', '#9CF0FF', 9, 3);
    this.floatingTexts.push({
      x: Math.max(this.layout.roomLeftX + 48, sx),
      y: 18,
      vy: -7,
      text: '3F AUTO-SPRINKLER INSTALLED!',
      color: '#8FF2E1',
      life: 1.9,
      maxLife: 1.9,
      floor: 3,
    });

    if (this.herbSparkleReady && this.freshHarvestRemainingSec <= 0) {
      this.triggerAutoHarvest();
    }

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyDinerCat(): boolean {
    soundEngine.unlock();
    if (this.upgrades.hasDinerCat || this.coins < DINER_CAT_COST) return false;

    this.coins -= DINER_CAT_COST;
    this.upgrades.hasDinerCat = true;
    this.syncDinerCat();
    soundEngine.playDecorPlace();

    const cat = this.dinerCat;
    const fx = cat ? cat.x : this.layout.roomLeftX + 20;
    const fy = cat ? cat.y - 10 : 44;
    const floor = cat ? cat.floor : 1;
    this.spawnBurst(fx, fy, 'heart', '#FF8CA0', 7, floor);
    this.floatingTexts.push({
      x: Math.max(this.layout.roomLeftX + 36, fx),
      y: Math.max(14, fy - 6),
      vy: -8,
      text: 'DINER CAT ADOPTED! ♥',
      color: '#FFD6A5',
      life: 1.7,
      maxLife: 1.7,
      floor,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyRooftopPlanterUpgrade(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.rooftopUnlocked) return false;
    const cur = Math.max(
      0,
      Math.min(MAX_ROOFTOP_PLANTER_LEVEL, this.upgrades.rooftopPlanterLevel ?? 0)
    );
    const cost = getNextRooftopPlanterCost(cur);
    if (cost === null || this.coins < cost || cur >= MAX_ROOFTOP_PLANTER_LEVEL) return false;

    this.coins -= cost;
    this.upgrades.rooftopPlanterLevel = cur + 1;
    const tier = getRooftopPlanterTier(this.upgrades.rooftopPlanterLevel);
    soundEngine.playUpgradeChime();

    const midX = Math.round(this.layout.width / 2);
    this.spawnBurst(midX, 24, 'sparkle', '#8FF2A6', 12, 3);
    this.spawnBurst(midX - 18, 26, 'sparkle', '#FFE27A', 8, 3);
    this.floatingTexts.push({
      x: midX,
      y: 18,
      vy: -7,
      text: `${tier.label.toUpperCase()}! +${tier.bonusPct}% RECIPES`,
      color: '#8FF2A6',
      life: 2.0,
      maxLife: 2.0,
      floor: 3,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyWallPlaque(id: WallPlaqueId): boolean {
    soundEngine.unlock();
    const plaque = WALL_PLAQUES.find((p) => p.id === id);
    if (!plaque) return false;
    const owned = this.upgrades.wallPlaques ?? [];
    if (owned.includes(id) || this.coins < plaque.cost) return false;

    this.coins -= plaque.cost;
    this.upgrades.wallPlaques = [...owned, id];
    soundEngine.playMasteryStar();

    const floor: 1 | 2 =
      id === 'platinum_record' && this.upgrades.secondFloorUnlocked ? 2 : 1;
    const anchorX = Math.round(this.layout.width / 2);
    this.spawnBurst(anchorX, 16, 'sparkle', '#FFE27A', 12, floor);
    this.floatingTexts.push({
      x: anchorX,
      y: 16,
      vy: -8,
      text: `${plaque.name.toUpperCase()} MOUNTED!`,
      color: '#FFE875',
      life: 2.0,
      maxLife: 2.0,
      floor,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public donateFeedTheBlock(): boolean {
    soundEngine.unlock();
    const cost = getNextDonationCost(this.donationTier, this.prestigeLevel);
    if (this.coins < cost) return false;

    const beforeMilestone = getCharityMilestone(this.mealsDonated);
    this.coinSpendBucket = 'donations';
    this.coins -= cost;
    this.coinSpendBucket = 'upgradesSpent';
    this.donationTier += 1;
    this.mealsDonated += DONATION_MEALS_PER_DRIVE;
    const afterMilestone = getCharityMilestone(this.mealsDonated);
    this.unsatisfaction = Math.max(0, this.unsatisfaction - 25);
    this.lastEmittedUnsat = Math.round(this.unsatisfaction);

    soundEngine.playLevelUp();

    const leftX = this.layout.roomLeftX + 14;
    const rightX = Math.max(leftX + 12, this.layout.roomRightX - 14);
    const span = rightX - leftX;
    const midX = Math.round((this.layout.roomLeftX + this.layout.roomRightX) / 2);

    if (afterMilestone.tier > beforeMilestone.tier && afterMilestone.title) {
      this.floatingTexts.push({
        x: midX,
        y: 12,
        vy: -5,
        text: `CHARITY TITLE: ${afterMilestone.title.toUpperCase()}! ♥`,
        color: '#FFE27A',
        life: 2.8,
        maxLife: 2.8,
        floor: 1,
      });
    }

    // Celebratory floating pixel hearts across 1F, 2F, 3F & 4F (strictly inside roomLeftX..roomRightX)
    const burstAcrossFloor = (floor: FloorLayer, yPos: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const bx = Math.round(leftX + ((i + 0.5) / count) * span);
        this.spawnBurst(bx, yPos, 'heart', i % 2 === 0 ? '#FF7385' : '#FFE27A', 3, floor);
        this.spawnEmote(bx, Math.max(10, yPos - 8), i % 2 === 0 ? 'emote_gold_heart' : 'emote_happy', floor);
      }
    };

    burstAcrossFloor(1, 48, 5);
    this.floatingTexts.push({
      x: midX,
      y: 26,
      vy: -9,
      text: `FEED THE BLOCK! +${DONATION_MEALS_PER_DRIVE} MEALS ♥`,
      color: '#FF94A6',
      life: 2.3,
      maxLife: 2.3,
      floor: 1,
    });

    if (this.upgrades.secondFloorUnlocked) {
      burstAcrossFloor(2, 42, 4);
      this.floatingTexts.push({
        x: midX,
        y: 24,
        vy: -8,
        text: `${this.mealsDonated.toLocaleString()} MEALS DONATED ♥`,
        color: '#FFE27A',
        life: 2.1,
        maxLife: 2.1,
        floor: 2,
      });
    }
    if (this.upgrades.hasArcadeFloor && this.layout.arcadeActive) {
      burstAcrossFloor('arcade', 36, 4);
      for (const av of this.arcadeVisitors) {
        if (av.floor === 'arcade') av.hopTimer = 0.28;
      }
    }
    if (this.upgrades.rooftopUnlocked) {
      burstAcrossFloor(3, 24, 3);
    }

    // Brief happy hop & emote reactions from staff and guests across all active floors
    for (const chef of this.chefs) {
      chef.hopTimer = 0.3;
    }
    for (const waiter of this.waiters) {
      waiter.hopTimer = 0.3;
    }
    for (const c of this.customers) {
      if (c.state !== 'EXITING') {
        c.hopTimer = 0.28;
      }
    }
    for (const bt of this.bartenders) {
      bt.hopTimer = 0.3;
    }
    for (const bc of this.barCustomers) {
      if (bc.floor === 2) {
        bc.hopTimer = 0.28;
      }
    }
    if (this.bouncer) {
      this.bouncer.hopTimer = 0.3;
    }
    for (const v of this.rooftopVisitors) {
      v.hopTimer = 0.3;
    }
    if (this.dinerCat) {
      this.dinerCat.hopTimer = 0.32;
    }

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public unlockArcadeFloor(): boolean {
    soundEngine.unlock();
    const milestoneMet =
      this.level >= ARCADE_UNLOCK_LEVEL || Boolean(this.upgrades.rooftopUnlocked);
    if (
      !this.upgrades.secondFloorUnlocked ||
      this.upgrades.hasArcadeFloor ||
      !milestoneMet ||
      this.coins < ARCADE_UNLOCK_COST
    ) {
      return false;
    }

    this.coins -= ARCADE_UNLOCK_COST;
    this.upgrades.hasArcadeFloor = true;
    this.upgrades.arcadeCabinets = Math.max(
      MIN_ARCADE_CABINETS,
      Math.min(MAX_ARCADE_CABINETS, this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS)
    );
    this.upgrades.arcadeRevenueLevel = Math.max(
      1,
      Math.min(MAX_ARCADE_REVENUE_LEVEL, this.upgrades.arcadeRevenueLevel ?? 1)
    );
    this.arcadeSpawnTimer = 0.8;
    this.recomputeLayout();
    soundEngine.playLevelUp();

    const midX = Math.round(this.layout.width / 2);
    this.spawnBurst(midX, 32, 'sparkle', '#4CE8FF', 14, 'arcade');
    this.spawnBurst(midX, 28, 'sparkle', '#FF6EC7', 10, 'arcade');
    this.floatingTexts.push({
      x: midX,
      y: 22,
      vy: -8,
      text: '3F RETRO ARCADE OPEN!',
      color: '#4CE8FF',
      life: 2.2,
      maxLife: 2.2,
      floor: 'arcade',
    });

    this.saveProgress(true);
    this.emitHud();
    return true;
  }

  public buyArcadeCabinet(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked || !this.upgrades.hasArcadeFloor) return false;
    const cur = Math.max(
      MIN_ARCADE_CABINETS,
      Math.min(MAX_ARCADE_CABINETS, this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS)
    );
    const cost = getNextArcadeCabinetCost(cur);
    if (cost === null || this.coins < cost || cur >= MAX_ARCADE_CABINETS) return false;

    this.coins -= cost;
    this.upgrades.arcadeCabinets = cur + 1;
    this.recomputeLayout();
    this.arcadeSpawnTimer = Math.min(this.arcadeSpawnTimer, 0.8);
    soundEngine.playDecorPlace();

    const cx =
      this.layout.arcadeCabinetPositions[this.layout.arcadeCabinetPositions.length - 1] ??
      Math.round(this.layout.width / 2);
    this.spawnBurst(cx, 32, 'sparkle', '#FFE169', 9, 'arcade');
    this.floatingTexts.push({
      x: cx,
      y: 20,
      vy: -9,
      text: `+1 ARCADE CABINET! (${this.upgrades.arcadeCabinets}/${MAX_ARCADE_CABINETS})`,
      color: '#7CE8FF',
      life: 1.5,
      maxLife: 1.5,
      floor: 'arcade',
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyClawMachine(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.secondFloorUnlocked ||
      !this.upgrades.hasArcadeFloor ||
      this.upgrades.hasClawMachine ||
      this.coins < CLAW_MACHINE_COST
    ) {
      return false;
    }

    this.coins -= CLAW_MACHINE_COST;
    this.upgrades.hasClawMachine = true;
    this.recomputeLayout();
    this.arcadeSpawnTimer = Math.min(this.arcadeSpawnTimer, 0.8);
    soundEngine.playMasteryStar();

    const cx = this.layout.clawMachineX;
    this.spawnBurst(cx, 30, 'sparkle', '#FF9AE0', 12, 'arcade');
    this.floatingTexts.push({
      x: cx,
      y: 18,
      vy: -8,
      text: 'CLAW MACHINE INSTALLED! 1.6x PAY',
      color: '#FF9AE0',
      life: 1.9,
      maxLife: 1.9,
      floor: 'arcade',
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyArcadeRevenueUpgrade(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked || !this.upgrades.hasArcadeFloor) return false;
    const cur = Math.max(
      1,
      Math.min(MAX_ARCADE_REVENUE_LEVEL, this.upgrades.arcadeRevenueLevel ?? 1)
    );
    const cost = getNextArcadeRevenueCost(cur);
    if (cost === null || this.coins < cost || cur >= MAX_ARCADE_REVENUE_LEVEL) return false;

    this.coins -= cost;
    this.upgrades.arcadeRevenueLevel = cur + 1;
    const tier = getArcadeRevenueTier(this.upgrades.arcadeRevenueLevel);
    soundEngine.playUpgradeChime();

    const midX = Math.round(this.layout.width / 2);
    this.spawnBurst(midX, 30, 'coin', '#FFE169', 10, 'arcade');
    this.floatingTexts.push({
      x: midX,
      y: 20,
      vy: -9,
      text: `${tier.label.toUpperCase()}! $${tier.basePayout}/PLAY`,
      color: '#FFE169',
      life: 1.7,
      maxLife: 1.7,
      floor: 'arcade',
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyDancePad(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.secondFloorUnlocked ||
      !this.upgrades.hasArcadeFloor ||
      this.upgrades.hasDancePad ||
      this.coins < DANCE_PAD_COST
    ) {
      return false;
    }
    this.coins -= DANCE_PAD_COST;
    this.upgrades.hasDancePad = true;
    this.recomputeLayout();
    this.arcadeSpawnTimer = Math.min(this.arcadeSpawnTimer, 0.8);
    soundEngine.playUpgradeChime();
    const cx = this.layout.dancePadX;
    this.spawnBurst(cx, 32, 'note', '#FF6EC7', 9, 'arcade');
    this.floatingTexts.push({
      x: cx,
      y: 18,
      vy: -8,
      text: 'DANCE PAD INSTALLED! ♪',
      color: '#FF9AE0',
      life: 1.8,
      maxLife: 1.8,
      floor: 'arcade',
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyPinballMachine(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.secondFloorUnlocked ||
      !this.upgrades.hasArcadeFloor ||
      this.upgrades.hasPinballMachine ||
      this.coins < PINBALL_MACHINE_COST
    ) {
      return false;
    }
    this.coins -= PINBALL_MACHINE_COST;
    this.upgrades.hasPinballMachine = true;
    this.recomputeLayout();
    this.arcadeSpawnTimer = Math.min(this.arcadeSpawnTimer, 0.8);
    soundEngine.playUpgradeChime();
    const cx = this.layout.pinballX;
    this.spawnBurst(cx, 32, 'sparkle', '#FFE169', 10, 'arcade');
    this.floatingTexts.push({
      x: cx,
      y: 18,
      vy: -8,
      text: 'PINBALL DECK INSTALLED!',
      color: '#FFE169',
      life: 1.8,
      maxLife: 1.8,
      floor: 'arcade',
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyBasketballHoop(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.secondFloorUnlocked ||
      !this.upgrades.hasArcadeFloor ||
      this.upgrades.hasBasketballHoop ||
      this.coins < BASKETBALL_HOOP_COST
    ) {
      return false;
    }
    this.coins -= BASKETBALL_HOOP_COST;
    this.upgrades.hasBasketballHoop = true;
    this.recomputeLayout();
    this.arcadeSpawnTimer = Math.min(this.arcadeSpawnTimer, 0.8);
    soundEngine.playMasteryStar();
    const cx = this.layout.basketballX;
    this.spawnBurst(cx, 28, 'sparkle', '#FF9A4D', 10, 'arcade');
    this.floatingTexts.push({
      x: cx,
      y: 18,
      vy: -8,
      text: 'POP-A-SHOT HOOP INSTALLED!',
      color: '#FFB36B',
      life: 1.8,
      maxLife: 1.8,
      floor: 'arcade',
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyArcadeNeonSign(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.secondFloorUnlocked ||
      !this.upgrades.hasArcadeFloor ||
      this.upgrades.hasArcadeNeonSign ||
      this.coins < ARCADE_NEON_SIGN_COST
    ) {
      return false;
    }
    this.coins -= ARCADE_NEON_SIGN_COST;
    this.upgrades.hasArcadeNeonSign = true;
    soundEngine.playDecorPlace();
    const midX = Math.round(this.layout.width / 2);
    this.spawnBurst(midX, 12, 'sparkle', '#4CE8FF', 10, 'arcade');
    this.floatingTexts.push({
      x: midX,
      y: 18,
      vy: -8,
      text: 'ARCADE NEON! +10% ARRIVALS',
      color: '#4CE8FF',
      life: 1.8,
      maxLife: 1.8,
      floor: 'arcade',
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyHighScoreBoard(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.secondFloorUnlocked ||
      !this.upgrades.hasArcadeFloor ||
      this.upgrades.hasHighScoreBoard ||
      this.coins < HIGH_SCORE_BOARD_COST
    ) {
      return false;
    }
    this.coins -= HIGH_SCORE_BOARD_COST;
    this.upgrades.hasHighScoreBoard = true;
    soundEngine.playDecorPlace();
    const midX = Math.round(this.layout.width / 2) + 30;
    this.spawnBurst(midX, 14, 'sparkle', '#FFE169', 10, 'arcade');
    this.floatingTexts.push({
      x: Math.min(this.layout.roomRightX - 42, midX),
      y: 18,
      vy: -8,
      text: 'LEADERBOARD! +5% JACKPOT',
      color: '#FFE169',
      life: 1.8,
      maxLife: 1.8,
      floor: 'arcade',
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyArcadeCarpetUpgrade(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked || !this.upgrades.hasArcadeFloor) return false;
    const cur = Math.max(
      0,
      Math.min(MAX_ARCADE_CARPET_LEVEL, this.upgrades.arcadeCarpetLevel ?? 0)
    );
    const cost = getNextArcadeCarpetCost(cur);
    if (cost === null || this.coins < cost || cur >= MAX_ARCADE_CARPET_LEVEL) return false;
    this.coins -= cost;
    this.upgrades.arcadeCarpetLevel = cur + 1;
    const tier = getArcadeCarpetTier(this.upgrades.arcadeCarpetLevel);
    soundEngine.playDecorPlace();
    const midX = Math.round(this.layout.width / 2);
    this.spawnBurst(midX, 48, 'sparkle', '#FF6EC7', 10, 'arcade');
    this.floatingTexts.push({
      x: midX,
      y: 36,
      vy: -8,
      text: `${tier.label.toUpperCase()}! +${tier.payoutBonusPct}% PAY`,
      color: '#FF9AE0',
      life: 1.8,
      maxLife: 1.8,
      floor: 'arcade',
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyArcadePosters(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.secondFloorUnlocked ||
      !this.upgrades.hasArcadeFloor ||
      this.upgrades.hasArcadePosters ||
      this.coins < ARCADE_POSTERS_COST
    ) {
      return false;
    }
    this.coins -= ARCADE_POSTERS_COST;
    this.upgrades.hasArcadePosters = true;
    soundEngine.playDecorPlace();
    const midX = Math.round(this.layout.width / 2);
    this.spawnBurst(midX - 24, 12, 'sparkle', '#FFE169', 8, 'arcade');
    this.floatingTexts.push({
      x: midX,
      y: 18,
      vy: -8,
      text: `RETRO POSTERS! +${ARCADE_POSTERS_PAYOUT_BONUS_PCT}% PAY`,
      color: '#FFE169',
      life: 1.8,
      maxLife: 1.8,
      floor: 'arcade',
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyGachaponTower(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.secondFloorUnlocked ||
      !this.upgrades.hasArcadeFloor ||
      this.upgrades.hasGachaponTower ||
      this.coins < GACHAPON_TOWER_COST
    ) {
      return false;
    }
    this.coins -= GACHAPON_TOWER_COST;
    this.upgrades.hasGachaponTower = true;
    this.recomputeLayout();
    soundEngine.playDecorPlace();
    const gx = this.layout.gachaponX;
    this.spawnBurst(gx, 32, 'coin', '#FF9AE0', 9, 'arcade');
    this.floatingTexts.push({
      x: Math.max(this.layout.roomLeftX + 42, Math.min(this.layout.roomRightX - 42, gx + 12)),
      y: 20,
      vy: -8,
      text: 'GACHAPON TOWER! BONUS CAPSULES',
      color: '#FF9AE0',
      life: 1.8,
      maxLife: 1.8,
      floor: 'arcade',
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyNeonPalm(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.secondFloorUnlocked ||
      !this.upgrades.hasArcadeFloor ||
      this.upgrades.hasNeonPalm ||
      this.coins < NEON_PALM_COST
    ) {
      return false;
    }
    this.coins -= NEON_PALM_COST;
    this.upgrades.hasNeonPalm = true;
    soundEngine.playDecorPlace();
    const px = this.layout.neonPalmX;
    this.spawnBurst(px, 34, 'sparkle', '#73F2A6', 9, 'arcade');
    this.floatingTexts.push({
      x: Math.max(this.layout.roomLeftX + 46, Math.min(this.layout.roomRightX - 42, px + 24)),
      y: 20,
      vy: -8,
      text: 'NEON PALM! +15% DWELL',
      color: '#73F2A6',
      life: 1.8,
      maxLife: 1.8,
      floor: 'arcade',
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyTelescope(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.rooftopUnlocked ||
      this.upgrades.hasTelescope ||
      this.coins < TELESCOPE_COST
    ) {
      return false;
    }
    this.coins -= TELESCOPE_COST;
    this.upgrades.hasTelescope = true;
    this.shootingStarCooldown = 4;
    soundEngine.playDecorPlace();
    const tx = this.layout.telescopeX;
    this.spawnBurst(tx, 22, 'sparkle', '#FFE875', 10, 3);
    this.floatingTexts.push({
      x: Math.max(this.layout.roomLeftX + 40, tx),
      y: 16,
      vy: -7,
      text: 'STARGAZER TELESCOPE INSTALLED! ★',
      color: '#FFE875',
      life: 1.9,
      maxLife: 1.9,
      floor: 3,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyFirePit(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.rooftopUnlocked ||
      this.upgrades.hasFirePit ||
      this.coins < FIRE_PIT_COST
    ) {
      return false;
    }
    this.coins -= FIRE_PIT_COST;
    this.upgrades.hasFirePit = true;
    soundEngine.playDecorPlace();
    const fx = this.layout.firePitX;
    this.spawnBurst(fx, 26, 'sparkle', '#FFD27D', 10, 3);
    this.floatingTexts.push({
      x: Math.max(this.layout.roomLeftX + 40, fx),
      y: 16,
      vy: -7,
      text: 'COZY FIRE PIT LIT! +35% EVE/RAIN PATIO',
      color: '#FFD27D',
      life: 1.9,
      maxLife: 1.9,
      floor: 3,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyBeehiveBox(): boolean {
    soundEngine.unlock();
    if (
      !this.upgrades.rooftopUnlocked ||
      this.upgrades.hasBeehiveBox ||
      this.coins < BEEHIVE_BOX_COST
    ) {
      return false;
    }
    this.coins -= BEEHIVE_BOX_COST;
    this.upgrades.hasBeehiveBox = true;
    this.honeyHarvestTimer = 12;
    soundEngine.playUpgradeChime();
    const bx = this.layout.beehiveX;
    this.spawnBurst(bx, 24, 'sparkle', '#FFE169', 10, 3);
    this.floatingTexts.push({
      x: Math.min(this.layout.roomRightX - 48, bx),
      y: 16,
      vy: -7,
      text: 'BEEHIVE BOX! ×1.04 GOLDEN HONEY',
      color: '#FFE169',
      life: 2.0,
      maxLife: 2.0,
      floor: 3,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyDecor(id: DecorId): boolean {
    soundEngine.unlock();
    const item = DECOR_ITEMS.find((d) => d.id === id);
    if (!item || this.upgrades.decor[id] || this.coins < item.cost) return false;

    this.coins -= item.cost;
    this.upgrades.decor[id] = true;
    soundEngine.playDecorPlace();

    if (id === 'espresso') {
      this.refreshStaffSpeeds();
    }

    const anchorMap: Record<DecorId, { x: number; y: number }> = {
      plant: { x: this.layout.plantX + 7, y: 42 },
      neon: { x: this.layout.neonX + 14, y: 20 },
      jukebox: { x: this.layout.jukeboxX + 8, y: 42 },
      aquarium: { x: this.layout.aquariumX + 6, y: 22 },
      bookshelf: { x: this.layout.bookshelfX + 6, y: 34 },
      espresso: { x: this.layout.counterLeftX + 26, y: 34 },
      fireplace: { x: this.layout.fireplaceX + 7, y: 38 },
      chandelier: { x: this.layout.chandelierX, y: 12 },
    };
    const anchor = anchorMap[id];
    this.spawnBurst(anchor.x, anchor.y, 'sparkle', '#7CE8D8', 9, 1);
    this.floatingTexts.push({
      x: anchor.x,
      y: Math.max(12, anchor.y - 6),
      vy: -11,
      text: item.perkLabel,
      color: '#8FF2E1',
      life: 1.3,
      maxLife: 1.3,
      floor: 1,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  // -------------------------------------------------------------------------
  // 2ND FLOOR STAIRS, BAR, SOUND SYSTEM & DANCE FLOOR
  // -------------------------------------------------------------------------

  public unlockSecondFloor(): boolean {
    soundEngine.unlock();
    if (
      this.upgrades.secondFloorUnlocked ||
      this.level < STAIRS_UNLOCK_LEVEL ||
      this.upgrades.spaceLevel < STAIRS_MIN_SPACE_LEVEL ||
      this.coins < STAIRS_UNLOCK_COST
    ) {
      return false;
    }

    this.coins -= STAIRS_UNLOCK_COST;
    this.upgrades.secondFloorUnlocked = true;
    this.condition.bar = 100;
    this.recomputeLayout();
    this.syncBartenders();
    this.barSpawnTimer = 1.0;

    soundEngine.playLoungeChord();
    this.spawnBurst(this.layout.stairsX + 8, 36, 'sparkle', '#FFD166', 12, 1);
    this.spawnBurst(Math.round(this.layout.width / 2), 36, 'sparkle', '#FF8AD4', 14, 2);
    this.floatingTexts.push({
      x: Math.round(this.layout.width / 2),
      y: 26,
      vy: -8,
      text: '2F BAR & LOUNGE OPEN!',
      color: '#FFD166',
      life: 2.2,
      maxLife: 2.2,
      floor: 2,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyBarMenuUpgrade(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked) return false;
    const nextTier = BAR_MENU_TIERS[this.upgrades.barMenuLevel];
    if (!nextTier || this.coins < nextTier.cost) return false;

    this.coins -= nextTier.cost;
    this.upgrades.barMenuLevel += 1;
    soundEngine.playCocktailServe();

    const bx = this.layout.bartenderPositions[0] ?? Math.round(this.layout.width / 2);
    this.spawnBurst(bx, 34, 'sparkle', '#FF8AD4', 9, 2);
    this.floatingTexts.push({
      x: bx,
      y: 20,
      vy: -10,
      text: nextTier.unlocksDish
        ? `${BAR_DISHES[nextTier.unlocksDish].shortName.toUpperCase()}!`
        : 'BAR MENU UP!',
      color: '#FFE169',
      life: 1.35,
      maxLife: 1.35,
      floor: 2,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyBarSpeedUpgrade(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked) return false;
    const nextTier = BAR_SPEED_TIERS[this.upgrades.barSpeedLevel];
    if (!nextTier || this.coins < nextTier.cost) return false;

    this.coins -= nextTier.cost;
    this.upgrades.barSpeedLevel += 1;
    this.syncBartenders();
    soundEngine.playUpgradeChime();

    const bx = this.layout.bartenderPositions[0] ?? Math.round(this.layout.width / 2);
    this.spawnBurst(bx, 32, 'sparkle', '#75E7FF', 9, 2);
    this.floatingTexts.push({
      x: bx,
      y: 18,
      vy: -10,
      text: `${nextTier.label.toUpperCase()}!`,
      color: '#8FF2E1',
      life: 1.3,
      maxLife: 1.3,
      floor: 2,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyBarSeat(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked) return false;
    const maxStools = getMaxBarStoolsForLayout(this.layout);
    const cost = getNextBarSeatCost(this.upgrades.barSeatCount);
    if (
      cost === null ||
      this.coins < cost ||
      this.upgrades.barSeatCount >= MAX_BAR_SEATS ||
      this.upgrades.barSeatCount >= maxStools
    ) {
      return false;
    }

    this.coins -= cost;
    this.upgrades.barSeatCount += 1;
    this.recomputeLayout();
    soundEngine.playDecorPlace();

    const sx =
      this.layout.barSeatPositions[this.layout.barSeatPositions.length - 1] ??
      Math.round(this.layout.width / 2);
    this.spawnBurst(sx, 50, 'sparkle', '#FFE07D', 8, 2);
    this.floatingTexts.push({
      x: sx,
      y: 38,
      vy: -10,
      text: '+1 BAR SEAT!',
      color: '#FFE07D',
      life: 1.25,
      maxLife: 1.25,
      floor: 2,
    });

    this.barSpawnTimer = Math.min(this.barSpawnTimer, 0.7);
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public hireBartender(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked) return false;
    const cost = getNextBartenderCost(this.upgrades.bartenderCount);
    if (cost === null || this.coins < cost || this.upgrades.bartenderCount >= MAX_BARTENDERS) {
      return false;
    }

    this.coins -= cost;
    this.upgrades.bartenderCount += 1;
    this.recomputeLayout();
    this.syncBartenders();
    soundEngine.playUpgradeChime();

    const bx = this.layout.bartenderPositions[this.upgrades.bartenderCount - 1] ?? this.layout.barCounterLeftX + 20;
    this.spawnBurst(bx, 30, 'sparkle', '#8FF2E1', 9, 2);
    this.floatingTexts.push({
      x: bx,
      y: 18,
      vy: -10,
      text: '+1 BARTENDER!',
      color: '#8FF2E1',
      life: 1.3,
      maxLife: 1.3,
      floor: 2,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buySoundSystemUpgrade(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked) return false;
    const nextTier = SOUND_SYSTEM_TIERS[this.upgrades.soundSystemLevel + 1];
    if (!nextTier || this.coins < nextTier.cost) return false;

    this.coins -= nextTier.cost;
    this.upgrades.soundSystemLevel += 1;
    soundEngine.playLoungeChord();

    const sx = this.layout.soundSystemX + 8;
    this.spawnBurst(sx, 32, 'note', '#72E8D8', 8, 2);
    this.floatingTexts.push({
      x: sx,
      y: 18,
      vy: -10,
      text: `${nextTier.label.toUpperCase()}!`,
      color: '#7CE8D8',
      life: 1.35,
      maxLife: 1.35,
      floor: 2,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyDanceFloorUpgrade(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked) return false;
    const nextTier = DANCE_FLOOR_TIERS[this.upgrades.danceFloorLevel + 1];
    if (!nextTier || this.coins < nextTier.cost) return false;

    this.coins -= nextTier.cost;
    this.upgrades.danceFloorLevel += 1;
    soundEngine.playLoungeChord();

    const dx = this.layout.danceFloorLeftX + Math.round(this.layout.danceFloorWidth / 2);
    this.spawnBurst(dx, 52, 'sparkle', '#FF8AD4', 11, 2);
    this.floatingTexts.push({
      x: dx,
      y: 36,
      vy: -10,
      text: `${nextTier.label.toUpperCase()}!`,
      color: '#FF9AE0',
      life: 1.4,
      maxLife: 1.4,
      floor: 2,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public hireTempBouncer(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked || this.upgrades.bouncerPermanent) return false;
    if (this.coins < BOUNCER_HIRE_COST) return false;
    if (this.bouncer && this.bouncer.shiftRemainingSec >= BOUNCER_MAX_SHIFT_SEC) {
      return false;
    }

    this.coinSpendBucket = 'tempStaffAndTraps';
    this.coins -= BOUNCER_HIRE_COST;
    this.coinSpendBucket = 'upgradesSpent';

    if (!this.bouncer) {
      this.bouncer = {
        x: this.layout.roomLeftX - 10,
        y: this.layout.floor1WalkY,
        floor: 1,
        climbTimer: 0,
        state: 'ENTERING_F1',
        targetCustomerId: null,
        interveneElapsed: 0,
        interveneDuration: 0.55,
        isPermanent: false,
        shiftRemainingSec: BOUNCER_SHIFT_DURATION_SEC,
        shiftDurationSec: BOUNCER_SHIFT_DURATION_SEC,
        animTimer: 0,
        facing: 'right',
      };
      this.lastEmittedBouncerSec = BOUNCER_SHIFT_DURATION_SEC;
      this.floatingTexts.push({
        x: this.layout.stairsX + 18,
        y: 36,
        vy: -10,
        text: `BOUNCER ${BOUNCER_SHIFT_DURATION_SEC}s!`,
        color: '#7CE8FF',
        life: 1.4,
        maxLife: 1.4,
        floor: 2,
      });
    } else {
      this.bouncer.shiftRemainingSec = Math.min(
        BOUNCER_MAX_SHIFT_SEC,
        this.bouncer.shiftRemainingSec + BOUNCER_SHIFT_DURATION_SEC
      );
      if (
        this.bouncer.state === 'EXITING_F1' ||
        this.bouncer.state === 'CLIMBING_DOWN' ||
        this.bouncer.state === 'WALKING_TO_EXIT'
      ) {
        this.bouncer.state = this.bouncer.floor === 2 ? 'PATROL' : 'ENTERING_F1';
      }
      this.lastEmittedBouncerSec = Math.ceil(this.bouncer.shiftRemainingSec);
      this.spawnBurst(this.bouncer.x, this.bouncer.y - 10, 'sparkle', '#7CE8FF', 6, this.bouncer.floor);
      this.floatingTexts.push({
        x: this.bouncer.x,
        y: this.bouncer.y - 18,
        vy: -10,
        text: `+${BOUNCER_SHIFT_DURATION_SEC}s SECURITY!`,
        color: '#7CE8FF',
        life: 1.25,
        maxLife: 1.25,
        floor: this.bouncer.floor,
      });
    }

    soundEngine.playBouncerTap();
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public hirePermanentBouncer(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked || this.upgrades.bouncerPermanent) return false;
    if (this.coins < BOUNCER_PERMANENT_COST) return false;

    this.coins -= BOUNCER_PERMANENT_COST;
    this.upgrades.bouncerPermanent = true;

    if (!this.bouncer) {
      this.bouncer = {
        x: this.layout.roomLeftX - 10,
        y: this.layout.floor1WalkY,
        floor: 1,
        climbTimer: 0,
        state: 'ENTERING_F1',
        targetCustomerId: null,
        interveneElapsed: 0,
        interveneDuration: 0.55,
        isPermanent: true,
        shiftRemainingSec: 999999,
        shiftDurationSec: 999999,
        animTimer: 0,
        facing: 'right',
      };
    } else {
      this.bouncer.isPermanent = true;
      this.bouncer.shiftRemainingSec = 999999;
      if (
        this.bouncer.state === 'EXITING_F1' ||
        this.bouncer.state === 'CLIMBING_DOWN' ||
        this.bouncer.state === 'WALKING_TO_EXIT'
      ) {
        this.bouncer.state = this.bouncer.floor === 2 ? 'PATROL' : 'ENTERING_F1';
      }
    }

    const bx = this.bouncer && this.bouncer.floor === 2 ? this.bouncer.x : this.layout.stairsX + 24;
    this.lastEmittedBouncerSec = 0;
    soundEngine.playUpgradeChime();
    this.spawnBurst(bx, 48, 'sparkle', '#FFD166', 10, 2);
    this.floatingTexts.push({
      x: bx,
      y: 34,
      vy: -10,
      text: 'VIP BOUNCER HIRED!',
      color: '#FFD166',
      life: 1.6,
      maxLife: 1.6,
      floor: 2,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public selectBarWall(id: BarWallId): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked) return false;
    const option = BAR_WALL_OPTIONS.find((o) => o.id === id);
    if (!option) return false;
    const owned = this.upgrades.ownedStyles.barWalls.includes(id);
    if (this.upgrades.activeStyles.barWall === id) return false;

    if (!owned) {
      if (this.coins < option.cost) return false;
      this.coins -= option.cost;
      this.upgrades.ownedStyles.barWalls.push(id);
      this.floatingTexts.push({
        x: Math.round(this.layout.width / 2),
        y: 22,
        vy: -10,
        text: `${option.name.toUpperCase()}!`,
        color: '#FF9AE0',
        life: 1.3,
        maxLife: 1.3,
        floor: 2,
      });
      this.spawnBurst(Math.round(this.layout.width / 2), 24, 'sparkle', '#FF9AE0', 9, 2);
    }

    this.upgrades.activeStyles.barWall = id;
    soundEngine.playStyleSwap();
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public selectBarCounter(id: BarCounterStyleId): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked) return false;
    const option = BAR_COUNTER_OPTIONS.find((o) => o.id === id);
    if (!option) return false;
    const owned = this.upgrades.ownedStyles.barCounters.includes(id);
    if (this.upgrades.activeStyles.barCounter === id) return false;

    if (!owned) {
      if (this.coins < option.cost) return false;
      this.coins -= option.cost;
      this.upgrades.ownedStyles.barCounters.push(id);
      const cx = Math.round((this.layout.barCounterLeftX + this.layout.barCounterRightX) / 2);
      this.floatingTexts.push({
        x: cx,
        y: 34,
        vy: -10,
        text: `${option.name.toUpperCase()}!`,
        color: '#FFE169',
        life: 1.3,
        maxLife: 1.3,
        floor: 2,
      });
      this.spawnBurst(cx, 40, 'sparkle', '#FFE07D', 9, 2);
    }

    this.upgrades.activeStyles.barCounter = id;
    soundEngine.playStyleSwap();
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public selectBarLighting(id: BarLightingId): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked) return false;
    const option = BAR_LIGHTING_OPTIONS.find((o) => o.id === id);
    if (!option) return false;
    const owned = this.upgrades.ownedStyles.barLightings.includes(id);
    if (this.upgrades.activeStyles.barLighting === id) return false;

    if (!owned) {
      if (this.coins < option.cost) return false;
      this.coins -= option.cost;
      this.upgrades.ownedStyles.barLightings.push(id);
      this.floatingTexts.push({
        x: Math.round(this.layout.width / 2),
        y: 16,
        vy: -10,
        text: `${option.name.toUpperCase()}!`,
        color: '#7CE8FF',
        life: 1.3,
        maxLife: 1.3,
        floor: 2,
      });
      this.spawnBurst(Math.round(this.layout.width / 2), 14, 'sparkle', '#7CE8FF', 9, 2);
    }

    this.upgrades.activeStyles.barLighting = id;
    soundEngine.playStyleSwap();
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyBarDecor(id: BarDecorId): boolean {
    soundEngine.unlock();
    if (!this.upgrades.secondFloorUnlocked) return false;
    const item = BAR_DECOR_ITEMS.find((d) => d.id === id);
    if (!item || this.upgrades.barDecor[id] || this.coins < item.cost) return false;

    this.coins -= item.cost;
    this.upgrades.barDecor[id] = true;
    soundEngine.playDecorPlace();

    const anchorMap: Record<BarDecorId, { x: number; y: number }> = {
      neon_cocktail: { x: this.layout.roomLeftX + 32, y: 20 },
      velvet_rope: { x: this.layout.stairsX + 26, y: 54 },
      dartboard: { x: this.layout.roomRightX - 24, y: 24 },
      bottle_display: {
        x: Math.round((this.layout.barCounterLeftX + this.layout.barCounterRightX) / 2),
        y: 22,
      },
    };
    const anchor = anchorMap[id];
    this.spawnBurst(anchor.x, anchor.y, 'sparkle', '#FF9AE0', 9, 2);
    this.floatingTexts.push({
      x: anchor.x,
      y: Math.max(12, anchor.y - 6),
      vy: -10,
      text: item.perkLabel,
      color: '#FF9AE0',
      life: 1.35,
      maxLife: 1.35,
      floor: 2,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  // -------------------------------------------------------------------------
  // CARE: TEMP CLEANER, TEMP REPAIRMAN, ROBOT, EXTERMINATOR, TRAPS
  // -------------------------------------------------------------------------

  public hireTempCleaner(): boolean {
    soundEngine.unlock();
    if (this.coins < CLEANER_HIRE_COST) return false;
    if (this.cleaner && this.cleaner.shiftRemainingSec >= CLEANER_MAX_SHIFT_SEC) {
      return false;
    }

    this.coinSpendBucket = 'tempStaffAndTraps';
    this.coins -= CLEANER_HIRE_COST;
    this.coinSpendBucket = 'upgradesSpent';

    if (!this.cleaner) {
      const startX = this.layout.roomLeftX - 10;
      const walkY = this.layout.floor1WalkY - 1;
      this.cleaner = {
        x: startX,
        y: walkY,
        floor: 1,
        targetMessId: null,
        targetBarTrashId: null,
        climbTimer: 0,
        targetX: this.layout.doorLeftX + 22,
        targetY: walkY,
        state: 'ENTERING',
        cleanElapsed: 0,
        cleanDuration: CLEANER_CLEAN_TIME_SEC,
        shiftRemainingSec: CLEANER_SHIFT_DURATION_SEC,
        shiftDurationSec: CLEANER_SHIFT_DURATION_SEC,
        animTimer: 0,
        facing: 'right',
      };
      this.lastEmittedCleanerSec = CLEANER_SHIFT_DURATION_SEC;
      this.floatingTexts.push({
        x: this.layout.doorLeftX + 22,
        y: 44,
        vy: -10,
        text: `CLEANER ${CLEANER_SHIFT_DURATION_SEC}s!`,
        color: '#8FF2E1',
        life: 1.35,
        maxLife: 1.35,
        floor: 1,
      });
    } else {
      this.cleaner.shiftRemainingSec = Math.min(
        CLEANER_MAX_SHIFT_SEC,
        this.cleaner.shiftRemainingSec + CLEANER_SHIFT_DURATION_SEC
      );
      if (this.cleaner.state === 'EXITING') {
        this.cleaner.state = 'IDLE';
      }
      this.lastEmittedCleanerSec = Math.ceil(this.cleaner.shiftRemainingSec);
      this.spawnBurst(this.cleaner.x, 54, 'sparkle', '#FFE07D', 6, this.cleaner.floor);
      this.floatingTexts.push({
        x: this.cleaner.x,
        y: 44,
        vy: -10,
        text: `+${CLEANER_SHIFT_DURATION_SEC}s SHIFT!`,
        color: '#FFE07D',
        life: 1.25,
        maxLife: 1.25,
        floor: this.cleaner.floor,
      });
    }

    soundEngine.playUpgradeChime();
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public hireTempRepairman(): boolean {
    soundEngine.unlock();
    if (this.upgrades.repairmanPermanent) return false;
    if (this.coins < REPAIRMAN_HIRE_COST) return false;
    if (this.repairman && this.repairman.shiftRemainingSec >= REPAIRMAN_MAX_SHIFT_SEC) {
      return false;
    }

    this.coinSpendBucket = 'tempStaffAndTraps';
    this.coins -= REPAIRMAN_HIRE_COST;
    this.coinSpendBucket = 'upgradesSpent';

    if (!this.repairman) {
      const startX = this.layout.roomLeftX - 10;
      const walkY = this.layout.floor1WalkY - 1;
      this.repairman = {
        x: startX,
        y: walkY,
        floor: 1,
        climbTimer: 0,
        targetSystem: null,
        targetX: this.layout.doorLeftX + 22,
        targetY: walkY,
        state: 'ENTERING',
        repairElapsed: 0,
        repairDuration: REPAIRMAN_REPAIR_TIME_SEC,
        isPermanent: false,
        shiftRemainingSec: REPAIRMAN_SHIFT_DURATION_SEC,
        shiftDurationSec: REPAIRMAN_SHIFT_DURATION_SEC,
        animTimer: 0,
        facing: 'right',
      };
      this.lastEmittedRepairmanSec = REPAIRMAN_SHIFT_DURATION_SEC;
      this.floatingTexts.push({
        x: this.layout.doorLeftX + 26,
        y: 42,
        vy: -10,
        text: `REPAIRMAN ${REPAIRMAN_SHIFT_DURATION_SEC}s · TUNED UP!`,
        color: '#FFD166',
        life: 1.5,
        maxLife: 1.5,
        floor: 1,
      });
    } else {
      this.repairman.shiftRemainingSec = Math.min(
        REPAIRMAN_MAX_SHIFT_SEC,
        this.repairman.shiftRemainingSec + REPAIRMAN_SHIFT_DURATION_SEC
      );
      if (this.repairman.state === 'EXITING') {
        this.repairman.state = 'IDLE';
      }
      this.lastEmittedRepairmanSec = Math.ceil(this.repairman.shiftRemainingSec);
      this.spawnBurst(this.repairman.x, this.repairman.y - 10, 'sparkle', '#FFD166', 6, this.repairman.floor);
      this.floatingTexts.push({
        x: this.repairman.x,
        y: this.repairman.y - 18,
        vy: -10,
        text: `+${REPAIRMAN_SHIFT_DURATION_SEC}s SHIFT!`,
        color: '#FFD166',
        life: 1.25,
        maxLife: 1.25,
        floor: this.repairman.floor,
      });
    }

    this.refreshStaffSpeeds();
    soundEngine.playRepairClank();
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public hirePermanentRepairman(): boolean {
    soundEngine.unlock();
    if (this.upgrades.repairmanPermanent || this.coins < REPAIRMAN_PERMANENT_COST) return false;

    this.coins -= REPAIRMAN_PERMANENT_COST;
    this.upgrades.repairmanPermanent = true;

    if (!this.repairman) {
      this.repairman = {
        x: this.layout.roomLeftX - 10,
        y: 58,
        floor: 1,
        climbTimer: 0,
        targetSystem: null,
        targetX: this.layout.doorLeftX + 26,
        targetY: 58,
        state: 'ENTERING',
        repairElapsed: 0,
        repairDuration: REPAIRMAN_REPAIR_TIME_SEC,
        isPermanent: true,
        shiftRemainingSec: 999999,
        shiftDurationSec: 999999,
        animTimer: 0,
        facing: 'right',
      };
    } else {
      this.repairman.isPermanent = true;
      this.repairman.shiftRemainingSec = 999999;
      if (this.repairman.state === 'EXITING') {
        this.repairman.state = 'IDLE';
      }
    }

    const rx = this.repairman.x;
    const rFloor = this.repairman.floor;
    this.lastEmittedRepairmanSec = 0;
    this.refreshStaffSpeeds();
    soundEngine.playUpgradeChime();
    this.spawnBurst(rx, 48, 'sparkle', '#FFD166', 10, rFloor);
    this.floatingTexts.push({
      x: Math.max(this.layout.doorLeftX + 24, rx),
      y: 34,
      vy: -10,
      text: 'CHIEF MECHANIC HIRED!',
      color: '#FFD166',
      life: 1.6,
      maxLife: 1.6,
      floor: rFloor,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public hireRobot(): boolean {
    soundEngine.unlock();
    if (this.upgrades.robotHired || this.coins < ROBOT_HIRE_COST) return false;

    this.coins -= ROBOT_HIRE_COST;
    this.upgrades.robotHired = true;
    this.upgrades.tidyBotCount = 1;
    this.upgrades.robotLevel = 1;
    this.condition.robot = 100;
    this.syncRobot();

    soundEngine.playUpgradeChime();
    const rx = this.robots[0] ? this.robots[0].x : this.layout.doorLeftX + 34;
    this.spawnBurst(rx, 58, 'sparkle', '#7CE8D8', 10, 1);
    this.floatingTexts.push({
      x: rx,
      y: 46,
      vy: -11,
      text: 'TIDYBOT HIRED!',
      color: '#8FF2E1',
      life: 1.35,
      maxLife: 1.35,
      floor: 1,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public hireSecondRobot(): boolean {
    soundEngine.unlock();
    const currentCount = this.upgrades.robotHired
      ? Math.max(1, this.upgrades.tidyBotCount || 1)
      : 0;
    if (
      !this.upgrades.robotHired ||
      currentCount >= MAX_ROBOTS ||
      this.coins < ROBOT_2_HIRE_COST
    ) {
      return false;
    }

    this.coins -= ROBOT_2_HIRE_COST;
    this.upgrades.tidyBotCount = 2;
    this.syncRobot();

    const bot2 = this.robots[1];
    const rx = bot2 ? bot2.x : this.layout.doorRightX - 34;
    const floor: 1 | 2 = bot2 ? bot2.floor : 1;
    soundEngine.playUpgradeChime();
    this.spawnBurst(rx, floor === 2 ? 54 : 58, 'sparkle', '#FFE07D', 12, floor);
    this.floatingTexts.push({
      x: rx,
      y: floor === 2 ? 42 : 46,
      vy: -11,
      text: 'TIDYBOT #2 HIRED!',
      color: '#FFE07D',
      life: 1.45,
      maxLife: 1.45,
      floor,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public upgradeRobot(): boolean {
    soundEngine.unlock();
    if (!this.upgrades.robotHired) return false;
    const nextTier = ROBOT_TIERS[this.upgrades.robotLevel];
    if (!nextTier || this.coins < nextTier.cost) return false;

    this.coins -= nextTier.cost;
    this.upgrades.robotLevel += 1;
    this.syncRobot();

    soundEngine.playUpgradeChime();
    const rx = this.robots[0] ? this.robots[0].x : this.layout.pickupX;
    this.spawnBurst(rx, 58, 'bubble', '#89E7FF', 9, 1);
    this.floatingTexts.push({
      x: rx,
      y: 46,
      vy: -11,
      text: `${nextTier.label.toUpperCase()}!`,
      color: '#89E7FF',
      life: 1.3,
      maxLife: 1.3,
      floor: 1,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public selectWallpaper(id: WallpaperId): boolean {
    soundEngine.unlock();
    const option = WALLPAPER_OPTIONS.find((o) => o.id === id);
    if (!option) return false;
    const owned = this.upgrades.ownedStyles.wallpapers.includes(id);
    if (this.upgrades.activeStyles.wallpaper === id) return false;

    if (!owned) {
      if (this.coins < option.cost) return false;
      this.coins -= option.cost;
      this.upgrades.ownedStyles.wallpapers.push(id);
      this.floatingTexts.push({
        x: Math.round(this.layout.width / 2),
        y: 18,
        vy: -10,
        text: `${option.name.toUpperCase()}!`,
        color: '#FFE169',
        life: 1.25,
        maxLife: 1.25,
        floor: 1,
      });
      this.spawnBurst(Math.round(this.layout.width / 2), 20, 'sparkle', '#FFE07D', 8, 1);
    }

    this.upgrades.activeStyles.wallpaper = id;
    soundEngine.playStyleSwap();
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public selectFloor(id: FloorId): boolean {
    soundEngine.unlock();
    const option = FLOOR_OPTIONS.find((o) => o.id === id);
    if (!option) return false;
    const owned = this.upgrades.ownedStyles.floors.includes(id);
    if (this.upgrades.activeStyles.floor === id) return false;

    if (!owned) {
      if (this.coins < option.cost) return false;
      this.coins -= option.cost;
      this.upgrades.ownedStyles.floors.push(id);
      this.floatingTexts.push({
        x: Math.round(this.layout.width / 2),
        y: 52,
        vy: -10,
        text: `${option.name.toUpperCase()}!`,
        color: '#FFE169',
        life: 1.25,
        maxLife: 1.25,
        floor: 1,
      });
      this.spawnBurst(Math.round(this.layout.width / 2), 58, 'sparkle', '#FFE07D', 8, 1);
    }

    this.upgrades.activeStyles.floor = id;
    soundEngine.playStyleSwap();
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public selectTableDesign(id: TableDesignId): boolean {
    soundEngine.unlock();
    const option = TABLE_DESIGN_OPTIONS.find((o) => o.id === id);
    if (!option) return false;
    const owned = this.upgrades.ownedStyles.tables.includes(id);
    if (this.upgrades.activeStyles.tableDesign === id) return false;

    if (!owned) {
      if (this.coins < option.cost) return false;
      this.coins -= option.cost;
      this.upgrades.ownedStyles.tables.push(id);
      const midSeat =
        this.layout.seatPositions[Math.floor(this.layout.seatPositions.length / 2)] ??
        Math.round(this.layout.width / 2);
      this.floatingTexts.push({
        x: midSeat + 4,
        y: 48,
        vy: -10,
        text: `${option.name.toUpperCase()}!`,
        color: '#FFE169',
        life: 1.25,
        maxLife: 1.25,
        floor: 1,
      });
      this.spawnBurst(midSeat + 4, 58, 'sparkle', '#FFE07D', 8, 1);
    }

    this.upgrades.activeStyles.tableDesign = id;
    soundEngine.playStyleSwap();
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public selectUniform(id: UniformId): boolean {
    soundEngine.unlock();
    const option = UNIFORM_OPTIONS.find((o) => o.id === id);
    if (!option) return false;
    const owned = this.upgrades.ownedStyles.uniforms.includes(id);
    if (this.upgrades.activeStyles.uniform === id) return false;

    if (!owned) {
      if (this.coins < option.cost) return false;
      this.coins -= option.cost;
      this.upgrades.ownedStyles.uniforms.push(id);
      const anchorX = this.layout.pickupX;
      this.floatingTexts.push({
        x: anchorX,
        y: 36,
        vy: -10,
        text: `${option.name.toUpperCase()}!`,
        color: '#8FF2E1',
        life: 1.25,
        maxLife: 1.25,
        floor: 1,
      });
      this.spawnBurst(anchorX, 46, 'sparkle', '#8FF2E1', 8, 1);
    }

    this.upgrades.activeStyles.uniform = id;
    soundEngine.playStyleSwap();
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public repairItem(target: RepairTarget): boolean {
    soundEngine.unlock();
    if (target === 'robot' && !this.upgrades.robotHired) return false;
    if (target === 'bar' && !this.upgrades.secondFloorUnlocked) return false;
    if (target === 'exterminator') return false;
    const costs = this.getRepairCosts();
    const cost = costs[target];
    if (cost <= 0 || this.coins < cost) return false;

    this.coinSpendBucket = 'manualRepairs';
    this.coins -= cost;
    this.coinSpendBucket = 'upgradesSpent';
    this.condition[target] = 100;

    let anchorX = this.layout.pickupX;
    let anchorY = 30;
    let floor: 1 | 2 = 1;
    if (target === 'stoves') {
      this.refreshStaffSpeeds();
      anchorX = this.layout.stovePositions[0] ?? this.layout.pickupX;
      anchorY = 28;
    } else if (target === 'tables') {
      anchorX =
        this.layout.seatPositions[Math.floor(this.layout.seatPositions.length / 2)] ??
        Math.round(this.layout.width / 2);
      anchorY = 58;
    } else if (target === 'robot') {
      this.syncRobot();
      const firstBot = this.robots.find((r) => r.floor === 1) ?? this.robots[0];
      anchorX = firstBot ? firstBot.x : this.layout.doorLeftX + 34;
      anchorY = 58;
      floor = firstBot ? firstBot.floor : 1;
    } else if (target === 'bar') {
      this.syncBartenders();
      anchorX = this.layout.bartenderPositions[0] ?? Math.round(this.layout.width / 2);
      anchorY = 34;
      floor = 2;
    }

    soundEngine.playRepairClank();
    this.spawnBurst(anchorX, anchorY, 'sparkle', '#8FF2A6', 8, floor);
    this.floatingTexts.push({
      x: anchorX,
      y: anchorY - 10,
      vy: -11,
      text: 'REPAIRED!',
      color: '#8FF2A6',
      life: 1.2,
      maxLife: 1.2,
      floor,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public repairAll(): boolean {
    soundEngine.unlock();
    const costs = this.getRepairCosts();
    if (costs.total <= 0 || this.coins < costs.total) return false;

    this.coinSpendBucket = 'manualRepairs';
    this.coins -= costs.total;
    this.coinSpendBucket = 'upgradesSpent';
    this.condition.stoves = 100;
    this.condition.tables = 100;
    if (this.upgrades.robotHired) {
      this.condition.robot = 100;
      this.syncRobot();
    }
    if (this.upgrades.secondFloorUnlocked) {
      this.condition.bar = 100;
      this.syncBartenders();
    }

    this.refreshStaffSpeeds();

    const midX = Math.round(this.layout.width / 2);
    soundEngine.playRepairClank();
    this.spawnBurst(midX, 46, 'sparkle', '#8FF2A6', 12, 1);
    this.floatingTexts.push({
      x: midX,
      y: 34,
      vy: -11,
      text: 'ALL REPAIRED!',
      color: '#8FF2A6',
      life: 1.35,
      maxLife: 1.35,
      floor: 1,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public hireExterminator(): boolean {
    soundEngine.unlock();
    if (this.coins < EXTERMINATOR_HIRE_COST) return false;
    const activeExt = this.exterminators[0] ?? null;
    if (activeExt && activeExt.shiftRemainingSec >= EXTERMINATOR_MAX_SHIFT_SEC) {
      return false;
    }

    this.coinSpendBucket = 'tempStaffAndTraps';
    this.coins -= EXTERMINATOR_HIRE_COST;
    this.coinSpendBucket = 'upgradesSpent';
    const sprayDuration = getExterminatorSprayTimeSec(
      this.upgrades.exterminatorLevel,
      100
    );

    const shiftDur = getExterminatorShiftDurationSec(this.upgrades.exterminatorLevel);
    if (!activeExt) {
      const startX = this.layout.roomLeftX - 10;
      this.exterminators.push({
        id: 1,
        variant: 0,
        homeOffset: 22,
        x: startX,
        y: this.layout.floor1WalkY - 1,
        targetPestId: null,
        state: 'ENTERING',
        sprayElapsed: 0,
        sprayDuration,
        shiftRemainingSec: shiftDur,
        shiftDurationSec: shiftDur,
        animTimer: 0,
        facing: 'right',
      });
      this.lastEmittedExtSec = shiftDur;
      this.floatingTexts.push({
        x: this.layout.doorLeftX + 24,
        y: 44,
        vy: -10,
        text: `EXTERMINATOR ${shiftDur}s!`,
        color: '#8FF2A6',
        life: 1.4,
        maxLife: 1.4,
        floor: 1,
      });
    } else {
      activeExt.shiftRemainingSec = Math.min(
        EXTERMINATOR_MAX_SHIFT_SEC,
        activeExt.shiftRemainingSec + shiftDur
      );
      if (activeExt.state === 'EXITING') {
        activeExt.state = 'IDLE';
      }
      this.lastEmittedExtSec = Math.ceil(activeExt.shiftRemainingSec);
      this.spawnBurst(activeExt.x, 54, 'spray', '#96F0BC', 6, 1);
      this.floatingTexts.push({
        x: activeExt.x,
        y: 44,
        vy: -10,
        text: `+${shiftDur}s SHIFT!`,
        color: '#8FF2A6',
        life: 1.25,
        maxLife: 1.25,
        floor: 1,
      });
    }

    soundEngine.playUpgradeChime();
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public placePestTrap(kind: PestKind): boolean {
    soundEngine.unlock();
    const cost = kind === 'insect' ? BUG_TRAP_COST : RAT_TRAP_COST;
    const cooldown = kind === 'insect' ? this.bugTrapCooldown : this.ratTrapCooldown;
    const activeCount = this.pestTraps.filter((t) => t.kind === kind).length;
    if (
      cooldown > 0 ||
      activeCount >= TRAP_MAX_ACTIVE_PER_KIND ||
      this.coins < cost
    ) {
      return false;
    }

    this.coinSpendBucket = 'tempStaffAndTraps';
    this.coins -= cost;
    this.coinSpendBucket = 'upgradesSpent';
    if (kind === 'insect') {
      this.bugTrapCooldown = BUG_TRAP_COOLDOWN_SEC;
    } else {
      this.ratTrapCooldown = RAT_TRAP_COOLDOWN_SEC;
    }

    const matchingPest = this.pests.find((p) => p.kind === kind);
    const minX = this.layout.doorLeftX + 20;
    const maxX = Math.max(minX + 10, this.layout.doorRightX - 20);
    const rawX = matchingPest
      ? matchingPest.x + (Math.random() - 0.5) * 14
      : minX + Math.random() * (maxX - minX);
    const x = Math.max(minX, Math.min(maxX, rawX));
    const y = matchingPest
      ? Math.max(58, Math.min(73, matchingPest.y))
      : 63 + Math.round(Math.random() * 8);
    const maxCharges = kind === 'insect' ? BUG_TRAP_CHARGES : RAT_TRAP_CHARGES;

    this.pestTraps.push({
      id: this.nextTrapId++,
      kind,
      x,
      y,
      chargesLeft: maxCharges,
      maxCharges,
      snapFlash: 0,
    });

    soundEngine.playDecorPlace();
    this.spawnBurst(x, y - 2, 'sparkle', kind === 'insect' ? '#7CE8D8' : '#FFE07D', 5, 1);
    this.floatingTexts.push({
      x,
      y: y - 10,
      vy: -9,
      text: kind === 'insect' ? 'BUG TRAP!' : 'RAT TRAP!',
      color: kind === 'insect' ? '#8FF2E1' : '#FFE07D',
      life: 1.05,
      maxLife: 1.05,
      floor: 1,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public upgradeExterminator(): boolean {
    soundEngine.unlock();
    const nextTier = EXTERMINATOR_TIERS[this.upgrades.exterminatorLevel];
    if (!nextTier || this.coins < nextTier.cost) return false;

    this.coins -= nextTier.cost;
    this.upgrades.exterminatorLevel += 1;
    this.syncExterminators();
    if (this.upgrades.sonicRepellerOwned) {
      this.sonicRepellerTimer = Math.min(
        this.sonicRepellerTimer,
        getSonicRepellerZapIntervalSec(this.upgrades.exterminatorLevel)
      );
    }

    const ext = this.exterminators[0];
    const ex = ext ? ext.x : this.layout.pickupX;
    soundEngine.playUpgradeChime();
    this.spawnBurst(ex, 56, 'spray', '#A8F5C4', 9, 1);
    this.floatingTexts.push({
      x: ex,
      y: 44,
      vy: -11,
      text: `${nextTier.label.toUpperCase()}!`,
      color: '#8FF2A6',
      life: 1.3,
      maxLife: 1.3,
      floor: 1,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buySonicRepeller(): boolean {
    soundEngine.unlock();
    if (this.upgrades.sonicRepellerOwned || this.coins < SONIC_REPELLER_COST) return false;

    this.coins -= SONIC_REPELLER_COST;
    this.upgrades.sonicRepellerOwned = true;
    this.sonicRepellerTimer = 2.0;

    const rx = this.layout.roomRightX - 18;
    soundEngine.playUpgradeChime();
    this.spawnBurst(rx, 24, 'sparkle', '#7CE8FF', 10, 1);
    this.floatingTexts.push({
      x: rx - 14,
      y: 22,
      vy: -10,
      text: 'SONIC REPELLER ON!',
      color: '#7CE8FF',
      life: 1.5,
      maxLife: 1.5,
      floor: 1,
    });

    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyTipJarUpgrade(): boolean {
    soundEngine.unlock();
    const cost = getTipJarCost(this.upgrades.tipJarLevel);
    if (cost === null || this.coins < cost) return false;

    this.coins -= cost;
    this.upgrades.tipJarLevel += 1;
    soundEngine.playServeTick();

    this.spawnBurst(this.layout.pickupX, 34, 'sparkle', '#FFE07D', 4, 1);
    this.floatingTexts.push({
      x: this.layout.pickupX,
      y: 26,
      vy: -10,
      text: '+3% TIPS',
      color: '#FFE169',
      life: 0.95,
      maxLife: 0.95,
      floor: 1,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public buyPrepUpgrade(): boolean {
    soundEngine.unlock();
    const cost = getPrepCost(this.upgrades.prepLevel);
    if (cost === null || this.coins < cost) return false;

    this.coins -= cost;
    this.upgrades.prepLevel += 1;
    this.refreshStaffSpeeds();

    soundEngine.playServeTick();
    const anchorX = this.layout.stovePositions[0] ?? this.layout.pickupX;
    this.spawnBurst(anchorX, 28, 'sparkle', '#8FF2E1', 4, 1);
    this.floatingTexts.push({
      x: anchorX,
      y: 20,
      vy: -10,
      text: '+1.5% PREP',
      color: '#8FF2E1',
      life: 0.95,
      maxLife: 0.95,
      floor: 1,
    });
    this.saveProgress();
    this.emitHud();
    return true;
  }

  public resetProgress(): void {
    soundEngine.unlock();
    this.coinSpendBucket = 'ignore';
    this.coins = 30;
    this.coinSpendBucket = 'upgradesSpent';
    this.coinCarry = 0;
    this.dayNumber = 1;
    this.dayElapsedSec = 0;
    this.lastEmittedDayProgressPct = 0;
    this.todayLedger = createEmptyDailyLedger();
    this.yesterdayStats = null;
    this.payrollNotice = null;
    this.payrollNoticeTimer = 0;
    this.xp = 0;
    this.level = 1;
    this.dishesServed = 0;
    this.barOrdersServed = 0;
    this.walkouts = 0;
    this.unsatisfaction = 0;
    this.lastEmittedUnsat = 0;
    this.condition = { stoves: 100, tables: 100, robot: 100, bar: 100, exterminator: 100 };
    this.upgrades = createInitialUpgrades();
    this.customers = [];
    this.orderQueue = [];
    this.readyDishes = [];
    this.readyBarDishes = [];
    this.messSpots = [];
    this.robots = [];
    this.cleaner = null;
    this.lastEmittedCleanerSec = 0;
    this.repairman = null;
    this.lastEmittedRepairmanSec = 0;
    this.pests = [];
    this.pestTraps = [];
    this.bugTrapCooldown = 0;
    this.ratTrapCooldown = 0;
    this.lastEmittedTrapKey = '';
    this.exterminators = [];
    this.lastEmittedExtSec = 0;
    this.sonicRepellerTimer = SONIC_REPELLER_ZAP_INTERVAL_SEC;
    this.bartenders = [];
    this.barCustomers = [];
    this.barOrderQueue = [];
    this.barTrash = [];
    this.bouncer = null;
    this.lastEmittedBouncerSec = 0;
    this.particles = [];
    this.floatingTexts = [];
    this.sparkleArcs = [];
    this.emptyPlates = [];
    this.takeoutCourier = null;
    this.takeoutSpawnTimer = 5.5;
    this.takeoutOrdersServed = 0;
    this.dinerCat = null;
    this.mealsDonated = 0;
    this.donationTier = 0;
    this.arcadeVisitors = [];
    this.arcadePlaysCompleted = 0;
    this.arcadeSpawnTimer = 1.6;
    this.shootingStars = [];
    this.shootingStarCooldown = 14;
    this.honeyHarvestTimer = GOLDEN_HONEY_DROP_INTERVAL_SEC;
    this.chefs = [];
    this.waiters = [];
    this.rushActive = false;
    this.rushRemainingSec = 0;
    this.rushCooldownSec = 32;
    this.lastEmittedRushSec = 0;

    this.dinerName = DEFAULT_DINER_NAME;
    this.dishMastery = createInitialDishMastery();
    this.crew = createInitialCrew();
    this.prestigeLevel = 0;
    this.storefrontTheme = 'retro_diner';
    this.lifetimeCustomersServed = 0;
    this.goldenReviewRemainingSec = 0;
    this.lastEmittedGoldenSec = 0;
    this.focusMode = 'off';
    this.focusRemainingSec = 0;
    this.lastEmittedFocusSec = 0;
    this.breakRushRemainingSec = 0;
    this.lastEmittedBreakSec = 0;
    this.breakRushTier = 'standard';
    this.rooftopVisitors = [];
    this.herbSparkleReady = true;
    this.herbCooldownSec = 0;
    this.freshHarvestRemainingSec = 0;
    this.lastEmittedHarvestSec = 0;
    this.seenUnlocks.clear();

    this.layout = computeDinerLayout(
      this.logicalWidth,
      this.upgrades.tableCount,
      this.upgrades.chefCount,
      this.upgrades.spaceLevel,
      false,
      this.upgrades.barSeatCount,
      this.upgrades.bartenderCount,
      false
    );
    this.paused = false;
    this.welcomeBackNotice = null;
    this.syncStaffCounts();
    this.syncBartenders();
    this.syncRobot();
    this.syncRepairman();
    this.syncExterminators();
    this.syncBouncer();

    this.spawnTimer = 0.5;
    this.pestSpawnTimer = 20;
    this.spawnCustomer(this.layout.doorLeftX + 10);
    this.saveProgress(true);
    this.emitHud();
  }

  // -------------------------------------------------------------------------
  // CANVAS INTERACTIONS (FLOOR 3 ROOFTOP + FLOOR 2 + FLOOR 1)
  // -------------------------------------------------------------------------

  public handleCanvasClick(logicalX: number, logicalY: number): void {
    soundEngine.unlock();

    // Ignore clicks strictly outside the active diner footprint (clean overlay mode behavior)
    if (logicalX < this.layout.roomLeftX || logicalX > this.layout.roomRightX) {
      return;
    }

    // 4th Floor Rooftop Patio click zone (strictly bounded inside diner footprint so Overlay Mode stays clean)
    if (this.layout.rooftopActive && logicalY < this.layout.arcadeOffsetY) {
      // 0. Tap sleepy pixel Diner Cat when lounging on the 3F terrace
      if (
        this.dinerCat &&
        this.dinerCat.floor === 3 &&
        Math.abs(logicalX - this.dinerCat.x) <= 11 &&
        logicalY >= 14 &&
        logicalY <= ROOFTOP_LOGICAL_HEIGHT
      ) {
        this.petDinerCat();
        return;
      }
      // 1. Tap visiting rooftop patron for cozy hop & emote
      for (const v of this.rooftopVisitors) {
        if (
          (v.floor ?? 3) === 3 &&
          Math.abs(logicalX - v.x) <= 10 &&
          logicalY >= 12 &&
          logicalY <= ROOFTOP_LOGICAL_HEIGHT
        ) {
          v.hopTimer = 0.28;
          this.spawnEmote(
            v.x,
            v.y - 16,
            this.upgrades.rooftopGuitarist && Math.random() < 0.5
              ? 'emote_note'
              : 'emote_gold_heart',
            3
          );
          soundEngine.playServeTick();
          return;
        }
      }
      // 2. Tap Acoustic Guitarist for a warm chord strum & floating notes
      if (
        this.upgrades.rooftopGuitarist &&
        Math.abs(logicalX - this.layout.rooftopGuitaristX) <= 16
      ) {
        soundEngine.playGuitarStrum();
        this.spawnBurst(this.layout.rooftopGuitaristX, 18, 'note', '#FFE27A', 5, 3);
        return;
      }
      // 3. Interactive Herb Garden / Bonsai harvest when sparkle is ready (+15% recipe payout for 30s)
      const herbZoneLeft = this.layout.roomLeftX + 8;
      const herbZoneRight = Math.min(
        this.layout.rooftopGuitaristX - 16,
        this.layout.roomRightX - 20
      );
      if (
        this.herbSparkleReady &&
        logicalX >= herbZoneLeft &&
        logicalX <= Math.max(herbZoneLeft + 24, herbZoneRight)
      ) {
        this.herbSparkleReady = false;
        this.herbCooldownSec = HERB_HARVEST_COOLDOWN_SEC;
        this.freshHarvestRemainingSec = FRESH_HARVEST_DURATION_SEC;
        this.lastEmittedHarvestSec = FRESH_HARVEST_DURATION_SEC;
        const clampedX = Math.max(
          this.layout.roomLeftX + 46,
          Math.min(this.layout.roomRightX - 46, Math.round(logicalX))
        );
        this.spawnBurst(Math.round(logicalX), 26, 'sparkle', '#8FF2A6', 9, 3);
        this.spawnBurst(Math.round(logicalX), 24, 'sparkle', '#FFE27A', 5, 3);
        this.floatingTexts.push({
          x: clampedX,
          y: 19,
          vy: -6,
          text: `FRESH HARVEST! +${FRESH_HARVEST_BONUS_PCT}% (${FRESH_HARVEST_DURATION_SEC}s)`,
          color: '#8FF2A6',
          life: 2.1,
          maxLife: 2.1,
          floor: 3,
        });
        soundEngine.playUpgradeChime();
        this.saveProgress();
        this.emitHud();
        return;
      }
      // Tap Brass Telescope on 4F for star glint & -2s skywatch cooldown
      if (
        this.upgrades.hasTelescope &&
        Math.abs(logicalX - this.layout.telescopeX) <= 10 &&
        logicalY >= 14
      ) {
        this.shootingStarCooldown = Math.max(1.2, this.shootingStarCooldown - 2.0);
        this.spawnBurst(this.layout.telescopeX, 22, 'sparkle', '#FFF2A8', 6, 3);
        this.spawnEmote(this.layout.telescopeX, 16, 'emote_gold_star', 3);
        soundEngine.playServeTick();
        return;
      }
      // Tap Cozy Fire Pit on 4F for warm crackling ember burst
      if (
        this.upgrades.hasFirePit &&
        Math.abs(logicalX - this.layout.firePitX) <= 11 &&
        logicalY >= 18
      ) {
        this.spawnBurst(this.layout.firePitX, 28, 'sparkle', '#FFD27D', 7, 3);
        soundEngine.playServeTick();
        return;
      }
      // Tap Beehive Box on 4F for golden honey sparkle & -2s harvest nudge
      if (
        this.upgrades.hasBeehiveBox &&
        Math.abs(logicalX - this.layout.beehiveX) <= 10 &&
        logicalY >= 18
      ) {
        this.honeyHarvestTimer = Math.max(1.5, this.honeyHarvestTimer - 2.0);
        this.spawnBurst(this.layout.beehiveX, 24, 'sparkle', '#FFE169', 6, 3);
        soundEngine.playServeTick();
        return;
      }
      // Gentle cozy sparkle tap anywhere else inside 4F patio
      this.spawnBurst(logicalX, Math.max(12, logicalY), 'sparkle', '#8FF2A6', 4, 3);
      soundEngine.playServeTick();
      return;
    }

    // 3rd Floor Retro Arcade click zone (arcadeOffsetY..floor2OffsetY when unlocked)
    if (this.layout.arcadeActive && logicalY < this.layout.floor2OffsetY) {
      const f3Y = logicalY - this.layout.arcadeOffsetY;
      // Tap arcade visitor for a cheerful hop, star emote & +1.5s faster game completion
      for (const av of this.arcadeVisitors) {
        if (
          av.floor === 'arcade' &&
          Math.abs(logicalX - av.x) <= 11 &&
          Math.abs(f3Y - (av.y - 8)) <= 12
        ) {
          av.hopTimer = 0.26;
          if (av.state === 'PLAYING') {
            av.stateTimer += 1.5;
          }
          this.spawnEmote(av.x, av.y - 18, 'emote_gold_star', 'arcade');
          this.spawnBurst(av.x, av.y - 12, 'sparkle', '#4CE8FF', 4, 'arcade');
          soundEngine.playServeTick();
          return;
        }
      }
      // Tap arcade cabinet / claw machine for retro neon sparkle blip
      this.spawnBurst(
        Math.round(logicalX),
        Math.max(10, Math.min(ARCADE_FLOOR_LOGICAL_HEIGHT - 4, Math.round(f3Y))),
        'sparkle',
        '#FF6EC7',
        5,
        'arcade'
      );
      soundEngine.playServeTick();
      return;
    }

    // 2nd Floor click zone (floor2OffsetY..floor1OffsetY when unlocked)
    if (this.layout.secondFloorActive && logicalY < this.layout.floor1OffsetY) {
      const f2Y = logicalY - this.layout.floor2OffsetY;

      // Sweep 2F bar trash (bottles, broken glass, spilled drinks, vomit)
      for (let i = this.barTrash.length - 1; i >= 0; i--) {
        const trash = this.barTrash[i];
        if (Math.abs(logicalX - trash.x) <= 10 && Math.abs(f2Y - trash.y) <= 10) {
          this.barTrash.splice(i, 1);
          for (const bot of this.robots) {
            if (bot.targetBarTrashId === trash.id) {
              bot.targetBarTrashId = null;
              bot.state = 'IDLE';
              bot.cleanElapsed = 0;
            }
          }
          if (this.cleaner && this.cleaner.targetBarTrashId === trash.id) {
            this.cleaner.targetBarTrashId = null;
            this.cleaner.state = 'IDLE';
            this.cleaner.cleanElapsed = 0;
          }
          this.spawnBurst(trash.x, trash.y - 2, 'bubble', '#9CF0FF', 6, 2);
          soundEngine.playCleanDone();
          this.emitHud();
          return;
        }
      }

      // Tap Sound System for upbeat synth chord & notes
      if (
        this.upgrades.soundSystemLevel > 0 &&
        Math.abs(logicalX - (this.layout.soundSystemX + 8)) <= 14 &&
        f2Y >= 14 &&
        f2Y <= 52
      ) {
        soundEngine.playLoungeChord();
        this.spawnBurst(this.layout.soundSystemX + 8, 28, 'note', '#7CE8D8', 4, 2);
        return;
      }

      // Tap bartender (mixing or idle) for hop, name callout, happy emote, and Rush Wave mini speed boost
      for (const bt of this.bartenders) {
        if (Math.abs(logicalX - bt.x) <= 14 && f2Y >= 14 && f2Y <= 44) {
          bt.hopTimer = 0.26;
          if (bt.state === 'MIXING') {
            bt.mixElapsed = Math.min(bt.mixDuration, bt.mixElapsed + 0.4);
          }
          if (this.rushActive) {
            bt.boostTimer = 1.0;
          }
          this.spawnEmote(
            bt.x + 4,
            16,
            this.rushActive ? 'emote_gold_star' : 'emote_happy',
            2
          );
          this.spawnBurst(bt.x, 26, 'sparkle', '#FF9AE0', 3, 2);
          this.floatingTexts.push({
            x: bt.x,
            y: 12,
            vy: -5,
            text: this.rushActive ? 'BARTENDER +BOOST!' : 'BARTENDER',
            color: '#FFD4F0',
            life: 2.0,
            maxLife: 2.0,
            floor: 2,
          });
          soundEngine.playServeTick();
          return;
        }
      }

      // Tap VIP Bouncer on 2F for hop, 2s custom Crew name, happy emote, and Rush Wave boost
      if (
        this.bouncer &&
        this.bouncer.floor === 2 &&
        Math.abs(logicalX - this.bouncer.x) <= 11 &&
        Math.abs(f2Y - (this.bouncer.y - 8)) <= 12
      ) {
        this.bouncer.hopTimer = 0.26;
        if (this.rushActive) {
          this.bouncer.boostTimer = 1.0;
        }
        this.spawnEmote(
          this.bouncer.x,
          this.bouncer.y - 20,
          this.rushActive ? 'emote_gold_star' : 'emote_happy',
          2
        );
        this.spawnBurst(this.bouncer.x, this.bouncer.y - 16, 'sparkle', '#D4B8FF', 4, 2);
        this.floatingTexts.push({
          x: this.bouncer.x,
          y: this.bouncer.y - 22,
          vy: -5,
          text: this.rushActive ? `${this.crew.bouncer.name} +BOOST!` : this.crew.bouncer.name,
          color: '#E5D1FF',
          life: 2.0,
          maxLife: 2.0,
          floor: 2,
        });
        soundEngine.playCalmTick();
        return;
      }

      // Tap TidyBot on 2F for cheerful hop & mini boost
      if (this.upgrades.robotHired) {
        for (const bot of this.robots) {
          if (
            bot.floor === 2 &&
            Math.abs(logicalX - bot.x) <= 10 &&
            Math.abs(f2Y - (bot.y - 4)) <= 10
          ) {
            bot.hopTimer = 0.26;
            if (this.rushActive) {
              bot.boostTimer = 1.0;
            }
            const botLabel = bot.variant === 1 ? 'TIDYBOT #2' : 'TIDYBOT';
            this.spawnEmote(
              bot.x,
              bot.y - 14,
              this.rushActive ? 'emote_gold_star' : 'emote_happy',
              2
            );
            this.floatingTexts.push({
              x: bot.x,
              y: bot.y - 16,
              vy: -5,
              text: this.rushActive ? `${botLabel} +BOOST!` : botLabel,
              color: bot.variant === 1 ? '#FFE07D' : '#9CF5C4',
              life: 2.0,
              maxLife: 2.0,
              floor: 2,
            });
            soundEngine.playServeTick();
            return;
          }
        }
      }

      // Tap bar customer (front-to-back by grounded Y so front-aisle walkers receive priority over seated guests)
      const f2Clickable = this.barCustomers
        .filter((bc) => bc.floor === 2)
        .sort((a, b) => b.y - a.y);
      for (const bc of f2Clickable) {
        if (Math.abs(logicalX - bc.x) <= 12 && Math.abs(f2Y - (bc.y - 8)) <= 12) {
          bc.hopTimer = 0.22;
          if (bc.isRude && bc.state === 'WAITING_FOR_DRINK') {
            bc.patience = Math.min(bc.maxPatience, bc.patience + 1.8);
            this.spawnEmote(bc.x, bc.y - 18, 'emote_gold_star', 2);
            soundEngine.playCalmTick();
          } else {
            this.spawnEmote(
              bc.x,
              bc.y - 18,
              bc.state === 'DANCING'
                ? 'emote_note'
                : Math.random() < 0.65
                  ? 'emote_happy'
                  : 'emote_gold_star',
              2
            );
            soundEngine.playCocktailServe();
          }
          return;
        }
      }
      return;
    }

    // Floor 1 local Y coordinate
    const f1Y = logicalY - this.layout.floor1OffsetY;

    // Shoo pests (always highest priority on Floor 1)
    for (let i = this.pests.length - 1; i >= 0; i--) {
      const p = this.pests[i];
      if (Math.abs(logicalX - p.x) <= 10 && Math.abs(f1Y - (p.y - 3)) <= 9) {
        this.removePestAt(i, false);
        return;
      }
    }

    // Sweep messes (never blocked by customer or staff clicks)
    for (let i = this.messSpots.length - 1; i >= 0; i--) {
      const m = this.messSpots[i];
      if (Math.abs(logicalX - m.x) <= 10 && Math.abs(f1Y - m.y) <= 10) {
        this.messSpots.splice(i, 1);
        for (const bot of this.robots) {
          if (bot.targetMessId === m.id) {
            bot.targetMessId = null;
            bot.state = 'IDLE';
            bot.cleanElapsed = 0;
          }
        }
        if (this.cleaner && this.cleaner.targetMessId === m.id) {
          this.cleaner.targetMessId = null;
          this.cleaner.state = 'IDLE';
          this.cleaner.cleanElapsed = 0;
        }
        this.spawnBurst(m.x, m.y - 2, 'bubble', '#9CF0FF', 5, 1);
        soundEngine.playCleanDone();
        this.emitHud();
        return;
      }
    }

    // Tap jukebox
    if (
      this.upgrades.decor.jukebox &&
      logicalX >= this.layout.jukeboxX - 4 &&
      logicalX <= this.layout.jukeboxX + 20 &&
      f1Y >= 30 &&
      f1Y <= 56
    ) {
      soundEngine.playJukeboxNote();
      this.spawnJukeboxNote();
      return;
    }

    // Tap sleepy pixel Diner Cat on 1F corner
    if (
      this.dinerCat &&
      this.dinerCat.floor === 1 &&
      Math.abs(logicalX - this.dinerCat.x) <= 11 &&
      Math.abs(f1Y - (this.dinerCat.y - 4)) <= 10
    ) {
      this.petDinerCat();
      return;
    }

    // Tap Takeout Courier on 1F for a cheerful hop & quick bag handoff
    if (
      this.takeoutCourier &&
      Math.abs(logicalX - this.takeoutCourier.x) <= 11 &&
      Math.abs(f1Y - (this.takeoutCourier.y - 8)) <= 12
    ) {
      this.takeoutCourier.hopTimer = 0.24;
      if (this.takeoutCourier.state === 'WAITING_AT_WINDOW') {
        this.takeoutCourier.waitElapsed = Math.min(
          this.takeoutCourier.waitDuration,
          this.takeoutCourier.waitElapsed + 0.55
        );
      }
      this.spawnEmote(this.takeoutCourier.x, this.takeoutCourier.y - 20, 'emote_happy', 1);
      soundEngine.playServeTick();
      return;
    }

    // Click Chef: 2px hop, 2s custom Crew name, happy emote, +1s Rush Wave speed boost
    for (const chef of this.chefs) {
      const sx = this.layout.stovePositions[chef.stationIndex] ?? chef.x;
      if (
        logicalX >= sx - 14 &&
        logicalX <= sx + 14 &&
        f1Y >= 14 &&
        f1Y <= 44
      ) {
        chef.hopTimer = 0.26;
        if (chef.state === 'COOKING') {
          chef.cookElapsed = Math.min(chef.cookDuration, chef.cookElapsed + 0.35);
          this.spawnBurst(sx, 30, 'sparkle', '#FFE38A', 3, 1);
        } else {
          this.spawnBurst(sx, 25, 'sparkle', '#FFE38A', 3, 1);
          soundEngine.playServeTick();
        }
        if (this.rushActive) {
          chef.boostTimer = 1.0;
        }
        this.spawnEmote(
          sx + 5,
          17,
          this.rushActive ? 'emote_gold_star' : 'emote_happy',
          1
        );
        this.floatingTexts.push({
          x: sx,
          y: 12,
          vy: -4.5,
          text: this.rushActive ? `${this.crew.chef.name} +BOOST!` : this.crew.chef.name,
          color: '#FFE6A8',
          life: 2.0,
          maxLife: 2.0,
          floor: 1,
        });
        return;
      }
    }

    // Click Waiter: 2px hop, 2s custom Crew name, happy emote, +1s Rush Wave speed boost
    for (const waiter of this.waiters) {
      if (Math.abs(logicalX - waiter.x) <= 10 && Math.abs(f1Y - (waiter.y - 8)) <= 12) {
        waiter.hopTimer = 0.26;
        if (this.rushActive) {
          waiter.boostTimer = 1.0;
        }
        this.spawnEmote(
          waiter.x,
          waiter.y - 21,
          this.rushActive ? 'emote_gold_star' : 'emote_happy',
          1
        );
        this.spawnBurst(waiter.x, waiter.y - 16, 'sparkle', '#9BE3FF', 3, 1);
        this.floatingTexts.push({
          x: waiter.x,
          y: waiter.y - 24,
          vy: -4.5,
          text: this.rushActive ? `${this.crew.waiter.name} +BOOST!` : this.crew.waiter.name,
          color: '#C7F0FF',
          life: 2.0,
          maxLife: 2.0,
          floor: 1,
        });
        soundEngine.playServeTick();
        return;
      }
    }

    // Click VIP Bouncer if walking on Floor 1
    if (
      this.bouncer &&
      this.bouncer.floor === 1 &&
      Math.abs(logicalX - this.bouncer.x) <= 10 &&
      Math.abs(f1Y - (this.bouncer.y - 8)) <= 12
    ) {
      this.bouncer.hopTimer = 0.26;
      if (this.rushActive) {
        this.bouncer.boostTimer = 1.0;
      }
      this.spawnEmote(
        this.bouncer.x,
        this.bouncer.y - 21,
        this.rushActive ? 'emote_gold_star' : 'emote_happy',
        1
      );
      this.spawnBurst(this.bouncer.x, this.bouncer.y - 16, 'sparkle', '#D4B8FF', 3, 1);
      this.floatingTexts.push({
        x: this.bouncer.x,
        y: this.bouncer.y - 24,
        vy: -4.5,
        text: this.rushActive ? `${this.crew.bouncer.name} +BOOST!` : this.crew.bouncer.name,
        color: '#E5D1FF',
        life: 2.0,
        maxLife: 2.0,
        floor: 1,
      });
      soundEngine.playCalmTick();
      return;
    }

    // Click TidyBot on Floor 1: cheerful 2px hop, name callout & Rush Wave mini speed boost
    if (this.upgrades.robotHired) {
      for (const bot of this.robots) {
        if (
          bot.floor === 1 &&
          Math.abs(logicalX - bot.x) <= 10 &&
          Math.abs(f1Y - (bot.y - 4)) <= 10
        ) {
          bot.hopTimer = 0.26;
          if (this.rushActive) {
            bot.boostTimer = 1.0;
          }
          const botLabel = bot.variant === 1 ? 'TIDYBOT #2' : 'TIDYBOT';
          this.spawnEmote(
            bot.x,
            bot.y - 14,
            this.rushActive ? 'emote_gold_star' : 'emote_happy',
            1
          );
          this.floatingTexts.push({
            x: bot.x,
            y: bot.y - 17,
            vy: -4.5,
            text: this.rushActive ? `${botLabel} +BOOST!` : botLabel,
            color: bot.variant === 1 ? '#FFE07D' : '#9CF5C4',
            life: 2.0,
            maxLife: 2.0,
            floor: 1,
          });
          soundEngine.playServeTick();
          return;
        }
      }
    }

    // Click Floor 1 customer (front-to-back by grounded Y so front-aisle walkers receive priority)
    const f1Clickable = [...this.customers].sort((a, b) => b.y - a.y);
    for (const c of f1Clickable) {
      if (Math.abs(logicalX - c.x) <= 12 && Math.abs(f1Y - (c.y - 8)) <= 12) {
        c.hopTimer = 0.22;
        if (c.isRude && c.state === 'WAITING_FOR_ORDER') {
          c.patience = Math.min(c.maxPatience, c.patience + 1.6);
          this.spawnEmote(c.x, c.y - 18, 'emote_gold_star', 1);
          soundEngine.playCalmTick();
        } else {
          this.spawnEmote(
            c.x,
            c.y - 18,
            Math.random() < 0.65 ? 'emote_happy' : 'emote_gold_star',
            1
          );
          soundEngine.playServeTick();
        }
        return;
      }
    }
  }

  // -------------------------------------------------------------------------
  // MAIN SIMULATION TICK
  // -------------------------------------------------------------------------

  public update(rawDt: number): void {
    const dt = Math.min(Math.max(rawDt, 0), 0.05);

    // Flush debounced localStorage saves every 3.5 seconds to avoid main-thread stalls
    if (this.saveDirty) {
      this.saveDebounceTimer += dt;
      if (this.saveDebounceTimer >= 3.5) {
        this.flushSaveNow();
      }
    }

    // Real-world clock & weather sync (lightweight check every 5s)
    this.clockSyncTimer += dt;
    if (this.clockSyncTimer >= 5) {
      this.clockSyncTimer = 0;
      const nextTod = getTimeOfDay();
      const nextWeather = resolveWeather(this.weatherSetting);
      if (nextTod !== this.timeOfDay || nextWeather !== this.resolvedWeather) {
        this.timeOfDay = nextTod;
        this.resolvedWeather = nextWeather;
        this.emitHud();
      }
    }

    // Pomodoro / Focus timer ticks on real workday time even if diner is closed
    if (this.focusMode !== 'off' && this.focusRemainingSec > 0) {
      this.focusRemainingSec = Math.max(0, this.focusRemainingSec - dt);
      const ceilFocus = Math.ceil(this.focusRemainingSec);
      if (this.focusRemainingSec <= 0) {
        const isDeep = this.focusMode === '50m';
        const duration = isDeep ? BREAK_RUSH_DEEP_DURATION_SEC : BREAK_RUSH_DURATION_SEC;
        this.focusMode = 'off';
        this.lastEmittedFocusSec = 0;
        this.breakRushTier = isDeep ? 'deep' : 'standard';
        this.breakRushRemainingSec = duration;
        this.lastEmittedBreakSec = duration;
        soundEngine.playFocusCompleteChime();
        this.spawnBurst(Math.round(this.layout.width / 2), 34, 'sparkle', '#FFE27A', 12, 1);
        this.floatingTexts.push({
          x: Math.round(this.layout.width / 2),
          y: 22,
          vy: -8,
          text: isDeep ? 'DEEP BREAK RUSH! 2.5x TIP JAR (10m)' : 'BREAK RUSH! 2x TIP JAR (5m)',
          color: '#FFE27A',
          life: 2.6,
          maxLife: 2.6,
          floor: 1,
        });
        this.saveProgress();
        this.emitHud();
      } else if (ceilFocus !== this.lastEmittedFocusSec) {
        this.lastEmittedFocusSec = ceilFocus;
        this.focusSaveTickTimer += 1;
        if (this.focusSaveTickTimer >= 10) {
          this.focusSaveTickTimer = 0;
          this.saveProgress();
        }
        this.emitHud();
      }
    }

    if (this.paused) {
      this.updateParticles(dt);
      this.updateFloatingTexts(dt);
      return;
    }

    this.time += dt;

    // Auto-fade non-intrusive Payroll toast notice after a few seconds
    if (this.payrollNoticeTimer > 0) {
      this.payrollNoticeTimer = Math.max(0, this.payrollNoticeTimer - dt);
      if (this.payrollNoticeTimer <= 0 && this.payrollNotice) {
        this.payrollNotice = null;
        this.emitHud();
      }
    }

    // In-game Day Clock (active open time only -> end-of-day payroll & utility settlement)
    this.dayElapsedSec += dt;
    if (this.dayElapsedSec >= DAY_DURATION_SEC) {
      this.settleEndOfDay();
    } else {
      const pct = Math.min(100, Math.floor((this.dayElapsedSec / DAY_DURATION_SEC) * 100));
      if (pct !== this.lastEmittedDayProgressPct) {
        this.lastEmittedDayProgressPct = pct;
        if (pct % 5 === 0) {
          this.emitHud();
        }
      }
    }

    // Gentle ambient rain murmur when rainy and audio is on Normal
    if (this.resolvedWeather === 'rainy' && this.soundMode === 'normal') {
      soundEngine.playRainAmbienceTick();
    }

    // Golden Review (+50% Coin), Break Rush (2x Tip Jar), and Fresh Harvest (+15% Recipes) timers
    if (this.goldenReviewRemainingSec > 0) {
      this.goldenReviewRemainingSec = Math.max(0, this.goldenReviewRemainingSec - dt);
      const ceilGold = Math.ceil(this.goldenReviewRemainingSec);
      if (ceilGold !== this.lastEmittedGoldenSec) {
        this.lastEmittedGoldenSec = ceilGold;
        this.emitHud();
      }
    }
    if (this.breakRushRemainingSec > 0) {
      this.breakRushRemainingSec = Math.max(0, this.breakRushRemainingSec - dt);
      if (this.breakRushRemainingSec <= 0) {
        this.breakRushTier = 'standard';
      }
      const ceilBreak = Math.ceil(this.breakRushRemainingSec);
      if (ceilBreak !== this.lastEmittedBreakSec) {
        this.lastEmittedBreakSec = ceilBreak;
        this.emitHud();
      }
    }
    if (this.freshHarvestRemainingSec > 0) {
      this.freshHarvestRemainingSec = Math.max(0, this.freshHarvestRemainingSec - dt);
      const ceilHarvest = Math.ceil(this.freshHarvestRemainingSec);
      if (ceilHarvest !== this.lastEmittedHarvestSec) {
        this.lastEmittedHarvestSec = ceilHarvest;
        this.emitHud();
      }
    }

    if (this.doorBellShake > 0) {
      this.doorBellShake = Math.max(0, this.doorBellShake - dt);
    }
    if (this.rightDoorBellShake > 0) {
      this.rightDoorBellShake = Math.max(0, this.rightDoorBellShake - dt);
    }
    if (this.serviceBellPulse > 0) {
      this.serviceBellPulse = Math.max(0, this.serviceBellPulse - dt);
    }
    for (let i = this.sparkleArcs.length - 1; i >= 0; i--) {
      this.sparkleArcs[i].life -= dt;
      if (this.sparkleArcs[i].life <= 0) {
        this.sparkleArcs.splice(i, 1);
      }
    }
    this.updateEmptyPlates(dt);

    this.updateUnsatisfaction(dt);
    this.updateRushWave(dt);
    this.updateSpawner(dt);
    this.updateCustomers(dt);
    this.updateTakeoutCourier(dt);
    this.updateChefs(dt);
    this.updateWaiters(dt);
    this.updateRobot(dt);
    this.updateCleaner(dt);
    this.updateRepairman(dt);
    this.updateTraps(dt);
    this.updatePests(dt);
    this.updateExterminators(dt);
    this.updateDinerCat(dt);

    if (this.upgrades.secondFloorUnlocked) {
      this.updateBarSpawner(dt);
      this.updateBarCustomers(dt);
      this.updateBartenders(dt);
      this.updateBouncer(dt);
      for (const trash of this.barTrash) {
        trash.age += dt;
      }
    }

    if (this.upgrades.secondFloorUnlocked && this.upgrades.hasArcadeFloor && this.layout.arcadeActive) {
      this.updateArcadeSpawner(dt);
      this.updateArcadeVisitors(dt);
    }

    if (this.upgrades.rooftopUnlocked) {
      if (!this.herbSparkleReady) {
        this.herbCooldownSec = Math.max(0, this.herbCooldownSec - dt);
        if (this.herbCooldownSec <= 0) {
          this.herbSparkleReady = true;
          this.emitHud();
        }
      }
      if (
        this.upgrades.hasAutoHarvester &&
        this.herbSparkleReady &&
        this.freshHarvestRemainingSec <= 0
      ) {
        this.triggerAutoHarvest();
      }
      this.updateRooftopVisitors(dt);
      this.updateRooftopAtmosphere(dt);
    }

    this.applyHorizontalSeparation(dt);
    this.updateAmbientParticles(dt);
    this.updateParticles(dt);
    this.updateFloatingTexts(dt);
  }

  private updateUnsatisfaction(dt: number): void {
    const cleanliness = this.getCleanliness();
    const aquariumMult = this.upgrades.decor.aquarium ? 0.8 : 1.0;
    const arcadeGamersActive =
      Boolean(this.upgrades.hasArcadeFloor) &&
      this.arcadeVisitors.some((v) => v.floor === 'arcade');
    const carpetStabilityPct = arcadeGamersActive
      ? getArcadeCarpetTier(this.upgrades.arcadeCarpetLevel ?? 0).moodStabilityPct
      : 0;
    const carpetDrainMult = 1 - carpetStabilityPct / 100;
    const soundTier = getSoundSystemTier(this.upgrades.soundSystemLevel);
    const recoveryMult = (1 + soundTier.moodRecoveryPct / 100) * (1 + carpetStabilityPct / 100);
    const autoSupport = getAutomationMoodSupport(this.upgrades);

    const vomitCount = this.barTrash.filter((t) => t.kind === 'vomit').length;
    const otherTrash = this.barTrash.length - vomitCount;

    let delta = 0;
    if (this.pests.length > 0 && (this.customers.length > 0 || this.barCustomers.length > 0)) {
      delta += this.pests.length * 0.32 * aquariumMult * carpetDrainMult * dt;
    }
    if (this.barTrash.length > 0 && this.barCustomers.length > 0) {
      delta += (vomitCount * 0.32 + otherTrash * 0.14) * aquariumMult * carpetDrainMult * dt;
    }
    if (cleanliness < 40) {
      delta += 0.38 * aquariumMult * carpetDrainMult * dt;
    }
    if (this.pests.length === 0 && cleanliness >= 60 && this.unsatisfaction > 0) {
      if (this.barTrash.length === 0) {
        delta -= 0.5 * recoveryMult * dt;
      } else if (vomitCount === 0 && this.barTrash.length <= 2) {
        // 1-2 light bottles slow recovery to half speed instead of hard-freezing mood
        delta -= 0.25 * recoveryMult * dt;
      }
    }
    // Gentle passive Mood recovery from active automated care (Dual TidyBots, VIP Bouncer, Sonic Repeller, Carpet Lv.3, Fire Pit)
    if (
      autoSupport.passiveRecoveryBonusPerSec > 0 &&
      this.pests.length <= 1 &&
      cleanliness >= 55 &&
      this.unsatisfaction > 0
    ) {
      delta -= autoSupport.passiveRecoveryBonusPerSec * dt;
    }

    if (
      delta !== 0 ||
      (autoSupport.maxUnsatSoftCap < 100 && this.unsatisfaction > autoSupport.maxUnsatSoftCap)
    ) {
      let nextUnsat = Math.max(0, Math.min(100, this.unsatisfaction + delta));
      // Soft Mood floor during healthy automated idle runs so Mood never permanently stalls at 0%
      if (
        autoSupport.maxUnsatSoftCap < 100 &&
        this.pests.length <= 1 &&
        cleanliness >= 50 &&
        vomitCount === 0 &&
        nextUnsat > autoSupport.maxUnsatSoftCap
      ) {
        nextUnsat = Math.max(autoSupport.maxUnsatSoftCap, nextUnsat - 1.5 * dt);
      }
      this.unsatisfaction = nextUnsat;
      const rounded = Math.round(this.unsatisfaction);
      if (Math.abs(rounded - this.lastEmittedUnsat) >= 1) {
        this.lastEmittedUnsat = rounded;
        this.emitHud();
      }
    }
  }

  private updateRushWave(dt: number): void {
    if (this.level < RUSH_UNLOCK_LEVEL) return;

    if (this.rushActive) {
      this.rushRemainingSec = Math.max(0, this.rushRemainingSec - dt);
      const ceilSec = Math.ceil(this.rushRemainingSec);
      if (this.rushRemainingSec <= 0) {
        this.rushActive = false;
        this.rushCooldownSec = getRushCooldownSec(this.level);
        this.lastEmittedRushSec = 0;
        this.floatingTexts.push({
          x: Math.round(this.layout.width / 2),
          y: 46,
          vy: -2.2,
          text: 'RUSH CLEARED!',
          color: '#8FF2A6',
          life: 1.5,
          maxLife: 1.5,
          floor: 1,
        });
        this.emitHud();
      } else if (ceilSec !== this.lastEmittedRushSec) {
        this.lastEmittedRushSec = ceilSec;
        this.emitHud();
      }
      return;
    }

    this.rushCooldownSec -= dt;
    if (this.rushCooldownSec <= 0) {
      this.rushActive = true;
      this.rushRemainingSec = RUSH_DURATION_SEC;
      this.lastEmittedRushSec = RUSH_DURATION_SEC;
      soundEngine.playUpgradeChime();
      // Positioned cleanly across the counter band so it never covers Chef or stove progress bars
      this.floatingTexts.push({
        x: Math.round(this.layout.width / 2),
        y: 46,
        vy: -2.2,
        text: 'RUSH WAVE! +25% TIPS',
        color: '#FFD166',
        life: 2.0,
        maxLife: 2.0,
        floor: 1,
      });
      if (this.upgrades.secondFloorUnlocked && this.level >= HAPPY_HOUR_UNLOCK_LEVEL) {
        this.spawnTimer = Math.min(this.spawnTimer, 0.4);
        this.barSpawnTimer = Math.min(this.barSpawnTimer, 0.4);
        this.floatingTexts.push({
          x: Math.round(this.layout.width / 2),
          y: 44,
          vy: -2.2,
          text: '2F HAPPY HOUR! +40%',
          color: '#FF9AE0',
          life: 2.1,
          maxLife: 2.1,
          floor: 2,
        });
      }
      this.emitHud();
    }
  }

  public render(ctx: CanvasRenderingContext2D, overlayMode = false): void {
    renderDinerScene(ctx, {
      layout: this.layout,
      overlayMode,
      time: this.time,
      doorBellShake: this.doorBellShake,
      rightDoorBellShake: this.rightDoorBellShake,
      serviceBellPulse: this.serviceBellPulse,
      chefs: this.chefs,
      waiters: this.waiters,
      customers: this.customers,
      readyDishes: this.readyDishes,
      readyBarDishes: this.readyBarDishes,
      messSpots: this.messSpots,
      robots: this.robots,
      cleaner: this.cleaner,
      repairman: this.repairman,
      pests: this.pests,
      pestTraps: this.pestTraps,
      exterminators: this.exterminators,
      bartenders: this.bartenders,
      barCustomers: this.barCustomers,
      barTrash: this.barTrash,
      bouncer: this.bouncer,
      arcadeVisitors: this.arcadeVisitors,
      rooftopVisitors: this.rooftopVisitors,
      herbSparkleReady: this.upgrades.rooftopUnlocked && this.herbSparkleReady,
      freshHarvestActive: this.freshHarvestRemainingSec > 0,
      condition: this.condition,
      particles: this.particles,
      floatingTexts: this.floatingTexts,
      sparkleArcs: this.sparkleArcs,
      emptyPlates: this.emptyPlates,
      shootingStars: this.shootingStars,
      takeoutCourier: this.takeoutCourier,
      dinerCat: this.dinerCat,
      upgrades: this.upgrades,
      level: this.level,
      paused: this.paused,
      timeOfDay: this.timeOfDay,
      resolvedWeather: this.resolvedWeather,
      dishMastery: this.dishMastery,
      crew: this.crew,
      storefrontTheme: this.storefrontTheme,
      goldenReviewActive: this.goldenReviewRemainingSec > 0,
      breakRushActive: this.breakRushRemainingSec > 0,
      rushActive: this.rushActive,
      prestigeLevel: this.prestigeLevel,
    });
  }

  // -------------------------------------------------------------------------
  // FLOOR 3 ROOFTOP VISITING PATRONS
  // -------------------------------------------------------------------------

  private maybeSpawnRooftopVisitor(
    variant: number,
    isVip: boolean,
    vipRegular: VipRegularType | undefined,
    baseOrderPayout: number
  ): void {
    if (!this.upgrades.rooftopUnlocked || !this.layout.rooftopActive) return;
    // Hard-cap simultaneous 3F rooftop guests (max 4 spread cleanly along the terrace)
    if (this.rooftopVisitors.length >= 4) return;
    const baseChance = vipRegular ? 0.75 : isVip ? 0.55 : 0.35;
    const chance = Math.min(0.92, baseChance + (this.upgrades.hasFirePit ? 0.15 : 0));
    if (Math.random() > chance) return;

    const {
      roomLeftX,
      roomRightX,
      rooftopGuitaristX,
      stairsX,
      stairs3FLeftX,
      arcadeActive,
      firePitX,
    } = this.layout;
    const leftHatchClearX = Math.max(roomLeftX + 26, stairs3FLeftX + 18);
    const minX = leftHatchClearX;
    const maxX = Math.max(
      minX + 12,
      Math.min(rooftopGuitaristX - 14, roomRightX - 28)
    );

    // During Sunset/Night/Rainy shifts with Fire Pit owned, guests love gathering by the cozy flames
    const cozyFireWeather =
      this.timeOfDay === 'sunset' ||
      this.timeOfDay === 'night' ||
      this.resolvedWeather === 'rainy';
    let targetX = Math.round(minX + Math.random() * (maxX - minX));
    if (this.upgrades.hasFirePit && cozyFireWeather && Math.random() < 0.45) {
      const side = Math.random() < 0.5 ? -10 : 10;
      targetX = Math.round(Math.max(minX, Math.min(maxX, firePitX + side)));
    } else if (this.rooftopVisitors.length > 0 && maxX > minX + 12) {
      let bestX = targetX;
      let bestMinDist = -1;
      for (let sample = 0; sample < 6; sample++) {
        const cand = Math.round(minX + ((sample + Math.random() * 0.6) / 6) * (maxX - minX));
        const nearest = this.rooftopVisitors.reduce(
          (minD, v) => Math.min(minD, Math.abs(v.targetX - cand)),
          Infinity
        );
        if (nearest > bestMinDist) {
          bestMinDist = nearest;
          bestX = cand;
        }
      }
      targetX = Math.max(minX, Math.min(maxX, bestX));
    }

    // Unified left-side stair column: approach the left stairs on 3F Arcade (or 2F if Arcade not unlocked)
    const startFloor: 2 | 'arcade' = arcadeActive ? 'arcade' : 2;
    const startX = Math.round(
      Math.max(stairsX + 22, Math.min(roomRightX - 24, stairsX + 36))
    );
    const startY = arcadeActive ? this.layout.arcadeWalkY : this.layout.floor2WalkY;
    this.rooftopVisitors.push({
      id: this.nextRooftopVisitorId++,
      variant,
      isVip,
      vipRegular,
      floor: startFloor,
      x: startX,
      y: startY,
      targetX,
      state: 'WALKING_TO_STAIRS_2F',
      stateTimer: 0,
      relaxDuration: 6.5 + Math.random() * 3.0,
      walkPhase: Math.random() * Math.PI * 2,
      facing: -1,
      baseOrderPayout: Math.max(8, baseOrderPayout),
      emoteTimer: 1.4 + Math.random() * 1.4,
      stuckTimer: 0,
    });
  }

  private updateRooftopVisitors(dt: number): void {
    const {
      roomLeftX,
      roomRightX,
      rooftopGuitaristX,
      stairsX,
      stairs3FLeftX,
      arcadeActive,
    } = this.layout;
    const walkSpeed3F = 24;
    const walkSpeedLower = 30;
    const lowerFloor: 2 | 'arcade' = arcadeActive ? 'arcade' : 2;
    const lowerWalkY = arcadeActive ? this.layout.arcadeWalkY : this.layout.floor2WalkY;
    const stairsBaseX = Math.round(
      Math.max(roomLeftX + 12, Math.min(roomRightX - 18, arcadeActive ? stairs3FLeftX + 7 : stairsX + 8))
    );

    for (let i = this.rooftopVisitors.length - 1; i >= 0; i--) {
      const v = this.rooftopVisitors[i];
      v.stateTimer += dt;
      if (v.hopTimer && v.hopTimer > 0) {
        v.hopTimer = Math.max(0, v.hopTimer - dt);
      }

      if (v.state === 'WALKING_TO_STAIRS_2F') {
        v.floor = lowerFloor;
        v.y = lowerWalkY;
        v.walkPhase += dt * 7;
        const dx = stairsBaseX - v.x;
        const maxTraversalSec = Math.max(8, this.layout.roomWidth / walkSpeedLower + 4.0);
        if (Math.abs(dx) <= walkSpeedLower * dt + 1.5) {
          v.x = stairsBaseX;
          v.state = 'CLIMBING_UP';
          v.stateTimer = 0;
          v.stuckTimer = 0;
        } else {
          const prevX = v.x;
          v.facing = dx >= 0 ? 1 : -1;
          v.x += Math.sign(dx) * Math.min(Math.abs(dx), walkSpeedLower * dt);
          if (Math.abs(v.x - prevX) < 0.05) {
            v.stuckTimer = (v.stuckTimer ?? 0) + dt;
          } else {
            v.stuckTimer = 0;
          }
          if ((v.stuckTimer ?? 0) > 4.0 || v.stateTimer > maxTraversalSec) {
            v.x = stairsBaseX;
            v.state = 'CLIMBING_UP';
            v.stateTimer = 0;
            v.stuckTimer = 0;
          }
        }
      } else if (v.state === 'CLIMBING_UP') {
        v.walkPhase += dt * 8;
        if (v.stateTimer < 0.65) {
          v.floor = lowerFloor;
          const p = v.stateTimer / 0.65;
          v.y = lowerWalkY - p * (lowerWalkY - 10);
          v.x = stairsBaseX;
          v.facing = 1;
        } else if (v.stateTimer < 0.9) {
          v.floor = 3;
          const p = (v.stateTimer - 0.65) / 0.25;
          v.y = ROOFTOP_LOGICAL_HEIGHT - 4 - p * 4;
          v.x = stairsBaseX + 2;
          v.facing = 1;
        } else {
          v.floor = 3;
          v.y = ROOFTOP_LOGICAL_HEIGHT - 8;
          v.x = stairsBaseX + 2;
          v.state = 'ENTERING';
          v.stateTimer = 0;
          v.stuckTimer = 0;
          v.facing = 1;
        }
      } else if (v.state === 'ENTERING') {
        v.floor = 3;
        v.y = ROOFTOP_LOGICAL_HEIGHT - 8;
        v.walkPhase += dt * 7;
        const dx = v.targetX - v.x;
        const maxTraversalSec = Math.max(8, this.layout.roomWidth / walkSpeed3F + 4.0);
        if (Math.abs(dx) <= 1.5 || v.stateTimer > maxTraversalSec) {
          v.x = v.targetX;
          v.state = 'RELAXING';
          v.stateTimer = 0;
          v.stuckTimer = 0;
          v.facing = v.x <= rooftopGuitaristX ? 1 : -1;
        } else {
          const prevX = v.x;
          v.facing = dx >= 0 ? 1 : -1;
          v.x += Math.sign(dx) * Math.min(Math.abs(dx), walkSpeed3F * dt);
          if (Math.abs(v.x - prevX) < 0.05) {
            v.stuckTimer = (v.stuckTimer ?? 0) + dt;
          } else {
            v.stuckTimer = 0;
          }
          if ((v.stuckTimer ?? 0) > 4.0) {
            v.x = v.targetX;
            v.state = 'RELAXING';
            v.stateTimer = 0;
            v.stuckTimer = 0;
          }
        }
      } else if (v.state === 'RELAXING') {
        v.floor = 3;
        v.emoteTimer -= dt;
        if (v.emoteTimer <= 0) {
          v.emoteTimer = 2.8 + Math.random() * 2.0;
          const stargaze = this.timeOfDay === 'night' && Boolean(this.upgrades.hasTelescope);
          this.spawnEmote(
            v.x,
            v.y - 17,
            stargaze && Math.random() < 0.5
              ? 'emote_gold_star'
              : this.upgrades.rooftopGuitarist && Math.random() < 0.65
                ? 'emote_note'
                : 'emote_happy',
            3
          );
        }
        if (v.stateTimer >= v.relaxDuration) {
          const isCozyFireTime =
            this.timeOfDay === 'sunset' ||
            this.timeOfDay === 'night' ||
            this.resolvedWeather === 'rainy';
          const firePitBonus = this.upgrades.hasFirePit && isCozyFireTime ? 1.35 : 1.0;
          const tipRatio = (0.1 + Math.random() * 0.05) * firePitBonus;
          const tip = Math.max(2, this.addCoinsWithCarry(v.baseOrderPayout * tipRatio));
          this.todayLedger.revenue.f4RooftopCoins += tip;
          if (v.isVip || v.vipRegular) {
            this.todayLedger.revenue.vipAndJackpotTips += tip;
          }
          if (this.upgrades.hasFirePit) {
            this.unsatisfaction = Math.max(0, this.unsatisfaction - 1);
            this.lastEmittedUnsat = Math.round(this.unsatisfaction);
          }
          const textX = Math.max(roomLeftX + 26, Math.min(roomRightX - 26, Math.round(v.x)));
          this.spawnEmote(
            v.x,
            v.y - 17,
            this.upgrades.rooftopGuitarist && Math.random() < 0.5
              ? 'emote_note'
              : 'emote_gold_heart',
            3
          );
          this.spawnBurst(v.x, v.y - 10, 'coin', '#FFE169', 4, 3);
          this.floatingTexts.push({
            x: textX,
            y: v.y - 18,
            vy: -7,
            text: `+$${tip} PATIO`,
            color: '#FFE27A',
            life: 1.5,
            maxLife: 1.5,
            floor: 3,
          });
          soundEngine.playCoinChime();
          v.state = 'EXITING';
          v.stateTimer = 0;
          v.stuckTimer = 0;
          v.facing = -1;
          this.saveProgress();
          this.emitHud();
        }
      } else if (v.state === 'EXITING') {
        v.floor = 3;
        v.walkPhase += dt * 7;
        const exitX = stairsBaseX + 2;
        const dx = exitX - v.x;
        const maxTraversalSec = Math.max(8, this.layout.roomWidth / walkSpeed3F + 4.0);
        if (Math.abs(dx) <= walkSpeed3F * dt + 2) {
          v.x = exitX;
          v.state = 'CLIMBING_DOWN';
          v.stateTimer = 0;
          v.stuckTimer = 0;
        } else {
          const prevX = v.x;
          v.facing = dx >= 0 ? 1 : -1;
          v.x += Math.sign(dx) * Math.min(Math.abs(dx), walkSpeed3F * dt);
          if (Math.abs(v.x - prevX) < 0.05) {
            v.stuckTimer = (v.stuckTimer ?? 0) + dt;
          } else {
            v.stuckTimer = 0;
          }
          if ((v.stuckTimer ?? 0) > 4.0 || v.stateTimer > maxTraversalSec) {
            this.rooftopVisitors.splice(i, 1);
          }
        }
      } else if (v.state === 'CLIMBING_DOWN') {
        v.walkPhase += dt * 8;
        if (v.stateTimer < 0.2) {
          v.floor = 3;
          const p = v.stateTimer / 0.2;
          v.y = ROOFTOP_LOGICAL_HEIGHT - 8 + p * 4;
          v.x = stairsBaseX + 2;
          v.facing = -1;
        } else if (v.stateTimer < 0.8) {
          v.floor = lowerFloor;
          const p = (v.stateTimer - 0.2) / 0.6;
          v.y = 10 + p * (lowerWalkY - 10);
          v.x = stairsBaseX;
          v.facing = 1;
        } else {
          this.rooftopVisitors.splice(i, 1);
        }
      }
    }
  }

  private updateRooftopAtmosphere(dt: number): void {
    // Advance active Shooting Star streaks across the 4F night sky
    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0) {
        this.shootingStars.splice(i, 1);
      }
    }

    // Brass Telescope: Night Shooting Stars + daytime Skywatching / Comet Sightings so workday players earn value too
    if (this.upgrades.hasTelescope) {
      const isNight = this.timeOfDay === 'night';
      const guestsOnRoof = this.rooftopVisitors.filter((v) => (v.floor ?? 3) === 3);
      const baseRate = isNight ? 1.0 : 0.6;
      const rate = baseRate * (guestsOnRoof.length > 0 ? 1.0 : 0.6);
      this.shootingStarCooldown -= dt * rate;
      if (this.shootingStarCooldown <= 0) {
        this.shootingStarCooldown = 18 + Math.random() * 12;
        if (isNight) {
          const startX = Math.round(
            this.layout.roomLeftX + 16 + Math.random() * Math.max(20, this.layout.roomWidth * 0.45)
          );
          this.shootingStars.push({
            x: startX,
            y: 4 + Math.random() * 5,
            vx: 48,
            vy: 14,
            life: 0.75,
            maxLife: 0.75,
          });
        }
        const wishTip = this.addCoinsWithCarry(
          isNight ? 14 + this.level * 2 : 10 + this.level * 1.5
        );
        this.todayLedger.revenue.f4RooftopCoins += wishTip;
        this.unsatisfaction = Math.max(0, this.unsatisfaction - (isNight ? 4 : 2));
        this.lastEmittedUnsat = Math.round(this.unsatisfaction);
        for (const g of guestsOnRoof) {
          this.spawnEmote(g.x, g.y - 18, 'emote_gold_star', 3);
        }
        const tx = Math.max(
          this.layout.roomLeftX + 42,
          Math.min(this.layout.roomRightX - 42, this.layout.telescopeX + 8)
        );
        this.floatingTexts.push({
          x: tx,
          y: 16,
          vy: -6,
          text: isNight ? `SHOOTING STAR! +$${wishTip} ★` : `SKYWATCH +$${wishTip} ★`,
          color: isNight ? '#FFF2A8' : '#BCEEFF',
          life: 1.9,
          maxLife: 1.9,
          floor: 3,
        });
        soundEngine.playServeTick();
        this.saveProgress();
        this.emitHud();
      }
    }

    // Beehive Box: during Sunny weather, periodically harvest Golden Honey bonus drop
    if (this.upgrades.hasBeehiveBox && this.resolvedWeather === 'sunny') {
      this.honeyHarvestTimer -= dt;
      if (this.honeyHarvestTimer <= 0) {
        this.honeyHarvestTimer = GOLDEN_HONEY_DROP_INTERVAL_SEC;
        const honeyCoins = this.addCoinsWithCarry(18 + this.level * 3);
        this.todayLedger.revenue.f4RooftopCoins += honeyCoins;
        const bx = this.layout.beehiveX;
        this.spawnBurst(bx, 26, 'coin', '#FFE169', 5, 3);
        this.spawnBurst(bx, 24, 'sparkle', '#FFF3B0', 4, 3);
        this.floatingTexts.push({
          x: Math.min(this.layout.roomRightX - 42, Math.max(this.layout.roomLeftX + 42, bx)),
          y: 18,
          vy: -6,
          text: `GOLDEN HONEY +$${honeyCoins}`,
          color: '#FFE169',
          life: 1.8,
          maxLife: 1.8,
          floor: 3,
        });
        soundEngine.playCoinChime();
        this.saveProgress();
        this.emitHud();
      }
    }
  }

  // -------------------------------------------------------------------------
  // 3RD FLOOR RETRO ARCADE SIMULATION (SELF-SERVE TOKEN & CABINET LOOP)
  // -------------------------------------------------------------------------

  private getOpenArcadeMachines(): number[] {
    const claimed = new Set<number>();
    for (const v of this.arcadeVisitors) {
      if (v.state !== 'EXITING' && v.state !== 'CLIMBING_DOWN') {
        claimed.add(v.machineIndex);
      }
    }
    const open: number[] = [];
    const cabCount = Math.min(
      this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS,
      this.layout.arcadeCabinetPositions.length
    );
    for (let i = 0; i < cabCount; i++) {
      if (!claimed.has(i)) open.push(i);
    }
    if (this.upgrades.hasClawMachine && !claimed.has(-1)) {
      open.push(-1);
    }
    if (this.upgrades.hasDancePad && !claimed.has(-2)) {
      open.push(-2);
    }
    if (this.upgrades.hasPinballMachine && !claimed.has(-3)) {
      open.push(-3);
    }
    if (this.upgrades.hasBasketballHoop && !claimed.has(-4)) {
      open.push(-4);
    }
    return open;
  }

  private getArcadeMachineX(machineIndex: number): number {
    if (machineIndex === -1) {
      return this.clampToRoomX(this.layout.clawMachineX, 14);
    }
    if (machineIndex === -2) {
      return this.clampToRoomX(this.layout.dancePadX, 14);
    }
    if (machineIndex === -3) {
      return this.clampToRoomX(this.layout.pinballX, 14);
    }
    if (machineIndex === -4) {
      return this.clampToRoomX(this.layout.basketballX, 14);
    }
    const raw =
      this.layout.arcadeCabinetPositions[machineIndex] ??
      this.layout.arcadeCabinetPositions[0] ??
      Math.round(this.layout.width / 2);
    return this.clampToRoomX(raw, 14);
  }

  private updateArcadeSpawner(dt: number): void {
    const cabCount = Math.max(
      MIN_ARCADE_CABINETS,
      Math.min(MAX_ARCADE_CABINETS, this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS)
    );
    const specialCount =
      (this.upgrades.hasClawMachine ? 1 : 0) +
      (this.upgrades.hasDancePad ? 1 : 0) +
      (this.upgrades.hasPinballMachine ? 1 : 0) +
      (this.upgrades.hasBasketballHoop ? 1 : 0);
    const maxOnFloor = Math.min(10, cabCount + specialCount + 2);
    const openMachines = this.getOpenArcadeMachines();
    if (openMachines.length === 0 || this.arcadeVisitors.length >= maxOnFloor) {
      this.arcadeSpawnTimer = 1.1;
      return;
    }

    const neonBoost = this.upgrades.hasArcadeNeonSign ? ARCADE_NEON_ARRIVAL_BONUS : 1.0;
    this.arcadeSpawnTimer -= dt * neonBoost * (this.rushActive ? 1.3 : 1);
    if (this.arcadeSpawnTimer <= 0) {
      const machineIndex = openMachines[Math.floor(Math.random() * openMachines.length)];
      // Enter via unified left-side stair column (aligned directly above 1F -> 2F stairs)
      const stairsBaseX = Math.round(
        Math.max(
          this.layout.roomLeftX + 12,
          Math.min(this.layout.roomRightX - 18, this.layout.stairsX + 7)
        )
      );
      this.arcadeVisitors.push({
        id: this.nextArcadeVisitorId++,
        variant: Math.floor(Math.random() * CUSTOMER_VARIANT_COUNT),
        isVip: this.level >= VIP_UNLOCK_LEVEL && Math.random() < VIP_SPAWN_CHANCE,
        floor: 2,
        x: stairsBaseX,
        y: this.layout.floor2WalkY,
        machineIndex,
        state: 'CLIMBING_UP',
        stateTimer: 0,
        playDuration: 10.0 + Math.random() * 4.0,
        walkPhase: Math.random() * 4,
        facing: 'right',
        emoteTimer: 2.6 + Math.random() * 2.2,
        stuckTimer: 0,
        hopTimer: 0,
      });
      const totalMachines = cabCount + specialCount;
      const baseSpawn = Math.max(1.75, 3.1 - Math.max(0, totalMachines - 2) * 0.16);
      this.arcadeSpawnTimer = baseSpawn + Math.random() * 1.1;
    }
  }

  private updateArcadeVisitors(dt: number): void {
    const walkSpeed = 30;
    // Unified left-side stair column for 2F <-> 3F Arcade transitions
    const stairsBaseX = Math.round(
      Math.max(
        this.layout.roomLeftX + 12,
        Math.min(this.layout.roomRightX - 18, this.layout.stairsX + 7)
      )
    );
    const tokenX = this.clampToRoomX(this.layout.tokenMachineX, 12);

    for (let i = this.arcadeVisitors.length - 1; i >= 0; i--) {
      const v = this.arcadeVisitors[i];
      v.stateTimer += dt;
      if (v.hopTimer && v.hopTimer > 0) {
        v.hopTimer = Math.max(0, v.hopTimer - dt);
      }

      if (v.state === 'CLIMBING_UP') {
        v.walkPhase += dt * 1.4;
        if (v.stateTimer < 0.55) {
          v.floor = 2;
          const p = v.stateTimer / 0.55;
          v.y = this.layout.floor2WalkY - p * (this.layout.floor2WalkY - 12);
          v.x = stairsBaseX + p * 3;
          v.facing = 'right';
        } else if (v.stateTimer < 0.8) {
          v.floor = 'arcade';
          const p = (v.stateTimer - 0.55) / 0.25;
          v.y =
            ARCADE_FLOOR_LOGICAL_HEIGHT -
            2 -
            p * (ARCADE_FLOOR_LOGICAL_HEIGHT - 2 - this.layout.arcadeWalkY);
          v.x = stairsBaseX + 3;
          v.facing = 'right';
        } else {
          v.floor = 'arcade';
          v.y = this.layout.arcadeWalkY;
          v.x = stairsBaseX + 4;
          v.state = 'WALKING_TO_TOKENS';
          v.stateTimer = 0;
          v.stuckTimer = 0;
        }
      } else if (v.state === 'WALKING_TO_TOKENS') {
        v.floor = 'arcade';
        v.y = this.layout.arcadeWalkY;
        v.walkPhase += dt;
        const dx = tokenX - v.x;
        if (Math.abs(dx) <= walkSpeed * dt + 1.5 || v.stateTimer > 4.0) {
          v.x = tokenX;
          v.y = this.layout.arcadePlayY + 2;
          v.facing = 'right';
          v.state = 'GETTING_TOKENS';
          v.stateTimer = 0;
          v.stuckTimer = 0;
        } else {
          v.facing = dx >= 0 ? 'right' : 'left';
          v.x += Math.sign(dx) * Math.min(Math.abs(dx), walkSpeed * dt);
        }
      } else if (v.state === 'GETTING_TOKENS') {
        v.floor = 'arcade';
        if (v.stateTimer >= 0.95) {
          this.spawnBurst(tokenX, this.layout.arcadePlayY - 8, 'coin', '#FFE169', 2, 'arcade');
          v.y = this.layout.arcadeWalkY;
          v.state = 'WALKING_TO_MACHINE';
          v.stateTimer = 0;
          v.stuckTimer = 0;
        }
      } else if (v.state === 'WALKING_TO_MACHINE') {
        v.floor = 'arcade';
        v.y = this.layout.arcadeWalkY;
        v.walkPhase += dt;
        const targetX = this.getArcadeMachineX(v.machineIndex);
        const dx = targetX - v.x;
        const maxTraversalSec = Math.max(7, this.layout.roomWidth / walkSpeed + 4.0);
        if (Math.abs(dx) <= walkSpeed * dt + 1.5 || v.stateTimer > maxTraversalSec) {
          v.x = targetX;
          v.y = this.layout.arcadePlayY;
          v.facing = 'right';
          v.state = 'PLAYING';
          v.stateTimer = 0;
          v.stuckTimer = 0;
        } else {
          const prevX = v.x;
          v.facing = dx >= 0 ? 'right' : 'left';
          v.x += Math.sign(dx) * Math.min(Math.abs(dx), walkSpeed * dt);
          if (Math.abs(v.x - prevX) < 0.05) {
            v.stuckTimer += dt;
          } else {
            v.stuckTimer = 0;
          }
          if (v.stuckTimer > 4.0) {
            v.x = targetX;
            v.y = this.layout.arcadePlayY;
            v.state = 'PLAYING';
            v.stateTimer = 0;
            v.stuckTimer = 0;
          }
        }
      } else if (v.state === 'PLAYING') {
        v.floor = 'arcade';
        v.y = this.layout.arcadePlayY;
        v.emoteTimer -= dt;
        if (v.emoteTimer <= 0) {
          v.emoteTimer = 3.0 + Math.random() * 2.2;
          if (v.machineIndex === -2) {
            this.spawnEmote(v.x, v.y - 18, 'emote_note', 'arcade');
          } else if (v.machineIndex === -4) {
            this.spawnEmote(v.x, v.y - 18, 'emote_gold_star', 'arcade');
            this.spawnBurst(v.x, v.y - 14, 'sparkle', '#FFB36B', 3, 'arcade');
          } else {
            const roll = Math.random();
            this.spawnEmote(
              v.x,
              v.y - 18,
              roll < 0.4 ? 'emote_gold_star' : roll < 0.75 ? 'emote_note' : 'emote_happy',
              'arcade'
            );
          }
        }
        if (v.stateTimer >= v.playDuration) {
          const revTier = getArcadeRevenueTier(this.upgrades.arcadeRevenueLevel ?? 1);
          const isClaw = v.machineIndex === -1;
          const isDancePad = v.machineIndex === -2;
          const isPinball = v.machineIndex === -3;
          const isBasketball = v.machineIndex === -4;
          const boardBonus = this.upgrades.hasHighScoreBoard
            ? HIGH_SCORE_BOARD_JACKPOT_BONUS
            : 0;
          const jackpotChance =
            (isClaw ? CLAW_JACKPOT_CHANCE : ARCADE_JACKPOT_CHANCE) + boardBonus;
          const isJackpot = Math.random() < jackpotChance;
          const prestigeMult =
            1 + Math.max(0, this.prestigeLevel) * (PRESTIGE_TIP_BONUS_PER_LEVEL_PCT / 100);
          const goldenMult = this.goldenReviewRemainingSec > 0 ? GOLDEN_REVIEW_MULTIPLIER : 1;
          const vipMult = v.isVip ? VIP_TIP_MULTIPLIER : 1;
          const machineMult = isClaw
            ? CLAW_PAYOUT_MULTIPLIER
            : isDancePad
              ? DANCE_PAD_PAYOUT_MULTIPLIER
              : isPinball
                ? PINBALL_PAYOUT_MULTIPLIER
                : isBasketball
                  ? BASKETBALL_PAYOUT_MULTIPLIER
                  : 1;
          const swishBonus =
            isBasketball && Math.random() < 0.55 ? 1 + BASKETBALL_SWISH_BONUS_PCT / 100 : 1;
          const carpetPayoutMult =
            1 + getArcadeCarpetTier(this.upgrades.arcadeCarpetLevel ?? 0).payoutBonusPct / 100;
          const postersMult = this.upgrades.hasArcadePosters
            ? 1 + ARCADE_POSTERS_PAYOUT_BONUS_PCT / 100
            : 1;
          const basePay =
            revTier.basePayout *
            machineMult *
            swishBonus *
            carpetPayoutMult *
            postersMult *
            prestigeMult *
            goldenMult *
            vipMult;
          const jackpotExtra = isJackpot
            ? revTier.jackpotBonus *
              (isClaw ? 1.25 : 1) *
              carpetPayoutMult *
              postersMult *
              prestigeMult
            : 0;
          const payout = this.addCoinsWithCarry(basePay + jackpotExtra);
          this.todayLedger.revenue.f3ArcadeCoins += payout;
          if (isJackpot || v.isVip) {
            const extraBonus = Math.round(
              jackpotExtra + (v.isVip ? basePay * (1 - 1 / VIP_TIP_MULTIPLIER) : 0)
            );
            this.todayLedger.revenue.vipAndJackpotTips += Math.max(0, extraBonus);
          }

          this.arcadePlaysCompleted += 1;
          this.lifetimeCustomersServed += 1;
          const moodGain = isJackpot ? ARCADE_JACKPOT_MOOD_BOOST : ARCADE_MOOD_BOOST;
          this.unsatisfaction = Math.max(0, this.unsatisfaction - moodGain);
          this.lastEmittedUnsat = Math.round(this.unsatisfaction);

          const leveledUp = this.grantXpAndCheckLevel(isJackpot ? 26 : 16);
          if (leveledUp) {
            soundEngine.playLevelUp();
          } else if (isJackpot) {
            soundEngine.playMasteryStar();
          } else {
            soundEngine.playCoinChime();
          }

          const clampedTextX = Math.max(
            this.layout.roomLeftX + 34,
            Math.min(this.layout.roomRightX - 34, Math.round(v.x))
          );
          if (isJackpot) {
            const jackpotLabel = isClaw
              ? `CLAW PRIZE! +$${payout} ★`
              : isDancePad
                ? `PERFECT COMBO! +$${payout} ♪`
                : isPinball
                  ? `MULTIBALL! +$${payout} ★`
                  : isBasketball
                    ? `BUZZER BEATER! +$${payout} ★`
                    : `HIGH SCORE! +$${payout} ★`;
            this.spawnEmote(
              v.x,
              v.y - 19,
              isDancePad ? 'emote_note' : 'emote_gold_star',
              'arcade'
            );
            this.spawnBurst(v.x, v.y - 12, 'sparkle', '#FFE875', 8, 'arcade');
            this.spawnBurst(v.x, v.y - 10, 'coin', '#FFE169', 6, 'arcade');
            this.floatingTexts.push({
              x: clampedTextX,
              y: v.y - 20,
              vy: -10,
              text: jackpotLabel,
              color: '#FFE875',
              life: 1.75,
              maxLife: 1.75,
              floor: 'arcade',
            });
          } else {
            const normalLabel =
              isBasketball && swishBonus > 1
                ? `SWISH! +$${payout}`
                : isDancePad
                  ? `+$${payout} GROOVE ♪`
                  : `+$${payout} ARCADE`;
            this.spawnBurst(v.x, v.y - 10, 'coin', '#FFE169', 4, 'arcade');
            this.floatingTexts.push({
              x: clampedTextX,
              y: v.y - 18,
              vy: -10,
              text: normalLabel,
              color: isBasketball && swishBonus > 1 ? '#FFB36B' : '#7CE8FF',
              life: 1.3,
              maxLife: 1.3,
              floor: 'arcade',
            });
          }

          // Potted Neon Palm perk: +15% dwell patience -> chance to stay for a 2nd round!
          if (
            this.upgrades.hasNeonPalm &&
            !v.hasReplayed &&
            Math.random() < NEON_PALM_REPLAY_BONUS_CHANCE
          ) {
            const openNext = this.getOpenArcadeMachines();
            const nextMachine =
              openNext.length > 0
                ? openNext[Math.floor(Math.random() * openNext.length)]
                : v.machineIndex;
            v.hasReplayed = true;
            v.machineIndex = nextMachine;
            v.playDuration = 9.0 + Math.random() * 3.5;
            v.y = this.layout.arcadeWalkY;
            v.state = 'WALKING_TO_MACHINE';
            v.stateTimer = 0;
            v.stuckTimer = 0;
            this.spawnEmote(v.x, v.y - 19, 'emote_gold_heart', 'arcade');
            this.floatingTexts.push({
              x: clampedTextX,
              y: v.y - 24,
              vy: -7,
              text: 'ONE MORE ROUND! ♥',
              color: '#73F2A6',
              life: 1.35,
              maxLife: 1.35,
              floor: 'arcade',
            });
            this.saveProgress();
            this.emitHud();
            continue;
          }

          // Coin-Op Gachapon Tower perk: occasional bonus capsule tip ($4-$10) on exit
          if (this.upgrades.hasGachaponTower && Math.random() < GACHAPON_TIP_CHANCE) {
            const gachaTip =
              GACHAPON_TIP_MIN +
              Math.floor(Math.random() * (GACHAPON_TIP_MAX - GACHAPON_TIP_MIN + 1));
            this.coins += gachaTip;
            this.todayLedger.revenue.f3ArcadeCoins += gachaTip;
            const gx = this.layout.gachaponX;
            this.spawnBurst(gx, 30, 'sparkle', '#FF9AE0', 4, 'arcade');
            this.floatingTexts.push({
              x: Math.max(this.layout.roomLeftX + 34, Math.min(this.layout.roomRightX - 34, gx + 6)),
              y: 22,
              vy: -8,
              text: `GACHA +$${gachaTip}`,
              color: '#FF9AE0',
              life: 1.35,
              maxLife: 1.35,
              floor: 'arcade',
            });
          }

          v.y = this.layout.arcadeWalkY;
          v.state = 'EXITING';
          v.stateTimer = 0;
          v.stuckTimer = 0;
          v.facing = 'left';
          this.saveProgress();
          this.emitHud();
        }
      } else if (v.state === 'EXITING') {
        v.floor = 'arcade';
        v.y = this.layout.arcadeWalkY;
        v.walkPhase += dt;
        const dx = stairsBaseX + 3 - v.x;
        const maxTraversalSec = Math.max(8, this.layout.roomWidth / walkSpeed + 4.0);
        if (Math.abs(dx) <= walkSpeed * dt + 2) {
          v.x = stairsBaseX + 3;
          v.state = 'CLIMBING_DOWN';
          v.stateTimer = 0;
          v.stuckTimer = 0;
        } else {
          const prevX = v.x;
          v.facing = dx >= 0 ? 'right' : 'left';
          v.x += Math.sign(dx) * Math.min(Math.abs(dx), walkSpeed * dt);
          if (Math.abs(v.x - prevX) < 0.05) {
            v.stuckTimer += dt;
          } else {
            v.stuckTimer = 0;
          }
          if (v.stuckTimer > 4.0 || v.stateTimer > maxTraversalSec) {
            this.arcadeVisitors.splice(i, 1);
          }
        }
      } else if (v.state === 'CLIMBING_DOWN') {
        v.walkPhase += dt * 1.4;
        if (v.stateTimer < 0.2) {
          v.floor = 'arcade';
          const p = v.stateTimer / 0.2;
          v.y =
            this.layout.arcadeWalkY +
            p * (ARCADE_FLOOR_LOGICAL_HEIGHT - this.layout.arcadeWalkY);
          v.x = stairsBaseX + 3;
        } else if (v.stateTimer < 0.7) {
          v.floor = 2;
          const p = (v.stateTimer - 0.2) / 0.5;
          v.y = 12 + p * (this.layout.floor2WalkY - 12);
          v.x = stairsBaseX + 3 - p * 3;
          v.facing = 'right';
        } else {
          this.arcadeVisitors.splice(i, 1);
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // FLOOR 1 CUSTOMERS
  // -------------------------------------------------------------------------

  private getOpenSeats(): number[] {
    const occupied = new Set<number>();
    for (const c of this.customers) {
      if (c.state !== 'EXITING') {
        occupied.add(c.seatIndex);
      }
    }
    const open: number[] = [];
    for (let i = 0; i < this.layout.seatPositions.length; i++) {
      if (!occupied.has(i)) open.push(i);
    }
    return open;
  }

  private pickRandomDish(): DishType {
    const unlocked = getUnlockedDishes(this.upgrades.menuLevel);
    if (this.resolvedWeather !== 'rainy' || unlocked.length <= 1) {
      return unlocked[Math.floor(Math.random() * unlocked.length)] ?? 'burger';
    }
    // Rainy weather gently boosts order frequency for hot/cozy items (Ramen & Coffee) by +15%
    const weights = unlocked.map((d) => (d === 'ramen' || d === 'coffee' ? 1.15 : 1.0));
    const total = weights.reduce((a, b) => a + b, 0);
    let roll = Math.random() * total;
    for (let i = 0; i < unlocked.length; i++) {
      roll -= weights[i];
      if (roll <= 0) return unlocked[i];
    }
    return unlocked[0] ?? 'burger';
  }

  private pickVipRegularType(): VipRegularType {
    const unlocked = getUnlockedDishes(this.upgrades.menuLevel);
    const pool: VipRegularType[] = ['food_critic', 'cozy_regular'];
    // Allow Sleepy Dev from Lv.2+ (orders a special house coffee even before Coffee joins the main menu)
    if (unlocked.includes('coffee') || this.level >= 2) {
      pool.push('sleepy_dev');
    }
    return pool[Math.floor(Math.random() * pool.length)] ?? 'cozy_regular';
  }

  private spawnCustomer(startX?: number): void {
    const openSeats = this.getOpenSeats();
    // Count strictly ENTERING guests so exiting/seated patrons never block Tables 7-12
    const enteringF1 = this.customers.filter((c) => c.state === 'ENTERING').length;
    if (openSeats.length === 0 || enteringF1 >= 3) {
      return;
    }

    const seatIndex = openSeats[Math.floor(Math.random() * openSeats.length)];
    const isRude =
      startX === undefined &&
      Math.random() < getRudeSpawnChance(this.level, this.dishesServed, this.rushActive);
    const rudePatience = getRudePatienceSec(
      this.level,
      this.upgrades.tableLevel,
      this.upgrades.decor,
      this.upgrades.danceFloorLevel
    );

    // Named VIP Regulars (Sleepy Dev, Food Critic, Cozy Regular) occasionally drop in
    const activeNamedRegular = this.customers.some(
      (c) => c.vipRegular !== undefined && c.state !== 'EXITING'
    );
    let vipRegular: VipRegularType | undefined;
    if (!isRude && startX === undefined && !activeNamedRegular && Math.random() < VIP_REGULAR_SPAWN_CHANCE) {
      vipRegular = this.pickVipRegularType();
    }

    // Rude guests are impatient; regular guests are forgiving while working
    const happyHourVipBoost =
      this.rushActive && this.level >= HAPPY_HOUR_UNLOCK_LEVEL ? 0.08 : 0;
    const isVip =
      !isRude &&
      !vipRegular &&
      startX === undefined &&
      this.level >= VIP_UNLOCK_LEVEL &&
      Math.random() < VIP_SPAWN_CHANCE + happyHourVipBoost;
    const maxPatience = isRude ? rudePatience : rudePatience * 3.4;

    const dish: DishType = vipRegular === 'sleepy_dev' ? 'coffee' : this.pickRandomDish();

    const customer: Customer = {
      id: this.nextCustomerId++,
      variant: Math.floor(Math.random() * CUSTOMER_VARIANT_COUNT),
      x: startX ?? this.layout.doorLeftX + 8,
      y: this.layout.floor1WalkY + 1,
      seatIndex,
      dish,
      state: 'ENTERING',
      stateTimer: 0,
      eatDuration: isRude ? 2.5 + Math.random() * 0.5 : 3.1 + Math.random() * 0.9,
      walkPhase: Math.random() * 4,
      facing: 'right',
      orderPlaced: false,
      served: false,
      blinkTimer: 0,
      happyTimer: 0,
      isRude,
      isVip,
      vipRegular,
      patience: maxPatience,
      maxPatience,
      exitMode: 'happy',
      angryPuffTimer: 0.4,
    };

    this.customers.push(customer);
    this.doorBellShake = 0.5;
    soundEngine.playDoorBell();

    // Arrival '♪' pixel emote when entering during Happy Hour or while the 3F Acoustic Guitarist is playing
    const happyHourNow = this.rushActive && this.level >= HAPPY_HOUR_UNLOCK_LEVEL;
    const guitaristPlaying = this.upgrades.rooftopUnlocked && this.upgrades.rooftopGuitarist;
    if (happyHourNow || guitaristPlaying) {
      this.spawnEmote(
        Math.max(this.layout.roomLeftX + 10, customer.x + 12),
        customer.y - 18,
        'emote_note',
        1
      );
    }
  }

  private updateSpawner(dt: number): void {
    const openSeats = this.getOpenSeats();
    // Count strictly ENTERING guests so brisk EXITING guests never stall new arrivals
    const enteringF1 = this.customers.filter((c) => c.state === 'ENTERING').length;
    if (openSeats.length === 0 || enteringF1 >= 3) {
      this.spawnTimer = 0.85;
      return;
    }

    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnCustomer();
      const jukeboxFactor = this.upgrades.decor.jukebox ? 0.9 : 1;
      const tableFactor = Math.max(0.62, 1 - (this.upgrades.tableCount - MIN_TABLES) * 0.09);
      const levelFactor = getArrivalPaceMultiplier(this.level);
      const rushFactor = this.rushActive ? RUSH_PACE_MULTIPLIER : 1;
      const unsatFactor = getUnsatisfactionEffects(this.unsatisfaction).arrivalMultiplier;
      const baseGap = this.upgrades.tableCount <= 2 ? 1.45 + Math.random() * 0.9 : 1.85 + Math.random() * 1.15;
      this.spawnTimer =
        baseGap *
        jukeboxFactor *
        tableFactor *
        levelFactor *
        rushFactor *
        unsatFactor;
    }
  }

  private updateCustomers(dt: number): void {
    const baseWalkSpeed = 32;
    const unsatDrain = getUnsatisfactionEffects(this.unsatisfaction).patienceDrainMultiplier;

    for (let i = this.customers.length - 1; i >= 0; i--) {
      const c = this.customers[i];
      if (c.hopTimer && c.hopTimer > 0) {
        c.hopTimer = Math.max(0, c.hopTimer - dt);
      }
      const walkSpeed = c.isRude ? baseWalkSpeed * 1.15 : baseWalkSpeed;
      const clampedSeatIdx = Math.max(
        0,
        Math.min(Math.max(0, this.layout.seatPositions.length - 1), c.seatIndex)
      );
      c.seatIndex = clampedSeatIdx;
      const rawSeatX = this.layout.seatPositions[clampedSeatIdx] ?? Math.round(this.layout.width / 2);
      const targetSeatX = this.clampToRoomX(rawSeatX - 7, 8);

      if (c.state === 'ENTERING') {
        c.facing = 'right';
        c.y = this.layout.floor1WalkY + 1;
        c.walkPhase += dt;
        const dx = targetSeatX - c.x;
        if (Math.abs(dx) <= walkSpeed * dt + 0.5) {
          c.x = targetSeatX;
          c.y = this.layout.floor1SeatY;
          c.state = 'WAITING_FOR_ORDER';
          c.stateTimer = 0;
          c.facing = 'right';
          this.emptyPlates = this.emptyPlates.filter((p) => p.seatIndex !== c.seatIndex);
          if (!c.orderPlaced) {
            c.orderPlaced = true;
            this.orderQueue.push({
              orderId: this.nextOrderId++,
              customerId: c.id,
              seatIndex: c.seatIndex,
              dish: c.dish,
            });
          }
        } else {
          c.x += Math.sign(dx) * walkSpeed * dt;
        }
      } else if (c.state === 'WAITING_FOR_ORDER') {
        c.stateTimer += dt;
        if (c.blinkTimer > 0) {
          c.blinkTimer = Math.max(0, c.blinkTimer - dt);
        } else if (Math.random() < dt * 0.32) {
          c.blinkTimer = 0.14;
        }

        // Calm, stress-free '...' pixel emote if a regular patron has been waiting a while
        if (!c.isRude && c.stateTimer >= 6.5) {
          c.waitDotsTimer = (c.waitDotsTimer ?? 0) - dt;
          if (c.waitDotsTimer <= 0) {
            c.waitDotsTimer = 6.5;
            this.spawnEmote(c.x + 10, c.y - 21, 'emote_dots', 1);
          }
        }

        const pestDrain = this.pests.length > 0 ? 1 + this.pests.length * 0.1 : 1;
        if (c.isRude) {
          c.patience -= dt * pestDrain * unsatDrain;
          const ratio = c.patience / Math.max(0.1, c.maxPatience);
          if (ratio < 0.4) {
            c.angryPuffTimer -= dt;
            if (c.angryPuffTimer <= 0) {
              c.angryPuffTimer = ratio < 0.2 ? 0.36 : 0.65;
              this.particles.push({
                x: c.x + (Math.random() - 0.5) * 6,
                y: c.y - 16,
                vx: (Math.random() - 0.5) * 5,
                vy: -12,
                life: 0.55,
                maxLife: 0.55,
                kind: 'anger',
                color: '#FF5C4D',
                size: 3,
                floor: 1,
              });
            }
          }
          if (c.patience <= 0) {
            this.triggerRudeWalkout(c);
          }
        } else if (this.level >= 3) {
          // Regular customers only lose patience slowly if left waiting very long
          c.patience -= dt * pestDrain * 0.85;
          if (c.patience <= 0) {
            this.triggerRudeWalkout(c);
          }
        }
      } else if (c.state === 'EATING') {
        c.stateTimer += dt;
        if (Math.random() < dt * 2.2) {
          this.particles.push({
            x: targetSeatX + 12 + (Math.random() - 0.5) * 4,
            y: this.layout.floor1TableY - 4,
            vx: (Math.random() - 0.5) * 4,
            vy: -8 - Math.random() * 5,
            life: 0.65,
            maxLife: 0.65,
            kind: 'steam',
            color: '#FFF9ED',
            size: 1,
            floor: 1,
          });
        }

        if (c.stateTimer >= c.eatDuration) {
          this.completeCustomerMeal(c);
        }
      } else if (c.state === 'EXITING') {
        c.stateTimer += dt;
        c.walkPhase += dt;
        c.y = this.layout.floor1WalkY - 1;
        const prevX = c.x;
        const speed = c.exitMode === 'angry' ? baseWalkSpeed * 1.48 : baseWalkSpeed * 1.25;
        const maxTraversalSec = Math.max(8, this.layout.roomWidth / speed + 4.0);
        if (c.exitMode === 'angry') {
          c.facing = 'left';
          c.x -= speed * dt;
          if (Math.abs(c.x - prevX) < 0.05) {
            c.stuckTimer = (c.stuckTimer ?? 0) + dt;
          } else {
            c.stuckTimer = 0;
          }
          if (
            c.x <= this.layout.doorLeftX + 10 ||
            (c.stuckTimer ?? 0) > 4.0 ||
            c.stateTimer > maxTraversalSec
          ) {
            this.doorBellShake = Math.max(this.doorBellShake, 0.5);
            this.customers.splice(i, 1);
          }
        } else {
          c.facing = 'right';
          c.x += speed * dt;
          if (Math.abs(c.x - prevX) < 0.05) {
            c.stuckTimer = (c.stuckTimer ?? 0) + dt;
          } else {
            c.stuckTimer = 0;
          }
          // Despawn cleanly right at the right-side exit doorway or if genuinely stuck > 4.0s
          if (
            c.x >= this.layout.doorRightX + 2 ||
            (c.stuckTimer ?? 0) > 4.0 ||
            c.stateTimer > maxTraversalSec
          ) {
            this.rightDoorBellShake = 0.5;
            this.customers.splice(i, 1);
          }
        }
      }
    }
  }

  private triggerRudeWalkout(c: Customer): void {
    this.orderQueue = this.orderQueue.filter((o) => o.customerId !== c.id);

    const rawPenalty = getWalkoutCoinPenalty(this.level, this.upgrades.soundSystemLevel);
    const maxDeductible = Math.max(0, this.coins - WALKOUT_COIN_FLOOR);
    const penalty = Math.min(maxDeductible, rawPenalty);
    this.coinSpendBucket = 'walkoutPenalties';
    this.coins -= penalty;
    this.coinSpendBucket = 'upgradesSpent';
    this.walkouts += 1;

    const aquariumMult = this.upgrades.decor.aquarium ? 0.8 : 1.0;
    const unsatGain = Math.round(
      (c.isRude ? UNSATISFACTION_WALKOUT_GAIN : 14) * aquariumMult
    );
    this.unsatisfaction = Math.min(100, this.unsatisfaction + unsatGain);
    this.lastEmittedUnsat = Math.round(this.unsatisfaction);

    this.condition.tables = Math.max(
      0,
      this.condition.tables -
        2.4 * getWearMultiplier(this.level, this.upgrades.decor.fireplace, this.isRepairmanOnDuty())
    );
    this.spawnMessSpot(c.seatIndex);

    c.state = 'EXITING';
    c.exitMode = 'angry';
    c.stateTimer = 0;
    c.y = this.layout.floor1WalkY - 1;
    c.facing = 'left';
    this.doorBellShake = 0.8;

    soundEngine.playAngryLeave();
    this.spawnBurst(c.x, c.y - 12, 'anger', '#FF594A', 7, 1);
    this.floatingTexts.push({
      x: c.x + 6,
      y: c.y - 20,
      vy: -13,
      text: penalty > 0 ? `UNHAPPY! -$${penalty}` : 'UNHAPPY!',
      color: '#FF7061',
      life: 1.55,
      maxLife: 1.55,
      floor: 1,
    });

    this.saveProgress();
    this.emitHud();
  }

  private recordRecipeServed(recipe: RecipeId, x: number, y: number, floor: 1 | 2): void {
    const prevCount = this.dishMastery[recipe] ?? 0;
    const prevStars = getDishMasteryStars(prevCount, recipe);
    const nextCount = prevCount + 1;
    this.dishMastery[recipe] = nextCount;
    const nextStars = getDishMasteryStars(nextCount, recipe);

    if (nextStars > prevStars) {
      soundEngine.playMasteryStar();
      this.spawnBurst(x, y - 10, 'sparkle', '#FFE27A', 9, floor);
      const starIcons = '★'.repeat(nextStars);
      this.floatingTexts.push({
        x,
        y: y - 28,
        vy: -9,
        text: `${getRecipeDisplayName(recipe).toUpperCase()} ${starIcons}!`,
        color: '#FFE873',
        life: 2.1,
        maxLife: 2.1,
        floor,
      });
    }
  }

  private completeCustomerMeal(c: Customer): void {
    const breakRushActive = this.breakRushRemainingSec > 0;
    const breakRushDeep = breakRushActive && this.breakRushTier === 'deep';
    const f1Cleanliness = this.getFloor1Cleanliness();
    const rawBase = getDishValueRaw(
      c.dish,
      this.upgrades,
      f1Cleanliness,
      this.condition.tables,
      this.pests.length,
      this.unsatisfaction,
      this.level,
      this.dishMastery[c.dish] ?? 0,
      this.prestigeLevel,
      breakRushActive,
      this.freshHarvestRemainingSec > 0,
      breakRushDeep
    );
    const rudeMult = c.isRude ? RUDE_TIP_MULTIPLIER : 1;
    const rushMult = this.rushActive ? RUSH_TIP_MULTIPLIER : 1;
    const vipMult =
      c.vipRegular === 'sleepy_dev'
        ? SLEEPY_DEV_TIP_MULTIPLIER
        : c.isVip
          ? VIP_TIP_MULTIPLIER
          : 1;
    const goldenMult = this.goldenReviewRemainingSec > 0 ? GOLDEN_REVIEW_MULTIPLIER : 1;
    const payout = this.addCoinsWithCarry(rawBase * rudeMult * rushMult * vipMult * goldenMult);
    this.todayLedger.revenue.f1DinerCoins += payout;
    if (vipMult > 1 || goldenMult > 1) {
      const bonusPart = Math.round(payout * (1 - 1 / (vipMult * goldenMult)));
      this.todayLedger.revenue.vipAndJackpotTips += Math.max(0, bonusPart);
    }

    const extraXp = c.vipRegular === 'cozy_regular' ? COZY_REGULAR_XP_BURST : 0;
    const xpGain =
      getDishXp(c.dish, this.upgrades.decor.bookshelf) +
      (c.isRude ? 4 : 0) +
      (c.isVip ? VIP_XP_BONUS : 0) +
      extraXp;
    this.dishesServed += 1;
    this.lifetimeCustomersServed += 1;
    this.recordRecipeServed(c.dish, c.x + 6, c.y, 1);

    // Food Critic grants a 60s Golden Review (+50% Coin) buff when 1F is clean & pest-free!
    if (c.vipRegular === 'food_critic' && f1Cleanliness >= 55 && this.pests.length === 0) {
      this.goldenReviewRemainingSec = GOLDEN_REVIEW_DURATION_SEC;
      this.lastEmittedGoldenSec = GOLDEN_REVIEW_DURATION_SEC;
      soundEngine.playMasteryStar();
      this.spawnBurst(c.x + 4, c.y - 16, 'sparkle', '#FFE873', 9, 1);
      this.floatingTexts.push({
        x: c.x + 4,
        y: c.y - 26,
        vy: -10,
        text: 'GOLDEN REVIEW! +50% COINS (60s)',
        color: '#FFE873',
        life: 2.2,
        maxLife: 2.2,
        floor: 1,
      });
    } else if (c.vipRegular === 'cozy_regular') {
      this.spawnBurst(c.x + 4, c.y - 15, 'sparkle', '#8FF2A6', 7, 1);
      this.floatingTexts.push({
        x: c.x + 4,
        y: c.y - 26,
        vy: -10,
        text: `COZY REGULAR +${COZY_REGULAR_XP_BURST} XP!`,
        color: '#B4E8A5',
        life: 1.8,
        maxLife: 1.8,
        floor: 1,
      });
    }

    // Happy meals soothe the Unsatisfaction Meter
    const soundTier = getSoundSystemTier(this.upgrades.soundSystemLevel);
    const calmBonus = 1 + soundTier.moodRecoveryPct / 100;
    this.unsatisfaction = Math.max(0, this.unsatisfaction - (c.isRude ? 7 : 5) * calmBonus);
    this.lastEmittedUnsat = Math.round(this.unsatisfaction);

    const wearMult = getWearMultiplier(
      this.level,
      this.upgrades.decor.fireplace,
      this.isRepairmanOnDuty()
    );
    this.condition.tables = Math.max(0, this.condition.tables - 1.3 * wearMult);
    if (Math.random() < getSpillChance(this.level, this.upgrades.decor.chandelier)) {
      this.spawnMessSpot(c.seatIndex);
    }

    const leveledUp = this.grantXpAndCheckLevel(xpGain);

    const label =
      c.vipRegular === 'sleepy_dev'
        ? `SLEEPY DEV +$${payout}!`
        : c.vipRegular === 'food_critic'
          ? `CRITIC +$${payout}!`
          : c.vipRegular === 'cozy_regular'
            ? `+$${payout} ♥`
            : c.isVip
              ? `VIP +$${payout}!`
              : c.isRude
                ? `+$${payout} TIP!`
                : this.rushActive
                  ? `+$${payout} RUSH!`
                  : `+$${payout}`;
    this.maybeSpawnRooftopVisitor(c.variant, Boolean(c.isVip), c.vipRegular, payout);
    this.floatingTexts.push({
      x: c.x + 8,
      y: c.y - 16,
      vy: -14,
      text: label,
      color:
        c.vipRegular === 'sleepy_dev'
          ? '#89E7FF'
          : c.vipRegular === 'food_critic' || c.isVip
            ? '#FFE873'
            : c.isRude
              ? '#8FF2A6'
              : this.rushActive
                ? '#FFD166'
                : '#FFE169',
      life: c.isVip || c.vipRegular ? 1.5 : 1.2,
      maxLife: c.isVip || c.vipRegular ? 1.5 : 1.2,
      floor: 1,
    });
    this.spawnBurst(
      c.x + 8,
      c.y - 10,
      'coin',
      '#FFE169',
      c.isVip || c.vipRegular ? 8 : c.isRude ? 6 : 4,
      1
    );
    if (c.isVip || c.vipRegular) {
      this.spawnBurst(c.x + 4, c.y - 14, 'sparkle', '#FFF099', 5, 1);
      this.spawnSparkleArc(c.x + 6, c.y - 12, 1);
    }
    // Floating golden '♥' or '★' pixel emote when finishing a 3★ Mastered dish
    if (getDishMasteryStars(this.dishMastery[c.dish] ?? 0, c.dish) === 3) {
      this.spawnEmote(
        c.x + 2,
        c.y - 19,
        Math.random() < 0.5 ? 'emote_gold_heart' : 'emote_gold_star',
        1
      );
    }
    this.particles.push({
      x: c.x + 2,
      y: c.y - 17,
      vx: -3,
      vy: -13,
      life: 0.95,
      maxLife: 0.95,
      kind: 'heart',
      color: '#E85D68',
      size: 3,
      floor: 1,
    });

    if (leveledUp) {
      soundEngine.playLevelUp();
    } else {
      soundEngine.playCoinChime();
    }

    c.state = 'EXITING';
    c.exitMode = 'happy';
    c.stateTimer = 0;
    c.y = this.layout.floor1WalkY - 1;

    // Leave a brief empty plate visual on the table until a waiter or TidyBot clears it
    this.emptyPlates = this.emptyPlates.filter((p) => p.seatIndex !== c.seatIndex);
    this.emptyPlates.push({ seatIndex: c.seatIndex, age: 0, maxAge: 9.0 });

    this.saveProgress();
    this.emitHud();
  }

  // -------------------------------------------------------------------------
  // 2ND FLOOR BAR & LOUNGE SIMULATION
  // -------------------------------------------------------------------------

  private getOpenBarSeats(): number[] {
    const occupied = new Set<number>();
    for (const bc of this.barCustomers) {
      if (
        bc.state !== 'DANCING' &&
        bc.state !== 'WALKING_TO_STAIRS' &&
        bc.state !== 'CLIMBING_DOWN' &&
        bc.state !== 'EXITING_F1'
      ) {
        occupied.add(bc.seatIndex);
      }
    }
    const open: number[] = [];
    const unlockedBarSeatCount = Math.min(
      this.upgrades.barSeatCount,
      this.layout.barSeatPositions.length
    );
    for (let i = 0; i < unlockedBarSeatCount; i++) {
      if (!occupied.has(i)) open.push(i);
    }
    return open;
  }

  private pickRandomBarDish(): BarDishType {
    const unlocked = getUnlockedBarDishes(this.upgrades.barMenuLevel);
    return unlocked[Math.floor(Math.random() * unlocked.length)] ?? 'craft_beer';
  }

  private getEnteringBarGuestCount(): number {
    return this.barCustomers.filter(
      (bc) =>
        bc.state === 'ENTERING_F1' ||
        bc.state === 'CLIMBING_UP' ||
        bc.state === 'WALKING_TO_SEAT'
    ).length;
  }

  private spawnBarCustomer(): void {
    const openSeats = this.getOpenBarSeats();
    // Count strictly entering 2F guests so seated, dancing, or exiting guests never block stools 4-8
    const enteringF2 = this.getEnteringBarGuestCount();
    if (openSeats.length === 0 || enteringF2 >= 3) {
      return;
    }
    const seatIndex = openSeats[Math.floor(Math.random() * openSeats.length)];
    const isRude = Math.random() < getBarRudeSpawnChance(this.level, this.rushActive);
    const happyHourVipBoost =
      this.rushActive && this.level >= HAPPY_HOUR_UNLOCK_LEVEL ? 0.1 : 0;
    const isVip =
      !isRude &&
      this.level >= VIP_UNLOCK_LEVEL &&
      Math.random() < VIP_SPAWN_CHANCE + happyHourVipBoost;
    const ropeMult = this.upgrades.barDecor.velvet_rope ? 1.14 : 1.0;
    const bouncerMult = this.isBouncerActive() ? BOUNCER_PATIENCE_BONUS : 1.0;
    const maxPatience = isRude
      ? getRudePatienceSec(
          this.level,
          this.upgrades.tableLevel,
          this.upgrades.decor,
          this.upgrades.danceFloorLevel
        ) *
        1.12 *
        ropeMult *
        bouncerMult
      : 45;

    this.barCustomers.push({
      id: this.nextBarCustomerId++,
      variant: Math.floor(Math.random() * CUSTOMER_VARIANT_COUNT),
      floor: 1,
      x: this.layout.doorLeftX + 8,
      y: this.layout.floor1WalkY + 1,
      seatIndex,
      dish: this.pickRandomBarDish(),
      state: 'ENTERING_F1',
      stateTimer: 0,
      enjoyDuration: 3.2 + Math.random() * 1.1,
      danceDuration: 5.2 + Math.random() * 2.4,
      danceTargetX:
        this.layout.danceFloorLeftX +
        8 +
        Math.random() * Math.max(8, this.layout.danceFloorWidth - 16),
      danceTipTimer: 2.3,
      walkPhase: Math.random() * 4,
      facing: 'right',
      orderPlaced: false,
      served: false,
      isRude,
      isVip,
      patience: maxPatience,
      maxPatience,
      exitMode: 'happy',
      angryPuffTimer: 0.4,
      calmedByBouncer: false,
    });

    this.doorBellShake = 0.45;

    // Arrival '♪' emote during Happy Hour or while the 3F Acoustic Guitarist is playing
    const happyHourNow = this.rushActive && this.level >= HAPPY_HOUR_UNLOCK_LEVEL;
    const guitaristPlaying = this.upgrades.rooftopUnlocked && this.upgrades.rooftopGuitarist;
    if (happyHourNow || guitaristPlaying) {
      this.spawnEmote(this.layout.roomLeftX + 10, 56, 'emote_note', 1);
    }
  }

  private spawnBarTrash(anchorX: number, rowdy = false): void {
    if (this.level < BAR_TRASH_UNLOCK_LEVEL) return;
    if (this.barTrash.length >= MAX_BAR_TRASH) return;
    const minX = this.layout.roomLeftX + 20;
    const maxX = Math.max(minX + 12, this.layout.roomRightX - 20);
    const x = Math.max(minX, Math.min(maxX, anchorX + Math.round((Math.random() - 0.5) * 18)));
    const y = this.layout.floor2WalkY - 4 + Math.round(Math.random() * 5);

    const roll = Math.random();
    let kind: BarTrashKind;
    if (rowdy) {
      kind =
        roll < 0.36
          ? 'vomit'
          : roll < 0.64
            ? 'broken_glass'
            : roll < 0.84
              ? 'bottle'
              : 'spilled_drink';
    } else {
      kind =
        roll < 0.38
          ? 'bottle'
          : roll < 0.66
            ? 'spilled_drink'
            : roll < 0.84
              ? 'broken_glass'
              : 'vomit';
    }

    this.barTrash.push({
      id: this.nextBarTrashId++,
      x,
      y,
      kind,
      age: 0,
    });
    soundEngine.playBarTrashDrop();
    this.emitHud();
  }

  private updateBarSpawner(dt: number): void {
    const openSeats = this.getOpenBarSeats();
    const enteringF2 = this.getEnteringBarGuestCount();
    if (openSeats.length === 0 || enteringF2 >= 3) {
      this.barSpawnTimer = 1.1;
      return;
    }

    this.barSpawnTimer -= dt;
    if (this.barSpawnTimer <= 0) {
      this.spawnBarCustomer();
      const soundBoost = 1 - Math.min(0.28, this.upgrades.soundSystemLevel * 0.028);
      const danceBoost = 1 - Math.min(0.22, this.upgrades.danceFloorLevel * 0.022);
      const rushFactor = this.rushActive ? 0.78 : 1.0;
      const unsatFactor = getUnsatisfactionEffects(this.unsatisfaction).arrivalMultiplier;
      this.barSpawnTimer =
        (2.8 + Math.random() * 1.6) * soundBoost * danceBoost * rushFactor * unsatFactor;
    }
  }

  private updateBarCustomers(dt: number): void {
    const walkSpeed = 34;
    const stairsBaseX = this.layout.stairsX + 7;
    const unsatDrain = getUnsatisfactionEffects(this.unsatisfaction).patienceDrainMultiplier;

    for (let i = this.barCustomers.length - 1; i >= 0; i--) {
      const bc = this.barCustomers[i];
      if (bc.hopTimer && bc.hopTimer > 0) {
        bc.hopTimer = Math.max(0, bc.hopTimer - dt);
      }

      if (bc.state === 'ENTERING_F1') {
        bc.floor = 1;
        bc.y = this.layout.floor1WalkY + 1;
        bc.walkPhase += dt;
        const dx = stairsBaseX - bc.x;
        if (Math.abs(dx) <= walkSpeed * dt + 1) {
          bc.x = stairsBaseX;
          bc.state = 'CLIMBING_UP';
          bc.stateTimer = 0;
        } else {
          bc.facing = dx >= 0 ? 'right' : 'left';
          bc.x += Math.sign(dx) * walkSpeed * dt;
        }
      } else if (bc.state === 'CLIMBING_UP') {
        bc.walkPhase += dt * 1.2;
        bc.stateTimer += dt;
        // Rise up the staircase onto Floor 2
        if (bc.stateTimer < 0.55) {
          bc.floor = 1;
          bc.y = this.layout.floor1WalkY + 1 - (bc.stateTimer / 0.55) * 49;
          bc.x = stairsBaseX + (bc.stateTimer / 0.55) * 6;
        } else if (bc.stateTimer < 1.0) {
          bc.floor = 2;
          const p = (bc.stateTimer - 0.55) / 0.45;
          bc.y = 70 - p * (70 - (this.layout.floor2WalkY + 1));
          bc.x = stairsBaseX + 6;
        } else {
          bc.floor = 2;
          bc.y = this.layout.floor2WalkY + 1;
          bc.state = 'WALKING_TO_SEAT';
          bc.stateTimer = 0;
        }
      } else if (bc.state === 'WALKING_TO_SEAT') {
        bc.floor = 2;
        bc.y = this.layout.floor2WalkY + 1;
        bc.walkPhase += dt;
        const clampedBarIdx = Math.max(
          0,
          Math.min(Math.max(0, this.layout.barSeatPositions.length - 1), bc.seatIndex)
        );
        bc.seatIndex = clampedBarIdx;
        const seatX = this.clampToRoomX(
          this.layout.barSeatPositions[clampedBarIdx] ?? this.layout.barCounterLeftX + 18,
          8
        );
        const dx = seatX - bc.x;
        if (Math.abs(dx) <= walkSpeed * dt + 1) {
          bc.x = seatX;
          bc.y = this.layout.floor2SeatY;
          bc.facing = 'right';
          bc.state = 'WAITING_FOR_DRINK';
          bc.stateTimer = 0;
          if (!bc.orderPlaced) {
            bc.orderPlaced = true;
            this.barOrderQueue.push({
              orderId: this.nextBarOrderId++,
              customerId: bc.id,
              seatIndex: bc.seatIndex,
              dish: bc.dish,
            });
          }
        } else {
          bc.facing = dx >= 0 ? 'right' : 'left';
          bc.x += Math.sign(dx) * walkSpeed * dt;
        }
      } else if (bc.state === 'WAITING_FOR_DRINK') {
        bc.stateTimer += dt;
        if (!bc.isRude && bc.stateTimer >= 6.5) {
          bc.waitDotsTimer = (bc.waitDotsTimer ?? 0) - dt;
          if (bc.waitDotsTimer <= 0) {
            bc.waitDotsTimer = 6.5;
            this.spawnEmote(bc.x + 10, bc.y - 21, 'emote_dots', 2);
          }
        }
        const orderAlreadyPlated = this.readyBarDishes.some((r) => r.customerId === bc.id);
        if (bc.isRude && !orderAlreadyPlated) {
          bc.patience -= dt * unsatDrain;
          const ratio = bc.patience / Math.max(0.1, bc.maxPatience);
          if (ratio < 0.45) {
            bc.angryPuffTimer = (bc.angryPuffTimer ?? 0.4) - dt;
            if (bc.angryPuffTimer <= 0) {
              bc.angryPuffTimer = ratio < 0.22 ? 0.36 : 0.65;
              this.particles.push({
                x: bc.x + (Math.random() - 0.5) * 6,
                y: bc.y - 16,
                vx: (Math.random() - 0.5) * 5,
                vy: -12,
                life: 0.55,
                maxLife: 0.55,
                kind: 'anger',
                color: '#FF5C4D',
                size: 3,
                floor: 2,
              });
            }
          }
          if (bc.patience <= 0) {
            this.triggerBarWalkout(bc);
          }
        }
      } else if (bc.state === 'ENJOYING') {
        bc.stateTimer += dt;
        if (bc.stateTimer >= bc.enjoyDuration) {
          this.completeBarOrder(bc);
        }
      } else if (bc.state === 'DANCING') {
        bc.floor = 2;
        bc.walkPhase += dt * 1.6;
        bc.stateTimer += dt;
        bc.danceTipTimer -= dt;

        // Groove smoothly back and forth across the dance floor
        const dx = bc.danceTargetX - bc.x;
        if (Math.abs(dx) > 2) {
          bc.facing = dx >= 0 ? 'right' : 'left';
          bc.x += Math.sign(dx) * 18 * dt;
        } else if (Math.random() < dt * 1.2) {
          bc.danceTargetX =
            this.layout.danceFloorLeftX +
            7 +
            Math.random() * Math.max(8, this.layout.danceFloorWidth - 14);
        }

        // Drop bonus dance floor tips while grooving!
        if (bc.danceTipTimer <= 0) {
          bc.danceTipTimer = 2.4;
          const danceTier = getDanceFloorTier(this.upgrades.danceFloorLevel);
          if (danceTier.danceTipBase > 0) {
            const soundBonus = 1 + getSoundSystemTier(this.upgrades.soundSystemLevel).tipBonusPct / 100;
            const tip = this.addCoinsWithCarry(danceTier.danceTipBase * soundBonus);
            this.todayLedger.revenue.f2BarCoins += tip;
            this.unsatisfaction = Math.max(0, this.unsatisfaction - 2);
            this.lastEmittedUnsat = Math.round(this.unsatisfaction);
            this.spawnBurst(bc.x, bc.y - 12, 'note', '#FF9AE0', 3, 2);
            this.floatingTexts.push({
              x: bc.x,
              y: bc.y - 20,
              vy: -12,
              text: `+$${tip} GROOVE!`,
              color: '#FF9AE0',
              life: 1.05,
              maxLife: 1.05,
              floor: 2,
            });
            this.saveProgress();
            this.emitHud();
          }
        }

        if (bc.stateTimer >= bc.danceDuration) {
          if (
            this.level >= BAR_TRASH_UNLOCK_LEVEL &&
            Math.random() < getBarTrashChance(this.level, this.upgrades.barDecor.dartboard) * 0.55
          ) {
            this.spawnBarTrash(bc.x, bc.isRude);
          }
          bc.state = 'WALKING_TO_STAIRS';
          bc.stateTimer = 0;
        }
      } else if (bc.state === 'WALKING_TO_STAIRS') {
        bc.floor = 2;
        bc.y = this.layout.floor2WalkY - 1;
        bc.stateTimer += dt;
        bc.walkPhase += dt;
        const speed = bc.exitMode === 'angry' ? walkSpeed * 1.4 : walkSpeed * 1.25;
        const stairsTargetX = stairsBaseX + 6;
        const dx = stairsTargetX - bc.x;
        const maxTraversalSec = Math.max(8, this.layout.roomWidth / speed + 4.0);
        if (Math.abs(dx) <= speed * dt + 2) {
          bc.x = stairsTargetX;
          bc.state = 'CLIMBING_DOWN';
          bc.stateTimer = 0;
          bc.stuckTimer = 0;
        } else {
          const prevX = bc.x;
          bc.facing = dx >= 0 ? 'right' : 'left';
          bc.x += Math.sign(dx) * speed * dt;
          if (Math.abs(bc.x - prevX) < 0.05) {
            bc.stuckTimer = (bc.stuckTimer ?? 0) + dt;
          } else {
            bc.stuckTimer = 0;
          }
          if ((bc.stuckTimer ?? 0) > 4.0 || bc.stateTimer > maxTraversalSec) {
            this.barCustomers.splice(i, 1);
          }
        }
      } else if (bc.state === 'CLIMBING_DOWN') {
        bc.walkPhase += dt * 1.2;
        bc.stateTimer += dt;
        if (bc.stateTimer < 0.45) {
          bc.floor = 2;
          bc.y = this.layout.floor2WalkY - 1 + (bc.stateTimer / 0.45) * 6;
        } else if (bc.stateTimer < 0.95) {
          bc.floor = 1;
          const p = (bc.stateTimer - 0.45) / 0.5;
          bc.y = 28 + p * (this.layout.floor1WalkY - 1 - 28);
          bc.x = stairsBaseX + 6 - p * 6;
        } else {
          bc.floor = 1;
          bc.y = this.layout.floor1WalkY - 1;
          bc.state = 'EXITING_F1';
          bc.stateTimer = 0;
          bc.stuckTimer = 0;
        }
      } else if (bc.state === 'EXITING_F1') {
        bc.floor = 1;
        bc.y = this.layout.floor1WalkY - 1;
        bc.stateTimer += dt;
        bc.walkPhase += dt;
        const prevX = bc.x;
        const speed = bc.exitMode === 'angry' ? walkSpeed * 1.4 : walkSpeed * 1.25;
        const maxTraversalSec = Math.max(8, this.layout.roomWidth / speed + 4.0);
        // Exit smoothly via the left door right beside the stairs so 2F guests don't bottleneck 1F walkways
        bc.facing = 'left';
        bc.x -= speed * dt;
        if (Math.abs(bc.x - prevX) < 0.05) {
          bc.stuckTimer = (bc.stuckTimer ?? 0) + dt;
        } else {
          bc.stuckTimer = 0;
        }
        if (
          bc.x <= this.layout.doorLeftX + 10 ||
          (bc.stuckTimer ?? 0) > 4.0 ||
          bc.stateTimer > maxTraversalSec
        ) {
          this.doorBellShake = Math.max(this.doorBellShake, 0.5);
          this.barCustomers.splice(i, 1);
        }
      }
    }
  }

  private triggerBarWalkout(bc: BarCustomer): void {
    this.barOrderQueue = this.barOrderQueue.filter((o) => o.customerId !== bc.id);
    this.readyBarDishes = this.readyBarDishes.filter((d) => d.customerId !== bc.id);
    const rawPenalty = getWalkoutCoinPenalty(this.level, this.upgrades.soundSystemLevel);
    const maxDeductible = Math.max(0, this.coins - WALKOUT_COIN_FLOOR);
    const penalty = Math.min(maxDeductible, rawPenalty);
    this.coinSpendBucket = 'walkoutPenalties';
    this.coins -= penalty;
    this.coinSpendBucket = 'upgradesSpent';
    this.walkouts += 1;

    const aquariumMult = this.upgrades.decor.aquarium ? 0.8 : 1.0;
    this.unsatisfaction = Math.min(100, this.unsatisfaction + Math.round(18 * aquariumMult));
    this.lastEmittedUnsat = Math.round(this.unsatisfaction);

    if (this.level >= BAR_TRASH_UNLOCK_LEVEL) {
      this.spawnBarTrash(bc.x, true);
    }

    bc.exitMode = 'angry';
    bc.state = 'WALKING_TO_STAIRS';
    bc.stateTimer = 0;

    soundEngine.playAngryLeave();
    this.spawnBurst(bc.x, bc.y - 12, 'anger', '#FF594A', 6, 2);
    this.floatingTexts.push({
      x: bc.x,
      y: bc.y - 20,
      vy: -12,
      text: penalty > 0 ? `ROWDY! -$${penalty}` : 'ROWDY!',
      color: '#FF7061',
      life: 1.5,
      maxLife: 1.5,
      floor: 2,
    });
    this.saveProgress();
    this.emitHud();
  }

  private completeBarOrder(bc: BarCustomer): void {
    const breakRushActive = this.breakRushRemainingSec > 0;
    const breakRushDeep = breakRushActive && this.breakRushTier === 'deep';
    const rawBase = getBarDishValueRaw(
      bc.dish,
      this.upgrades,
      this.condition.bar,
      this.unsatisfaction,
      this.level,
      this.barTrash.length,
      this.dishMastery[bc.dish] ?? 0,
      this.prestigeLevel,
      breakRushActive,
      this.freshHarvestRemainingSec > 0,
      breakRushDeep,
      this.getCleanliness()
    );
    const rudeMult = bc.isRude ? RUDE_TIP_MULTIPLIER : 1;
    const isHappyHour = this.rushActive && this.level >= HAPPY_HOUR_UNLOCK_LEVEL;
    const rushMult = this.rushActive
      ? isHappyHour
        ? HAPPY_HOUR_TIP_MULTIPLIER
        : RUSH_TIP_MULTIPLIER
      : 1;
    const vipMult = bc.isVip ? VIP_TIP_MULTIPLIER : 1;
    const goldenMult = this.goldenReviewRemainingSec > 0 ? GOLDEN_REVIEW_MULTIPLIER : 1;
    const payout = this.addCoinsWithCarry(rawBase * rudeMult * rushMult * vipMult * goldenMult);
    this.todayLedger.revenue.f2BarCoins += payout;
    if (vipMult > 1 || goldenMult > 1) {
      const bonusPart = Math.round(payout * (1 - 1 / (vipMult * goldenMult)));
      this.todayLedger.revenue.vipAndJackpotTips += Math.max(0, bonusPart);
    }

    this.barOrdersServed += 1;
    this.lifetimeCustomersServed += 1;
    this.recordRecipeServed(bc.dish, bc.x, bc.y, 2);
    const xpGain =
      BAR_DISHES[bc.dish].baseXp +
      (bc.isRude ? 5 : 0) +
      (bc.isVip ? VIP_XP_BONUS : 0);
    const leveledUp = this.grantXpAndCheckLevel(xpGain);

    const soundTier = getSoundSystemTier(this.upgrades.soundSystemLevel);
    const calmBonus = 1 + soundTier.moodRecoveryPct / 100;
    this.unsatisfaction = Math.max(0, this.unsatisfaction - 6 * calmBonus);
    this.lastEmittedUnsat = Math.round(this.unsatisfaction);

    if (
      this.level >= BAR_TRASH_UNLOCK_LEVEL &&
      Math.random() <
        getBarTrashChance(this.level, this.upgrades.barDecor.dartboard) *
          (bc.isRude ? 1.45 : 1.0)
    ) {
      this.spawnBarTrash(bc.x, bc.isRude);
    }

    const barLabel = bc.isVip
      ? `VIP +$${payout}!`
      : isHappyHour
        ? `+$${payout} HAPPY HR!`
        : `+$${payout}`;
    this.floatingTexts.push({
      x: bc.x,
      y: bc.y - 18,
      vy: -13,
      text: barLabel,
      color: bc.isVip ? '#FFE873' : isHappyHour ? '#FF9AE0' : '#FFE169',
      life: bc.isVip ? 1.4 : 1.2,
      maxLife: bc.isVip ? 1.4 : 1.2,
      floor: 2,
    });
    this.spawnBurst(bc.x, bc.y - 10, 'coin', '#FFE169', bc.isVip ? 8 : 5, 2);
    if (bc.isVip) {
      this.spawnBurst(bc.x, bc.y - 14, 'sparkle', '#FFF099', 5, 2);
      this.spawnSparkleArc(bc.x, bc.y - 12, 2);
    }
    if (getDishMasteryStars(this.dishMastery[bc.dish] ?? 0, bc.dish) === 3) {
      this.spawnEmote(
        bc.x,
        bc.y - 18,
        Math.random() < 0.5 ? 'emote_gold_heart' : 'emote_gold_star',
        2
      );
    }

    if (leveledUp) {
      soundEngine.playLevelUp();
    } else {
      soundEngine.playCocktailServe();
    }

    // If Dance Floor is built (and under the 4-dancer cap), guests love hopping over to dance!
    const activeDancers = this.barCustomers.filter((c) => c.state === 'DANCING').length;
    if (this.upgrades.danceFloorLevel > 0 && activeDancers < 4 && Math.random() < 0.72) {
      bc.state = 'DANCING';
      bc.stateTimer = 0;
      bc.y = this.layout.floor2WalkY - 2;
      bc.danceTargetX =
        this.layout.danceFloorLeftX +
        8 +
        Math.random() * Math.max(8, this.layout.danceFloorWidth - 16);
    } else {
      bc.state = 'WALKING_TO_STAIRS';
      bc.stateTimer = 0;
      bc.stuckTimer = 0;
    }

    this.maybeSpawnRooftopVisitor(bc.variant, Boolean(bc.isVip), undefined, payout);
    this.saveProgress();
    this.emitHud();
  }

  private updateBouncer(dt: number): void {
    const b = this.bouncer;
    if (!b) return;
    b.animTimer += dt;
    if (b.hopTimer && b.hopTimer > 0) {
      b.hopTimer = Math.max(0, b.hopTimer - dt);
    }
    if (b.boostTimer && b.boostTimer > 0) {
      b.boostTimer = Math.max(0, b.boostTimer - dt);
    }
    const moveSpeed = BOUNCER_MOVE_SPEED * ((b.boostTimer ?? 0) > 0 ? 1.45 : 1);
    const stairsBaseX = this.layout.stairsX + 7;

    if (b.state === 'ENTERING_F1') {
      b.floor = 1;
      b.y = this.layout.floor1WalkY;
      const dx = stairsBaseX - b.x;
      if (Math.abs(dx) <= BOUNCER_MOVE_SPEED * dt + 1) {
        b.x = stairsBaseX;
        b.state = 'CLIMBING_UP';
        b.climbTimer = 0;
      } else {
        b.facing = dx >= 0 ? 'right' : 'left';
        b.x += Math.sign(dx) * BOUNCER_MOVE_SPEED * dt;
      }
      return;
    }

    if (b.state === 'CLIMBING_UP') {
      b.climbTimer += dt;
      if (b.climbTimer < 0.5) {
        b.floor = 1;
        const p = b.climbTimer / 0.5;
        b.y = this.layout.floor1WalkY - p * (this.layout.floor1WalkY - 28);
        b.x = stairsBaseX + p * 6;
      } else if (b.climbTimer < 0.9) {
        b.floor = 2;
        const p = (b.climbTimer - 0.5) / 0.4;
        b.y = 70 - p * (70 - this.layout.floor2WalkY);
        b.x = stairsBaseX + 6;
      } else {
        b.floor = 2;
        b.y = this.layout.floor2WalkY;
        b.x = stairsBaseX + 8;
        b.climbTimer = 0;
        b.state = 'PATROL';
      }
      return;
    }

    if (b.state === 'CLIMBING_DOWN') {
      b.climbTimer += dt;
      if (b.climbTimer < 0.4) {
        b.floor = 2;
        const p = b.climbTimer / 0.4;
        b.y = this.layout.floor2WalkY + p * (70 - this.layout.floor2WalkY);
        b.x = stairsBaseX + 6;
      } else if (b.climbTimer < 0.9) {
        b.floor = 1;
        const p = (b.climbTimer - 0.4) / 0.5;
        b.y = 28 + p * (this.layout.floor1WalkY - 28);
        b.x = stairsBaseX + 6 - p * 6;
      } else {
        b.floor = 1;
        b.y = this.layout.floor1WalkY;
        b.x = stairsBaseX;
        b.climbTimer = 0;
        b.state = 'EXITING_F1';
      }
      return;
    }

    if (b.state === 'EXITING_F1') {
      b.floor = 1;
      b.y = this.layout.floor1WalkY;
      b.facing = 'right';
      b.x += BOUNCER_MOVE_SPEED * 1.1 * dt;
      if (b.x > this.layout.roomRightX + 20) {
        this.bouncer = null;
        this.lastEmittedBouncerSec = 0;
        this.emitHud();
      }
      return;
    }

    if (b.state === 'WALKING_TO_EXIT') {
      b.floor = 2;
      b.y = this.layout.floor2WalkY;
      const dx = stairsBaseX + 6 - b.x;
      if (Math.abs(dx) <= BOUNCER_MOVE_SPEED * dt + 2) {
        b.x = stairsBaseX + 6;
        b.state = 'CLIMBING_DOWN';
        b.climbTimer = 0;
      } else {
        b.facing = dx >= 0 ? 'right' : 'left';
        b.x += Math.sign(dx) * BOUNCER_MOVE_SPEED * dt;
      }
      return;
    }

    if (!b.isPermanent) {
      b.shiftRemainingSec = Math.max(0, b.shiftRemainingSec - dt);
      const ceilSec = Math.ceil(b.shiftRemainingSec);
      if (b.shiftRemainingSec <= 0) {
        b.targetCustomerId = null;
        b.interveneElapsed = 0;
        b.state = 'WALKING_TO_EXIT';
        this.lastEmittedBouncerSec = 0;
        this.floatingTexts.push({
          x: b.x,
          y: b.y - 18,
          vy: -10,
          text: 'SHIFT DONE!',
          color: '#7CE8FF',
          life: 1.3,
          maxLife: 1.3,
          floor: 2,
        });
        this.emitHud();
        return;
      }
      if (ceilSec !== this.lastEmittedBouncerSec) {
        this.lastEmittedBouncerSec = ceilSec;
        this.emitHud();
      }
    }

    if (b.state === 'PATROL') {
      b.floor = 2;
      b.y = this.layout.floor2WalkY;
      // Spot any rowdy guest getting impatient on Floor 2
      const rowdyCandidate = this.barCustomers
        .filter(
          (c) =>
            c.floor === 2 &&
            c.isRude &&
            c.state === 'WAITING_FOR_DRINK' &&
            (!c.calmedByBouncer || c.patience <= 3.0) &&
            (c.patience < c.maxPatience * 0.72 || c.patience <= 4.2)
        )
        .sort((a, bCust) => a.patience - bCust.patience)[0];

      if (rowdyCandidate) {
        b.targetCustomerId = rowdyCandidate.id;
        b.state = 'MOVING_TO_ROWDY';
        return;
      }

      // Guard post near stairs & bar entrance (clamped strictly inside room bounds)
      const guardX = this.clampToRoomX(
        Math.min(
          this.layout.barCounterLeftX - 8,
          Math.max(this.layout.stairsX + 26, this.layout.roomLeftX + 42)
        ),
        12
      );
      const dx = guardX - b.x;
      if (Math.abs(dx) > 3) {
        b.facing = dx >= 0 ? 'right' : 'left';
        b.x += Math.sign(dx) * moveSpeed * 0.5 * dt;
      } else {
        b.facing = 'right';
      }
      return;
    }

    if (b.state === 'MOVING_TO_ROWDY') {
      b.y = this.layout.floor2WalkY;
      const target = this.barCustomers.find(
        (c) => c.id === b.targetCustomerId && c.state === 'WAITING_FOR_DRINK' && c.floor === 2
      );
      if (!target) {
        b.targetCustomerId = null;
        b.state = 'PATROL';
        return;
      }
      const stopX = this.clampToRoomX(target.x + (b.x <= target.x ? -9 : 9), 12);
      const dx = stopX - b.x;
      if (Math.abs(dx) <= moveSpeed * dt + 1) {
        b.x = stopX;
        b.y = this.layout.floor2WalkY - 2;
        b.facing = target.x >= b.x ? 'right' : 'left';
        b.state = 'INTERVENING';
        b.interveneElapsed = 0;
      } else {
        b.facing = dx >= 0 ? 'right' : 'left';
        b.x += Math.sign(dx) * moveSpeed * 1.15 * dt;
      }
      return;
    }

    if (b.state === 'INTERVENING') {
      const target = this.barCustomers.find(
        (c) => c.id === b.targetCustomerId && c.state === 'WAITING_FOR_DRINK' && c.floor === 2
      );
      if (!target) {
        b.targetCustomerId = null;
        b.interveneElapsed = 0;
        b.state = 'PATROL';
        return;
      }
      // Pause patience drain while the bouncer is stepping in
      target.patience = Math.max(0.6, target.patience + dt * 0.9);
      b.interveneElapsed += dt;
      if (b.interveneElapsed >= b.interveneDuration) {
        if (target.calmedByBouncer) {
          // Second strike: cleanly bounce troublemaker out with ZERO penalty!
          this.barOrderQueue = this.barOrderQueue.filter((o) => o.customerId !== target.id);
          this.readyBarDishes = this.readyBarDishes.filter((d) => d.customerId !== target.id);
          target.exitMode = 'angry';
          target.state = 'WALKING_TO_STAIRS';
          target.stateTimer = 0;
          target.stuckTimer = 0;
          this.spawnBurst(target.x, target.y - 12, 'sparkle', '#7CE8FF', 6, 2);
          this.floatingTexts.push({
            x: target.x,
            y: target.y - 20,
            vy: -12,
            text: 'BOUNCED!',
            color: '#7CE8FF',
            life: 1.35,
            maxLife: 1.35,
            floor: 2,
          });
        } else {
          // First warning: calm them down so we still earn the +25% rude tip!
          target.patience = target.maxPatience;
          target.calmedByBouncer = true;
          this.spawnBurst(target.x, target.y - 14, 'sparkle', '#8FF2A6', 6, 2);
          this.floatingTexts.push({
            x: target.x,
            y: target.y - 20,
            vy: -12,
            text: 'CHILL OUT!',
            color: '#8FF2A6',
            life: 1.3,
            maxLife: 1.3,
            floor: 2,
          });
        }
        soundEngine.playBouncerTap();
        b.targetCustomerId = null;
        b.interveneElapsed = 0;
        b.state = 'PATROL';
      }
    }
  }

  private shiftPriorityBarOrder(): BarOrder | undefined {
    if (this.barOrderQueue.length <= 1) return this.barOrderQueue.shift();
    let bestIdx = -1;
    let lowestPatience = Infinity;
    for (let i = 0; i < this.barOrderQueue.length; i++) {
      const order = this.barOrderQueue[i];
      const guest = this.barCustomers.find(
        (c) => c.id === order.customerId && c.state === 'WAITING_FOR_DRINK'
      );
      if (guest && guest.isRude && guest.maxPatience > 0) {
        const ratio = guest.patience / guest.maxPatience;
        if (ratio < 0.65 && guest.patience < lowestPatience) {
          lowestPatience = guest.patience;
          bestIdx = i;
        }
      }
    }
    if (bestIdx >= 0) {
      return this.barOrderQueue.splice(bestIdx, 1)[0];
    }
    return this.barOrderQueue.shift();
  }

  private updateBartenders(dt: number): void {
    const repairmanOnDuty = this.isRepairmanOnDuty();
    const wearMult = getWearMultiplier(
      this.level,
      this.upgrades.decor.fireplace,
      repairmanOnDuty
    );
    for (const bt of this.bartenders) {
      bt.animTimer += dt;
      if (bt.hopTimer && bt.hopTimer > 0) {
        bt.hopTimer = Math.max(0, bt.hopTimer - dt);
      }
      if (bt.boostTimer && bt.boostTimer > 0) {
        bt.boostTimer = Math.max(0, bt.boostTimer - dt);
      }
      if (bt.wipeTimer && bt.wipeTimer > 0) {
        bt.wipeTimer = Math.max(0, bt.wipeTimer - dt);
      }
      bt.x = this.layout.bartenderPositions[bt.stationIndex] ?? bt.x;

      if (bt.state === 'IDLE') {
        if (this.barOrderQueue.length > 0) {
          const next = this.shiftPriorityBarOrder();
          if (!next) continue;
          const exists = this.barCustomers.some(
            (c) => c.id === next.customerId && c.state === 'WAITING_FOR_DRINK'
          );
          if (exists) {
            bt.currentOrder = next;
            bt.mixElapsed = 0;
            bt.mixDuration = getBarMixTimeSec(
              this.upgrades.barSpeedLevel,
              this.condition.bar,
              repairmanOnDuty,
              this.upgrades.prepLevel
            );
            bt.state = 'MIXING';
          }
        } else {
          // Rare cozy idle emote ('♪' or forehead wipe) between rounds
          if (bt.idleEmoteTimer === undefined) {
            bt.idleEmoteTimer = 10 + Math.random() * 12;
          } else {
            bt.idleEmoteTimer -= dt;
            if (bt.idleEmoteTimer <= 0) {
              bt.idleEmoteTimer = 14 + Math.random() * 14;
              if (Math.random() < 0.55) {
                this.spawnEmote(bt.x + 5, 16, 'emote_note', 2);
              } else {
                bt.wipeTimer = 0.75;
                this.spawnEmote(bt.x + 5, 18, 'emote_wipe', 2);
              }
            }
          }
        }
        continue;
      }

      if (bt.state === 'MIXING' && bt.currentOrder) {
        bt.mixElapsed += dt * ((bt.boostTimer ?? 0) > 0 ? 1.45 : 1);
        if (Math.random() < dt * 3.5) {
          this.particles.push({
            x: bt.x + 5,
            y: 26,
            vx: (Math.random() - 0.5) * 6,
            vy: -9,
            life: 0.55,
            maxLife: 0.55,
            kind: 'sparkle',
            color: '#9CF5C4',
            size: 2,
            floor: 2,
          });
        }
        if (bt.mixElapsed >= bt.mixDuration) {
          const finished = bt.currentOrder;
          const target = this.barCustomers.find(
            (c) => c.id === finished.customerId && c.state === 'WAITING_FOR_DRINK'
          );
          if (target) {
            this.readyBarDishes.push({
              orderId: finished.orderId,
              customerId: target.id,
              seatIndex: target.seatIndex,
              dish: finished.dish,
              bartenderId: bt.id,
              bartenderStationIndex: bt.stationIndex,
              remainingSec: 0.85,
            });
            soundEngine.playCookDone();
          }
          this.condition.bar = Math.max(0, this.condition.bar - 1.4 * wearMult);
          bt.currentOrder = null;
          bt.mixElapsed = 0;
          bt.state = 'IDLE';
          this.emitHud();
        }
      }
    }

    // Serve plated drinks & fingerfoods resting beside bartenders to their seated guests
    for (let i = this.readyBarDishes.length - 1; i >= 0; i--) {
      const plated = this.readyBarDishes[i];
      plated.remainingSec -= dt;
      if (plated.remainingSec <= 0) {
        this.readyBarDishes.splice(i, 1);
        const target = this.barCustomers.find(
          (c) => c.id === plated.customerId && c.state === 'WAITING_FOR_DRINK'
        );
        if (target) {
          target.served = true;
          target.state = 'ENJOYING';
          target.stateTimer = 0;
          this.spawnBurst(target.x, target.y - 10, 'sparkle', '#FFE07D', 4, 2);
          if (getDishMasteryStars(this.dishMastery[target.dish] ?? 0, target.dish) === 3) {
            this.spawnSparkleArc(target.x, target.y - 10, 2);
          }
          soundEngine.playCocktailServe();
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // FLOOR 1 CHEFS, WAITERS, ROBOT, CLEANER, REPAIRMAN, TRAPS, PESTS, EXT
  // -------------------------------------------------------------------------

  private shiftPriorityKitchenOrder(): KitchenOrder | undefined {
    if (this.orderQueue.length <= 1) return this.orderQueue.shift();
    let bestIdx = -1;
    let lowestPatience = Infinity;
    for (let i = 0; i < this.orderQueue.length; i++) {
      const order = this.orderQueue[i];
      const guest = this.customers.find(
        (c) => c.id === order.customerId && c.state === 'WAITING_FOR_ORDER'
      );
      if (guest && guest.isRude && guest.maxPatience > 0) {
        const ratio = guest.patience / guest.maxPatience;
        if (ratio < 0.65 && guest.patience < lowestPatience) {
          lowestPatience = guest.patience;
          bestIdx = i;
        }
      }
    }
    if (bestIdx >= 0) {
      return this.orderQueue.splice(bestIdx, 1)[0];
    }
    return this.orderQueue.shift();
  }

  private updateChefs(dt: number): void {
    const maxPassCapacity = Math.max(4, this.upgrades.chefCount + 3);
    this.steamTimer -= dt;
    const emitSteamNow = this.steamTimer <= 0;
    if (emitSteamNow) {
      this.steamTimer = 0.24;
    }

    for (const chef of this.chefs) {
      chef.animTimer += dt;
      if (chef.hopTimer && chef.hopTimer > 0) {
        chef.hopTimer = Math.max(0, chef.hopTimer - dt);
      }
      if (chef.boostTimer && chef.boostTimer > 0) {
        chef.boostTimer = Math.max(0, chef.boostTimer - dt);
      }
      if (chef.wipeTimer && chef.wipeTimer > 0) {
        chef.wipeTimer = Math.max(0, chef.wipeTimer - dt);
      }
      const sx = this.layout.stovePositions[chef.stationIndex] ?? chef.x;
      chef.x = sx;

      if (chef.state === 'IDLE') {
        if (this.orderQueue.length > 0 && this.readyDishes.length < maxPassCapacity) {
          const nextOrder = this.shiftPriorityKitchenOrder();
          if (!nextOrder) continue;
          const customerExists = this.customers.some(
            (c) => c.id === nextOrder.customerId && c.state === 'WAITING_FOR_ORDER'
          );
          if (customerExists) {
            chef.currentOrder = nextOrder;
            chef.cookElapsed = 0;
            chef.cookDuration = getCookTimeSec(
              this.upgrades.chefSpeedLevel,
              this.upgrades.stoveLevel,
              this.condition.stoves,
              this.upgrades.prepLevel,
              this.upgrades.decor.espresso,
              this.isRepairmanOnDuty()
            );
            chef.state = 'COOKING';
          }
        } else {
          // Rare cozy idle emote ('♪' or forehead wipe) between orders
          if (chef.idleEmoteTimer === undefined) {
            chef.idleEmoteTimer = 9 + Math.random() * 11;
          } else {
            chef.idleEmoteTimer -= dt;
            if (chef.idleEmoteTimer <= 0) {
              chef.idleEmoteTimer = 13 + Math.random() * 13;
              if (Math.random() < 0.5) {
                this.spawnEmote(sx + 5, 16, 'emote_note', 1);
              } else {
                chef.wipeTimer = 0.75;
                this.spawnEmote(sx + 5, 18, 'emote_wipe', 1);
              }
            }
          }
        }
        continue;
      }

      if (chef.state === 'COOKING' && chef.currentOrder) {
        chef.cookElapsed += dt * ((chef.boostTimer ?? 0) > 0 ? 1.45 : 1);

        if (emitSteamNow) {
          this.particles.push({
            x: sx - 5 + (Math.random() - 0.5) * 6,
            y: 30,
            vx: (Math.random() - 0.5) * 4,
            vy: -9 - Math.random() * 4,
            life: 0.75,
            maxLife: 0.75,
            kind: 'steam',
            color: '#FFF9ED',
            size: 2,
            floor: 1,
          });
        }

        if (chef.cookElapsed >= chef.cookDuration) {
          const finished = chef.currentOrder;
          let targetCustomer = this.customers.find(
            (c) => c.id === finished.customerId && c.state === 'WAITING_FOR_ORDER'
          );

          if (!targetCustomer) {
            const candidates = this.customers
              .filter(
                (c) =>
                  c.state === 'WAITING_FOR_ORDER' &&
                  c.dish === finished.dish &&
                  !this.readyDishes.some((r) => r.customerId === c.id)
              )
              .sort((a, b) => Number(b.isRude) - Number(a.isRude) || a.patience - b.patience);
            targetCustomer = candidates[0];
          }

          if (targetCustomer) {
            this.readyDishes.push({
              orderId: finished.orderId,
              customerId: targetCustomer.id,
              seatIndex: targetCustomer.seatIndex,
              dish: finished.dish,
              slotIndex: this.readyDishes.length,
              claimedByWaiterId: null,
              chefId: chef.id,
              chefStationIndex: chef.stationIndex,
            });
            this.serviceBellPulse = 0.35;
            soundEngine.playCookDone();
          } else {
            this.spawnBurst(sx, 29, 'steam', '#D9CFC1', 3, 1);
          }

          this.condition.stoves = Math.max(
            0,
            this.condition.stoves -
              1.5 *
                getWearMultiplier(
                  this.level,
                  this.upgrades.decor.fireplace,
                  this.isRepairmanOnDuty()
                )
          );
          chef.currentOrder = null;
          chef.cookElapsed = 0;
          chef.state = 'IDLE';
          this.emitHud();
        }
      }
    }
  }

  private getReadyDishPickupX(orderId: number | null): number {
    if (orderId === null || this.readyDishes.length === 0) return this.layout.pickupX;
    const positions = computeReadyDishPositions(this.layout, this.readyDishes);
    const pos = positions.get(orderId);
    return pos !== undefined ? pos + 5 : this.layout.pickupX;
  }

  private claimNextDishForWaiter(waiter: Waiter): boolean {
    const unclaimed = this.readyDishes.find((d) => d.claimedByWaiterId === null);
    if (!unclaimed) return false;
    unclaimed.claimedByWaiterId = waiter.id;
    waiter.targetOrderId = unclaimed.orderId;
    waiter.targetX = this.getReadyDishPickupX(unclaimed.orderId);
    waiter.state = 'TO_COUNTER';
    return true;
  }

  private updateWaiters(dt: number): void {
    const baseSpeed = getWaiterSpeed(this.upgrades.chefSpeedLevel);
    const maxTrayCapacity = getWaiterTrayTier(this.upgrades.waiterTrayLevel ?? 0).capacity;

    for (const waiter of this.waiters) {
      if (!waiter.carryingDishes) {
        waiter.carryingDishes = waiter.carryingDish ? [waiter.carryingDish] : [];
      }
      if (waiter.hopTimer && waiter.hopTimer > 0) {
        waiter.hopTimer = Math.max(0, waiter.hopTimer - dt);
      }
      if (waiter.boostTimer && waiter.boostTimer > 0) {
        waiter.boostTimer = Math.max(0, waiter.boostTimer - dt);
      }
      const speed = baseSpeed * ((waiter.boostTimer ?? 0) > 0 ? 1.45 : 1);
      const homeX = Math.max(
        this.layout.counterLeftX + 12,
        Math.min(this.layout.counterRightX - 12, this.layout.pickupX + waiter.homeOffset)
      );

      if (waiter.pauseTimer > 0) {
        waiter.pauseTimer = Math.max(0, waiter.pauseTimer - dt);
        continue;
      }

      if (waiter.state === 'IDLE') {
        if (!this.claimNextDishForWaiter(waiter)) {
          // Rare idle staff emote ('♪' or forehead wipe) between deliveries
          if (waiter.idleEmoteTimer === undefined) {
            waiter.idleEmoteTimer = 11 + Math.random() * 12;
          } else {
            waiter.idleEmoteTimer -= dt;
            if (waiter.idleEmoteTimer <= 0) {
              waiter.idleEmoteTimer = 15 + Math.random() * 14;
              this.spawnEmote(
                waiter.x,
                waiter.y - 21,
                Math.random() < 0.6 ? 'emote_note' : 'emote_wipe',
                1
              );
            }
          }
        }
        continue;
      }

      if (waiter.state === 'TO_COUNTER') {
        const pickupTargetX = this.getReadyDishPickupX(waiter.targetOrderId);
        waiter.targetX = pickupTargetX;
        if (this.moveWaiterToward(waiter, pickupTargetX, speed, dt)) {
          const picked: ReadyDish[] = [];
          let dishIndex = this.readyDishes.findIndex(
            (d) => d.orderId === waiter.targetOrderId
          );
          if (dishIndex === -1) {
            dishIndex = this.readyDishes.findIndex((d) => d.claimedByWaiterId === null);
          }

          if (dishIndex !== -1) {
            const [first] = this.readyDishes.splice(dishIndex, 1);
            picked.push(first);
            // Express Tray: stack additional unclaimed ready dishes up to maxTrayCapacity
            while (picked.length < maxTrayCapacity) {
              const extraIdx = this.readyDishes.findIndex(
                (d) => d.claimedByWaiterId === null || d.claimedByWaiterId === waiter.id
              );
              if (extraIdx === -1) break;
              const [extra] = this.readyDishes.splice(extraIdx, 1);
              picked.push(extra);
            }
            // Sort tray stops from nearest seat to farthest so multi-plate runs flow smoothly
            if (picked.length > 1) {
              picked.sort((a, b) => {
                const ax = this.layout.seatPositions[a.seatIndex] ?? this.layout.pickupX;
                const bx = this.layout.seatPositions[b.seatIndex] ?? this.layout.pickupX;
                return Math.abs(ax - waiter.x) - Math.abs(bx - waiter.x);
              });
            }
            waiter.carryingDishes = picked;
            waiter.carryingDish = picked[0] ?? null;
            waiter.targetOrderId = null;
            const seatX = this.layout.seatPositions[picked[0].seatIndex] ?? this.layout.pickupX;
            waiter.targetX = seatX;
            waiter.state = 'DELIVERING';
            waiter.pauseTimer = 0.09;
          } else {
            waiter.targetOrderId = null;
            waiter.targetX = homeX;
            waiter.state = 'RETURNING';
          }
        }
        continue;
      }

      if (waiter.state === 'DELIVERING') {
        const tray = waiter.carryingDishes;
        const carried = tray[0] ?? waiter.carryingDish;
        if (!carried) {
          waiter.carryingDish = null;
          waiter.carryingDishes = [];
          waiter.targetX = homeX;
          waiter.state = 'RETURNING';
          continue;
        }

        let targetCustomer = this.customers.find(
          (c) => c.id === carried.customerId && c.state === 'WAITING_FOR_ORDER'
        );

        if (!targetCustomer) {
          const fallback = this.customers
            .filter((c) => c.state === 'WAITING_FOR_ORDER' && c.dish === carried.dish)
            .sort((a, b) => Number(b.isRude) - Number(a.isRude) || a.patience - b.patience)[0];
          if (fallback) {
            carried.customerId = fallback.id;
            carried.seatIndex = fallback.seatIndex;
            targetCustomer = fallback;
          } else {
            this.spawnBurst(waiter.x, waiter.y - 10, 'steam', '#D9CFC1', 3, 1);
            tray.shift();
            waiter.carryingDish = tray[0] ?? null;
            waiter.pauseTimer = 0.07;
            if (tray.length > 0) {
              waiter.targetX =
                this.layout.seatPositions[tray[0].seatIndex] ?? this.layout.pickupX;
            } else if (!this.claimNextDishForWaiter(waiter)) {
              waiter.targetX = homeX;
              waiter.state = 'RETURNING';
            }
            continue;
          }
        }

        const seatX = this.layout.seatPositions[targetCustomer.seatIndex] ?? this.layout.pickupX;
        if (this.moveWaiterToward(waiter, seatX, speed, dt)) {
          targetCustomer.served = true;
          targetCustomer.state = 'EATING';
          targetCustomer.stateTimer = 0;
          this.emptyPlates = this.emptyPlates.filter(
            (p) => p.seatIndex !== targetCustomer.seatIndex
          );
          if (
            getDishMasteryStars(
              this.dishMastery[targetCustomer.dish] ?? 0,
              targetCustomer.dish
            ) === 3
          ) {
            this.spawnSparkleArc(seatX + 8, this.layout.floor1TableY - 4, 1);
          }
          this.spawnBurst(
            seatX + 8,
            targetCustomer.isRude ? this.layout.floor1TableY - 2 : this.layout.floor1TableY,
            'sparkle',
            targetCustomer.isRude ? '#8FF2A6' : '#FFF2B2',
            targetCustomer.isRude ? 4 : 3,
            1
          );
          soundEngine.playServeTick();
          tray.shift();
          waiter.carryingDish = tray[0] ?? null;
          waiter.pauseTimer = tray.length > 0 ? 0.08 : 0.12;
          if (tray.length > 0) {
            waiter.targetX =
              this.layout.seatPositions[tray[0].seatIndex] ?? this.layout.pickupX;
          } else if (!this.claimNextDishForWaiter(waiter)) {
            waiter.targetX = homeX;
            waiter.state = 'RETURNING';
          }
        }
        continue;
      }

      if (waiter.state === 'RETURNING') {
        if (this.claimNextDishForWaiter(waiter)) {
          continue;
        }
        if (this.moveWaiterToward(waiter, homeX, speed * 0.9, dt)) {
          waiter.state = 'IDLE';
        }
      }
    }
  }

  private triggerAutoHarvest(): void {
    this.herbSparkleReady = false;
    this.herbCooldownSec = HERB_HARVEST_COOLDOWN_SEC;
    this.freshHarvestRemainingSec = FRESH_HARVEST_DURATION_SEC;
    this.lastEmittedHarvestSec = FRESH_HARVEST_DURATION_SEC;
    const sx = this.clampToRoomX(this.layout.roomLeftX + 34, 14);
    this.spawnBurst(sx, 26, 'bubble', '#9CF0FF', 7, 3);
    this.spawnBurst(sx + 6, 24, 'sparkle', '#8FF2A6', 7, 3);
    this.floatingTexts.push({
      x: Math.max(this.layout.roomLeftX + 48, sx + 4),
      y: 19,
      vy: -6,
      text: `AUTO-HARVEST! +${FRESH_HARVEST_BONUS_PCT}% (${FRESH_HARVEST_DURATION_SEC}s)`,
      color: '#8FF2A6',
      life: 2.0,
      maxLife: 2.0,
      floor: 3,
    });
    this.saveProgress();
    this.emitHud();
  }

  private updateTakeoutCourier(dt: number): void {
    const level = Math.max(
      0,
      Math.min(MAX_TAKEOUT_WINDOW_LEVEL, this.upgrades.takeoutWindowLevel ?? 0)
    );
    if (level <= 0) {
      this.takeoutCourier = null;
      return;
    }
    const tier = getTakeoutWindowTier(level);

    if (!this.takeoutCourier) {
      this.takeoutSpawnTimer -= dt * (this.rushActive ? 1.35 : 1);
      if (this.takeoutSpawnTimer <= 0) {
        const cookSec = getCookTimeSec(
          this.upgrades.chefSpeedLevel,
          this.upgrades.stoveLevel,
          this.condition.stoves,
          this.upgrades.prepLevel,
          this.upgrades.decor.espresso,
          this.isRepairmanOnDuty()
        );
        const startX = this.clampToRoomX(this.layout.doorRightX - 2, 10);
        this.takeoutCourier = {
          id: this.nextCourierId++,
          x: startX,
          y: this.layout.floor1WalkY + 1,
          dish: this.pickRandomDish(),
          state: 'ENTERING',
          stateTimer: 0,
          waitElapsed: 0,
          waitDuration: Math.max(1.2, cookSec * 0.75),
          walkPhase: 0,
          facing: 'left',
          carryingBox: false,
          stuckTimer: 0,
          hopTimer: 0,
        };
        this.rightDoorBellShake = 0.5;
        soundEngine.playDoorBell();
        this.takeoutSpawnTimer = tier.spawnIntervalSec * (0.85 + Math.random() * 0.3);
      }
      return;
    }

    const c = this.takeoutCourier;
    if (c.hopTimer && c.hopTimer > 0) {
      c.hopTimer = Math.max(0, c.hopTimer - dt);
    }
    c.stateTimer += dt;
    const windowStopX = this.clampToRoomX(
      Math.max(this.layout.counterRightX - 4, this.layout.doorRightX - 18),
      12
    );

    if (c.state === 'ENTERING') {
      c.y = this.layout.floor1WalkY + 1;
      c.walkPhase += dt;
      c.facing = 'left';
      const speed = 36;
      const prevX = c.x;
      const dx = windowStopX - c.x;
      if (Math.abs(dx) <= speed * dt + 1) {
        c.x = windowStopX;
        c.state = 'WAITING_AT_WINDOW';
        c.stateTimer = 0;
        c.stuckTimer = 0;
      } else {
        c.x += Math.sign(dx) * speed * dt;
        if (Math.abs(c.x - prevX) < 0.05) {
          c.stuckTimer += dt;
        } else {
          c.stuckTimer = 0;
        }
        if (c.stuckTimer > 4.0) {
          c.x = windowStopX;
          c.state = 'WAITING_AT_WINDOW';
          c.stateTimer = 0;
          c.stuckTimer = 0;
        }
      }
    } else if (c.state === 'WAITING_AT_WINDOW') {
      c.x = windowStopX;
      c.y = this.layout.floor1WalkY;
      c.facing = 'left';
      c.waitElapsed += dt;
      if (c.waitElapsed >= c.waitDuration) {
        const breakRushActive = this.breakRushRemainingSec > 0;
        const breakRushDeep = breakRushActive && this.breakRushTier === 'deep';
        const rawBase = getDishValueRaw(
          c.dish,
          this.upgrades,
          this.getFloor1Cleanliness(),
          this.condition.tables,
          this.pests.length,
          this.unsatisfaction,
          this.level,
          this.dishMastery[c.dish] ?? 0,
          this.prestigeLevel,
          breakRushActive,
          this.freshHarvestRemainingSec > 0,
          breakRushDeep
        );
        const feeMult = 1 + tier.feeBonusPct / 100;
        const rushMult = this.rushActive ? RUSH_TIP_MULTIPLIER : 1;
        const goldenMult = this.goldenReviewRemainingSec > 0 ? GOLDEN_REVIEW_MULTIPLIER : 1;
        const payout = this.addCoinsWithCarry(rawBase * feeMult * rushMult * goldenMult);
        this.todayLedger.revenue.f1TakeoutCoins += payout;
        if (goldenMult > 1) {
          this.todayLedger.revenue.vipAndJackpotTips += Math.max(
            0,
            Math.round(payout * (1 - 1 / goldenMult))
          );
        }

        this.dishesServed += 1;
        this.takeoutOrdersServed += 1;
        this.lifetimeCustomersServed += 1;
        this.recordRecipeServed(c.dish, c.x, c.y - 4, 1);
        const leveledUp = this.grantXpAndCheckLevel(
          getDishXp(c.dish, this.upgrades.decor.bookshelf)
        );
        if (leveledUp) {
          soundEngine.playLevelUp();
        } else {
          soundEngine.playCoinChime();
        }
        this.spawnBurst(c.x, c.y - 12, 'coin', '#FFE169', 5, 1);
        this.floatingTexts.push({
          x: Math.min(this.layout.roomRightX - 28, c.x),
          y: c.y - 20,
          vy: -13,
          text: `TAKEOUT +$${payout}!`,
          color: '#7CE8FF',
          life: 1.35,
          maxLife: 1.35,
          floor: 1,
        });

        c.carryingBox = true;
        c.state = 'EXITING';
        c.stateTimer = 0;
        c.stuckTimer = 0;
        c.facing = 'right';
        this.saveProgress();
        this.emitHud();
      }
    } else if (c.state === 'EXITING') {
      c.y = this.layout.floor1WalkY - 1;
      c.walkPhase += dt;
      c.facing = 'right';
      const speed = 40;
      const prevX = c.x;
      c.x += speed * dt;
      if (Math.abs(c.x - prevX) < 0.05) {
        c.stuckTimer += dt;
      } else {
        c.stuckTimer = 0;
      }
      const maxTraversalSec = Math.max(6, this.layout.roomWidth / speed + 4.0);
      if (
        c.x >= this.layout.doorRightX + 2 ||
        c.stuckTimer > 4.0 ||
        c.stateTimer > maxTraversalSec
      ) {
        this.rightDoorBellShake = 0.5;
        this.takeoutCourier = null;
      }
    }
  }

  private updateDinerCat(dt: number): void {
    if (!this.upgrades.hasDinerCat) {
      this.dinerCat = null;
      return;
    }
    if (!this.dinerCat) {
      this.syncDinerCat();
    }
    const cat = this.dinerCat;
    if (!cat) return;

    if (cat.hopTimer > 0) {
      cat.hopTimer = Math.max(0, cat.hopTimer - dt);
    }
    if (cat.petCooldownSec > 0) {
      const prevReady = cat.petCooldownSec <= 0;
      cat.petCooldownSec = Math.max(0, cat.petCooldownSec - dt);
      if (!prevReady && cat.petCooldownSec <= 0) {
        this.emitHud();
      }
    }

    cat.stateTimer += dt;
    const minX = this.layout.roomLeftX + 10;
    const maxX = Math.min(
      this.layout.roomRightX - 12,
      cat.floor === 3
        ? Math.max(minX + 18, this.layout.rooftopGuitaristX - 18)
        : Math.max(minX + 18, cat.cushionX + 26)
    );

    if (cat.state === 'SLEEPING') {
      cat.x = cat.cushionX;
      if (cat.stateTimer >= cat.nextActionSec) {
        cat.state = 'STROLLING';
        cat.stateTimer = 0;
        cat.nextActionSec = 4.5 + Math.random() * 3.5;
        cat.targetX = Math.round(
          Math.max(minX, Math.min(maxX, cat.cushionX + 8 + Math.random() * 18))
        );
      }
    } else {
      cat.walkPhase += dt;
      const walkTarget = cat.stateTimer >= cat.nextActionSec ? cat.cushionX : cat.targetX;
      const dx = walkTarget - cat.x;
      const speed = 10;
      if (Math.abs(dx) <= speed * dt + 0.5) {
        cat.x = walkTarget;
        if (cat.stateTimer >= cat.nextActionSec) {
          cat.state = 'SLEEPING';
          cat.stateTimer = 0;
          cat.nextActionSec = 10 + Math.random() * 8;
          cat.facing = 'right';
        } else {
          cat.targetX = Math.round(
            Math.max(minX, Math.min(maxX, cat.cushionX + Math.random() * 22))
          );
        }
      } else {
        cat.facing = dx >= 0 ? 'right' : 'left';
        cat.x += Math.sign(dx) * speed * dt;
      }
    }
  }

  private petDinerCat(): void {
    const cat = this.dinerCat;
    if (!cat) return;
    cat.hopTimer = 0.34;
    soundEngine.playServeTick();
    this.spawnEmote(cat.x, cat.y - 12, 'emote_gold_heart', cat.floor);
    this.spawnBurst(cat.x, cat.y - 6, 'heart', '#FF8CA0', 4, cat.floor);

    if (cat.petCooldownSec <= 0) {
      cat.petCooldownSec = DINER_CAT_PET_COOLDOWN_SEC;
      const hadUnsat = this.unsatisfaction > 0;
      this.unsatisfaction = Math.max(0, this.unsatisfaction - DINER_CAT_MOOD_BOOST);
      this.lastEmittedUnsat = Math.round(this.unsatisfaction);
      this.floatingTexts.push({
        x: Math.max(this.layout.roomLeftX + 28, Math.min(this.layout.roomRightX - 28, cat.x)),
        y: Math.max(12, cat.y - 14),
        vy: -8,
        text: hadUnsat ? `PURR! MOOD +${DINER_CAT_MOOD_BOOST} ♥` : 'PURR! HAPPY MOOD ♥',
        color: '#FFD6A5',
        life: 1.4,
        maxLife: 1.4,
        floor: cat.floor,
      });
      this.saveProgress();
      this.emitHud();
    } else {
      this.floatingTexts.push({
        x: Math.max(this.layout.roomLeftX + 24, Math.min(this.layout.roomRightX - 24, cat.x)),
        y: Math.max(12, cat.y - 14),
        vy: -8,
        text: 'PURR! ♥',
        color: '#FFD6A5',
        life: 1.0,
        maxLife: 1.0,
        floor: cat.floor,
      });
    }
  }

  private spawnMessSpot(seatIndex: number): void {
    if (this.messSpots.length >= MAX_MESS_SPOTS) return;
    const seatX = this.layout.seatPositions[seatIndex] ?? Math.round(this.layout.width / 2);
    const kinds: MessSpot['kind'][] = ['spill', 'crumbs', 'cup'];
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    const x = Math.max(
      this.layout.doorLeftX + 18,
      Math.min(this.layout.doorRightX - 18, seatX + Math.round((Math.random() - 0.5) * 20))
    );
    const y = this.layout.floor1TableY + 12 + Math.round(Math.random() * 5);
    this.messSpots.push({
      id: this.nextMessId++,
      x,
      y,
      kind,
      seatIndex,
      age: 0,
    });
  }

  private updateRobot(dt: number): void {
    for (const mess of this.messSpots) {
      mess.age += dt;
    }
    for (const trash of this.barTrash) {
      trash.age += dt;
    }

    if (!this.upgrades.robotHired || this.robots.length === 0) return;

    const stairsBaseX = this.layout.stairsX + 7;
    const tier = getRobotTier(this.upgrades.robotLevel);
    const wearSpeedFactor =
      this.condition.robot <= 0 ? 0.55 : this.condition.robot < 40 ? 0.78 : 1.0;

    // Coordinate targets across all TidyBots & Temp Cleaner so two bots never target the same mess
    const claimedMessIds = new Set<number>();
    const claimedBarTrashIds = new Set<number>();
    if (this.cleaner?.targetMessId != null) claimedMessIds.add(this.cleaner.targetMessId);
    if (this.cleaner?.targetBarTrashId != null) claimedBarTrashIds.add(this.cleaner.targetBarTrashId);
    for (const r of this.robots) {
      if (r.targetMessId != null) claimedMessIds.add(r.targetMessId);
      if (r.targetBarTrashId != null) claimedBarTrashIds.add(r.targetBarTrashId);
    }

    const dualFloorSplit = this.robots.length >= 2 && this.upgrades.secondFloorUnlocked;

    for (const robot of this.robots) {
      robot.animTimer += dt;
      if (robot.hopTimer && robot.hopTimer > 0) {
        robot.hopTimer = Math.max(0, robot.hopTimer - dt);
      }
      if (robot.boostTimer && robot.boostTimer > 0) {
        robot.boostTimer = Math.max(0, robot.boostTimer - dt);
      }

      const speed = tier.moveSpeed * wearSpeedFactor * ((robot.boostTimer ?? 0) > 0 ? 1.45 : 1);

      if (robot.state === 'CLIMBING_UP') {
        robot.climbTimer += dt;
        if (robot.climbTimer < 0.5) {
          robot.floor = 1;
          const p = robot.climbTimer / 0.5;
          robot.y = this.layout.floor1WalkY - p * (this.layout.floor1WalkY - 28);
          robot.x = stairsBaseX + p * 6;
        } else if (robot.climbTimer < 0.9) {
          robot.floor = 2;
          const p = (robot.climbTimer - 0.5) / 0.4;
          robot.y = 70 - p * (70 - this.layout.floor2WalkY);
          robot.x = stairsBaseX + 6;
        } else {
          robot.floor = 2;
          robot.y = this.layout.floor2WalkY;
          robot.x = stairsBaseX + 6;
          robot.climbTimer = 0;
          robot.state = robot.targetBarTrashId !== null ? 'MOVING_TO_MESS' : 'IDLE';
        }
        continue;
      }

      if (robot.state === 'CLIMBING_DOWN') {
        robot.climbTimer += dt;
        if (robot.climbTimer < 0.4) {
          robot.floor = 2;
          const p = robot.climbTimer / 0.4;
          robot.y = this.layout.floor2WalkY + p * (70 - this.layout.floor2WalkY);
          robot.x = stairsBaseX + 6;
        } else if (robot.climbTimer < 0.9) {
          robot.floor = 1;
          const p = (robot.climbTimer - 0.4) / 0.5;
          robot.y = 28 + p * (this.layout.floor1WalkY - 28);
          robot.x = stairsBaseX + 6 - p * 6;
        } else {
          robot.floor = 1;
          robot.y = this.layout.floor1WalkY;
          robot.x = stairsBaseX;
          robot.climbTimer = 0;
          robot.state = robot.targetMessId !== null ? 'MOVING_TO_MESS' : 'IDLE';
        }
        continue;
      }

      if (robot.state === 'IDLE') {
        const assignMess = (target: MessSpot) => {
          robot.targetMessId = target.id;
          robot.targetBarTrashId = null;
          robot.targetX = target.x;
          robot.targetY = target.y;
          robot.state = 'MOVING_TO_MESS';
          claimedMessIds.add(target.id);
        };

        const assignBarTrash = (target: BarTrashSpot) => {
          robot.targetBarTrashId = target.id;
          robot.targetMessId = null;
          robot.targetX = target.x;
          robot.targetY = target.y;
          robot.state = 'MOVING_TO_MESS';
          claimedBarTrashIds.add(target.id);
        };

        const pickBarTrash = () =>
          this.barTrash
            .filter((t) => !claimedBarTrashIds.has(t.id))
            .sort((a, b) => {
              const vomitDiff = (b.kind === 'vomit' ? 1 : 0) - (a.kind === 'vomit' ? 1 : 0);
              if (vomitDiff !== 0) return vomitDiff;
              if (robot.floor === 2) {
                return Math.abs(a.x - robot.x) - Math.abs(b.x - robot.x) || b.age - a.age;
              }
              return b.age - a.age;
            })[0];

        const pickMess = () =>
          this.messSpots
            .filter((m) => !claimedMessIds.has(m.id))
            .sort(
              (a, b) => Math.abs(a.x - robot.x) - Math.abs(b.x - robot.x) || b.age - a.age
            )[0];

        if (dualFloorSplit && robot.variant === 1) {
          // TidyBot #2 specializes in 2F Bar & Lounge first, then helps with unclaimed 1F spills
          const barTarget = pickBarTrash();
          if (barTarget) {
            assignBarTrash(barTarget);
            continue;
          }
          const messTarget = pickMess();
          if (messTarget) {
            assignMess(messTarget);
            continue;
          }
          // When both floors are clean, TidyBot #2 patrols back up to its 2F home station
          if (robot.floor === 1) {
            const dx = stairsBaseX - robot.x;
            const dy = this.layout.floor1WalkY - robot.y;
            const dist = Math.hypot(dx, dy);
            if (dist <= speed * dt + 1) {
              robot.x = stairsBaseX;
              robot.y = this.layout.floor1WalkY;
              robot.state = 'CLIMBING_UP';
              robot.climbTimer = 0;
            } else {
              robot.facing = dx >= 0 ? 'right' : 'left';
              robot.x += (dx / dist) * speed * dt;
              robot.y += (dy / dist) * speed * dt;
            }
          } else {
            // Settle neatly in the 2F walkway aisle
            robot.y += (this.layout.floor2WalkY - robot.y) * Math.min(1, dt * 6);
          }
          continue;
        }

        // Check current floor first if already on Floor 2
        if (robot.floor === 2) {
          const barTarget = pickBarTrash();
          if (barTarget) {
            assignBarTrash(barTarget);
            continue;
          }
        }

        // Smart 2F priority when solo or when urgent unclaimed 2F trash needs backup
        const unclaimedBarTrash = this.barTrash.filter((t) => !claimedBarTrashIds.has(t.id));
        const urgentBarTrash =
          this.upgrades.secondFloorUnlocked &&
          unclaimedBarTrash.length > 0 &&
          (!dualFloorSplit
            ? unclaimedBarTrash.some((t) => t.kind === 'vomit' || t.age >= 12) ||
              unclaimedBarTrash.length >= 2
            : unclaimedBarTrash.some((t) => t.kind === 'vomit') &&
              this.messSpots.every((m) => claimedMessIds.has(m.id)));
        if (urgentBarTrash) {
          const target = pickBarTrash();
          if (target) {
            assignBarTrash(target);
            continue;
          }
        }

        const messTarget = pickMess();
        if (messTarget) {
          assignMess(messTarget);
          continue;
        }

        if (this.upgrades.secondFloorUnlocked) {
          const barTarget = pickBarTrash();
          if (barTarget) {
            assignBarTrash(barTarget);
            continue;
          }
        }

        // Return TidyBot #1 to Floor 1 if idle on Floor 2, or settle neatly in the 1F front walkway
        if (robot.floor === 2) {
          const dx = stairsBaseX + 6 - robot.x;
          if (Math.abs(dx) <= speed * dt + 1) {
            robot.x = stairsBaseX + 6;
            robot.state = 'CLIMBING_DOWN';
            robot.climbTimer = 0;
          } else {
            robot.facing = dx >= 0 ? 'right' : 'left';
            robot.x += Math.sign(dx) * speed * dt;
          }
        } else {
          robot.y += (this.layout.floor1WalkY - robot.y) * Math.min(1, dt * 6);
        }
        continue;
      }

      if (robot.state === 'MOVING_TO_MESS') {
        const targetFloor: 1 | 2 = robot.targetBarTrashId !== null ? 2 : 1;
        const target =
          targetFloor === 2
            ? this.barTrash.find((t) => t.id === robot.targetBarTrashId)
            : this.messSpots.find((m) => m.id === robot.targetMessId);
        if (!target) {
          robot.targetMessId = null;
          robot.targetBarTrashId = null;
          robot.state = 'IDLE';
          continue;
        }

        if (robot.floor === 1 && targetFloor === 2) {
          const dx = stairsBaseX - robot.x;
          const dy = this.layout.floor1WalkY - robot.y;
          const dist = Math.hypot(dx, dy);
          if (dist <= speed * dt + 1) {
            robot.x = stairsBaseX;
            robot.y = this.layout.floor1WalkY;
            robot.state = 'CLIMBING_UP';
            robot.climbTimer = 0;
          } else {
            robot.facing = dx >= 0 ? 'right' : 'left';
            robot.x += (dx / dist) * speed * dt;
            robot.y += (dy / dist) * speed * dt;
          }
          continue;
        }

        if (robot.floor === 2 && targetFloor === 1) {
          const dx = stairsBaseX + 6 - robot.x;
          if (Math.abs(dx) <= speed * dt + 1) {
            robot.x = stairsBaseX + 6;
            robot.y = this.layout.floor2WalkY;
            robot.state = 'CLIMBING_DOWN';
            robot.climbTimer = 0;
          } else {
            robot.facing = dx >= 0 ? 'right' : 'left';
            robot.x += Math.sign(dx) * speed * dt;
          }
          continue;
        }

        robot.targetX = target.x;
        robot.targetY = target.y;
        const dx = target.x - robot.x;
        const dy = target.y - robot.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= speed * dt + 1) {
          robot.x = target.x;
          robot.y = target.y;
          robot.state = 'CLEANING';
          robot.cleanElapsed = 0;
          robot.cleanDuration = getRobotCleanTimeSec(
            this.upgrades.robotLevel,
            this.condition.robot
          );
        } else {
          robot.facing = dx >= 0 ? 'right' : 'left';
          robot.x += (dx / dist) * speed * dt;
          robot.y += (dy / dist) * speed * dt;
        }
        continue;
      }

      if (robot.state === 'CLEANING') {
        const isBarTrash = robot.targetBarTrashId !== null;
        const targetIdx = isBarTrash
          ? this.barTrash.findIndex((t) => t.id === robot.targetBarTrashId)
          : this.messSpots.findIndex((m) => m.id === robot.targetMessId);
        if (targetIdx === -1) {
          robot.targetMessId = null;
          robot.targetBarTrashId = null;
          robot.cleanElapsed = 0;
          robot.state = 'IDLE';
          continue;
        }
        robot.cleanElapsed += dt;
        if (Math.random() < dt * 5.2) {
          this.particles.push({
            x: robot.x + (Math.random() - 0.5) * 8,
            y: robot.y - 3,
            vx: (Math.random() - 0.5) * 8,
            vy: -8 - Math.random() * 6,
            life: 0.55,
            maxLife: 0.55,
            kind: 'bubble',
            color: robot.variant === 1 ? '#FFEBA8' : '#A8F5FF',
            size: 2,
            floor: robot.floor,
          });
        }
        if (robot.cleanElapsed >= robot.cleanDuration) {
          if (isBarTrash) {
            const [removed] = this.barTrash.splice(targetIdx, 1);
            if (removed) {
              claimedBarTrashIds.delete(removed.id);
              if (this.cleaner && this.cleaner.targetBarTrashId === removed.id) {
                this.cleaner.targetBarTrashId = null;
                this.cleaner.state = 'IDLE';
                this.cleaner.cleanElapsed = 0;
              }
              for (const other of this.robots) {
                if (other !== robot && other.targetBarTrashId === removed.id) {
                  other.targetBarTrashId = null;
                  other.state = 'IDLE';
                  other.cleanElapsed = 0;
                }
              }
              this.spawnBurst(removed.x, removed.y - 2, 'sparkle', '#89E7FF', 5, 2);
            }
          } else {
            const [removed] = this.messSpots.splice(targetIdx, 1);
            if (removed) {
              claimedMessIds.delete(removed.id);
              if (this.cleaner && this.cleaner.targetMessId === removed.id) {
                this.cleaner.targetMessId = null;
                this.cleaner.state = 'IDLE';
                this.cleaner.cleanElapsed = 0;
              }
              for (const other of this.robots) {
                if (other !== robot && other.targetMessId === removed.id) {
                  other.targetMessId = null;
                  other.state = 'IDLE';
                  other.cleanElapsed = 0;
                }
              }
              this.spawnBurst(removed.x, removed.y - 2, 'sparkle', '#89E7FF', 5, 1);
            }
          }
          this.condition.robot = Math.max(
            0,
            this.condition.robot -
              2.6 *
                getWearMultiplier(
                  this.level,
                  this.upgrades.decor.fireplace,
                  this.isRepairmanOnDuty()
                )
          );
          robot.targetMessId = null;
          robot.targetBarTrashId = null;
          robot.cleanElapsed = 0;
          robot.state = 'IDLE';
          soundEngine.playCleanDone();
          this.saveProgress();
          this.emitHud();
        }
      }
    }
  }

  private updateCleaner(dt: number): void {
    const cleaner = this.cleaner;
    if (!cleaner) return;
    cleaner.animTimer += dt;
    const stairsBaseX = this.layout.stairsX + 7;

    if (cleaner.state === 'CLIMBING_UP') {
      cleaner.climbTimer += dt;
      if (cleaner.climbTimer < 0.5) {
        cleaner.floor = 1;
        const p = cleaner.climbTimer / 0.5;
        cleaner.y = this.layout.floor1WalkY - 1 - p * (this.layout.floor1WalkY - 1 - 28);
        cleaner.x = stairsBaseX + p * 6;
      } else if (cleaner.climbTimer < 0.9) {
        cleaner.floor = 2;
        const p = (cleaner.climbTimer - 0.5) / 0.4;
        cleaner.y = 70 - p * (70 - this.layout.floor2WalkY);
        cleaner.x = stairsBaseX + 6;
      } else {
        cleaner.floor = 2;
        cleaner.y = this.layout.floor2WalkY;
        cleaner.x = stairsBaseX + 6;
        cleaner.climbTimer = 0;
        cleaner.state = cleaner.targetBarTrashId !== null ? 'MOVING_TO_MESS' : 'IDLE';
      }
      return;
    }

    if (cleaner.state === 'CLIMBING_DOWN') {
      cleaner.climbTimer += dt;
      if (cleaner.climbTimer < 0.4) {
        cleaner.floor = 2;
        const p = cleaner.climbTimer / 0.4;
        cleaner.y = this.layout.floor2WalkY + p * (70 - this.layout.floor2WalkY);
        cleaner.x = stairsBaseX + 6;
      } else if (cleaner.climbTimer < 0.9) {
        cleaner.floor = 1;
        const p = (cleaner.climbTimer - 0.4) / 0.5;
        cleaner.y = 28 + p * (this.layout.floor1WalkY - 1 - 28);
        cleaner.x = stairsBaseX + 6 - p * 6;
      } else {
        cleaner.floor = 1;
        cleaner.y = this.layout.floor1WalkY - 1;
        cleaner.x = stairsBaseX;
        cleaner.climbTimer = 0;
        if (cleaner.shiftRemainingSec <= 0) {
          cleaner.state = 'EXITING';
        } else if (cleaner.targetMessId !== null) {
          cleaner.state = 'MOVING_TO_MESS';
        } else {
          cleaner.state = 'IDLE';
        }
      }
      return;
    }

    if (cleaner.state === 'EXITING') {
      if (cleaner.floor === 2) {
        const dx = stairsBaseX + 6 - cleaner.x;
        if (Math.abs(dx) <= CLEANER_MOVE_SPEED * 1.15 * dt + 1) {
          cleaner.x = stairsBaseX + 6;
          cleaner.state = 'CLIMBING_DOWN';
          cleaner.climbTimer = 0;
        } else {
          cleaner.facing = dx >= 0 ? 'right' : 'left';
          cleaner.x += Math.sign(dx) * CLEANER_MOVE_SPEED * 1.15 * dt;
        }
        return;
      }
      cleaner.facing = 'right';
      cleaner.x += CLEANER_MOVE_SPEED * 1.15 * dt;
      if (cleaner.x > this.layout.roomRightX + 20) {
        this.cleaner = null;
        this.lastEmittedCleanerSec = 0;
        this.emitHud();
      }
      return;
    }

    if (cleaner.state === 'ENTERING') {
      const targetX = this.layout.doorLeftX + 24;
      cleaner.facing = 'right';
      cleaner.x += CLEANER_MOVE_SPEED * 1.15 * dt;
      if (cleaner.x >= targetX) {
        cleaner.x = targetX;
        cleaner.state = 'IDLE';
      }
      return;
    }

    cleaner.shiftRemainingSec = Math.max(0, cleaner.shiftRemainingSec - dt);
    const ceilSec = Math.ceil(cleaner.shiftRemainingSec);
    if (cleaner.shiftRemainingSec <= 0) {
      cleaner.state = 'EXITING';
      cleaner.targetMessId = null;
      cleaner.targetBarTrashId = null;
      cleaner.cleanElapsed = 0;
      this.lastEmittedCleanerSec = 0;
      this.floatingTexts.push({
        x: cleaner.x,
        y: cleaner.y - 18,
        vy: -10,
        text: 'SHIFT DONE!',
        color: '#FFE07D',
        life: 1.3,
        maxLife: 1.3,
        floor: cleaner.floor,
      });
      this.emitHud();
      return;
    }
    if (ceilSec !== this.lastEmittedCleanerSec) {
      this.lastEmittedCleanerSec = ceilSec;
      this.emitHud();
    }

    if (cleaner.state === 'IDLE') {
      const pickBarTrashForCleaner = () => {
        const claimedByBots = new Set(
          this.robots
            .map((r) => r.targetBarTrashId)
            .filter((id): id is number => id !== null)
        );
        const unclaimed = this.barTrash.filter((t) => !claimedByBots.has(t.id));
        const pool = unclaimed.length > 0 ? unclaimed : this.barTrash;
        return [...pool].sort((a, b) => {
          const vomitDiff = (b.kind === 'vomit' ? 1 : 0) - (a.kind === 'vomit' ? 1 : 0);
          if (vomitDiff !== 0) return vomitDiff;
          if (cleaner.floor === 2) {
            return Math.abs(a.x - cleaner.x) - Math.abs(b.x - cleaner.x) || b.age - a.age;
          }
          return b.age - a.age;
        })[0];
      };

      // If on Floor 2 and bar trash remains, keep cleaning 2F first
      if (cleaner.floor === 2 && this.barTrash.length > 0) {
        const target = pickBarTrashForCleaner();
        if (target) {
          cleaner.targetBarTrashId = target.id;
          cleaner.targetMessId = null;
          cleaner.targetX = target.x;
          cleaner.targetY = target.y;
          cleaner.state = 'MOVING_TO_MESS';
          return;
        }
      }

      // Smart 2F priority: handle vomit or aged/multiple 2F trash before looping forever on 1F
      const urgentBarTrash =
        this.upgrades.secondFloorUnlocked &&
        this.barTrash.length > 0 &&
        (this.barTrash.some((t) => t.kind === 'vomit' || t.age >= 12) ||
          this.barTrash.length >= 2);
      if (urgentBarTrash) {
        const target = pickBarTrashForCleaner();
        if (target) {
          cleaner.targetBarTrashId = target.id;
          cleaner.targetMessId = null;
          cleaner.targetX = target.x;
          cleaner.targetY = target.y;
          cleaner.state = 'MOVING_TO_MESS';
          return;
        }
      }

      if (this.messSpots.length > 0) {
        const claimedByBots = new Set(
          this.robots
            .map((r) => r.targetMessId)
            .filter((id): id is number => id !== null)
        );
        const unclaimed = this.messSpots.filter((m) => !claimedByBots.has(m.id));
        const pool = unclaimed.length > 0 ? unclaimed : this.messSpots;
        const sorted = [...pool].sort(
          (a, b) => Math.abs(a.x - cleaner.x) - Math.abs(b.x - cleaner.x) || b.age - a.age
        );
        const target = sorted[0];
        if (target) {
          cleaner.targetMessId = target.id;
          cleaner.targetBarTrashId = null;
          cleaner.targetX = target.x;
          cleaner.targetY = target.y;
          cleaner.state = 'MOVING_TO_MESS';
          return;
        }
      }

      if (this.upgrades.secondFloorUnlocked && this.barTrash.length > 0) {
        const claimedByBots = new Set(
          this.robots
            .map((r) => r.targetBarTrashId)
            .filter((id): id is number => id !== null)
        );
        const unclaimed = this.barTrash.filter((t) => !claimedByBots.has(t.id));
        const pool = unclaimed.length > 0 ? unclaimed : this.barTrash;
        const target = [...pool].sort((a, b) => b.age - a.age)[0];
        if (target) {
          cleaner.targetBarTrashId = target.id;
          cleaner.targetMessId = null;
          cleaner.targetX = target.x;
          cleaner.targetY = target.y;
          cleaner.state = 'MOVING_TO_MESS';
          return;
        }
      }

      if (cleaner.floor === 2) {
        const dx = stairsBaseX + 6 - cleaner.x;
        if (Math.abs(dx) <= CLEANER_MOVE_SPEED * dt + 1) {
          cleaner.x = stairsBaseX + 6;
          cleaner.state = 'CLIMBING_DOWN';
          cleaner.climbTimer = 0;
        } else {
          cleaner.facing = dx >= 0 ? 'right' : 'left';
          cleaner.x += Math.sign(dx) * CLEANER_MOVE_SPEED * dt;
        }
        return;
      }

      const restX = Math.max(this.layout.doorLeftX + 24, this.layout.pickupX - 28);
      const dx = restX - cleaner.x;
      if (Math.abs(dx) > 3) {
        cleaner.facing = dx >= 0 ? 'right' : 'left';
        cleaner.x += Math.sign(dx) * CLEANER_MOVE_SPEED * 0.5 * dt;
      }
      return;
    }

    if (cleaner.state === 'MOVING_TO_MESS') {
      const targetFloor: 1 | 2 = cleaner.targetBarTrashId !== null ? 2 : 1;
      const target =
        targetFloor === 2
          ? this.barTrash.find((t) => t.id === cleaner.targetBarTrashId)
          : this.messSpots.find((m) => m.id === cleaner.targetMessId);
      if (!target) {
        cleaner.targetMessId = null;
        cleaner.targetBarTrashId = null;
        cleaner.state = 'IDLE';
        return;
      }

      if (cleaner.floor === 1 && targetFloor === 2) {
        const dx = stairsBaseX - cleaner.x;
        const dy = this.layout.floor1WalkY - 1 - cleaner.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= CLEANER_MOVE_SPEED * dt + 1) {
          cleaner.x = stairsBaseX;
          cleaner.y = this.layout.floor1WalkY - 1;
          cleaner.state = 'CLIMBING_UP';
          cleaner.climbTimer = 0;
        } else {
          cleaner.facing = dx >= 0 ? 'right' : 'left';
          cleaner.x += (dx / dist) * CLEANER_MOVE_SPEED * dt;
          cleaner.y += (dy / dist) * CLEANER_MOVE_SPEED * dt;
        }
        return;
      }

      if (cleaner.floor === 2 && targetFloor === 1) {
        const dx = stairsBaseX + 6 - cleaner.x;
        if (Math.abs(dx) <= CLEANER_MOVE_SPEED * dt + 1) {
          cleaner.x = stairsBaseX + 6;
          cleaner.y = this.layout.floor2WalkY;
          cleaner.state = 'CLIMBING_DOWN';
          cleaner.climbTimer = 0;
        } else {
          cleaner.facing = dx >= 0 ? 'right' : 'left';
          cleaner.x += Math.sign(dx) * CLEANER_MOVE_SPEED * dt;
        }
        return;
      }

      const dx = target.x - cleaner.x;
      const dy = target.y - cleaner.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= CLEANER_MOVE_SPEED * dt + 1) {
        cleaner.x = target.x;
        cleaner.y = target.y;
        cleaner.state = 'CLEANING';
        cleaner.cleanElapsed = 0;
        cleaner.cleanDuration = CLEANER_CLEAN_TIME_SEC;
      } else {
        cleaner.facing = dx >= 0 ? 'right' : 'left';
        cleaner.x += (dx / dist) * CLEANER_MOVE_SPEED * dt;
        cleaner.y += (dy / dist) * CLEANER_MOVE_SPEED * dt;
      }
      return;
    }

    if (cleaner.state === 'CLEANING') {
      const isBarTrash = cleaner.targetBarTrashId !== null;
      const targetIdx = isBarTrash
        ? this.barTrash.findIndex((t) => t.id === cleaner.targetBarTrashId)
        : this.messSpots.findIndex((m) => m.id === cleaner.targetMessId);
      if (targetIdx === -1) {
        cleaner.targetMessId = null;
        cleaner.targetBarTrashId = null;
        cleaner.cleanElapsed = 0;
        cleaner.state = 'IDLE';
        return;
      }
      cleaner.cleanElapsed += dt;
      if (Math.random() < dt * 4.5) {
        this.particles.push({
          x: cleaner.x + (Math.random() - 0.5) * 8,
          y: cleaner.y - 2,
          vx: (Math.random() - 0.5) * 6,
          vy: -7 - Math.random() * 5,
          life: 0.5,
          maxLife: 0.5,
          kind: 'bubble',
          color: '#A8F5FF',
          size: 2,
          floor: cleaner.floor,
        });
      }
      if (cleaner.cleanElapsed >= cleaner.cleanDuration) {
        if (isBarTrash) {
          const [removed] = this.barTrash.splice(targetIdx, 1);
          for (const bot of this.robots) {
            if (removed && bot.targetBarTrashId === removed.id) {
              bot.targetBarTrashId = null;
              bot.state = 'IDLE';
              bot.cleanElapsed = 0;
            }
          }
          if (removed) {
            this.spawnBurst(removed.x, removed.y - 2, 'sparkle', '#FFE07D', 5, 2);
          }
        } else {
          const [removed] = this.messSpots.splice(targetIdx, 1);
          for (const bot of this.robots) {
            if (removed && bot.targetMessId === removed.id) {
              bot.targetMessId = null;
              bot.state = 'IDLE';
              bot.cleanElapsed = 0;
            }
          }
          if (removed) {
            this.spawnBurst(removed.x, removed.y - 2, 'sparkle', '#FFE07D', 5, 1);
          }
        }
        cleaner.targetMessId = null;
        cleaner.targetBarTrashId = null;
        cleaner.cleanElapsed = 0;
        cleaner.state = 'IDLE';
        soundEngine.playCleanDone();
        this.saveProgress();
        this.emitHud();
      }
    }
  }

  private pickRepairmanTarget(): {
    system: 'stoves' | 'tables' | 'robot' | 'bar';
    floor: 1 | 2;
    x: number;
    y: number;
  } | null {
    const candidates: {
      system: 'stoves' | 'tables' | 'robot' | 'bar';
      floor: 1 | 2;
      pct: number;
      x: number;
      y: number;
    }[] = [
      {
        system: 'stoves',
        floor: 1,
        pct: this.condition.stoves,
        x: this.layout.stovePositions[0] ?? this.layout.pickupX,
        y: 53,
      },
      {
        system: 'tables',
        floor: 1,
        pct: this.condition.tables,
        x:
          this.layout.seatPositions[Math.floor(this.layout.seatPositions.length / 2)] ??
          Math.round(this.layout.width / 2),
        y: this.layout.floor1TableY + 12,
      },
    ];
    if (this.upgrades.robotHired) {
      const botTarget = this.robots.find((r) => r.floor === 1) ?? this.robots[0];
      candidates.push({
        system: 'robot',
        floor: botTarget ? botTarget.floor : 1,
        pct: this.condition.robot,
        x: botTarget ? botTarget.x : this.layout.doorLeftX + 24,
        y: botTarget && botTarget.floor === 2 ? this.layout.floor2WalkY : this.layout.floor1WalkY - 1,
      });
    }
    if (this.upgrades.secondFloorUnlocked) {
      candidates.push({
        system: 'bar',
        floor: 2,
        pct: this.condition.bar,
        x: this.layout.bartenderPositions[0] ?? this.layout.barCounterLeftX + 20,
        y: this.layout.floor2WalkY,
      });
    }
    const worn = candidates.filter((c) => c.pct < 92).sort((a, b) => a.pct - b.pct);
    return worn[0] ?? null;
  }

  private updateRepairman(dt: number): void {
    const rm = this.repairman;
    if (!rm) return;
    rm.animTimer += dt;
    const stairsBaseX = this.layout.stairsX + 7;

    if (rm.state === 'CLIMBING_UP') {
      rm.climbTimer += dt;
      if (rm.climbTimer < 0.5) {
        rm.floor = 1;
        const p = rm.climbTimer / 0.5;
        rm.y = this.layout.floor1WalkY - 1 - p * (this.layout.floor1WalkY - 1 - 26);
        rm.x = stairsBaseX + p * 6;
      } else if (rm.climbTimer < 0.9) {
        rm.floor = 2;
        const p = (rm.climbTimer - 0.5) / 0.4;
        rm.y = 70 - p * (70 - this.layout.floor2WalkY);
        rm.x = stairsBaseX + 6;
      } else {
        rm.floor = 2;
        rm.y = this.layout.floor2WalkY;
        rm.x = stairsBaseX + 6;
        rm.climbTimer = 0;
        rm.state = rm.targetSystem === 'bar' ? 'MOVING_TO_TARGET' : 'IDLE';
      }
      return;
    }

    if (rm.state === 'CLIMBING_DOWN') {
      rm.climbTimer += dt;
      if (rm.climbTimer < 0.4) {
        rm.floor = 2;
        const p = rm.climbTimer / 0.4;
        rm.y = this.layout.floor2WalkY + p * (70 - this.layout.floor2WalkY);
        rm.x = stairsBaseX + 6;
      } else if (rm.climbTimer < 0.9) {
        rm.floor = 1;
        const p = (rm.climbTimer - 0.4) / 0.5;
        rm.y = 26 + p * (this.layout.floor1WalkY - 1 - 26);
        rm.x = stairsBaseX + 6 - p * 6;
      } else {
        rm.floor = 1;
        rm.y = this.layout.floor1WalkY - 1;
        rm.x = stairsBaseX;
        rm.climbTimer = 0;
        if (rm.shiftRemainingSec <= 0) {
          rm.state = 'EXITING';
        } else if (rm.targetSystem && rm.targetSystem !== 'bar') {
          rm.state = 'MOVING_TO_TARGET';
        } else {
          rm.state = 'IDLE';
        }
      }
      return;
    }

    if (rm.state === 'EXITING') {
      if (rm.floor === 2) {
        const dx = stairsBaseX + 6 - rm.x;
        if (Math.abs(dx) <= REPAIRMAN_MOVE_SPEED * 1.15 * dt + 1) {
          rm.x = stairsBaseX + 6;
          rm.state = 'CLIMBING_DOWN';
          rm.climbTimer = 0;
        } else {
          rm.facing = dx >= 0 ? 'right' : 'left';
          rm.x += Math.sign(dx) * REPAIRMAN_MOVE_SPEED * 1.15 * dt;
        }
        return;
      }
      rm.facing = 'right';
      rm.x += REPAIRMAN_MOVE_SPEED * 1.15 * dt;
      if (rm.x > this.layout.roomRightX + 20) {
        this.repairman = null;
        this.lastEmittedRepairmanSec = 0;
        this.refreshStaffSpeeds();
        this.emitHud();
      }
      return;
    }

    if (rm.state === 'ENTERING') {
      const targetX = this.layout.doorLeftX + 26;
      rm.facing = 'right';
      rm.x += REPAIRMAN_MOVE_SPEED * 1.15 * dt;
      if (rm.x >= targetX) {
        rm.x = targetX;
        rm.state = 'IDLE';
      }
      return;
    }

    if (!rm.isPermanent) {
      rm.shiftRemainingSec = Math.max(0, rm.shiftRemainingSec - dt);
      const ceilSec = Math.ceil(rm.shiftRemainingSec);
      if (rm.shiftRemainingSec <= 0) {
        rm.state = 'EXITING';
        rm.targetSystem = null;
        rm.repairElapsed = 0;
        this.lastEmittedRepairmanSec = 0;
        this.refreshStaffSpeeds();
        this.floatingTexts.push({
          x: rm.x,
          y: rm.y - 18,
          vy: -10,
          text: 'SHIFT DONE!',
          color: '#FFD166',
          life: 1.3,
          maxLife: 1.3,
          floor: rm.floor,
        });
        this.emitHud();
        return;
      }
      if (ceilSec !== this.lastEmittedRepairmanSec) {
        this.lastEmittedRepairmanSec = ceilSec;
        this.emitHud();
      }
    }

    if (rm.state === 'IDLE') {
      const next = this.pickRepairmanTarget();
      if (!next) {
        if (rm.floor === 2) {
          const dx = stairsBaseX + 6 - rm.x;
          if (Math.abs(dx) <= REPAIRMAN_MOVE_SPEED * dt + 1) {
            rm.x = stairsBaseX + 6;
            rm.state = 'CLIMBING_DOWN';
            rm.climbTimer = 0;
          } else {
            rm.facing = dx >= 0 ? 'right' : 'left';
            rm.x += Math.sign(dx) * REPAIRMAN_MOVE_SPEED * dt;
          }
          return;
        }
        // Rest neatly in the left doorway walkway margin so idle repairman never camps behind chairs
        const restX = Math.min(this.layout.roomRightX - 24, this.layout.doorLeftX + 22);
        const restY = this.layout.floor1WalkY - 1;
        const dx = restX - rm.x;
        const dy = restY - rm.y;
        if (Math.abs(dx) > 3) {
          rm.facing = dx >= 0 ? 'right' : 'left';
          rm.x += Math.sign(dx) * REPAIRMAN_MOVE_SPEED * 0.45 * dt;
        }
        if (Math.abs(dy) > 1) {
          rm.y += Math.sign(dy) * REPAIRMAN_MOVE_SPEED * 0.45 * dt;
        }
        return;
      }
      rm.targetSystem = next.system;
      rm.targetX = next.x;
      rm.targetY = next.y;
      rm.state = 'MOVING_TO_TARGET';
      return;
    }

    if (rm.state === 'MOVING_TO_TARGET') {
      if (!rm.targetSystem) {
        rm.state = 'IDLE';
        return;
      }
      const targetFloor: 1 | 2 = rm.targetSystem === 'bar' ? 2 : 1;
      if (rm.floor === 1 && targetFloor === 2) {
        const dx = stairsBaseX - rm.x;
        const dy = this.layout.floor1WalkY - 1 - rm.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= REPAIRMAN_MOVE_SPEED * dt + 1) {
          rm.x = stairsBaseX;
          rm.y = this.layout.floor1WalkY - 1;
          rm.state = 'CLIMBING_UP';
          rm.climbTimer = 0;
        } else {
          rm.facing = dx >= 0 ? 'right' : 'left';
          rm.x += (dx / dist) * REPAIRMAN_MOVE_SPEED * dt;
          rm.y += (dy / dist) * REPAIRMAN_MOVE_SPEED * dt;
        }
        return;
      }
      if (rm.floor === 2 && targetFloor === 1) {
        const dx = stairsBaseX + 6 - rm.x;
        if (Math.abs(dx) <= REPAIRMAN_MOVE_SPEED * dt + 1) {
          rm.x = stairsBaseX + 6;
          rm.y = this.layout.floor2WalkY;
          rm.state = 'CLIMBING_DOWN';
          rm.climbTimer = 0;
        } else {
          rm.facing = dx >= 0 ? 'right' : 'left';
          rm.x += Math.sign(dx) * REPAIRMAN_MOVE_SPEED * dt;
        }
        return;
      }

      const dx = rm.targetX - rm.x;
      const dy = rm.targetY - rm.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= REPAIRMAN_MOVE_SPEED * dt + 1) {
        rm.x = rm.targetX;
        rm.y = rm.targetY;
        rm.state = 'REPAIRING';
        rm.repairElapsed = 0;
        rm.repairDuration = REPAIRMAN_REPAIR_TIME_SEC;
      } else {
        rm.facing = dx >= 0 ? 'right' : 'left';
        rm.x += (dx / dist) * REPAIRMAN_MOVE_SPEED * dt;
        rm.y += (dy / dist) * REPAIRMAN_MOVE_SPEED * dt;
      }
      return;
    }

    if (rm.state === 'REPAIRING') {
      rm.repairElapsed += dt;
      if (Math.random() < dt * 5.0) {
        this.particles.push({
          x: rm.x + (rm.facing === 'right' ? 5 : -5),
          y: rm.y - 7,
          vx: (Math.random() - 0.5) * 12,
          vy: -10 - Math.random() * 6,
          life: 0.45,
          maxLife: 0.45,
          kind: 'sparkle',
          color: '#FFD166',
          size: 2,
          floor: rm.floor,
        });
      }
      if (rm.repairElapsed >= rm.repairDuration) {
        const sys = rm.targetSystem;
        if (sys) {
          this.condition[sys] = 100;
          if (sys === 'stoves' || sys === 'bar') {
            this.refreshStaffSpeeds();
          } else if (sys === 'robot') {
            this.syncRobot();
          }
          const labels: Record<typeof sys, string> = {
            stoves: 'STOVES FIXED!',
            tables: 'TABLES FIXED!',
            robot: 'BOT FIXED!',
            bar: '2F BAR FIXED!',
          };
          this.spawnBurst(rm.x, rm.y - 8, 'sparkle', '#8FF2A6', 7, rm.floor);
          this.floatingTexts.push({
            x: rm.x,
            y: rm.y - 18,
            vy: -11,
            text: labels[sys],
            color: '#8FF2A6',
            life: 1.2,
            maxLife: 1.2,
            floor: rm.floor,
          });
          soundEngine.playRepairClank();
        }
        rm.targetSystem = null;
        rm.repairElapsed = 0;
        rm.state = 'IDLE';
        this.saveProgress();
        this.emitHud();
      }
    }
  }

  private removePestAt(index: number, byExterminator: boolean, byTrap = false): void {
    const pest = this.pests[index];
    if (!pest) return;
    this.pests.splice(index, 1);

    for (const ext of this.exterminators) {
      if (ext.targetPestId === pest.id) {
        ext.targetPestId = null;
        ext.sprayElapsed = 0;
        if (ext.state === 'CHASING' || ext.state === 'SPRAYING') {
          ext.state = 'IDLE';
        }
      }
    }

    this.spawnBurst(
      pest.x,
      pest.y - 3,
      byExterminator ? 'spray' : 'sparkle',
      byTrap ? '#FFE07D' : byExterminator ? '#98F5C2' : '#FFE07D',
      6,
      1
    );
    soundEngine.playPestZap();

    if (byTrap) {
      this.coins += TRAP_CATCH_BOUNTY;
      this.todayLedger.revenue.f1DinerCoins += TRAP_CATCH_BOUNTY;
      this.floatingTexts.push({
        x: pest.x,
        y: pest.y - 12,
        vy: -12,
        text: `TRAPPED! +$${TRAP_CATCH_BOUNTY}`,
        color: '#FFE07D',
        life: 1.05,
        maxLife: 1.05,
        floor: 1,
      });
    } else if (byExterminator) {
      this.coins += PEST_BOUNTY;
      this.todayLedger.revenue.f1DinerCoins += PEST_BOUNTY;
      this.floatingTexts.push({
        x: pest.x,
        y: pest.y - 12,
        vy: -12,
        text: `+$${PEST_BOUNTY}`,
        color: '#8FF2A6',
        life: 0.95,
        maxLife: 0.95,
        floor: 1,
      });
    } else {
      this.xp += 2;
      this.floatingTexts.push({
        x: pest.x,
        y: pest.y - 10,
        vy: -11,
        text: 'SHOO!',
        color: '#FFE07D',
        life: 0.85,
        maxLife: 0.85,
        floor: 1,
      });
    }
    this.emitHud();
  }

  private updateTraps(dt: number): void {
    const hadCd = this.bugTrapCooldown > 0 || this.ratTrapCooldown > 0;
    if (this.bugTrapCooldown > 0) {
      this.bugTrapCooldown = Math.max(0, this.bugTrapCooldown - dt);
    }
    if (this.ratTrapCooldown > 0) {
      this.ratTrapCooldown = Math.max(0, this.ratTrapCooldown - dt);
    }

    const trapKey = `${Math.ceil(this.bugTrapCooldown)}:${Math.ceil(this.ratTrapCooldown)}`;
    if ((hadCd || trapKey !== this.lastEmittedTrapKey) && trapKey !== this.lastEmittedTrapKey) {
      this.lastEmittedTrapKey = trapKey;
      this.emitHud();
    }

    for (let i = this.pestTraps.length - 1; i >= 0; i--) {
      const trap = this.pestTraps[i];
      if (trap.snapFlash > 0) {
        trap.snapFlash = Math.max(0, trap.snapFlash - dt);
      }
      if (trap.chargesLeft <= 0) {
        if (trap.snapFlash <= 0) {
          this.pestTraps.splice(i, 1);
          this.emitHud();
        }
        continue;
      }

      for (let pIdx = this.pests.length - 1; pIdx >= 0; pIdx--) {
        const pest = this.pests[pIdx];
        if (pest.kind !== trap.kind) continue;
        if (Math.hypot(pest.x - trap.x, pest.y - trap.y) <= 13) {
          trap.chargesLeft -= 1;
          trap.snapFlash = 0.45;
          this.removePestAt(pIdx, false, true);
          break;
        }
      }
    }
  }

  private spawnPest(): void {
    const stage = getPestUnlockStage(this.level);
    if (stage === 'none' || this.pests.length >= MAX_PESTS) return;
    const fromLeft = Math.random() < 0.5;
    const kind: PestKind =
      stage === 'insects' ? 'insect' : Math.random() < 0.45 ? 'rat' : 'insect';
    const anchorMess =
      this.messSpots.length > 0
        ? this.messSpots[Math.floor(Math.random() * this.messSpots.length)]
        : null;
    const x = fromLeft ? this.layout.doorLeftX + 12 : this.layout.doorRightX - 12;
    const y = anchorMess
      ? Math.max(58, Math.min(73, anchorMess.y + (Math.random() - 0.5) * 6))
      : 60 + Math.round(Math.random() * 12);

    this.pests.push({
      id: this.nextPestId++,
      kind,
      x,
      y,
      vx: fromLeft ? 16 : -16,
      vy: 0,
      facing: fromLeft ? 'right' : 'left',
      animTimer: Math.random() * 2,
      dirTimer: 0.8 + Math.random() * 1.4,
      targetedById: null,
      scared: false,
    });

    soundEngine.playPestSpawn();
    this.floatingTexts.push({
      x: Math.max(this.layout.doorLeftX + 26, Math.min(this.layout.doorRightX - 26, x)),
      y: y - 10,
      vy: -9,
      text: kind === 'rat' ? 'RAT!' : 'BUG!',
      color: '#FF9478',
      life: 1.0,
      maxLife: 1.0,
      floor: 1,
    });
    this.emitHud();
  }

  private updatePests(dt: number): void {
    const stage = getPestUnlockStage(this.level);
    const staleMessCount = this.messSpots.filter((m) => m.age > 6).length;
    // Taskbar-friendly cap: a spotless floor never floods beyond 2 pests while working
    const dynamicPestCap =
      this.messSpots.length === 0 ? 2 : this.messSpots.length <= 2 ? 4 : MAX_PESTS;

    if (stage !== 'none' && this.pests.length < dynamicPestCap) {
      const levelPressure = 1 + Math.max(0, this.level - 4) * 0.12;
      const deterrentMult = 1 - getExterminatorDeterrentPct(this.upgrades.exterminatorLevel) / 100;
      const sonicMult = this.upgrades.sonicRepellerOwned ? SONIC_REPELLER_DETERRENT_MULT : 1.0;
      const rate =
        (1 + this.messSpots.length * 0.28 + staleMessCount * 0.2) *
        levelPressure *
        deterrentMult *
        sonicMult;
      this.pestSpawnTimer -= dt * rate;
      if (this.pestSpawnTimer <= 0) {
        this.spawnPest();
        const baseInterval = Math.max(14, 24 - Math.max(0, this.level - 4) * 1.3);
        this.pestSpawnTimer =
          this.messSpots.length > 0
            ? baseInterval + Math.random() * 8
            : baseInterval * 1.85 + Math.random() * 10;
      }
    }

    // Permanent Sonic Pest Repeller periodically zaps pests automatically (faster with Exterminator levels)
    if (this.upgrades.sonicRepellerOwned && this.pests.length > 0) {
      this.sonicRepellerTimer -= dt;
      if (this.sonicRepellerTimer <= 0) {
        this.sonicRepellerTimer = getSonicRepellerZapIntervalSec(
          this.upgrades.exterminatorLevel
        );
        const zapped = this.pests.shift();
        if (zapped) {
          this.coins += PEST_BOUNTY;
          this.todayLedger.revenue.f1DinerCoins += PEST_BOUNTY;
          this.unsatisfaction = Math.max(0, this.unsatisfaction - 2);
          this.lastEmittedUnsat = Math.round(this.unsatisfaction);
          soundEngine.playPestZap();
          this.spawnBurst(zapped.x, zapped.y - 4, 'sparkle', '#7CE8FF', 7, 1);
          this.floatingTexts.push({
            x: zapped.x,
            y: zapped.y - 12,
            vy: -12,
            text: `SONIC ZAP! +$${PEST_BOUNTY}`,
            color: '#7CE8FF',
            life: 1.0,
            maxLife: 1.0,
            floor: 1,
          });
          this.saveProgress();
          this.emitHud();
        }
      }
    } else if (this.upgrades.sonicRepellerOwned) {
      this.sonicRepellerTimer = Math.min(this.sonicRepellerTimer, 2.5);
    }

    const minX = this.layout.doorLeftX + 12;
    const maxX = this.layout.doorRightX - 12;
    const minY = 56;
    const maxY = 74;

    for (const p of this.pests) {
      p.animTimer += dt;
      p.dirTimer -= dt;
      const baseSpd = p.kind === 'rat' ? 22 : 14;

      if (p.dirTimer <= 0) {
        p.dirTimer = 0.9 + Math.random() * 1.6;
        const matchingTrap = this.pestTraps.find(
          (t) => t.kind === p.kind && t.chargesLeft > 0
        );
        const targetMess =
          this.messSpots.length > 0 && Math.random() < 0.6
            ? this.messSpots[Math.floor(Math.random() * this.messSpots.length)]
            : null;
        const lure = matchingTrap && Math.random() < 0.55 ? matchingTrap : targetMess;
        if (lure) {
          const dx = lure.x - p.x;
          const dy = lure.y - p.y;
          const dist = Math.max(1, Math.hypot(dx, dy));
          p.vx = (dx / dist) * baseSpd;
          p.vy = (dy / dist) * (baseSpd * 0.45);
        } else {
          const dir = Math.random() < 0.5 ? -1 : 1;
          p.vx = dir * baseSpd * (0.7 + Math.random() * 0.5);
          p.vy = (Math.random() - 0.5) * baseSpd * 0.5;
        }
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.x < minX) {
        p.x = minX;
        p.vx = Math.abs(p.vx);
      } else if (p.x > maxX) {
        p.x = maxX;
        p.vx = -Math.abs(p.vx);
      }
      if (p.y < minY) {
        p.y = minY;
        p.vy = Math.abs(p.vy);
      } else if (p.y > maxY) {
        p.y = maxY;
        p.vy = -Math.abs(p.vy);
      }

      if (Math.abs(p.vx) > 0.5) {
        p.facing = p.vx >= 0 ? 'right' : 'left';
      }
    }
  }

  private updateExterminators(dt: number): void {
    if (this.exterminators.length === 0) return;

    const tier = getExterminatorTier(this.upgrades.exterminatorLevel);
    const speed = tier.moveSpeed;

    for (let i = this.exterminators.length - 1; i >= 0; i--) {
      const ext = this.exterminators[i];
      ext.animTimer += dt;

      if (ext.state === 'EXITING') {
        ext.facing = 'right';
        ext.x += speed * 1.15 * dt;
        if (ext.x > this.layout.roomRightX + 20) {
          this.exterminators.splice(i, 1);
          this.lastEmittedExtSec = 0;
          this.emitHud();
        }
        continue;
      }

      if (ext.state === 'ENTERING') {
        const entryX = this.layout.doorLeftX + 24;
        ext.facing = 'right';
        ext.x += speed * 1.15 * dt;
        if (ext.x >= entryX) {
          ext.x = entryX;
          ext.state = 'IDLE';
        }
        continue;
      }

      ext.shiftRemainingSec = Math.max(0, ext.shiftRemainingSec - dt);
      const ceilSec = Math.ceil(ext.shiftRemainingSec);
      if (ext.shiftRemainingSec <= 0) {
        ext.state = 'EXITING';
        ext.targetPestId = null;
        ext.sprayElapsed = 0;
        this.lastEmittedExtSec = 0;
        this.floatingTexts.push({
          x: ext.x,
          y: 44,
          vy: -10,
          text: 'SHIFT DONE!',
          color: '#8FF2A6',
          life: 1.3,
          maxLife: 1.3,
          floor: 1,
        });
        this.emitHud();
        continue;
      }
      if (ceilSec !== this.lastEmittedExtSec) {
        this.lastEmittedExtSec = ceilSec;
        this.emitHud();
      }

      if (ext.state === 'IDLE') {
        if (this.pests.length === 0) {
          // Rest in the right-side walkway margin so idle exterminators never camp behind chairs or cover bubbles
          const homeX = Math.max(
            this.layout.doorLeftX + 20,
            Math.min(this.layout.doorRightX - 20, this.layout.doorRightX - 22)
          );
          const homeY = this.layout.floor1WalkY - 1;
          const dx = homeX - ext.x;
          const dy = homeY - ext.y;
          if (Math.abs(dx) > 2) {
            ext.facing = dx >= 0 ? 'right' : 'left';
            ext.x += Math.sign(dx) * speed * 0.55 * dt;
          }
          if (Math.abs(dy) > 1) {
            ext.y += Math.sign(dy) * speed * 0.45 * dt;
          }
          continue;
        }

        // Explicitly targets BOTH rats and insects (nearest pest of either kind)
        const available = this.pests
          .filter((p) => p.targetedById === null || p.targetedById === ext.id)
          .sort((a, b) => Math.hypot(a.x - ext.x, a.y - ext.y) - Math.hypot(b.x - ext.x, b.y - ext.y));
        const target = available[0] ?? this.pests[0];
        if (target) {
          target.targetedById = ext.id;
          ext.targetPestId = target.id;
          ext.state = 'CHASING';
        }
        continue;
      }

      if (ext.state === 'CHASING') {
        const target = this.pests.find((p) => p.id === ext.targetPestId);
        if (!target) {
          ext.targetPestId = null;
          ext.state = 'IDLE';
          continue;
        }
        const dx = target.x - ext.x;
        const dy = target.y - ext.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 11) {
          ext.facing = dx >= 0 ? 'right' : 'left';
          ext.state = 'SPRAYING';
          ext.sprayElapsed = 0;
          ext.sprayDuration = getExterminatorSprayTimeSec(
            this.upgrades.exterminatorLevel,
            100
          );
        } else {
          ext.facing = dx >= 0 ? 'right' : 'left';
          ext.x += (dx / dist) * speed * dt;
          ext.y += (dy / dist) * speed * 0.6 * dt;
        }
        continue;
      }

      if (ext.state === 'SPRAYING') {
        const targetIdx = this.pests.findIndex((p) => p.id === ext.targetPestId);
        if (targetIdx === -1) {
          ext.targetPestId = null;
          ext.sprayElapsed = 0;
          ext.state = 'IDLE';
          continue;
        }
        const target = this.pests[targetIdx];
        ext.facing = target.x >= ext.x ? 'right' : 'left';
        target.vx *= 0.86;
        target.vy *= 0.86;
        ext.sprayElapsed += dt;

        if (Math.random() < dt * 6.5) {
          const dir = ext.facing === 'right' ? 1 : -1;
          this.particles.push({
            x: ext.x + dir * 7,
            y: ext.y - 7 + (Math.random() - 0.5) * 3,
            vx: dir * (10 + Math.random() * 10),
            vy: -4 + (Math.random() - 0.5) * 6,
            life: 0.45,
            maxLife: 0.45,
            kind: 'spray',
            color: '#9CF5C4',
            size: 2,
            floor: 1,
          });
        }

        if (ext.sprayElapsed >= ext.sprayDuration) {
          this.removePestAt(targetIdx, true);
          ext.targetPestId = null;
          ext.sprayElapsed = 0;
          ext.state = 'IDLE';
          this.saveProgress();
        }
      }
    }
  }

  private applyHorizontalSeparation(dt: number): void {
    // Moving / entering / leaving / strolling guests on 1F, 2F & 3F pass cleanly through one another
    // with zero repulsion so doorway/stair conga-line deadlocks can never occur.
    // Only keep stationary idle TidyBots gently separated on the same floor.
    const blend = Math.min(1, dt * 12);
    const minBotGap = 14;
    const minX = this.layout.roomLeftX + 16;
    const maxX = Math.max(minX, this.layout.roomRightX - 16);

    for (const floor of [1, 2] as const) {
      const idleBots = this.robots
        .filter((r) => r.floor === floor && r.state === 'IDLE')
        .sort((a, b) => a.x - b.x);
      for (let i = 0; i < idleBots.length - 1; i++) {
        const left = idleBots[i];
        const right = idleBots[i + 1];
        if (Math.abs(left.y - right.y) > 3) continue;
        const dist = right.x - left.x;
        if (dist >= minBotGap) continue;
        const push = Math.min(2.0, (minBotGap - dist) * 0.5 * blend);
        left.x = Math.max(minX, left.x - push);
        right.x = Math.min(maxX, right.x + push);
      }
    }
  }

  private moveWaiterToward(
    waiter: Waiter,
    targetX: number,
    speed: number,
    dt: number
  ): boolean {
    const dx = targetX - waiter.x;
    if (Math.abs(dx) <= speed * dt + 0.5) {
      waiter.x = targetX;
      return true;
    }
    waiter.facing = dx >= 0 ? 'right' : 'left';
    waiter.walkPhase += dt;
    waiter.x += Math.sign(dx) * speed * dt;
    return false;
  }

  private spawnJukeboxNote(): void {
    const colors = ['#FFDC6B', '#FF8566', '#72E8D8'];
    this.particles.push({
      x: this.layout.jukeboxX + 5 + Math.random() * 6,
      y: 33,
      vx: (Math.random() - 0.5) * 6,
      vy: -10 - Math.random() * 4,
      life: 1.35,
      maxLife: 1.35,
      kind: 'note',
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 3,
      floor: 1,
    });
  }

  private updateAmbientParticles(dt: number): void {
    if (this.upgrades.decor.jukebox) {
      this.jukeboxTimer -= dt;
      if (this.jukeboxTimer <= 0) {
        this.jukeboxTimer = 1.6 + Math.random() * 1.4;
        this.spawnJukeboxNote();
      }
    }

    if (this.upgrades.secondFloorUnlocked && this.upgrades.soundSystemLevel > 0) {
      this.soundNoteTimer -= dt;
      if (this.soundNoteTimer <= 0) {
        this.soundNoteTimer = Math.max(0.55, 1.8 - this.upgrades.soundSystemLevel * 0.11);
        const colors = ['#72E8D8', '#FF9AE0', '#FFE066'];
        this.particles.push({
          x: this.layout.soundSystemX + 4 + Math.random() * 10,
          y: 26,
          vx: (Math.random() - 0.5) * 8,
          vy: -10 - Math.random() * 4,
          life: 1.25,
          maxLife: 1.25,
          kind: 'note',
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 3,
          floor: 2,
        });
      }
    }

    if (this.upgrades.rooftopUnlocked && this.upgrades.rooftopGuitarist) {
      this.rooftopNoteTimer -= dt;
      if (this.rooftopNoteTimer <= 0) {
        this.rooftopNoteTimer = 2.0 + Math.random() * 1.4;
        const colors = ['#FFE27A', '#B4E8A5', '#FFD6A5'];
        this.particles.push({
          x: this.layout.rooftopGuitaristX + 4 + (Math.random() - 0.5) * 4,
          y: 22,
          vx: (Math.random() - 0.5) * 5,
          vy: -7 - Math.random() * 3,
          life: 1.4,
          maxLife: 1.4,
          kind: 'note',
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 3,
          floor: 3,
        });
      }
    }

    if (this.readyDishes.length > 0 && Math.random() < dt * 2.5) {
      const positions = computeReadyDishPositions(this.layout, this.readyDishes);
      const dish = this.readyDishes[Math.floor(Math.random() * this.readyDishes.length)];
      const px = (dish ? positions.get(dish.orderId) : undefined) ?? this.layout.pickupX;
      this.particles.push({
        x: Math.min(this.layout.counterRightX - 8, px + 5),
        y: 31,
        vx: (Math.random() - 0.5) * 3,
        vy: -7,
        life: 0.65,
        maxLife: 0.65,
        kind: 'steam',
        color: '#FFF9ED',
        size: 1,
        floor: 1,
      });
    }
  }

  private spawnSparkleArc(x: number, y: number, floor: 1 | 2): void {
    this.sparkleArcs.push({
      x: this.clampToRoomX(x, 12),
      y,
      life: 0.65,
      maxLife: 0.65,
      floor,
    });
  }

  private updateEmptyPlates(dt: number): void {
    if (this.emptyPlates.length === 0) return;
    for (let i = this.emptyPlates.length - 1; i >= 0; i--) {
      const plate = this.emptyPlates[i];
      plate.age += dt;
      const seatX = this.layout.seatPositions[plate.seatIndex];
      if (seatX === undefined || plate.age >= plate.maxAge) {
        this.emptyPlates.splice(i, 1);
        continue;
      }
      // Clear plate once a waiter or Floor-1 TidyBot passes near the table (after a brief visible pause)
      if (plate.age >= 1.2) {
        const clearedByWaiter = this.waiters.some(
          (w) => w.state !== 'IDLE' && Math.abs(w.x - seatX) <= 14
        );
        const clearedByBot = this.robots.some(
          (r) => r.floor === 1 && Math.abs(r.x - seatX) <= 18
        );
        if (clearedByWaiter || clearedByBot) {
          this.spawnBurst(seatX + 8, this.layout.floor1TableY - 1, 'sparkle', '#FFF2D6', 2, 1);
          this.emptyPlates.splice(i, 1);
        }
      }
    }
  }

  private spawnBurst(
    x: number,
    y: number,
    kind: Particle['kind'],
    color: string,
    count: number,
    floor: FloorLayer = 1
  ): void {
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
      const spd = 10 + Math.random() * 18;
      this.particles.push({
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 3,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 0.6 + Math.random() * 0.35,
        maxLife: 0.95,
        kind,
        color,
        size: 2,
        floor,
      });
    }
  }

  private spawnEmote(
    x: number,
    y: number,
    kind:
      | 'emote_note'
      | 'emote_dots'
      | 'emote_gold_heart'
      | 'emote_gold_star'
      | 'emote_happy'
      | 'emote_wipe',
    floor: FloorLayer = 1
  ): void {
    const clampedX = Math.max(
      this.layout.roomLeftX + 6,
      Math.min(this.layout.roomRightX - 6, x)
    );
    this.particles.push({
      x: clampedX,
      y,
      vx: 0,
      vy: -8,
      life: 1.15,
      maxLife: 1.15,
      kind,
      color: '#FFE27A',
      size: 8,
      floor,
    });
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 'coin') {
        p.vy += 32 * dt;
      } else if (p.kind === 'note') {
        p.x += Math.sin(this.time * 5 + i) * 5 * dt;
      }
    }
  }

  private updateFloatingTexts(dt: number): void {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
        continue;
      }
      ft.y += ft.vy * dt;
      ft.vy *= 0.96;
    }
  }

  private saveProgress(immediate = false): void {
    if (immediate) {
      this.flushSaveNow();
      return;
    }
    this.saveDirty = true;
  }

  private buildSavePayload(): SavedProgress {
    return {
      coins: this.coins,
      xp: this.xp,
      level: this.level,
      dishesServed: this.dishesServed,
      barOrdersServed: this.barOrdersServed,
      walkouts: this.walkouts,
      unsatisfaction: Math.round(this.unsatisfaction),
      condition: {
        stoves: this.condition.stoves,
        tables: this.condition.tables,
        robot: this.condition.robot,
        bar: this.condition.bar,
        exterminator: this.condition.exterminator,
      },
      upgrades: this.upgrades,
      muted: this.muted,
      soundMode: this.soundMode,
      lastSavedAt: Date.now(),
      coinCarry: this.coinCarry,
      dinerName: this.dinerName,
      weatherSetting: this.weatherSetting,
      dishMastery: { ...this.dishMastery },
      crew: {
        chef: { ...this.crew.chef },
        waiter: { ...this.crew.waiter },
        bouncer: { ...this.crew.bouncer },
      },
      prestigeLevel: this.prestigeLevel,
      storefrontTheme: this.storefrontTheme,
      lifetimeCustomersServed: Math.max(
        this.lifetimeCustomersServed,
        this.dishesServed + this.barOrdersServed
      ),
      focusMode: this.focusMode,
      focusRemainingSec: Math.round(this.focusRemainingSec),
      breakRushRemainingSec: Math.round(this.breakRushRemainingSec),
      breakRushTier: this.breakRushTier,
      freshHarvestRemainingSec: Math.round(this.freshHarvestRemainingSec),
      seenUnlocks: Array.from(this.seenUnlocks),
      barStools: this.upgrades.barSeatCount,
      tidyBotCount: this.upgrades.robotHired
        ? Math.max(1, Math.min(MAX_ROBOTS, this.upgrades.tidyBotCount || 1))
        : 0,
      waiterTrayLevel: Math.max(
        0,
        Math.min(MAX_WAITER_TRAY_LEVEL, this.upgrades.waiterTrayLevel ?? 0)
      ),
      takeoutWindowLevel: Math.max(
        0,
        Math.min(MAX_TAKEOUT_WINDOW_LEVEL, this.upgrades.takeoutWindowLevel ?? 0)
      ),
      hasAutoHarvester: Boolean(this.upgrades.hasAutoHarvester),
      hasDinerCat: Boolean(this.upgrades.hasDinerCat),
      takeoutOrdersServed: this.takeoutOrdersServed,
      rooftopPlanterLevel: Math.max(
        0,
        Math.min(MAX_ROOFTOP_PLANTER_LEVEL, this.upgrades.rooftopPlanterLevel ?? 0)
      ),
      wallPlaques: [...(this.upgrades.wallPlaques ?? [])],
      mealsDonated: this.mealsDonated,
      donationTier: this.donationTier,
      charityTier: getCharityMilestone(this.mealsDonated).tier,
      hasArcadeFloor: Boolean(this.upgrades.hasArcadeFloor),
      arcadeCabinets: Math.max(
        MIN_ARCADE_CABINETS,
        Math.min(MAX_ARCADE_CABINETS, this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS)
      ),
      hasClawMachine: Boolean(this.upgrades.hasClawMachine),
      arcadeRevenueLevel: Math.max(
        1,
        Math.min(MAX_ARCADE_REVENUE_LEVEL, this.upgrades.arcadeRevenueLevel ?? 1)
      ),
      arcadePlaysCompleted: this.arcadePlaysCompleted,
      hasDancePad: Boolean(this.upgrades.hasDancePad),
      hasPinballMachine: Boolean(this.upgrades.hasPinballMachine),
      hasBasketballHoop: Boolean(this.upgrades.hasBasketballHoop),
      hasArcadeNeonSign: Boolean(this.upgrades.hasArcadeNeonSign),
      hasHighScoreBoard: Boolean(this.upgrades.hasHighScoreBoard),
      arcadeCarpetLevel: Math.max(
        0,
        Math.min(MAX_ARCADE_CARPET_LEVEL, this.upgrades.arcadeCarpetLevel ?? 0)
      ),
      hasArcadePosters: Boolean(this.upgrades.hasArcadePosters),
      hasGachaponTower: Boolean(this.upgrades.hasGachaponTower),
      hasNeonPalm: Boolean(this.upgrades.hasNeonPalm),
      hasTelescope: Boolean(this.upgrades.hasTelescope),
      hasFirePit: Boolean(this.upgrades.hasFirePit),
      hasBeehiveBox: Boolean(this.upgrades.hasBeehiveBox),
      dayNumber: this.dayNumber,
      dayElapsedSec: Math.round(this.dayElapsedSec),
      todayLedger: {
        revenue: { ...this.todayLedger.revenue },
        expenses: { ...this.todayLedger.expenses },
      },
      dailyStats: this.yesterdayStats
        ? {
            ...this.yesterdayStats,
            revenueByFloor: { ...this.yesterdayStats.revenueByFloor },
            expensesByCategory: { ...this.yesterdayStats.expensesByCategory },
          }
        : undefined,
      hasSeenWelcomeNote: this.hasSeenWelcomeNote,
    };
  }

  public flushSaveNow(): void {
    this.saveDirty = false;
    this.saveDebounceTimer = 0;
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.buildSavePayload()));
    } catch {
      // Ignore storage quota errors
    }
  }

  private estimatePassiveCoinsPerMin(): number {
    const f1Dishes = getUnlockedDishes(this.upgrades.menuLevel);
    const avgF1Dish =
      f1Dishes.reduce(
        (sum, d) =>
          sum +
          getDishValue(
            d,
            this.upgrades,
            95,
            95,
            0,
            0,
            this.level,
            this.dishMastery[d] ?? 0,
            this.prestigeLevel,
            false
          ),
        0
      ) / Math.max(1, f1Dishes.length);
    const cookTimeSec = getCookTimeSec(
      this.upgrades.chefSpeedLevel,
      this.upgrades.stoveLevel,
      95,
      this.upgrades.prepLevel,
      this.upgrades.decor.espresso,
      this.upgrades.repairmanPermanent
    );
    const f1KitchenThroughput = (60 / Math.max(0.8, cookTimeSec + 1.2)) * this.upgrades.chefCount;
    const f1OrdersPerMin = Math.min(this.upgrades.tableCount * 4.2, f1KitchenThroughput);
    let rate = avgF1Dish * f1OrdersPerMin;

    // Takeout / Delivery Window passive contribution
    if ((this.upgrades.takeoutWindowLevel ?? 0) > 0) {
      const takeoutTier = getTakeoutWindowTier(this.upgrades.takeoutWindowLevel ?? 0);
      if (takeoutTier.spawnIntervalSec > 0) {
        const takeoutPerMin = 60 / (takeoutTier.spawnIntervalSec + 8);
        rate += avgF1Dish * (1 + takeoutTier.feeBonusPct / 100) * takeoutPerMin;
      }
    }

    if (this.upgrades.secondFloorUnlocked) {
      const f2Dishes = getUnlockedBarDishes(this.upgrades.barMenuLevel);
      const avgF2Dish =
        f2Dishes.reduce(
          (sum, d) =>
            sum +
            getBarDishValue(
              d,
              this.upgrades,
              95,
              0,
              this.level,
              0,
              this.dishMastery[d] ?? 0,
              this.prestigeLevel,
              false,
              false,
              false,
              95
            ),
          0
        ) / Math.max(1, f2Dishes.length);
      const barMixSec = getBarMixTimeSec(
        this.upgrades.barSpeedLevel,
        95,
        this.upgrades.repairmanPermanent,
        this.upgrades.prepLevel
      );
      const f2BarThroughput = (60 / Math.max(0.8, barMixSec + 1.2)) * this.upgrades.bartenderCount;
      const f2OrdersPerMin = Math.min(this.upgrades.barSeatCount * 3.4, f2BarThroughput);
      rate += avgF2Dish * f2OrdersPerMin;

      // 3F Retro Arcade passive contribution
      if (this.upgrades.hasArcadeFloor) {
        const cabCount = Math.max(
          MIN_ARCADE_CABINETS,
          Math.min(MAX_ARCADE_CABINETS, this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS)
        );
        const specialCount =
          (this.upgrades.hasClawMachine ? 1 : 0) +
          (this.upgrades.hasDancePad ? 1 : 0) +
          (this.upgrades.hasPinballMachine ? 1 : 0) +
          (this.upgrades.hasBasketballHoop ? 1 : 0);
        const totalMachines = cabCount + specialCount;
        const revTier = getArcadeRevenueTier(this.upgrades.arcadeRevenueLevel ?? 1);
        const carpetMult =
          1 + getArcadeCarpetTier(this.upgrades.arcadeCarpetLevel ?? 0).payoutBonusPct / 100;
        const postersMult = this.upgrades.hasArcadePosters
          ? 1 + ARCADE_POSTERS_PAYOUT_BONUS_PCT / 100
          : 1;
        const neonMult = this.upgrades.hasArcadeNeonSign ? ARCADE_NEON_ARRIVAL_BONUS : 1.0;
        const palmMult = this.upgrades.hasNeonPalm ? 1.15 : 1.0;
        const avgSpawnSec =
          Math.max(1.75, 3.1 - Math.max(0, totalMachines - 2) * 0.16) + 0.55;
        const playsPerMin = Math.min(totalMachines * 2.5, (60 / avgSpawnSec) * neonMult * palmMult);
        const jackpotChance =
          ARCADE_JACKPOT_CHANCE +
          (this.upgrades.hasHighScoreBoard ? HIGH_SCORE_BOARD_JACKPOT_BONUS : 0);
        const avgMachineMult =
          (cabCount +
            (this.upgrades.hasClawMachine ? CLAW_PAYOUT_MULTIPLIER : 0) +
            (this.upgrades.hasDancePad ? DANCE_PAD_PAYOUT_MULTIPLIER : 0) +
            (this.upgrades.hasPinballMachine ? PINBALL_PAYOUT_MULTIPLIER : 0) +
            (this.upgrades.hasBasketballHoop ? BASKETBALL_PAYOUT_MULTIPLIER * 1.14 : 0)) /
          Math.max(1, totalMachines);
        const gachaExpected = this.upgrades.hasGachaponTower ? GACHAPON_TIP_CHANCE * 7 : 0;
        const avgArcadePay =
          (revTier.basePayout * avgMachineMult + revTier.jackpotBonus * jackpotChance) *
            carpetMult *
            postersMult +
          gachaExpected;
        rate += avgArcadePay * playsPerMin;
      }
    }
    return Math.max(24, rate);
  }

  private loadProgress(): void {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<SavedProgress>;
      if (typeof parsed.coins === 'number' && Number.isFinite(parsed.coins)) {
        this.coinSpendBucket = 'ignore';
        this.coins = Math.max(0, Math.floor(parsed.coins));
        this.coinSpendBucket = 'upgradesSpent';
      }
      if (typeof parsed.coinCarry === 'number' && Number.isFinite(parsed.coinCarry)) {
        this.coinCarry = Math.max(0, Math.min(0.9999, parsed.coinCarry));
      }
      if (typeof parsed.xp === 'number' && Number.isFinite(parsed.xp)) {
        this.xp = Math.max(0, Math.floor(parsed.xp));
      }
      if (typeof parsed.level === 'number' && parsed.level >= 1) {
        this.level = Math.floor(parsed.level);
      }
      if (typeof parsed.dishesServed === 'number' && parsed.dishesServed >= 0) {
        this.dishesServed = Math.floor(parsed.dishesServed);
      }
      if (typeof parsed.barOrdersServed === 'number' && parsed.barOrdersServed >= 0) {
        this.barOrdersServed = Math.floor(parsed.barOrdersServed);
      }
      if (typeof parsed.walkouts === 'number' && parsed.walkouts >= 0) {
        this.walkouts = Math.floor(parsed.walkouts);
      }
      if (typeof parsed.unsatisfaction === 'number' && Number.isFinite(parsed.unsatisfaction)) {
        this.unsatisfaction = Math.max(0, Math.min(100, parsed.unsatisfaction));
        this.lastEmittedUnsat = Math.round(this.unsatisfaction);
      }
      if (parsed.soundMode === 'normal' || parsed.soundMode === 'quiet' || parsed.soundMode === 'muted') {
        this.soundMode = parsed.soundMode;
        this.muted = parsed.soundMode === 'muted';
      } else if (typeof parsed.muted === 'boolean') {
        this.muted = parsed.muted;
        this.soundMode = parsed.muted ? 'muted' : 'normal';
      }

      // Migrate Living Diner & Prestige fields safely with sensible defaults
      if (typeof parsed.dinerName === 'string' && parsed.dinerName.trim().length > 0) {
        this.dinerName = parsed.dinerName.trim().slice(0, 28);
      } else {
        this.dinerName = DEFAULT_DINER_NAME;
      }
      if (
        parsed.weatherSetting === 'auto' ||
        parsed.weatherSetting === 'sunny' ||
        parsed.weatherSetting === 'rainy'
      ) {
        this.weatherSetting = parsed.weatherSetting;
      } else {
        this.weatherSetting = 'auto';
      }
      const baseMastery = createInitialDishMastery();
      if (parsed.dishMastery && typeof parsed.dishMastery === 'object') {
        (Object.keys(baseMastery) as RecipeId[]).forEach((key) => {
          const val = parsed.dishMastery?.[key];
          if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
            baseMastery[key] = Math.floor(val);
          }
        });
      }
      this.dishMastery = baseMastery;

      const defaultCrew = createInitialCrew();
      const sanitizeRole = (role: StaffRole): StaffMemberStyle => {
        const saved = parsed.crew?.[role];
        const fallback = defaultCrew[role];
        if (!saved || typeof saved !== 'object') return { ...fallback };
        return {
          name:
            typeof saved.name === 'string' && saved.name.trim()
              ? saved.name.trim().slice(0, 18)
              : fallback.name,
          hat: STAFF_HAT_OPTIONS.some((h) => h.id === saved.hat) ? saved.hat : fallback.hat,
          color: STAFF_COLOR_PRESETS.some((c) => c.id === saved.color)
            ? saved.color
            : fallback.color,
        };
      };
      this.crew = {
        chef: sanitizeRole('chef'),
        waiter: sanitizeRole('waiter'),
        bouncer: sanitizeRole('bouncer'),
      };

      if (typeof parsed.prestigeLevel === 'number' && parsed.prestigeLevel >= 0) {
        this.prestigeLevel = Math.floor(parsed.prestigeLevel);
      } else {
        this.prestigeLevel = 0;
      }
      if (
        parsed.storefrontTheme &&
        STOREFRONT_THEMES.some((t) => t.id === parsed.storefrontTheme)
      ) {
        this.storefrontTheme = parsed.storefrontTheme;
      } else {
        this.storefrontTheme = 'retro_diner';
      }
      if (
        typeof parsed.lifetimeCustomersServed === 'number' &&
        parsed.lifetimeCustomersServed >= 0
      ) {
        this.lifetimeCustomersServed = Math.max(
          Math.floor(parsed.lifetimeCustomersServed),
          this.dishesServed + this.barOrdersServed
        );
      } else {
        this.lifetimeCustomersServed = this.dishesServed + this.barOrdersServed;
      }

      // Safely hydrate optional v1.3.0 Pomodoro, Fresh Harvest, and first-unlock dot flags
      if (parsed.focusMode === 'off' || parsed.focusMode === '25m' || parsed.focusMode === '50m') {
        this.focusMode = parsed.focusMode;
      } else {
        this.focusMode = 'off';
      }
      if (
        this.focusMode !== 'off' &&
        typeof parsed.focusRemainingSec === 'number' &&
        Number.isFinite(parsed.focusRemainingSec) &&
        parsed.focusRemainingSec > 0
      ) {
        this.focusRemainingSec = Math.min(
          FOCUS_BLOCK_SECONDS[this.focusMode],
          Math.floor(parsed.focusRemainingSec)
        );
        this.lastEmittedFocusSec = Math.ceil(this.focusRemainingSec);
      } else {
        this.focusMode = 'off';
        this.focusRemainingSec = 0;
        this.lastEmittedFocusSec = 0;
      }
      this.breakRushTier = parsed.breakRushTier === 'deep' ? 'deep' : 'standard';
      if (
        typeof parsed.breakRushRemainingSec === 'number' &&
        Number.isFinite(parsed.breakRushRemainingSec) &&
        parsed.breakRushRemainingSec > 0
      ) {
        const maxBreakDur =
          this.breakRushTier === 'deep'
            ? BREAK_RUSH_DEEP_DURATION_SEC
            : BREAK_RUSH_DURATION_SEC;
        this.breakRushRemainingSec = Math.min(
          maxBreakDur,
          Math.floor(parsed.breakRushRemainingSec)
        );
        this.lastEmittedBreakSec = Math.ceil(this.breakRushRemainingSec);
      } else {
        this.breakRushRemainingSec = 0;
        this.lastEmittedBreakSec = 0;
        this.breakRushTier = 'standard';
      }
      if (
        typeof parsed.freshHarvestRemainingSec === 'number' &&
        Number.isFinite(parsed.freshHarvestRemainingSec) &&
        parsed.freshHarvestRemainingSec > 0
      ) {
        this.freshHarvestRemainingSec = Math.min(
          FRESH_HARVEST_DURATION_SEC,
          Math.floor(parsed.freshHarvestRemainingSec)
        );
        this.lastEmittedHarvestSec = Math.ceil(this.freshHarvestRemainingSec);
      } else {
        this.freshHarvestRemainingSec = 0;
        this.lastEmittedHarvestSec = 0;
      }
      this.seenUnlocks = new Set<string>(
        Array.isArray(parsed.seenUnlocks)
          ? parsed.seenUnlocks.filter((v): v is string => typeof v === 'string')
          : []
      );
      this.takeoutOrdersServed =
        typeof parsed.takeoutOrdersServed === 'number' && parsed.takeoutOrdersServed >= 0
          ? Math.floor(parsed.takeoutOrdersServed)
          : 0;
      this.mealsDonated =
        typeof parsed.mealsDonated === 'number' && parsed.mealsDonated >= 0
          ? Math.floor(parsed.mealsDonated)
          : 0;
      this.donationTier =
        typeof parsed.donationTier === 'number' && parsed.donationTier >= 0
          ? Math.floor(parsed.donationTier)
          : 0;
      this.arcadePlaysCompleted =
        typeof parsed.arcadePlaysCompleted === 'number' && parsed.arcadePlaysCompleted >= 0
          ? Math.floor(parsed.arcadePlaysCompleted)
          : 0;

      // Safely hydrate optional v1.5.4 Day Clock, today's ledger, and yesterday's DailyStatsSnapshot
      this.dayNumber =
        typeof parsed.dayNumber === 'number' &&
        Number.isFinite(parsed.dayNumber) &&
        parsed.dayNumber >= 1
          ? Math.floor(parsed.dayNumber)
          : 1;
      this.dayElapsedSec =
        typeof parsed.dayElapsedSec === 'number' &&
        Number.isFinite(parsed.dayElapsedSec) &&
        parsed.dayElapsedSec >= 0
          ? Math.min(DAY_DURATION_SEC - 1, parsed.dayElapsedSec)
          : 0;
      this.lastEmittedDayProgressPct = Math.min(
        100,
        Math.floor((this.dayElapsedSec / DAY_DURATION_SEC) * 100)
      );
      const safeNum = (v: unknown) =>
        typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
      if (parsed.todayLedger && typeof parsed.todayLedger === 'object') {
        this.todayLedger = {
          revenue: {
            f1DinerCoins: safeNum(parsed.todayLedger.revenue?.f1DinerCoins),
            f1TakeoutCoins: safeNum(parsed.todayLedger.revenue?.f1TakeoutCoins),
            f2BarCoins: safeNum(parsed.todayLedger.revenue?.f2BarCoins),
            f3ArcadeCoins: safeNum(parsed.todayLedger.revenue?.f3ArcadeCoins),
            f4RooftopCoins: safeNum(parsed.todayLedger.revenue?.f4RooftopCoins),
            vipAndJackpotTips: safeNum(parsed.todayLedger.revenue?.vipAndJackpotTips),
          },
          expenses: {
            staffSalaries: safeNum(parsed.todayLedger.expenses?.staffSalaries),
            utilities: safeNum(parsed.todayLedger.expenses?.utilities),
            manualRepairs: safeNum(parsed.todayLedger.expenses?.manualRepairs),
            tempStaffAndTraps: safeNum(parsed.todayLedger.expenses?.tempStaffAndTraps),
            walkoutPenalties: safeNum(parsed.todayLedger.expenses?.walkoutPenalties),
            donations: safeNum(parsed.todayLedger.expenses?.donations),
            upgradesSpent: safeNum(parsed.todayLedger.expenses?.upgradesSpent),
          },
        };
      } else {
        this.todayLedger = createEmptyDailyLedger();
      }
      if (parsed.dailyStats && typeof parsed.dailyStats === 'object') {
        const ds = parsed.dailyStats;
        const rev = {
          f1DinerCoins: safeNum(ds.revenueByFloor?.f1DinerCoins),
          f1TakeoutCoins: safeNum(ds.revenueByFloor?.f1TakeoutCoins),
          f2BarCoins: safeNum(ds.revenueByFloor?.f2BarCoins),
          f3ArcadeCoins: safeNum(ds.revenueByFloor?.f3ArcadeCoins),
          f4RooftopCoins: safeNum(ds.revenueByFloor?.f4RooftopCoins),
          vipAndJackpotTips: safeNum(ds.revenueByFloor?.vipAndJackpotTips),
        };
        const exp = {
          staffSalaries: safeNum(ds.expensesByCategory?.staffSalaries),
          utilities: safeNum(ds.expensesByCategory?.utilities),
          manualRepairs: safeNum(ds.expensesByCategory?.manualRepairs),
          tempStaffAndTraps: safeNum(ds.expensesByCategory?.tempStaffAndTraps),
          walkoutPenalties: safeNum(ds.expensesByCategory?.walkoutPenalties),
          donations: safeNum(ds.expensesByCategory?.donations),
          upgradesSpent: safeNum(ds.expensesByCategory?.upgradesSpent),
        };
        const totRev = this.getLedgerTotalRevenue(rev);
        const salariesPaid = safeNum(ds.salariesPaid);
        const utilitiesPaid = safeNum(ds.utilitiesPaid);
        const opExp =
          salariesPaid +
          utilitiesPaid +
          exp.manualRepairs +
          exp.tempStaffAndTraps +
          exp.walkoutPenalties;
        this.yesterdayStats = {
          dayNumber: Math.max(1, safeNum(ds.dayNumber) || 1),
          revenueByFloor: rev,
          expensesByCategory: exp,
          totalRevenue: totRev,
          salariesPaid,
          utilitiesPaid,
          operatingExpenses: opExp,
          netProfit: totRev - opExp,
        };
      } else {
        this.yesterdayStats = null;
      }

      // Safely hydrate optional v1.5.6 Welcome Note flag (brand-new -> false, veteran saves -> true)
      if (typeof parsed.hasSeenWelcomeNote === 'boolean') {
        this.hasSeenWelcomeNote = parsed.hasSeenWelcomeNote;
      } else if (this.level >= 2 || this.lifetimeCustomersServed > 5) {
        this.hasSeenWelcomeNote = true;
      } else {
        this.hasSeenWelcomeNote = false;
      }

      if (parsed.condition) {
        this.condition = {
          stoves: Math.max(0, Math.min(100, parsed.condition.stoves ?? 100)),
          tables: Math.max(0, Math.min(100, parsed.condition.tables ?? 100)),
          robot: Math.max(0, Math.min(100, parsed.condition.robot ?? 100)),
          bar: Math.max(0, Math.min(100, parsed.condition.bar ?? 100)),
          exterminator: Math.max(0, Math.min(100, parsed.condition.exterminator ?? 100)),
        };
      }
      if (parsed.upgrades) {
        const defaultOwned = createInitialOwnedStyles();
        const defaultActive = createInitialActiveStyles();
        const savedOwned = parsed.upgrades.ownedStyles;
        const savedActive = parsed.upgrades.activeStyles;

        const wallpapers = Array.from(
          new Set<WallpaperId>([
            ...defaultOwned.wallpapers,
            ...(savedOwned?.wallpapers ?? []),
          ])
        );
        const floors = Array.from(
          new Set<FloorId>([...defaultOwned.floors, ...(savedOwned?.floors ?? [])])
        );
        const tables = Array.from(
          new Set<TableDesignId>([...defaultOwned.tables, ...(savedOwned?.tables ?? [])])
        );
        const uniforms = Array.from(
          new Set<UniformId>([...defaultOwned.uniforms, ...(savedOwned?.uniforms ?? [])])
        );
        const barWalls = Array.from(
          new Set<BarWallId>([...defaultOwned.barWalls, ...(savedOwned?.barWalls ?? [])])
        );
        const barCounters = Array.from(
          new Set<BarCounterStyleId>([
            ...defaultOwned.barCounters,
            ...(savedOwned?.barCounters ?? []),
          ])
        );
        const barLightings = Array.from(
          new Set<BarLightingId>([
            ...defaultOwned.barLightings,
            ...(savedOwned?.barLightings ?? []),
          ])
        );

        const clampedTables = Math.max(
          MIN_TABLES,
          Math.min(MAX_TABLES, parsed.upgrades.tableCount ?? MIN_TABLES)
        );
        const secondFloorUnlocked = Boolean(parsed.upgrades.secondFloorUnlocked);
        const rawTidyBotCount =
          typeof parsed.tidyBotCount === 'number' && Number.isFinite(parsed.tidyBotCount)
            ? Math.floor(parsed.tidyBotCount)
            : typeof parsed.upgrades.tidyBotCount === 'number' &&
                Number.isFinite(parsed.upgrades.tidyBotCount)
              ? Math.floor(parsed.upgrades.tidyBotCount)
              : parsed.upgrades.robotHired
                ? 1
                : 0;
        const clampedTidyBotCount = Math.max(0, Math.min(MAX_ROBOTS, rawTidyBotCount));
        const rawBarStools =
          typeof parsed.barStools === 'number' && Number.isFinite(parsed.barStools)
            ? Math.floor(parsed.barStools)
            : typeof parsed.upgrades.barSeatCount === 'number' &&
                Number.isFinite(parsed.upgrades.barSeatCount)
              ? Math.floor(parsed.upgrades.barSeatCount)
              : MIN_BAR_SEATS;
        const clampedBarStools = Math.max(MIN_BAR_SEATS, Math.min(MAX_BAR_SEATS, rawBarStools));

        this.upgrades = {
          chefSpeedLevel: Math.max(
            1,
            Math.min(CHEF_SPEED_TIERS.length, parsed.upgrades.chefSpeedLevel ?? 1)
          ),
          menuLevel: Math.max(
            1,
            Math.min(MENU_TIERS.length, parsed.upgrades.menuLevel ?? 1)
          ),
          tableLevel: Math.max(
            1,
            Math.min(TABLE_TIERS.length, parsed.upgrades.tableLevel ?? 1)
          ),
          stoveLevel: Math.max(
            1,
            Math.min(STOVE_TIERS.length, parsed.upgrades.stoveLevel ?? 1)
          ),
          tipJarLevel: Math.max(
            1,
            Math.min(MAX_SMALL_PERK_LEVEL, parsed.upgrades.tipJarLevel ?? 1)
          ),
          prepLevel: Math.max(
            1,
            Math.min(MAX_SMALL_PERK_LEVEL, parsed.upgrades.prepLevel ?? 1)
          ),
          tableCount: clampedTables,
          spaceLevel: Math.max(
            getMinSpaceLevelForTables(clampedTables),
            Math.min(SPACE_TIERS.length, parsed.upgrades.spaceLevel ?? 1)
          ),
          chefCount: Math.max(1, Math.min(MAX_CHEFS, parsed.upgrades.chefCount ?? 1)),
          waiterCount: Math.max(1, Math.min(MAX_WAITERS, parsed.upgrades.waiterCount ?? 1)),
          robotHired: clampedTidyBotCount >= 1,
          tidyBotCount: clampedTidyBotCount,
          robotLevel: Math.max(1, Math.min(ROBOT_TIERS.length, parsed.upgrades.robotLevel ?? 1)),
          exterminatorCount: Math.max(
            0,
            Math.min(MAX_EXTERMINATORS, parsed.upgrades.exterminatorCount ?? 0)
          ),
          exterminatorLevel: Math.max(
            1,
            Math.min(EXTERMINATOR_TIERS.length, parsed.upgrades.exterminatorLevel ?? 1)
          ),
          sonicRepellerOwned: Boolean(parsed.upgrades.sonicRepellerOwned),
          repairmanPermanent: Boolean(parsed.upgrades.repairmanPermanent),
          decor: {
            plant: Boolean(parsed.upgrades.decor?.plant),
            neon: Boolean(parsed.upgrades.decor?.neon),
            jukebox: Boolean(parsed.upgrades.decor?.jukebox),
            aquarium: Boolean(parsed.upgrades.decor?.aquarium),
            bookshelf: Boolean(parsed.upgrades.decor?.bookshelf),
            espresso: Boolean(parsed.upgrades.decor?.espresso),
            fireplace: Boolean(parsed.upgrades.decor?.fireplace),
            chandelier: Boolean(parsed.upgrades.decor?.chandelier),
          },
          ownedStyles: {
            wallpapers,
            floors,
            tables,
            uniforms,
            barWalls,
            barCounters,
            barLightings,
          },
          activeStyles: {
            wallpaper:
              savedActive?.wallpaper && wallpapers.includes(savedActive.wallpaper)
                ? savedActive.wallpaper
                : defaultActive.wallpaper,
            floor:
              savedActive?.floor && floors.includes(savedActive.floor)
                ? savedActive.floor
                : defaultActive.floor,
            tableDesign:
              savedActive?.tableDesign && tables.includes(savedActive.tableDesign)
                ? savedActive.tableDesign
                : defaultActive.tableDesign,
            uniform:
              savedActive?.uniform && uniforms.includes(savedActive.uniform)
                ? savedActive.uniform
                : defaultActive.uniform,
            barWall:
              savedActive?.barWall && barWalls.includes(savedActive.barWall)
                ? savedActive.barWall
                : defaultActive.barWall,
            barCounter:
              savedActive?.barCounter && barCounters.includes(savedActive.barCounter)
                ? savedActive.barCounter
                : defaultActive.barCounter,
            barLighting:
              savedActive?.barLighting && barLightings.includes(savedActive.barLighting)
                ? savedActive.barLighting
                : defaultActive.barLighting,
          },
          secondFloorUnlocked,
          barMenuLevel: Math.max(
            1,
            Math.min(BAR_MENU_TIERS.length, parsed.upgrades.barMenuLevel ?? 1)
          ),
          barSpeedLevel: Math.max(
            1,
            Math.min(BAR_SPEED_TIERS.length, parsed.upgrades.barSpeedLevel ?? 1)
          ),
          bartenderCount: Math.max(
            1,
            Math.min(MAX_BARTENDERS, parsed.upgrades.bartenderCount ?? 1)
          ),
          barSeatCount: clampedBarStools,
          soundSystemLevel: Math.max(
            0,
            Math.min(SOUND_SYSTEM_TIERS.length - 1, parsed.upgrades.soundSystemLevel ?? 0)
          ),
          danceFloorLevel: Math.max(
            0,
            Math.min(DANCE_FLOOR_TIERS.length - 1, parsed.upgrades.danceFloorLevel ?? 0)
          ),
          bouncerPermanent: Boolean(parsed.upgrades.bouncerPermanent),
          barDecor: {
            neon_cocktail: Boolean(parsed.upgrades.barDecor?.neon_cocktail),
            velvet_rope: Boolean(parsed.upgrades.barDecor?.velvet_rope),
            dartboard: Boolean(parsed.upgrades.barDecor?.dartboard),
            bottle_display: Boolean(parsed.upgrades.barDecor?.bottle_display),
          },
          rooftopUnlocked: secondFloorUnlocked && Boolean(parsed.upgrades.rooftopUnlocked),
          rooftopGuitarist:
            parsed.upgrades.rooftopGuitarist === undefined
              ? true
              : Boolean(parsed.upgrades.rooftopGuitarist),
          rooftopStyle: {
            lighting:
              parsed.upgrades.rooftopStyle?.lighting &&
              ROOFTOP_LIGHTING_OPTIONS.some(
                (o) => o.id === parsed.upgrades?.rooftopStyle?.lighting
              )
                ? parsed.upgrades.rooftopStyle.lighting
                : 'fairy',
            floor:
              parsed.upgrades.rooftopStyle?.floor &&
              ROOFTOP_FLOOR_OPTIONS.some((o) => o.id === parsed.upgrades?.rooftopStyle?.floor)
                ? parsed.upgrades.rooftopStyle.floor
                : 'wood',
            greenery:
              parsed.upgrades.rooftopStyle?.greenery &&
              ROOFTOP_GREENERY_OPTIONS.some(
                (o) => o.id === parsed.upgrades?.rooftopStyle?.greenery
              )
                ? parsed.upgrades.rooftopStyle.greenery
                : 'herbs',
          },
          waiterTrayLevel: Math.max(
            0,
            Math.min(
              MAX_WAITER_TRAY_LEVEL,
              Math.floor(
                typeof parsed.waiterTrayLevel === 'number'
                  ? parsed.waiterTrayLevel
                  : parsed.upgrades.waiterTrayLevel ?? 0
              )
            )
          ),
          takeoutWindowLevel: Math.max(
            0,
            Math.min(
              MAX_TAKEOUT_WINDOW_LEVEL,
              Math.floor(
                typeof parsed.takeoutWindowLevel === 'number'
                  ? parsed.takeoutWindowLevel
                  : parsed.upgrades.takeoutWindowLevel ?? 0
              )
            )
          ),
          hasAutoHarvester:
            secondFloorUnlocked &&
            Boolean(parsed.upgrades.rooftopUnlocked) &&
            Boolean(parsed.hasAutoHarvester ?? parsed.upgrades.hasAutoHarvester),
          hasDinerCat: Boolean(parsed.hasDinerCat ?? parsed.upgrades.hasDinerCat),
          rooftopPlanterLevel:
            secondFloorUnlocked && Boolean(parsed.upgrades.rooftopUnlocked)
              ? Math.max(
                  0,
                  Math.min(
                    MAX_ROOFTOP_PLANTER_LEVEL,
                    Math.floor(
                      typeof parsed.rooftopPlanterLevel === 'number'
                        ? parsed.rooftopPlanterLevel
                        : parsed.upgrades.rooftopPlanterLevel ?? 0
                    )
                  )
                )
              : 0,
          wallPlaques: Array.from(
            new Set<WallPlaqueId>(
              (
                Array.isArray(parsed.wallPlaques)
                  ? parsed.wallPlaques
                  : Array.isArray(parsed.upgrades.wallPlaques)
                    ? parsed.upgrades.wallPlaques
                    : []
              ).filter((id): id is WallPlaqueId =>
                WALL_PLAQUES.some((p) => p.id === id)
              )
            )
          ),
          hasArcadeFloor:
            secondFloorUnlocked &&
            Boolean(parsed.hasArcadeFloor ?? parsed.upgrades.hasArcadeFloor),
          arcadeCabinets: Math.max(
            MIN_ARCADE_CABINETS,
            Math.min(
              MAX_ARCADE_CABINETS,
              Math.floor(
                typeof parsed.arcadeCabinets === 'number'
                  ? parsed.arcadeCabinets
                  : parsed.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS
              )
            )
          ),
          hasClawMachine:
            secondFloorUnlocked &&
            Boolean(parsed.hasArcadeFloor ?? parsed.upgrades.hasArcadeFloor) &&
            Boolean(parsed.hasClawMachine ?? parsed.upgrades.hasClawMachine),
          arcadeRevenueLevel: Math.max(
            1,
            Math.min(
              MAX_ARCADE_REVENUE_LEVEL,
              Math.floor(
                typeof parsed.arcadeRevenueLevel === 'number'
                  ? parsed.arcadeRevenueLevel
                  : parsed.upgrades.arcadeRevenueLevel ?? 1
              )
            )
          ),
          hasDancePad:
            secondFloorUnlocked &&
            Boolean(parsed.hasArcadeFloor ?? parsed.upgrades.hasArcadeFloor) &&
            Boolean(parsed.hasDancePad ?? parsed.upgrades.hasDancePad),
          hasPinballMachine:
            secondFloorUnlocked &&
            Boolean(parsed.hasArcadeFloor ?? parsed.upgrades.hasArcadeFloor) &&
            Boolean(parsed.hasPinballMachine ?? parsed.upgrades.hasPinballMachine),
          hasBasketballHoop:
            secondFloorUnlocked &&
            Boolean(parsed.hasArcadeFloor ?? parsed.upgrades.hasArcadeFloor) &&
            Boolean(parsed.hasBasketballHoop ?? parsed.upgrades.hasBasketballHoop),
          hasArcadeNeonSign:
            secondFloorUnlocked &&
            Boolean(parsed.hasArcadeFloor ?? parsed.upgrades.hasArcadeFloor) &&
            Boolean(parsed.hasArcadeNeonSign ?? parsed.upgrades.hasArcadeNeonSign),
          hasHighScoreBoard:
            secondFloorUnlocked &&
            Boolean(parsed.hasArcadeFloor ?? parsed.upgrades.hasArcadeFloor) &&
            Boolean(parsed.hasHighScoreBoard ?? parsed.upgrades.hasHighScoreBoard),
          arcadeCarpetLevel:
            secondFloorUnlocked &&
            Boolean(parsed.hasArcadeFloor ?? parsed.upgrades.hasArcadeFloor)
              ? Math.max(
                  0,
                  Math.min(
                    MAX_ARCADE_CARPET_LEVEL,
                    Math.floor(
                      typeof parsed.arcadeCarpetLevel === 'number'
                        ? parsed.arcadeCarpetLevel
                        : parsed.upgrades.arcadeCarpetLevel ?? 0
                    )
                  )
                )
              : 0,
          hasArcadePosters:
            secondFloorUnlocked &&
            Boolean(parsed.hasArcadeFloor ?? parsed.upgrades.hasArcadeFloor) &&
            Boolean(parsed.hasArcadePosters ?? parsed.upgrades.hasArcadePosters),
          hasGachaponTower:
            secondFloorUnlocked &&
            Boolean(parsed.hasArcadeFloor ?? parsed.upgrades.hasArcadeFloor) &&
            Boolean(parsed.hasGachaponTower ?? parsed.upgrades.hasGachaponTower),
          hasNeonPalm:
            secondFloorUnlocked &&
            Boolean(parsed.hasArcadeFloor ?? parsed.upgrades.hasArcadeFloor) &&
            Boolean(parsed.hasNeonPalm ?? parsed.upgrades.hasNeonPalm),
          hasTelescope:
            secondFloorUnlocked &&
            Boolean(parsed.upgrades.rooftopUnlocked) &&
            Boolean(parsed.hasTelescope ?? parsed.upgrades.hasTelescope),
          hasFirePit:
            secondFloorUnlocked &&
            Boolean(parsed.upgrades.rooftopUnlocked) &&
            Boolean(parsed.hasFirePit ?? parsed.upgrades.hasFirePit),
          hasBeehiveBox:
            secondFloorUnlocked &&
            Boolean(parsed.upgrades.rooftopUnlocked) &&
            Boolean(parsed.hasBeehiveBox ?? parsed.upgrades.hasBeehiveBox),
        };
      }

      // Safely clamp loaded layout bounds and trim any bloated unseated/leaving queues across 1F, 2F, 3F & 4F
      if (this.layout) {
        this.layout = computeDinerLayout(
          this.logicalWidth,
          this.upgrades.tableCount,
          this.upgrades.chefCount,
          this.upgrades.spaceLevel,
          this.upgrades.secondFloorUnlocked,
          this.upgrades.barSeatCount,
          this.upgrades.bartenderCount,
          this.upgrades.rooftopUnlocked,
          Boolean(this.upgrades.hasArcadeFloor),
          this.upgrades.arcadeCabinets ?? MIN_ARCADE_CABINETS,
          Boolean(this.upgrades.hasClawMachine),
          {
            hasDancePad: Boolean(this.upgrades.hasDancePad),
            hasPinballMachine: Boolean(this.upgrades.hasPinballMachine),
            hasBasketballHoop: Boolean(this.upgrades.hasBasketballHoop),
            hasGachaponTower: Boolean(this.upgrades.hasGachaponTower),
          }
        );
        this.trimBloatedGuestQueues();
        this.clampAllEntitiesToRoomBounds();
      }

      // Cozy capped offline/away earnings (zero pests, walkouts, or wear while away)
      if (
        typeof parsed.lastSavedAt === 'number' &&
        Number.isFinite(parsed.lastSavedAt) &&
        this.dishesServed > 0
      ) {
        const elapsedSec = Math.floor((Date.now() - parsed.lastSavedAt) / 1000);
        if (elapsedSec >= AWAY_MIN_SECONDS) {
          const cappedSec = Math.min(AWAY_MAX_SECONDS, elapsedSec);
          const awayMinutes = Math.max(2, Math.round(cappedSec / 60));
          const coinsPerMin = this.estimatePassiveCoinsPerMin();
          const earned = Math.max(
            10,
            Math.round(coinsPerMin * (cappedSec / 60) * AWAY_RATE_MULTIPLIER)
          );
          this.coins += earned;
          this.welcomeBackNotice = { coins: earned, minutes: awayMinutes };
          this.saveDirty = true;
        }
      }
    } catch {
      // Start fresh on malformed storage
    }
  }
}
