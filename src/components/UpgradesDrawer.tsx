import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Award,
  Bot,
  Bug,
  Camera,
  Cat,
  Check,
  ChefHat,
  Clock,
  CloudRain,
  CloudSun,
  Coffee,
  Coins,
  Copy,
  Disc3,
  Droplets,
  Flame,
  Gamepad2,
  HardDrive,
  Heart,
  Lock,
  Maximize2,
  Music2,
  Package,
  Paintbrush,
  Pencil,
  Radio,
  RotateCcw,
  Shield,
  Sparkles,
  Sprout,
  Star,
  Store,
  Sun,
  Timer,
  Users,
  Utensils,
  Wine,
  Wrench,
  X,
} from 'lucide-react';
import {
  APP_VERSION,
  ARCADE_NEON_SIGN_COST,
  ARCADE_POSTERS_COST,
  ARCADE_POSTERS_PAYOUT_BONUS_PCT,
  ARCADE_UNLOCK_COST,
  ARCADE_UNLOCK_LEVEL,
  AUTO_HARVESTER_COST,
  BAR_COUNTER_OPTIONS,
  BAR_DECOR_ITEMS,
  BAR_DISH_ORDER,
  BAR_DISHES,
  BAR_LIGHTING_OPTIONS,
  BAR_MASTERY_STAR_THRESHOLDS,
  BAR_MENU_TIERS,
  BAR_RUDE_UNLOCK_LEVEL,
  BAR_SPEED_TIERS,
  BAR_TRASH_UNLOCK_LEVEL,
  BAR_WALL_OPTIONS,
  BASKETBALL_HOOP_COST,
  BEEHIVE_BOX_COST,
  BOUNCER_HIRE_COST,
  BOUNCER_MAX_SHIFT_SEC,
  BOUNCER_PERMANENT_COST,
  BOUNCER_SHIFT_DURATION_SEC,
  BUG_TRAP_CHARGES,
  BUG_TRAP_COOLDOWN_SEC,
  BUG_TRAP_COST,
  CHEF_SPEED_TIERS,
  CLEANER_HIRE_COST,
  CLEANER_MAX_SHIFT_SEC,
  CLEANER_SHIFT_DURATION_SEC,
  CLAW_MACHINE_COST,
  DANCE_FLOOR_TIERS,
  DANCE_PAD_COST,
  DECOR_ITEMS,
  DINER_CAT_COST,
  DISH_ORDER,
  DISHES,
  DONATION_MEALS_PER_DRIVE,
  EXTERMINATOR_HIRE_COST,
  EXTERMINATOR_MAX_SHIFT_SEC,
  EXTERMINATOR_TIERS,
  FIRE_PIT_COST,
  FLOOR_OPTIONS,
  GACHAPON_TOWER_COST,
  getBarSpeedTier,
  getDanceFloorTier,
  getDishMasteryBonusPct,
  getDishMasteryStars,
  getExterminatorTier,
  getPrepTipBonusPct,
  getRobotSpotlessAuraPct,
  getRobotTier,
  getSoundSystemTier,
  getSpaceTier,
  getStorefrontTheme,
  getTakeoutWindowTier,
  getWaiterTrayTier,
  GOLDEN_HONEY_BONUS_PCT,
  HIGH_SCORE_BOARD_COST,
  MASTERY_STAR_THRESHOLDS,
  MAX_ARCADE_CABINETS,
  MAX_ARCADE_CARPET_LEVEL,
  MAX_ARCADE_REVENUE_LEVEL,
  MAX_BAR_SEATS,
  MAX_BARTENDERS,
  MAX_CHEFS,
  MAX_ROBOTS,
  MAX_ROOFTOP_PLANTER_LEVEL,
  MAX_SMALL_PERK_LEVEL,
  MAX_TAKEOUT_WINDOW_LEVEL,
  MAX_WAITER_TRAY_LEVEL,
  MAX_WAITERS,
  MENU_TIERS,
  NEON_PALM_COST,
  PINBALL_MACHINE_COST,
  PRESTIGE_MIN_LEVEL,
  PRESTIGE_TIP_BONUS_PER_LEVEL_PCT,
  RAT_TRAP_CHARGES,
  RAT_TRAP_COOLDOWN_SEC,
  RAT_TRAP_COST,
  REPAIRMAN_HIRE_COST,
  REPAIRMAN_MAX_SHIFT_SEC,
  REPAIRMAN_PERMANENT_COST,
  REPAIRMAN_SHIFT_DURATION_SEC,
  ROBOT_2_HIRE_COST,
  ROBOT_HIRE_COST,
  ROBOT_TIERS,
  ROOFTOP_FLOOR_OPTIONS,
  ROOFTOP_GREENERY_OPTIONS,
  ROOFTOP_HERB_BONUS_PCT,
  ROOFTOP_LIGHTING_OPTIONS,
  ROOFTOP_UNLOCK_COST,
  ROOFTOP_UNLOCK_LEVEL,
  SONIC_REPELLER_COST,
  SONIC_REPELLER_EXT_SYNERGY_SEC,
  SOUND_SYSTEM_TIERS,
  SPACE_TIERS,
  STAFF_COLOR_PRESETS,
  STAFF_HAT_OPTIONS,
  STAIRS_MIN_SPACE_LEVEL,
  STAIRS_UNLOCK_COST,
  STAIRS_UNLOCK_LEVEL,
  STOREFRONT_THEMES,
  STOVE_TIERS,
  TABLE_DESIGN_OPTIONS,
  TABLE_TIERS,
  TELESCOPE_COST,
  TRAP_MAX_ACTIVE_PER_KIND,
  UNIFORM_OPTIONS,
  UNSATISFACTION_WALKOUT_GAIN,
  WALKOUT_COIN_FLOOR,
  WALL_PLAQUES,
  WALLPAPER_OPTIONS,
  type StyleOption,
} from '../game/config';
import { getBarDishDataUrl, getDishDataUrl } from '../game/sprites';
import type {
  BarCounterStyleId,
  BarDecorId,
  BarDishType,
  BarLightingId,
  BarWallId,
  DecorId,
  DishType,
  FloorId,
  FocusMode,
  HudSnapshot,
  PestKind,
  RepairTarget,
  RooftopStyleState,
  StaffMemberStyle,
  StaffRole,
  StorefrontThemeId,
  TableDesignId,
  UniformId,
  ViewMode,
  WallPlaqueId,
  WallpaperId,
} from '../game/types';

export type DrawerTab = 'upgrades' | 'bar' | 'arcade' | 'style' | 'crew' | 'care';

interface UpgradesDrawerProps {
  isOpen: boolean;
  activeTab: DrawerTab;
  onTabChange: (tab: DrawerTab) => void;
  hud: HudSnapshot;
  viewMode?: ViewMode;
  onClose: () => void;
  onBuyChefSpeed: () => void;
  onBuyTipJar: () => void;
  onBuyPrep: () => void;
  onBuyMenu: () => void;
  onBuyTableUpgrade: () => void;
  onBuyStoveUpgrade: () => void;
  onBuySpace: () => void;
  onBuyTable: () => void;
  onHireChef: () => void;
  onHireWaiter: () => void;
  onBuyWaiterTray: () => void;
  onBuyTakeoutWindow: () => void;
  onBuyAutoHarvester: () => void;
  onBuyDinerCat: () => void;
  onBuyRooftopPlanter: () => void;
  onBuyWallPlaque: (id: WallPlaqueId) => void;
  onDonateFeedTheBlock: () => void;
  onBuyDecor: (id: DecorId) => void;
  onHireCleaner: () => void;
  onHireRepairman: () => void;
  onHirePermanentRepairman: () => void;
  onHireRobot: () => void;
  onHireSecondRobot: () => void;
  onUpgradeRobot: () => void;
  onHireExterminator: () => void;
  onUpgradeExterminator: () => void;
  onBuySonicRepeller: () => void;
  onPlaceTrap: (kind: PestKind) => void;
  onSelectWallpaper: (id: WallpaperId) => void;
  onSelectFloor: (id: FloorId) => void;
  onSelectTableDesign: (id: TableDesignId) => void;
  onSelectUniform: (id: UniformId) => void;
  onRepairItem: (target: RepairTarget) => void;
  onRepairAll: () => void;
  onUnlockSecondFloor: () => void;
  onBuyBarMenu: () => void;
  onBuyBarSpeed: () => void;
  onBuyBarSeat: () => void;
  onHireBartender: () => void;
  onBuySoundSystem: () => void;
  onBuyDanceFloor: () => void;
  onHireTempBouncer: () => void;
  onHirePermanentBouncer: () => void;
  onSelectBarWall: (id: BarWallId) => void;
  onSelectBarCounter: (id: BarCounterStyleId) => void;
  onSelectBarLighting: (id: BarLightingId) => void;
  onBuyBarDecor: (id: BarDecorId) => void;
  onExportSave: () => string;
  onImportSave: (raw: string) => boolean;
  onReset: () => void;
  onSetDinerName: (name: string) => void;
  onCycleWeather: () => void;
  onDownloadSnapshot: () => boolean;
  onSetFocusMode: (mode: FocusMode) => void;
  onUpdateCrew: (role: StaffRole, patch: Partial<StaffMemberStyle>) => void;
  onUnlockRooftop: () => void;
  onToggleRooftopGuitarist: () => void;
  onSelectRooftopStyle: (patch: Partial<RooftopStyleState>) => void;
  onUnlockArcadeFloor: () => void;
  onBuyArcadeCabinet: () => void;
  onBuyClawMachine: () => void;
  onBuyArcadeRevenue: () => void;
  onBuyDancePad: () => void;
  onBuyPinballMachine: () => void;
  onBuyBasketballHoop: () => void;
  onBuyArcadeNeonSign: () => void;
  onBuyHighScoreBoard: () => void;
  onBuyArcadeCarpet: () => void;
  onBuyArcadePosters: () => void;
  onBuyGachaponTower: () => void;
  onBuyNeonPalm: () => void;
  onBuyTelescope: () => void;
  onBuyFirePit: () => void;
  onBuyBeehiveBox: () => void;
  onPrestigeNewBranch: (theme: StorefrontThemeId) => void;
}

function StyleGroup<T extends string>({
  title,
  options,
  ownedIds,
  activeId,
  coins,
  onSelect,
}: {
  title: string;
  options: StyleOption<T>[];
  ownedIds: T[];
  activeId: T;
  coins: number;
  onSelect: (id: T) => void;
}) {
  return (
    <div>
      <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#7A6454]">
        {title}
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {options.map((option) => {
          const owned = ownedIds.includes(option.id);
          const active = activeId === option.id;
          const affordable = owned || coins >= option.cost;

          return (
            <button
              key={option.id}
              type="button"
              disabled={active || !affordable}
              onClick={() => onSelect(option.id)}
              className={`flex flex-col items-start rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                active
                  ? 'border-[#3A8446] bg-[#EEF6EC] text-[#264D2F] cursor-default'
                  : affordable
                    ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#B78B5B] hover:bg-[#FFFBF4] cursor-pointer'
                    : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <span
                  aria-hidden="true"
                  className="flex h-3.5 w-6 overflow-hidden rounded border border-[#2B1D17]/20 shrink-0"
                >
                  <span className="h-full w-1/2" style={{ backgroundColor: option.swatch }} />
                  <span
                    className="h-full w-1/2"
                    style={{ backgroundColor: option.swatchAccent }}
                  />
                </span>
                {active && <Check size={11} className="shrink-0 text-[#3A8446]" />}
              </div>
              <span className="mt-1 w-full truncate text-[10px] font-semibold leading-tight">
                {option.name}
              </span>
              <span
                className={`font-mono text-[10px] font-bold tabular-nums leading-tight ${
                  active
                    ? 'text-[#3A8446]'
                    : owned
                      ? 'text-[#5A6E5E]'
                      : affordable
                        ? 'text-[#B55422]'
                        : 'text-[#9B8776]'
                }`}
              >
                {active ? 'Active' : owned ? 'Use' : `$${option.cost}`}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function getConditionColor(pct: number): string {
  if (pct >= 70) return '#4DA862';
  if (pct >= 40) return '#D9942A';
  return '#D14B3C';
}

export function UpgradesDrawer({
  isOpen,
  activeTab,
  onTabChange,
  hud,
  onClose,
  onBuyChefSpeed,
  onBuyTipJar,
  onBuyPrep,
  onBuyMenu,
  onBuyTableUpgrade,
  onBuyStoveUpgrade,
  onBuySpace,
  onBuyTable,
  onHireChef,
  onHireWaiter,
  onBuyWaiterTray,
  onBuyTakeoutWindow,
  onBuyAutoHarvester,
  onBuyDinerCat,
  onBuyRooftopPlanter,
  onBuyWallPlaque,
  onDonateFeedTheBlock,
  onBuyDecor,
  onHireCleaner,
  onHireRepairman,
  onHirePermanentRepairman,
  onHireRobot,
  onHireSecondRobot,
  onUpgradeRobot,
  onHireExterminator,
  onUpgradeExterminator,
  onBuySonicRepeller,
  onPlaceTrap,
  onSelectWallpaper,
  onSelectFloor,
  onSelectTableDesign,
  onSelectUniform,
  onRepairItem,
  onRepairAll,
  onUnlockSecondFloor,
  onBuyBarMenu,
  onBuyBarSpeed,
  onBuyBarSeat,
  onHireBartender,
  onBuySoundSystem,
  onBuyDanceFloor,
  onHireTempBouncer,
  onHirePermanentBouncer,
  onSelectBarWall,
  onSelectBarCounter,
  onSelectBarLighting,
  onBuyBarDecor,
  onExportSave,
  onImportSave,
  onReset,
  onSetDinerName,
  onCycleWeather,
  onDownloadSnapshot,
  onSetFocusMode,
  onUpdateCrew,
  onUnlockRooftop,
  onToggleRooftopGuitarist,
  onSelectRooftopStyle,
  onUnlockArcadeFloor,
  onBuyArcadeCabinet,
  onBuyClawMachine,
  onBuyArcadeRevenue,
  onBuyDancePad,
  onBuyPinballMachine,
  onBuyBasketballHoop,
  onBuyArcadeNeonSign,
  onBuyHighScoreBoard,
  onBuyArcadeCarpet,
  onBuyArcadePosters,
  onBuyGachaponTower,
  onBuyNeonPalm,
  onBuyTelescope,
  onBuyFirePit,
  onBuyBeehiveBox,
  onPrestigeNewBranch,
}: UpgradesDrawerProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [showBackup, setShowBackup] = useState(false);
  const [importCode, setImportCode] = useState('');
  const [exportedCode, setExportedCode] = useState('');
  const [backupMessage, setBackupMessage] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(hud.dinerName);
  const [snapshotSaved, setSnapshotSaved] = useState(false);
  const [confirmPrestige, setConfirmPrestige] = useState(false);
  const [selectedPrestigeTheme, setSelectedPrestigeTheme] = useState<StorefrontThemeId>(() => {
    const idx = STOREFRONT_THEMES.findIndex((t) => t.id === hud.storefrontTheme);
    return STOREFRONT_THEMES[(idx + 1) % STOREFRONT_THEMES.length]?.id ?? 'tokyo_ramen';
  });

  useEffect(() => {
    const idx = STOREFRONT_THEMES.findIndex((t) => t.id === hud.storefrontTheme);
    const nextTheme = STOREFRONT_THEMES[(idx + 1) % STOREFRONT_THEMES.length]?.id;
    if (nextTheme) {
      setSelectedPrestigeTheme(nextTheme);
    }
  }, [hud.storefrontTheme]);

  const commitDinerName = () => {
    setEditingName(false);
    const trimmed = nameDraft.trim();
    if (trimmed) {
      onSetDinerName(trimmed);
    } else {
      setNameDraft(hud.dinerName);
    }
  };

  const handleSnapshotClick = () => {
    const ok = onDownloadSnapshot();
    if (ok) {
      setSnapshotSaved(true);
      window.setTimeout(() => setSnapshotSaved(false), 1800);
    }
  };

  const formatTimer = (sec: number) => {
    const clamped = Math.max(0, Math.ceil(sec));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleCopySave = async () => {
    const code = onExportSave();
    setExportedCode(code);
    try {
      await navigator.clipboard.writeText(code);
      setBackupMessage({ kind: 'ok', text: 'Save code copied to clipboard.' });
    } catch {
      setBackupMessage({ kind: 'ok', text: 'Save code generated below — select and copy.' });
    }
  };

  const handleLoadSave = () => {
    const ok = onImportSave(importCode);
    if (ok) {
      setImportCode('');
      setExportedCode('');
      setBackupMessage({ kind: 'ok', text: 'Save loaded!' });
    } else {
      setBackupMessage({ kind: 'err', text: 'Invalid save code. Paste a full CSD1:... string.' });
    }
  };

  const dishIcons = useMemo<Record<DishType, string>>(
    () => ({
      burger: getDishDataUrl('burger'),
      ramen: getDishDataUrl('ramen'),
      coffee: getDishDataUrl('coffee'),
    }),
    []
  );

  const barDishIcons = useMemo<Record<BarDishType, string>>(
    () => ({
      craft_beer: getBarDishDataUrl('craft_beer'),
      mojito: getBarDishDataUrl('mojito'),
      fries: getBarDishDataUrl('fries'),
      negroni: getBarDishDataUrl('negroni'),
      wings: getBarDishDataUrl('wings'),
      sliders: getBarDishDataUrl('sliders'),
    }),
    []
  );

  const currentChefTier =
    CHEF_SPEED_TIERS[hud.upgrades.chefSpeedLevel - 1] ?? CHEF_SPEED_TIERS[0];
  const nextChefTier = CHEF_SPEED_TIERS[hud.upgrades.chefSpeedLevel] ?? null;

  const currentMenuTier =
    MENU_TIERS[hud.upgrades.menuLevel - 1] ?? MENU_TIERS[0];
  const nextMenuTier = MENU_TIERS[hud.upgrades.menuLevel] ?? null;

  const currentTableTier =
    TABLE_TIERS[hud.upgrades.tableLevel - 1] ?? TABLE_TIERS[0];
  const nextTableTier = TABLE_TIERS[hud.upgrades.tableLevel] ?? null;

  const currentStoveTier =
    STOVE_TIERS[hud.upgrades.stoveLevel - 1] ?? STOVE_TIERS[0];
  const nextStoveTier = STOVE_TIERS[hud.upgrades.stoveLevel] ?? null;

  const currentRobotTier = getRobotTier(hud.upgrades.robotLevel);
  const nextRobotTier = hud.upgrades.robotHired
    ? (ROBOT_TIERS[hud.upgrades.robotLevel] ?? null)
    : null;

  const currentExtTier = getExterminatorTier(hud.upgrades.exterminatorLevel);
  const nextExtTier = EXTERMINATOR_TIERS[hud.upgrades.exterminatorLevel] ?? null;

  const currentBarMenuTier =
    BAR_MENU_TIERS[hud.upgrades.barMenuLevel - 1] ?? BAR_MENU_TIERS[0];
  const nextBarMenuTier = BAR_MENU_TIERS[hud.upgrades.barMenuLevel] ?? null;

  const currentBarSpeedTier = getBarSpeedTier(hud.upgrades.barSpeedLevel);
  const nextBarSpeedTier = BAR_SPEED_TIERS[hud.upgrades.barSpeedLevel] ?? null;

  const currentSoundTier = getSoundSystemTier(hud.upgrades.soundSystemLevel);
  const nextSoundTier = SOUND_SYSTEM_TIERS[hud.upgrades.soundSystemLevel + 1] ?? null;

  const currentDanceTier = getDanceFloorTier(hud.upgrades.danceFloorLevel);
  const nextDanceTier = DANCE_FLOOR_TIERS[hud.upgrades.danceFloorLevel + 1] ?? null;

  const canBuyChef = nextChefTier !== null && hud.coins >= nextChefTier.cost;
  const canHireRobot = !hud.upgrades.robotHired && hud.coins >= ROBOT_HIRE_COST;
  const canUpgradeRobot =
    hud.upgrades.robotHired &&
    nextRobotTier !== null &&
    hud.coins >= nextRobotTier.cost;
  const exterminatorAtCap = hud.exterminatorRemainingSec >= EXTERMINATOR_MAX_SHIFT_SEC;
  const canHireExterminator = !exterminatorAtCap && hud.coins >= EXTERMINATOR_HIRE_COST;
  const canUpgradeExterminator = nextExtTier !== null && hud.coins >= nextExtTier.cost;

  const cleanlinessLabel =
    hud.cleanliness >= 90
      ? 'Spotless'
      : hud.cleanliness >= 70
        ? 'Tidy'
        : hud.cleanliness >= 45
          ? 'Dusty'
          : 'Messy';

  const handleResetClick = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setConfirmReset(false);
    onReset();
  };

  const tabs: { id: DrawerTab; label: string; alert?: boolean; dot?: boolean; badge?: string }[] = [
    { id: 'upgrades', label: 'Diner', dot: hud.unseenDots.upgrades },
    {
      id: 'bar',
      label: 'Bar 2F',
      dot: hud.unseenDots.bar,
      badge: !hud.secondFloorUnlocked && hud.canUnlockSecondFloor ? 'NEW' : undefined,
    },
    {
      id: 'arcade',
      label: 'Arcade 3F',
      badge: !hud.hasArcadeFloor && hud.canUnlockArcade ? 'NEW' : undefined,
    },
    { id: 'style', label: 'Style', dot: hud.unseenDots.style },
    {
      id: 'crew',
      label: 'Crew',
      dot: hud.unseenDots.crew,
      badge:
        hud.breakRushRemainingSec > 0
          ? hud.breakRushTier === 'deep'
            ? '2.5X'
            : '2X'
          : undefined,
    },
    { id: 'care', label: 'Care', alert: hud.needsAttention },
  ];

  const repairRows: {
    key: RepairTarget;
    label: string;
    pct: number;
    cost: number;
    note: string;
  }[] = [
    {
      key: 'stoves',
      label: 'Stoves',
      pct: hud.condition.stoves,
      cost: hud.repairCosts.stoves,
      note: hud.condition.stoves < 40 ? 'Slower cooking' : 'Normal speed',
    },
    {
      key: 'tables',
      label: 'Tables',
      pct: hud.condition.tables,
      cost: hud.repairCosts.tables,
      note: hud.condition.tables < 40 ? 'Lower tips' : 'Full tips',
    },
    ...(hud.upgrades.robotHired
      ? [
          {
            key: 'robot' as const,
            label: 'TidyBot',
            pct: hud.condition.robot,
            cost: hud.repairCosts.robot,
            note: hud.condition.robot < 40 ? 'Slower cleaning' : 'Optimal speed',
          },
        ]
      : []),
    ...(hud.upgrades.secondFloorUnlocked
      ? [
          {
            key: 'bar' as const,
            label: '2F Bar & Lounge',
            pct: hud.condition.bar,
            cost: hud.repairCosts.bar,
            note: hud.condition.bar < 40 ? 'Slower mixing & lower tips' : 'Smooth service',
          },
        ]
      : []),
  ];

  const rooftopFloorTag = '4F';

  const weatherLabel =
    hud.weatherSetting === 'auto'
      ? 'Auto'
      : hud.weatherSetting === 'sunny'
        ? 'Sunny'
        : 'Rainy';

  const timeOfDayLabel =
    hud.timeOfDay === 'morning'
      ? 'Morning'
      : hud.timeOfDay === 'afternoon'
        ? 'Day'
        : hud.timeOfDay === 'sunset'
          ? 'Sunset'
          : 'Night';

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-transparent"
        />
      )}
      <aside
        id="diner-upgrades-drawer"
        aria-label="Diner Management"
        aria-hidden={!isOpen}
        className={`fixed left-1/2 top-1/2 -translate-x-1/2 z-50 flex flex-col overflow-hidden w-[min(580px,calc(100vw-32px))] max-h-[min(78vh,calc(100vh-110px))] rounded-xl border border-[#CBB49A] bg-[#FAF5EC] text-[#2B1D17] shadow-2xl transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen
            ? '-translate-y-1/2 opacity-100 pointer-events-auto'
            : '-translate-y-[47%] opacity-0 pointer-events-none'
        }`}
      >
        <div className="shrink-0 flex items-center justify-between gap-2 border-b border-[#E7DAC8] px-4 py-2.5">
        <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
          {editingName ? (
            <input
              type="text"
              value={nameDraft}
              maxLength={24}
              autoFocus
              onChange={(e) => setNameDraft(e.target.value)}
              onBlur={commitDinerName}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitDinerName();
                if (e.key === 'Escape') {
                  e.stopPropagation();
                  setNameDraft(hud.dinerName);
                  setEditingName(false);
                }
              }}
              aria-label="Edit diner name"
              className="w-36 rounded border border-[#B56822] bg-white px-1.5 py-0.5 font-pixel text-[10px] text-[#2B1D17] focus:outline-none"
            />
          ) : (
            <button
              type="button"
              onClick={() => {
                setNameDraft(hud.dinerName);
                setEditingName(true);
              }}
              title="Click to rename your diner (appears on Diner Card snapshots)"
              className="group flex items-center gap-1 rounded px-1 py-0.5 -ml-1 hover:bg-[#EDE2D2] transition-colors cursor-pointer min-w-0"
            >
              <h2 className="font-pixel text-[11px] tracking-tight text-[#2B1D17] truncate max-w-[155px]">
                {hud.dinerName}
              </h2>
              <Pencil
                size={10}
                className="shrink-0 text-[#9C8674] opacity-70 group-hover:opacity-100"
                aria-hidden="true"
              />
            </button>
          )}
          <span
            title={`Cozy Strip Diner v${APP_VERSION}`}
            className="rounded border border-[#E2D3BE] bg-[#F3E9D8] px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[#8A7260] whitespace-nowrap"
          >
            v{APP_VERSION}
          </span>
          <span className="text-[11px] text-[#7D6655] font-mono tabular-nums whitespace-nowrap">
            Lv.{hud.level} · {timeOfDayLabel}
          </span>
          {hud.prestigeLevel > 0 && (
            <span
              title={`Branch #${hud.prestigeLevel + 1} — permanent +${hud.prestigeTipBonusPct}% tips`}
              className="rounded bg-[#EFE4D1] px-1.5 py-0.5 text-[10px] font-bold text-[#9A531C] font-mono tabular-nums whitespace-nowrap"
            >
              B{hud.prestigeLevel + 1} +{hud.prestigeTipBonusPct}%
            </span>
          )}
          {hud.hasFiveStarPlaque && (
            <span className="text-[11px] font-semibold text-[#B57B1A] font-mono tabular-nums whitespace-nowrap">
              · 5★
            </span>
          )}
          <span className="hidden sm:inline text-[11px] text-[#9C8674] font-mono tabular-nums whitespace-nowrap">
            · {hud.dishesServed} served
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onCycleWeather}
            title={`Weather: ${weatherLabel} (${hud.resolvedWeather === 'rainy' ? 'Rainy · +15% Ramen & Coffee orders' : 'Clear skies'}) — click to cycle Auto / Sunny / Rainy`}
            aria-label={`Weather: ${weatherLabel}. Click to cycle weather.`}
            className={`flex h-7 items-center gap-1 rounded-md px-1.5 font-mono text-[10px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              hud.resolvedWeather === 'rainy'
                ? 'bg-[#DCEBF2] text-[#285A75] hover:bg-[#CCE1EC]'
                : 'text-[#735D4E] hover:bg-[#EDE2D2] hover:text-[#2B1D17]'
            }`}
          >
            {hud.weatherSetting === 'rainy' || (hud.weatherSetting === 'auto' && hud.resolvedWeather === 'rainy') ? (
              <CloudRain size={12} className="shrink-0" aria-hidden="true" />
            ) : hud.weatherSetting === 'sunny' ? (
              <Sun size={12} className="shrink-0 text-[#C97B1C]" aria-hidden="true" />
            ) : (
              <CloudSun size={12} className="shrink-0" aria-hidden="true" />
            )}
            <span>{weatherLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleSnapshotClick}
            title="Download shareable Diner Card PNG snapshot"
            aria-label="Download Diner Card PNG snapshot"
            className={`flex h-7 items-center justify-center gap-1 rounded-md px-1.5 transition-colors cursor-pointer ${
              snapshotSaved
                ? 'bg-[#EEF6EC] text-[#2F7D3E]'
                : 'text-[#856E5D] hover:bg-[#EDE2D2] hover:text-[#2B1D17]'
            }`}
          >
            {snapshotSaved ? (
              <>
                <Check size={12} />
                <span className="font-mono text-[10px] font-bold">Saved</span>
              </>
            ) : (
              <Camera size={13} />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowBackup((prev) => !prev);
              setBackupMessage(null);
            }}
            title="Export or import save code (transfer to desktop app)"
            aria-label="Export or import save code"
            aria-expanded={showBackup}
            className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer ${
              showBackup
                ? 'bg-[#2B1D17] text-[#FFE27A]'
                : 'text-[#856E5D] hover:bg-[#EDE2D2] hover:text-[#2B1D17]'
            }`}
          >
            <HardDrive size={13} />
          </button>
          {confirmReset ? (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetClick}
                className="rounded px-2 py-1 text-[11px] font-semibold bg-[#C84737] text-white hover:bg-[#B03A2B] transition-colors whitespace-nowrap cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded px-1.5 py-1 text-[11px] font-medium text-[#6B5445] hover:bg-[#EDE2D2] transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleResetClick}
              title="Reset diner progress"
              aria-label="Reset diner progress"
              className="flex h-7 w-7 items-center justify-center rounded-md text-[#856E5D] hover:bg-[#EDE2D2] hover:text-[#2B1D17] transition-colors cursor-pointer"
            >
              <RotateCcw size={13} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close upgrades drawer"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[#856E5D] hover:bg-[#EDE2D2] hover:text-[#2B1D17] transition-colors cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {showBackup && (
        <div className="shrink-0 border-b border-[#E7DAC8] bg-[#F5EDE0] px-4 py-2.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#2B1D17]">
              Save Backup &amp; Desktop Transfer
            </span>
            <button
              type="button"
              onClick={handleCopySave}
              className="flex items-center gap-1 rounded-md bg-[#2B1D17] px-2.5 py-1 font-mono text-[11px] font-bold text-[#FFE27A] hover:bg-[#3F2A20] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Copy size={11} />
              <span>Copy Save Code</span>
            </button>
          </div>
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={importCode}
              onChange={(e) => setImportCode(e.target.value)}
              placeholder="Paste CSD1:... save code to load"
              aria-label="Paste save code"
              className="min-w-0 flex-1 rounded-md border border-[#D7C4AE] bg-white px-2 py-1 font-mono text-[11px] text-[#2B1D17] placeholder:text-[#9E8875] focus:border-[#B56822] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleLoadSave}
              disabled={!importCode.trim()}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-bold whitespace-nowrap transition-colors ${
                importCode.trim()
                  ? 'bg-[#B56822] text-white hover:bg-[#995519] cursor-pointer'
                  : 'bg-[#E5DACB] text-[#9E8875] cursor-not-allowed'
              }`}
            >
              Load
            </button>
          </div>
          {exportedCode && (
            <input
              type="text"
              readOnly
              value={exportedCode}
              onFocus={(e) => e.currentTarget.select()}
              aria-label="Exported save code"
              className="w-full rounded-md border border-[#DDD0BE] bg-[#FAF5EC] px-2 py-1 font-mono text-[10px] text-[#6B5445]"
            />
          )}
          {backupMessage && (
            <div
              className={`font-mono text-[10px] font-semibold ${
                backupMessage.kind === 'ok' ? 'text-[#2F7D3E]' : 'text-[#C63D2F]'
              }`}
            >
              {backupMessage.text}
            </div>
          )}
        </div>
      )}

      <div className="shrink-0 border-b border-[#E7DAC8] bg-[#F3EBDE] px-4 py-1.5">
        <div
          role="tablist"
          aria-label="Diner management sections"
          className="grid grid-cols-3 sm:grid-cols-6 gap-1"
        >
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  selected
                    ? 'bg-white text-[#2B1D17] shadow-[0_1px_2px_rgba(43,29,23,0.08)]'
                    : 'text-[#735D4E] hover:bg-[#EAE0D0]/70 hover:text-[#2B1D17]'
                }`}
              >
                <span>{tab.label}</span>
                {tab.id === 'bar' && !hud.secondFloorUnlocked && !hud.canUnlockSecondFloor && (
                  <Lock size={10} className="shrink-0 text-[#9B8776]" aria-hidden="true" />
                )}
                {tab.badge && (
                  <span className="font-mono text-[9px] font-bold text-[#B55422]">
                    {tab.badge}
                  </span>
                )}
                {!tab.alert && !tab.badge && tab.dot && (
                  <span
                    aria-label="New unlock"
                    className="h-1.5 w-1.5 rounded-full bg-[#D9822B] shrink-0"
                  />
                )}
                {tab.alert && (
                  <span
                    aria-label="Needs attention"
                    className="h-1.5 w-1.5 rounded-full bg-[#D14B3C]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
      {activeTab === 'upgrades' && (
        <div className="divide-y divide-[#E7DAC8] px-4">
          <div className="py-3">
            <div className="mb-2 flex items-center gap-1.5">
              <Flame size={14} className="text-[#D46B2C] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#2B1D17]">
                Tables, Menu &amp; Stoves
              </span>
              <span className="text-xs text-[#7D6655]">· Tip &amp; patience boosts</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  key: 'tables-up',
                  label: 'Tables',
                  level: `Lv.${hud.upgrades.tableLevel}/${TABLE_TIERS.length}`,
                  perk: nextTableTier
                    ? `${currentTableTier.label} → +${Math.round((nextTableTier.patienceMultiplier - 1) * 100)}% wait`
                    : `${currentTableTier.label} (+${hud.tableTipBonusPct}% tips)`,
                  sub: `${hud.rudePatienceSec}s rude wait`,
                  cost: hud.nextTableUpgradeCost,
                  onClick: onBuyTableUpgrade,
                },
                {
                  key: 'menu-up',
                  label: 'Menu',
                  level: `Lv.${hud.upgrades.menuLevel}/${MENU_TIERS.length}`,
                  perk: nextMenuTier ? nextMenuTier.title : currentMenuTier.title,
                  sub: `${hud.unlockedDishes.length}/3 dishes`,
                  cost: hud.nextMenuUpgradeCost,
                  onClick: onBuyMenu,
                },
                {
                  key: 'stoves-up',
                  label: 'Stoves',
                  level: `Lv.${hud.upgrades.stoveLevel}/${STOVE_TIERS.length}`,
                  perk: nextStoveTier
                    ? `${currentStoveTier.label} → +${Math.round((nextStoveTier.valueMultiplier - 1) * 100)}% val`
                    : `${currentStoveTier.label} (+${hud.stoveValueBonusPct}% val)`,
                  sub: `${hud.cookTimeSec.toFixed(1)}s cook`,
                  cost: hud.nextStoveUpgradeCost,
                  onClick: onBuyStoveUpgrade,
                },
              ].map((item) => {
                const maxed = item.cost === null;
                const affordable = item.cost !== null && hud.coins >= item.cost;

                return (
                  <button
                    key={item.key}
                    type="button"
                    disabled={maxed || !affordable}
                    onClick={item.onClick}
                    className={`flex flex-col items-start justify-between rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                      maxed
                        ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                        : affordable
                          ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#B78B5B] hover:bg-[#FFFBF4] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold leading-tight truncate">
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] tabular-nums text-[#7D6655] shrink-0">
                          {maxed ? <Check size={12} className="text-[#3A8446]" /> : item.level}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[10px] leading-snug text-[#6E594A] truncate">
                        {item.perk}
                      </div>
                      <div className="font-mono text-[10px] tabular-nums text-[#8B7361] truncate">
                        {item.sub}
                      </div>
                    </div>
                    <div
                      className={`mt-2 font-mono text-[11px] font-bold tabular-nums ${
                        maxed
                          ? 'text-[#3A8446]'
                          : affordable
                            ? 'text-[#B55422]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {maxed ? 'Maxed' : `$${item.cost}`}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-2 text-xs">
              {DISH_ORDER.map((dishId) => {
                const def = DISHES[dishId];
                const unlocked = hud.unlockedDishes.includes(dishId);
                const servedCount = hud.dishMastery[dishId] ?? 0;
                const stars = getDishMasteryStars(servedCount, dishId);
                const bonusPct = getDishMasteryBonusPct(servedCount, dishId);
                const nextGoal =
                  stars === 0
                    ? MASTERY_STAR_THRESHOLDS[0]
                    : stars === 1
                      ? MASTERY_STAR_THRESHOLDS[1]
                      : stars === 2
                        ? MASTERY_STAR_THRESHOLDS[2]
                        : null;

                return (
                  <div
                    key={dishId}
                    title={
                      nextGoal
                        ? `${def.name}: ${servedCount}/${nextGoal} served toward ${stars + 1}★ (${bonusPct > 0 ? `+${bonusPct}% active` : '1★ = +10%'})`
                        : `${def.name}: Mastered (${servedCount} served · +50% payout + golden sparkles)`
                    }
                    className={`flex items-center justify-between gap-1 rounded-md border px-2 py-1 ${
                      stars >= 3
                        ? 'border-[#E6C56B] bg-[#FFF9E6] text-[#2B1D17]'
                        : unlocked
                          ? 'border-[#EADFD0] bg-[#FDF9F2] text-[#2B1D17]'
                          : 'border-[#EDE4D8] bg-[#F5EFE6] text-[#9B8776] opacity-75'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <img
                        src={dishIcons[dishId]}
                        alt={def.name}
                        width={16}
                        height={14}
                        className={`pixel-canvas shrink-0 ${unlocked ? '' : 'grayscale'}`}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-[11px] font-medium truncate">
                            {dishId === 'burger' ? 'Burger' : dishId === 'ramen' ? 'Ramen' : 'Coffee'}
                          </span>
                          <span className="font-mono tabular-nums text-[10px] text-[#7D6655]">
                            {unlocked ? `$${hud.dishValues[dishId]}` : 'Lock'}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 leading-none mt-0.5">
                          <span className="font-mono text-[10px] tracking-tighter text-[#D4931E]">
                            {'★'.repeat(stars)}
                            <span className="text-[#D9CBB8]">{'★'.repeat(3 - stars)}</span>
                          </span>
                          <span className="font-mono text-[9px] tabular-nums text-[#8B7562]">
                            {nextGoal ? `${servedCount}/${nextGoal}` : '+50%'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 py-2.5">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <ChefHat size={14} className="text-[#C84B3B] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#2B1D17] whitespace-nowrap">
                  Chef Speed
                </span>
                <span className="text-xs text-[#7D6655] font-mono tabular-nums whitespace-nowrap">
                  · Lv.{hud.upgrades.chefSpeedLevel}/{CHEF_SPEED_TIERS.length}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#6E594A] font-mono tabular-nums">
                {currentChefTier.label} · {hud.cookTimeSec.toFixed(1)}s cook &amp; faster waiters
                {nextChefTier ? ' · +$2–3/day payroll' : ''}
              </p>
            </div>

            <button
              type="button"
              disabled={!canBuyChef}
              onClick={onBuyChefSpeed}
              className={`min-w-[78px] rounded-lg px-3 py-1.5 text-xs font-bold font-mono tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 ${
                nextChefTier === null
                  ? 'bg-[#EAE0D0] text-[#7D6655] cursor-default'
                  : canBuyChef
                    ? 'bg-[#2B1D17] text-[#FFE27A] hover:bg-[#3F2A20] cursor-pointer'
                    : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
              }`}
            >
              {nextChefTier ? `$${nextChefTier.cost}` : 'Maxed'}
            </button>
          </div>

          <div className="py-2.5">
            <div className="mb-2 flex items-center gap-1.5">
              <Coins size={13} className="text-[#C68A1E] shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#2B1D17]">Small Perks</span>
              <span className="text-[11px] text-[#7D6655]">· Cheap steady boosts</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(() => {
                const perks = [
                  {
                    key: 'tip-jar',
                    label: 'Tip Jar',
                    icon: Coins,
                    iconClass: 'text-[#C68A1E]',
                    level: hud.upgrades.tipJarLevel,
                    effect: `+${hud.tipJarBonusPct}% 1F · +${Math.round(hud.tipJarBonusPct * 0.5)}% 2F`,
                    cost: hud.nextTipJarCost,
                    onClick: onBuyTipJar,
                  },
                  {
                    key: 'prep-board',
                    label: 'Prep Board',
                    icon: Timer,
                    iconClass: 'text-[#2E7E94]',
                    level: hud.upgrades.prepLevel,
                    effect: `-${hud.prepSpeedBonusPct}% cook/mix · +${getPrepTipBonusPct(hud.upgrades.prepLevel)}% tips`,
                    cost: hud.nextPrepCost,
                    onClick: onBuyPrep,
                  },
                ];

                return perks.map((perk) => {
                  const Icon = perk.icon;
                  const maxed = perk.cost === null;
                  const affordable = perk.cost !== null && hud.coins >= perk.cost;

                  return (
                    <button
                      key={perk.key}
                      type="button"
                      disabled={maxed || !affordable}
                      onClick={perk.onClick}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left transition-colors duration-150 ${
                        maxed
                          ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                          : affordable
                            ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#B78B5B] hover:bg-[#FFFBF4] cursor-pointer'
                            : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <Icon size={12} className={`${perk.iconClass} shrink-0`} aria-hidden="true" />
                          <span className="text-xs font-semibold leading-tight truncate">
                            {perk.label}
                          </span>
                          <span className="font-mono text-[10px] tabular-nums text-[#7D6655] shrink-0">
                            {perk.level}/{MAX_SMALL_PERK_LEVEL}
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#6E594A] truncate">
                          {perk.effect}
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[11px] font-bold tabular-nums shrink-0 ${
                          maxed
                            ? 'text-[#3A8446]'
                            : affordable
                              ? 'text-[#B55422]'
                              : 'text-[#9B8776]'
                        }`}
                      >
                        {maxed ? 'Maxed' : `$${perk.cost}`}
                      </span>
                    </button>
                  );
                });
              })()}
            </div>
          </div>

          <div className="py-3">
            <div className="mb-2 flex items-center gap-1.5">
              <Users size={14} className="text-[#8E5B32] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#2B1D17]">Space, Staff &amp; Seating</span>
              <span className="text-xs text-[#7D6655]">· Expand room to fit more tables</span>
            </div>

            {(() => {
              const currentSpace = getSpaceTier(hud.upgrades.spaceLevel);
              const maxed = hud.nextSpaceUpgradeCost === null;
              const affordable =
                hud.nextSpaceUpgradeCost !== null && hud.coins >= hud.nextSpaceUpgradeCost;
              return (
                <button
                  type="button"
                  disabled={maxed || !affordable}
                  onClick={onBuySpace}
                  className={`mb-2 flex w-full items-center justify-between gap-3 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                    maxed
                      ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                      : affordable
                        ? 'border-[#C9A87C] bg-white text-[#2B1D17] hover:border-[#A87F4D] hover:bg-[#FFFBF4] cursor-pointer'
                        : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <Maximize2
                        size={12}
                        className={maxed ? 'text-[#3A8446] shrink-0' : 'text-[#8E5B32] shrink-0'}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold whitespace-nowrap">
                        Diner Space · {currentSpace.label}
                      </span>
                      <span className="font-mono text-[10px] tabular-nums text-[#7D6655] whitespace-nowrap">
                        Lv.{hud.upgrades.spaceLevel}/{SPACE_TIERS.length}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#6E594A] truncate">
                      {maxed
                        ? `${hud.spaceWidthPx}px (max width) · Up to ${hud.spaceMaxTables} tables`
                        : `${hud.spaceWidthPx}px · Fits ${hud.spaceMaxTables} → Next: ${hud.nextSpaceLabel} (${hud.nextSpaceMaxTables} tables, ${hud.nextSpaceWidthPx}px)`}
                    </div>
                  </div>
                  <span
                    className={`min-w-[66px] text-right font-mono text-[11px] font-bold tabular-nums shrink-0 ${
                      maxed
                        ? 'text-[#3A8446]'
                        : affordable
                          ? 'text-[#B55422]'
                          : 'text-[#9B8776]'
                    }`}
                  >
                    {maxed ? 'Maxed' : `$${hud.nextSpaceUpgradeCost}`}
                  </span>
                </button>
              );
            })()}

            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  key: 'table',
                  label: 'Add Table',
                  sub: hud.tableCapacityFull
                    ? `Full ${hud.upgrades.tableCount}/${hud.spaceMaxTables} · Need space`
                    : `${hud.upgrades.tableCount}/${hud.spaceMaxTables} seats`,
                  cost: hud.nextTableCost,
                  blockedBySpace: hud.tableCapacityFull,
                  onClick: onBuyTable,
                },
                {
                  key: 'chef',
                  label: 'Add Chef',
                  sub: `${hud.upgrades.chefCount}/${MAX_CHEFS} stoves`,
                  cost: hud.nextChefHireCost,
                  blockedBySpace: false,
                  onClick: onHireChef,
                },
                {
                  key: 'waiter',
                  label: 'Add Waiter',
                  sub: `${hud.upgrades.waiterCount}/${MAX_WAITERS} servers`,
                  cost: hud.nextWaiterHireCost,
                  blockedBySpace: false,
                  onClick: onHireWaiter,
                },
              ].map((option) => {
                const maxed = option.cost === null;
                const locked = option.blockedBySpace;
                const affordable = !locked && option.cost !== null && hud.coins >= option.cost;

                return (
                  <button
                    key={option.key}
                    type="button"
                    disabled={maxed || locked || !affordable}
                    onClick={option.onClick}
                    className={`flex flex-col items-start justify-between rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                      maxed
                        ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                        : affordable
                          ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#B78B5B] hover:bg-[#FFFBF4] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold leading-tight whitespace-nowrap truncate">
                          {option.label}
                        </span>
                        {maxed && <Check size={12} className="shrink-0 text-[#3A8446]" />}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#7A6454] truncate">
                        {option.sub}
                      </div>
                    </div>
                    <div
                      className={`mt-2 font-mono text-[11px] font-bold tabular-nums ${
                        maxed
                          ? 'text-[#3A8446]'
                          : locked
                            ? 'text-[#A0623A]'
                            : affordable
                              ? 'text-[#B55422]'
                              : 'text-[#9B8776]'
                      }`}
                    >
                      {maxed ? 'Maxed' : locked ? 'Expand' : `$${option.cost}`}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2">
              {(() => {
                const nextTrayTier =
                  hud.waiterTrayLevel < MAX_WAITER_TRAY_LEVEL
                    ? getWaiterTrayTier(hud.waiterTrayLevel + 1)
                    : null;
                const nextTakeoutTier =
                  hud.takeoutWindowLevel < MAX_TAKEOUT_WINDOW_LEVEL
                    ? getTakeoutWindowTier(hud.takeoutWindowLevel + 1)
                    : null;
                const serviceUpgrades = [
                  {
                    key: 'waiter-tray',
                    label: 'Express Tray',
                    icon: Utensils,
                    iconClass: 'text-[#B55422]',
                    badge: `Lv.${hud.waiterTrayLevel}/${MAX_WAITER_TRAY_LEVEL}`,
                    sub: nextTrayTier
                      ? `Carry ${hud.waiterTrayCapacity} → ${nextTrayTier.capacity} plates · +$2/day/waiter`
                      : `Carries ${hud.waiterTrayCapacity} stacked plates`,
                    cost: hud.nextWaiterTrayCost,
                    onClick: onBuyWaiterTray,
                  },
                  {
                    key: 'takeout-window',
                    label: 'Takeout Window',
                    icon: Package,
                    iconClass: 'text-[#237B96]',
                    badge: `Lv.${hud.takeoutWindowLevel}/${MAX_TAKEOUT_WINDOW_LEVEL}`,
                    sub: nextTakeoutTier
                      ? hud.takeoutWindowLevel === 0
                        ? `Courier hatch · +${nextTakeoutTier.feeBonusPct}% fee`
                        : `+${hud.takeoutFeeBonusPct}% → +${nextTakeoutTier.feeBonusPct}% fee`
                      : `+${hud.takeoutFeeBonusPct}% fee · ${hud.takeoutOrdersServed} orders`,
                    cost: hud.nextTakeoutWindowCost,
                    onClick: onBuyTakeoutWindow,
                  },
                ];

                return serviceUpgrades.map((item) => {
                  const Icon = item.icon;
                  const maxed = item.cost === null;
                  const affordable = item.cost !== null && hud.coins >= item.cost;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      disabled={maxed || !affordable}
                      onClick={item.onClick}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                        maxed
                          ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                          : affordable
                            ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#B78B5B] hover:bg-[#FFFBF4] cursor-pointer'
                            : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <Icon size={12} className={`${item.iconClass} shrink-0`} aria-hidden="true" />
                          <span className="text-xs font-semibold truncate">{item.label}</span>
                          <span className="font-mono text-[10px] text-[#7D6655] whitespace-nowrap">
                            {item.badge}
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#7A6454] truncate">
                          {item.sub}
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                          maxed
                            ? 'text-[#3A8446]'
                            : affordable
                              ? 'text-[#B55422]'
                              : 'text-[#9B8776]'
                        }`}
                      >
                        {maxed ? 'Max' : `$${item.cost}`}
                      </span>
                    </button>
                  );
                });
              })()}
            </div>
          </div>

          <div className="py-3">
            {hud.secondFloorUnlocked ? (
              <button
                type="button"
                onClick={() => onTabChange('bar')}
                className="flex w-full items-center justify-between gap-2 rounded-lg border border-[#C9B3D6] bg-[#F4EEF8] px-3 py-2 text-left transition-colors hover:border-[#8C5FA6] hover:bg-[#EDE3F4] cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Wine size={14} className="text-[#7A3E91] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#2B1D17] truncate">
                      2nd Floor Bar &amp; Lounge Open
                    </div>
                    <div className="font-mono text-[10px] tabular-nums text-[#6B5478] truncate">
                      {hud.barOrdersServed} served · Sound Lv.{hud.upgrades.soundSystemLevel} · Dance Lv.{hud.upgrades.danceFloorLevel}
                    </div>
                  </div>
                </div>
                <span className="flex items-center gap-0.5 text-xs font-semibold text-[#7A3E91] whitespace-nowrap shrink-0">
                  Bar Menu <ArrowUpRight size={13} />
                </span>
              </button>
            ) : (
              <button
                type="button"
                disabled={!hud.canUnlockSecondFloor}
                onClick={onUnlockSecondFloor}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition-colors duration-150 ${
                  hud.canUnlockSecondFloor
                    ? 'border-[#9B6FB0] bg-[#F6EFFA] text-[#2B1D17] hover:bg-[#EFE2F7] cursor-pointer'
                    : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {hud.level >= STAIRS_UNLOCK_LEVEL && hud.stairsSpaceMet ? (
                    <Wine size={14} className="text-[#7A3E91] shrink-0" aria-hidden="true" />
                  ) : (
                    <Lock size={14} className="text-[#8E7A6A] shrink-0" aria-hidden="true" />
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">
                      Build Stairs to 2nd Floor Bar
                    </div>
                    <div className="font-mono text-[10px] tabular-nums text-[#7A6454] truncate">
                      {hud.level < STAIRS_UNLOCK_LEVEL
                        ? `Requires Lv.${STAIRS_UNLOCK_LEVEL} (now Lv.${hud.level}) & Space Lv.${STAIRS_MIN_SPACE_LEVEL}`
                        : !hud.stairsSpaceMet
                          ? `Requires Space Lv.${STAIRS_MIN_SPACE_LEVEL} Side Wing (now Lv.${hud.upgrades.spaceLevel})`
                          : 'Opens 2F Lounge, Bar Menu, Sound System & Dance Floor'}
                    </div>
                  </div>
                </div>
                <span
                  className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                    hud.canUnlockSecondFloor ? 'text-[#7A3E91]' : 'text-[#9B8776]'
                  }`}
                >
                  {hud.level < STAIRS_UNLOCK_LEVEL
                    ? `Lv.${STAIRS_UNLOCK_LEVEL}`
                    : !hud.stairsSpaceMet
                      ? `Space ${STAIRS_MIN_SPACE_LEVEL}`
                      : `$${STAIRS_UNLOCK_COST}`}
                </span>
              </button>
            )}
          </div>

          <div className="py-3 space-y-2">
            {hud.rooftopUnlocked ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-[#BBD6B4] bg-[#EEF6EB] px-3 py-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Sprout size={15} className="text-[#3C8347] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#24452B] truncate">
                        {rooftopFloorTag} Rooftop Herb Garden Open
                      </div>
                      <div className="font-mono text-[10px] tabular-nums text-[#4E6E54] truncate">
                        ×1.{ROOFTOP_HERB_BONUS_PCT} all recipe payouts · String lights active
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleRooftopGuitarist}
                    className={`flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[10px] font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                      hud.rooftopGuitarist
                        ? 'bg-[#3C8347] text-white hover:bg-[#2F6A38]'
                        : 'bg-white border border-[#BFD2B9] text-[#4E6E54] hover:bg-[#F5FAF3]'
                    }`}
                  >
                    <Music2 size={11} aria-hidden="true" />
                    <span>{hud.rooftopGuitarist ? 'Guitarist On' : 'Guitarist Off'}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-lg border border-[#BFE0E8] bg-[#F3FBFD] px-3 py-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Droplets size={14} className="text-[#237B96] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-semibold text-[#2B1D17] truncate">
                          {rooftopFloorTag} Auto-Harvester Sprinkler
                        </span>
                        {hud.hasAutoHarvester && (
                          <Check size={11} className="shrink-0 text-[#3A8446]" />
                        )}
                      </div>
                      <div className="font-mono text-[10px] tabular-nums text-[#5A6C73] truncate">
                        {hud.hasAutoHarvester
                          ? 'Active · Auto-triggers Fresh Harvest (×1.15, 40s / 55s cd)'
                          : 'Auto-triggers Fresh Harvest (×1.15, 40s) for hands-off play'}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={hud.hasAutoHarvester || !hud.canBuyAutoHarvester}
                    onClick={onBuyAutoHarvester}
                    className={`min-w-[76px] rounded-md px-2.5 py-1 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                      hud.hasAutoHarvester
                        ? 'bg-[#EEF6EC] text-[#3A8446] cursor-default'
                        : hud.canBuyAutoHarvester
                          ? 'bg-[#2B1D17] text-[#89E7FF] hover:bg-[#3F2A20] cursor-pointer'
                          : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                    }`}
                  >
                    {hud.hasAutoHarvester ? 'Active' : `$${AUTO_HARVESTER_COST}`}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-lg border border-[#C6DAB8] bg-[#F5FAF2] px-3 py-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Sprout size={14} className="text-[#3C8347] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-semibold text-[#2B1D17] truncate">
                          {rooftopFloorTag} Rooftop Planters
                        </span>
                        <span className="font-mono text-[10px] text-[#4E6E54] whitespace-nowrap">
                          Lv.{hud.rooftopPlanterLevel}/{MAX_ROOFTOP_PLANTER_LEVEL}
                        </span>
                        {hud.rooftopPlanterLevel >= MAX_ROOFTOP_PLANTER_LEVEL && (
                          <Check size={11} className="shrink-0 text-[#3A8446]" />
                        )}
                      </div>
                      <div className="font-mono text-[10px] tabular-nums text-[#4E6E54] truncate">
                        {hud.nextRooftopPlanterCost !== null
                          ? `×1.${String(hud.rooftopPlanterBonusPct).padStart(2, '0')} → ×1.${String(hud.rooftopPlanterBonusPct + 3).padStart(2, '0')} recipes · ${hud.nextRooftopPlanterLabel}${hud.rooftopGuitarist ? ' · +$1/day guitarist' : ''}`
                          : `×1.${hud.rooftopPlanterBonusPct} all recipes · Blooming fairy vines`}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={hud.nextRooftopPlanterCost === null || !hud.canBuyRooftopPlanter}
                    onClick={onBuyRooftopPlanter}
                    className={`min-w-[76px] rounded-md px-2.5 py-1 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                      hud.nextRooftopPlanterCost === null
                        ? 'bg-[#EEF6EC] text-[#3A8446] cursor-default'
                        : hud.canBuyRooftopPlanter
                          ? 'bg-[#2B1D17] text-[#A8F5B5] hover:bg-[#3F2A20] cursor-pointer'
                          : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                    }`}
                  >
                    {hud.nextRooftopPlanterCost === null
                      ? 'Maxed'
                      : `$${hud.nextRooftopPlanterCost.toLocaleString()}`}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    {
                      key: 'telescope',
                      label: 'Brass Telescope',
                      icon: Star,
                      iconClass: 'text-[#C68A1E]',
                      owned: hud.hasTelescope,
                      canBuy: hud.canBuyTelescope,
                      cost: TELESCOPE_COST,
                      sub: 'Night stars & day skywatch tips',
                      onClick: onBuyTelescope,
                    },
                    {
                      key: 'fire-pit',
                      label: 'Cozy Fire Pit',
                      icon: Flame,
                      iconClass: 'text-[#D46224]',
                      owned: hud.hasFirePit,
                      canBuy: hud.canBuyFirePit,
                      cost: FIRE_PIT_COST,
                      sub: '+35% evening/rain patio tips & +15% visits',
                      onClick: onBuyFirePit,
                    },
                    {
                      key: 'beehive',
                      label: 'Beehive Box',
                      icon: Sun,
                      iconClass: 'text-[#C98816]',
                      owned: hud.hasBeehiveBox,
                      canBuy: hud.canBuyBeehiveBox,
                      cost: BEEHIVE_BOX_COST,
                      sub: `×1.0${GOLDEN_HONEY_BONUS_PCT} Golden Honey + Sunny drops`,
                      onClick: onBuyBeehiveBox,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        disabled={item.owned || !item.canBuy}
                        onClick={item.onClick}
                        className={`flex flex-col items-start justify-between rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                          item.owned
                            ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                            : item.canBuy
                              ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#8CB885] hover:bg-[#F7FCF6] cursor-pointer'
                              : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                        }`}
                      >
                        <div className="w-full min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="flex items-center gap-1 text-[11px] font-semibold truncate">
                              <Icon size={11} className={`${item.iconClass} shrink-0`} aria-hidden="true" />
                              <span className="truncate">{item.label}</span>
                            </span>
                            {item.owned && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                          </div>
                          <div className="mt-0.5 font-mono text-[9px] leading-tight text-[#5E6E61] line-clamp-2">
                            {item.sub}
                          </div>
                        </div>
                        <div
                          className={`mt-1.5 font-mono text-[10px] font-bold tabular-nums ${
                            item.owned
                              ? 'text-[#3A8446]'
                              : item.canBuy
                                ? 'text-[#2E7239]'
                                : 'text-[#9B8776]'
                          }`}
                        >
                          {item.owned ? 'Installed' : `$${item.cost.toLocaleString()}`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <button
                type="button"
                disabled={!hud.canUnlockRooftop}
                onClick={onUnlockRooftop}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition-colors duration-150 ${
                  hud.canUnlockRooftop
                    ? 'border-[#8CB885] bg-[#EFF8ED] text-[#2B1D17] hover:bg-[#E3F3E0] cursor-pointer'
                    : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {hud.secondFloorUnlocked && hud.rooftopMilestoneMet ? (
                    <Sprout size={14} className="text-[#3C8347] shrink-0" aria-hidden="true" />
                  ) : (
                    <Lock size={14} className="text-[#8E7A6A] shrink-0" aria-hidden="true" />
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">
                      Build {rooftopFloorTag} Rooftop Garden Patio
                    </div>
                    <div className="font-mono text-[10px] tabular-nums text-[#7A6454] truncate">
                      {!hud.secondFloorUnlocked
                        ? 'Unlock 2nd Floor Bar first'
                        : !hud.rooftopMilestoneMet
                          ? `Requires Lv.${ROOFTOP_UNLOCK_LEVEL} (now Lv.${hud.level}) or permanent automation`
                          : `String lights, +${ROOFTOP_HERB_BONUS_PCT}% herb payout & toggleable guitarist`}
                    </div>
                  </div>
                </div>
                <span
                  className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                    hud.canUnlockRooftop ? 'text-[#2E7239]' : 'text-[#9B8776]'
                  }`}
                >
                  {!hud.secondFloorUnlocked
                    ? 'Need 2F'
                    : !hud.rooftopMilestoneMet
                      ? `Lv.${ROOFTOP_UNLOCK_LEVEL}`
                      : `$${ROOFTOP_UNLOCK_COST.toLocaleString()}`}
                </span>
              </button>
            )}

            <button
              type="button"
              disabled
              aria-disabled="true"
              className="flex w-full items-center justify-between gap-3 rounded-lg border border-[#E7DAC8] bg-[#F4EDE2] px-3 py-2 text-left text-[#8E7A6A] opacity-90 cursor-not-allowed"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Lock size={14} className="text-[#8E7A6A] shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#6F5C4E] truncate">
                    Franchise · New Branch
                  </div>
                  <div className="font-mono text-[10px] tabular-nums text-[#8E7A6A] truncate">
                    Multi-branch expansion &amp; storefront themes
                  </div>
                </div>
              </div>
              <span className="rounded border border-[#DFD1BE] bg-[#ECE3D5] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#8A7665] whitespace-nowrap shrink-0">
                Locked — Coming Soon
              </span>
            </button>
          </div>
        </div>
      )}

      {activeTab === 'bar' && (
        <div className="divide-y divide-[#E7DAC8] px-4">
          {!hud.secondFloorUnlocked ? (
            <div className="py-5 text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFE4F5] text-[#7A3E91]">
                {hud.level >= STAIRS_UNLOCK_LEVEL && hud.stairsSpaceMet ? (
                  <Wine size={20} />
                ) : (
                  <Lock size={18} />
                )}
              </div>
              <h3 className="text-sm font-semibold text-[#2B1D17]">
                2nd Floor Cocktail Bar &amp; Lounge
              </h3>
              <p className="mx-auto mt-1 max-w-sm text-xs text-[#6E594A]">
                Build a staircase at Level {STAIRS_UNLOCK_LEVEL} with Space Lv.{STAIRS_MIN_SPACE_LEVEL}{' '}
                (Side Wing) to expand upward with cocktails, fingerfoods, bartenders, sound system,
                and an illuminated dance floor.
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums text-[#7D6655]">
                <span>Lv.{STAIRS_UNLOCK_LEVEL} (Now {hud.level})</span>
                <span>·</span>
                <span>Space Lv.{STAIRS_MIN_SPACE_LEVEL} (Now {hud.upgrades.spaceLevel})</span>
                <span>·</span>
                <span>${STAIRS_UNLOCK_COST}</span>
              </div>
              <button
                type="button"
                disabled={!hud.canUnlockSecondFloor}
                onClick={onUnlockSecondFloor}
                className={`mt-4 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold font-mono tabular-nums transition-colors duration-150 ${
                  hud.canUnlockSecondFloor
                    ? 'bg-[#6F3385] text-[#FFF4DE] hover:bg-[#5B286E] cursor-pointer'
                    : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                }`}
              >
                {hud.level < STAIRS_UNLOCK_LEVEL
                  ? `Reach Level ${STAIRS_UNLOCK_LEVEL} to Unlock Stairs`
                  : !hud.stairsSpaceMet
                    ? `Expand to Space Lv.${STAIRS_MIN_SPACE_LEVEL} (Side Wing) First`
                    : `Build Stairs & Open 2F Bar ($${STAIRS_UNLOCK_COST})`}
              </button>
            </div>
          ) : (
            <>
              <div className="py-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Wine size={14} className="text-[#8A3B8F] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#2B1D17]">
                      2F Drinks, Cocktails &amp; Fingerfoods
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[#7D6655]">
                    {hud.barOrdersServed} served
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      key: 'bar-menu',
                      label: 'Bar Menu',
                      level: `Lv.${hud.upgrades.barMenuLevel}/${BAR_MENU_TIERS.length}`,
                      perk: nextBarMenuTier ? nextBarMenuTier.title : currentBarMenuTier.title,
                      sub: `${hud.unlockedBarDishes.length}/6 drinks${
                        nextBarMenuTier &&
                        hud.upgrades.barMenuLevel >= hud.upgrades.barSpeedLevel
                          ? ' · +$2/day/bartender'
                          : ''
                      }`,
                      cost: hud.nextBarMenuCost,
                      onClick: onBuyBarMenu,
                    },
                    {
                      key: 'bar-speed',
                      label: 'Bar Counter',
                      level: `Lv.${hud.upgrades.barSpeedLevel}/${BAR_SPEED_TIERS.length}`,
                      perk: nextBarSpeedTier
                        ? `${currentBarSpeedTier.label} → ${nextBarSpeedTier.label}`
                        : `${currentBarSpeedTier.label} (Max)`,
                      sub: `${hud.barMixTimeSec.toFixed(1)}s mix${
                        nextBarSpeedTier &&
                        hud.upgrades.barSpeedLevel >= hud.upgrades.barMenuLevel
                          ? ' · +$2/day/bartender'
                          : ''
                      }`,
                      cost: hud.nextBarSpeedCost,
                      onClick: onBuyBarSpeed,
                    },
                  ].map((item) => {
                    const maxed = item.cost === null;
                    const affordable = item.cost !== null && hud.coins >= item.cost;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        disabled={maxed || !affordable}
                        onClick={item.onClick}
                        className={`flex flex-col items-start justify-between rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                          maxed
                            ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                            : affordable
                              ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#8A5A9E] hover:bg-[#FCF9FF] cursor-pointer'
                              : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                        }`}
                      >
                        <div className="w-full min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold truncate">{item.label}</span>
                            <span className="font-mono text-[10px] tabular-nums text-[#7D6655] shrink-0">
                              {maxed ? <Check size={12} className="text-[#3A8446]" /> : item.level}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[10px] text-[#6E594A] truncate">
                            {item.perk}
                          </div>
                          <div className="font-mono text-[10px] tabular-nums text-[#8B7361] truncate">
                            {item.sub}
                          </div>
                        </div>
                        <div
                          className={`mt-2 font-mono text-[11px] font-bold tabular-nums ${
                            maxed
                              ? 'text-[#3A8446]'
                              : affordable
                                ? 'text-[#7A3E91]'
                                : 'text-[#9B8776]'
                          }`}
                        >
                          {maxed ? 'Maxed' : `$${item.cost}`}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[11px]">
                  {BAR_DISH_ORDER.map((dishId) => {
                    const def = BAR_DISHES[dishId];
                    const unlocked = hud.unlockedBarDishes.includes(dishId);
                    const servedCount = hud.dishMastery[dishId] ?? 0;
                    const stars = getDishMasteryStars(servedCount, dishId);
                    const nextGoal =
                      stars === 0
                        ? BAR_MASTERY_STAR_THRESHOLDS[0]
                        : stars === 1
                          ? BAR_MASTERY_STAR_THRESHOLDS[1]
                          : stars === 2
                            ? BAR_MASTERY_STAR_THRESHOLDS[2]
                            : null;
                    return (
                      <div
                        key={dishId}
                        title={
                          nextGoal
                            ? `${def.name}: ${servedCount}/${nextGoal} served toward ${stars + 1}★`
                            : `${def.name}: Mastered (${servedCount} served · +50% payout)`
                        }
                        className={`flex items-center gap-1.5 rounded-md border px-1.5 py-1 min-w-0 ${
                          stars >= 3
                            ? 'border-[#E6C56B] bg-[#FFF9E6] text-[#2B1D17]'
                            : unlocked
                              ? 'border-[#EADFD0] bg-[#FDF9F2] text-[#2B1D17]'
                              : 'border-[#EDE4D8] bg-[#F5EFE6] text-[#9B8776] opacity-70'
                        }`}
                      >
                        <img
                          src={barDishIcons[dishId]}
                          alt={def.name}
                          width={14}
                          height={14}
                          className={`pixel-canvas shrink-0 ${unlocked ? '' : 'grayscale'}`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-medium truncate text-[10px]">{def.shortName}</span>
                            <span className="font-mono tabular-nums text-[10px] text-[#7D6655] shrink-0">
                              {unlocked ? `$${hud.barDishValues[dishId]}` : 'Lock'}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 leading-none mt-0.5">
                            <span className="font-mono text-[9px] tracking-tighter text-[#D4931E]">
                              {'★'.repeat(stars)}
                              <span className="text-[#D9CBB8]">{'★'.repeat(3 - stars)}</span>
                            </span>
                            <span className="font-mono text-[8px] tabular-nums text-[#8B7562]">
                              {nextGoal ? `${servedCount}/${nextGoal}` : '+50%'}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="py-3">
                <div className="mb-2 flex items-center gap-1.5">
                  <Users size={14} className="text-[#8A3B8F] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#2B1D17]">
                    Bar Stools &amp; Bartenders
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      key: 'bar-seat',
                      label: 'Add Bar Stool',
                      sub: `${hud.upgrades.barSeatCount}/${Math.min(MAX_BAR_SEATS, hud.maxBarStoolsForLayout)} bar stools${
                        hud.bouncerPermanent && hud.nextBarSeatCost !== null
                          ? ' · +$2/day bouncer'
                          : ''
                      }`,
                      cost: hud.nextBarSeatCost,
                      onClick: onBuyBarSeat,
                    },
                    {
                      key: 'bartender',
                      label: 'Hire Bartender',
                      sub: `${hud.upgrades.bartenderCount}/${MAX_BARTENDERS} mixologists`,
                      cost: hud.nextBartenderCost,
                      onClick: onHireBartender,
                    },
                  ].map((opt) => {
                    const maxed = opt.cost === null;
                    const affordable = opt.cost !== null && hud.coins >= opt.cost;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={maxed || !affordable}
                        onClick={opt.onClick}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                          maxed
                            ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                            : affordable
                              ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#8A5A9E] hover:bg-[#FCF9FF] cursor-pointer'
                              : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">{opt.label}</div>
                          <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#7A6454] truncate">
                            {opt.sub}
                          </div>
                        </div>
                        <span
                          className={`font-mono text-[11px] font-bold tabular-nums shrink-0 ${
                            maxed
                              ? 'text-[#3A8446]'
                              : affordable
                                ? 'text-[#7A3E91]'
                                : 'text-[#9B8776]'
                          }`}
                        >
                          {maxed ? 'Maxed' : `$${opt.cost}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="py-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Music2 size={14} className="text-[#8A3B8F] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#2B1D17]">
                      Sound System &amp; Dance Floor
                    </span>
                  </div>
                  {hud.activeDancers > 0 && (
                    <span className="font-mono text-[11px] tabular-nums text-[#7A3E91]">
                      {hud.activeDancers} dancing
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {(() => {
                    const maxed = nextSoundTier === null;
                    const affordable = nextSoundTier !== null && hud.coins >= nextSoundTier.cost;
                    return (
                      <button
                        type="button"
                        disabled={maxed || !affordable}
                        onClick={onBuySoundSystem}
                        className={`flex flex-col items-start justify-between rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                          maxed
                            ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                            : affordable
                              ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#8A5A9E] hover:bg-[#FCF9FF] cursor-pointer'
                              : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                        }`}
                      >
                        <div className="w-full min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="flex items-center gap-1 text-xs font-semibold truncate">
                              <Music2 size={11} className="text-[#2E7E94] shrink-0" />
                              Sound System
                            </span>
                            <span className="font-mono text-[10px] tabular-nums text-[#7D6655] shrink-0">
                              Lv.{hud.upgrades.soundSystemLevel}/{SOUND_SYSTEM_TIERS.length - 1}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[10px] font-medium text-[#59465E] truncate">
                            {currentSoundTier.label}
                          </div>
                          <div className="font-mono text-[10px] tabular-nums text-[#6E594A] truncate">
                            +{currentSoundTier.tipBonusPct}% tips · +{currentSoundTier.moodRecoveryPct}% calm
                          </div>
                          {nextSoundTier && (
                            <div className="font-mono text-[10px] tabular-nums text-[#7A3E91] truncate">
                              Next: +{nextSoundTier.tipBonusPct}% tips ({nextSoundTier.label})
                            </div>
                          )}
                        </div>
                        <div
                          className={`mt-2 font-mono text-[11px] font-bold tabular-nums ${
                            maxed
                              ? 'text-[#3A8446]'
                              : affordable
                                ? 'text-[#7A3E91]'
                                : 'text-[#9B8776]'
                          }`}
                        >
                          {maxed ? 'Maxed' : `$${nextSoundTier.cost}`}
                        </div>
                      </button>
                    );
                  })()}

                  {(() => {
                    const maxed = nextDanceTier === null;
                    const affordable = nextDanceTier !== null && hud.coins >= nextDanceTier.cost;
                    return (
                      <button
                        type="button"
                        disabled={maxed || !affordable}
                        onClick={onBuyDanceFloor}
                        className={`flex flex-col items-start justify-between rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                          maxed
                            ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                            : affordable
                              ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#8A5A9E] hover:bg-[#FCF9FF] cursor-pointer'
                              : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                        }`}
                      >
                        <div className="w-full min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="flex items-center gap-1 text-xs font-semibold truncate">
                              <Disc3 size={11} className="text-[#C44586] shrink-0" />
                              Dance Floor
                            </span>
                            <span className="font-mono text-[10px] tabular-nums text-[#7D6655] shrink-0">
                              Lv.{hud.upgrades.danceFloorLevel}/{DANCE_FLOOR_TIERS.length - 1}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[10px] font-medium text-[#59465E] truncate">
                            {currentDanceTier.label}
                          </div>
                          <div className="font-mono text-[10px] tabular-nums text-[#6E594A] truncate">
                            +{currentDanceTier.barValueBonusPct}% bar · ${currentDanceTier.danceTipBase} groove
                          </div>
                          {nextDanceTier && (
                            <div className="font-mono text-[10px] tabular-nums text-[#B53D7B] truncate">
                              Next: +{nextDanceTier.barValueBonusPct}% bar · +{nextDanceTier.patienceBonusPct}% wait
                            </div>
                          )}
                        </div>
                        <div
                          className={`mt-2 font-mono text-[11px] font-bold tabular-nums ${
                            maxed
                              ? 'text-[#3A8446]'
                              : affordable
                                ? 'text-[#B53D7B]'
                                : 'text-[#9B8776]'
                          }`}
                        >
                          {maxed ? 'Maxed' : `$${nextDanceTier.cost}`}
                        </div>
                      </button>
                    );
                  })()}
                </div>
              </div>

              <div className="py-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Shield size={14} className="text-[#564385] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#2B1D17] whitespace-nowrap">
                      2F Security · Bouncer
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[#7D6655] whitespace-nowrap">
                    {hud.bouncerPermanent
                      ? 'VIP Guard Permanent'
                      : hud.bouncerActive
                        ? `${hud.bouncerRemainingSec}s left`
                        : !hud.barRudeUnlocked
                          ? `Rowdy guests at Lv.${BAR_RUDE_UNLOCK_LEVEL}`
                          : 'Calms & bounces rowdy guests'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {(() => {
                    const covered = hud.bouncerPermanent;
                    const atCap = hud.bouncerRemainingSec >= BOUNCER_MAX_SHIFT_SEC;
                    const canHire = !covered && !atCap && hud.coins >= BOUNCER_HIRE_COST;
                    return (
                      <button
                        type="button"
                        disabled={!canHire}
                        onClick={onHireTempBouncer}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                          covered || atCap
                            ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                            : canHire
                              ? 'border-[#C5B8DF] bg-[#F7F4FC] text-[#2B1D17] hover:border-[#6F52A8] hover:bg-[#EFE9FA] cursor-pointer'
                              : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold leading-tight truncate">
                            Temp Bouncer
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#6E594A]">
                            {covered
                              ? 'Covered by VIP Guard'
                              : hud.bouncerActive
                                ? `${hud.bouncerRemainingSec}s left · +28% 2F wait`
                                : `${BOUNCER_SHIFT_DURATION_SEC}s shift · +28% 2F wait`}
                          </div>
                        </div>
                        <span
                          className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                            covered || atCap
                              ? 'text-[#3A8446]'
                              : canHire
                                ? 'text-[#5A3F91]'
                                : 'text-[#9B8776]'
                          }`}
                        >
                          {covered
                            ? 'Covered'
                            : atCap
                              ? 'Max 4m'
                              : hud.bouncerActive
                                ? `+${BOUNCER_SHIFT_DURATION_SEC}s $${BOUNCER_HIRE_COST}`
                                : `$${BOUNCER_HIRE_COST}`}
                        </span>
                      </button>
                    );
                  })()}

                  {(() => {
                    const hired = hud.bouncerPermanent;
                    const canBuy = !hired && hud.coins >= BOUNCER_PERMANENT_COST;
                    return (
                      <button
                        type="button"
                        disabled={hired || !canBuy}
                        onClick={onHirePermanentBouncer}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                          hired
                            ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                            : canBuy
                              ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#6F52A8] hover:bg-[#FCF9FF] cursor-pointer'
                              : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1 text-xs font-semibold leading-tight truncate">
                            <span>VIP Bouncer</span>
                            {hired && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#6E594A] truncate">
                            Permanent guard · No rowdy fines
                          </div>
                        </div>
                        <span
                          className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                            hired
                              ? 'text-[#3A8446]'
                              : canBuy
                                ? 'text-[#5A3F91]'
                                : 'text-[#9B8776]'
                          }`}
                        >
                          {hired ? 'Hired' : `$${BOUNCER_PERMANENT_COST}`}
                        </span>
                      </button>
                    );
                  })()}
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-[#6E594A]">
                  <span className="font-mono tabular-nums truncate">
                    {!hud.barTrashUnlocked
                      ? `2F bar trash (bottles/vomit) starts at Lv.${BAR_TRASH_UNLOCK_LEVEL}`
                      : hud.barTrashCount === 0
                        ? '2F Lounge spotless · Cleaner & TidyBot cover both floors'
                        : `${hud.barTrashCount} 2F trash (bottles/vomit) — click or hire Cleaner/TidyBot`}
                  </span>
                  <button
                    type="button"
                    onClick={() => onTabChange('style')}
                    className="font-semibold text-[#7A3E91] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Style 2F Lounge →
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'arcade' && (
        <div className="divide-y divide-[#E7DAC8] px-4">
          {!hud.hasArcadeFloor ? (
            <div className="py-5">
              <div className="rounded-xl border border-[#C6BFE0] bg-[#F2EFFA] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Gamepad2 size={16} className="text-[#593F9E] shrink-0" aria-hidden="true" />
                      <h3 className="text-sm font-bold text-[#2B1D17]">
                        3rd Floor Retro Arcade
                      </h3>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C4E73]">
                      Expand upward with a glowing self-serve retro arcade! Guests climb the left-side 2F stairs, grab tokens, play CRT cabinets, Dance Pad, Pinball &amp; Basketball for High-Score Jackpots, and boost overall mood with zero extra staff.
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#D8D1EC] bg-white px-3 py-2">
                  <div className="space-y-0.5 font-mono text-[11px] text-[#5C4E73]">
                    <div>
                      Requirement 1:{' '}
                      <span
                        className={
                          hud.secondFloorUnlocked
                            ? 'font-bold text-[#3A8446]'
                            : 'font-bold text-[#B55422]'
                        }
                      >
                        2F Bar Unlocked ({hud.secondFloorUnlocked ? 'Ready' : 'Locked'})
                      </span>
                    </div>
                    <div>
                      Requirement 2:{' '}
                      <span
                        className={
                          hud.arcadeMilestoneMet
                            ? 'font-bold text-[#3A8446]'
                            : 'font-bold text-[#B55422]'
                        }
                      >
                        Lv.{ARCADE_UNLOCK_LEVEL} or Rooftop (now Lv.{hud.level})
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!hud.canUnlockArcade}
                    onClick={onUnlockArcadeFloor}
                    className={`rounded-lg px-3.5 py-2 font-mono text-xs font-bold tabular-nums whitespace-nowrap transition-colors ${
                      hud.canUnlockArcade
                        ? 'bg-[#3B256B] text-[#7CE8FF] hover:bg-[#4B3185] cursor-pointer'
                        : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                    }`}
                  >
                    Build Arcade ${ARCADE_UNLOCK_COST.toLocaleString()}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="py-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Gamepad2 size={14} className="text-[#593F9E] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#2B1D17]">
                      3F Retro Arcade Floor
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[#6B5478]">
                    {hud.arcadePlaysCompleted.toLocaleString()} plays · {hud.activeArcadePlayers} playing
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled={
                      hud.nextArcadeCabinetCost === null ||
                      hud.coins < hud.nextArcadeCabinetCost
                    }
                    onClick={onBuyArcadeCabinet}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 ${
                      hud.nextArcadeCabinetCost === null
                        ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                        : hud.coins >= hud.nextArcadeCabinetCost
                          ? 'border-[#C6BFE0] bg-white text-[#2B1D17] hover:border-[#6A4EC2] hover:bg-[#FAF8FF] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold truncate">
                          CRT Arcade Cabinets
                        </span>
                        <span className="font-mono text-[10px] text-[#6B5478] whitespace-nowrap">
                          {hud.arcadeCabinets}/{MAX_ARCADE_CABINETS}
                        </span>
                        {hud.nextArcadeCabinetCost === null && (
                          <Check size={11} className="shrink-0 text-[#3A8446]" />
                        )}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#6E594A] truncate">
                        Spaceship, Fighter, Racing &amp; Pinball
                      </div>
                    </div>
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                        hud.nextArcadeCabinetCost === null
                          ? 'text-[#3A8446]'
                          : hud.coins >= hud.nextArcadeCabinetCost
                            ? 'text-[#593F9E]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {hud.nextArcadeCabinetCost === null
                        ? 'Maxed'
                        : `$${hud.nextArcadeCabinetCost.toLocaleString()}`}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={hud.hasClawMachine || !hud.canBuyClawMachine}
                    onClick={onBuyClawMachine}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 ${
                      hud.hasClawMachine
                        ? 'border-[#E6C0D8] bg-[#FDF1F8] text-[#6B2D52] cursor-default'
                        : hud.canBuyClawMachine
                          ? 'border-[#D9A7C7] bg-white text-[#2B1D17] hover:border-[#C24E96] hover:bg-[#FFF7FC] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold truncate">
                          Claw Machine
                        </span>
                        {hud.hasClawMachine && (
                          <Check size={11} className="shrink-0 text-[#B03C82]" />
                        )}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#6E594A] truncate">
                        Centerpiece crane · 1.6× pay &amp; 34% jackpot
                      </div>
                    </div>
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                        hud.hasClawMachine
                          ? 'text-[#B03C82]'
                          : hud.canBuyClawMachine
                            ? 'text-[#B03C82]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {hud.hasClawMachine ? 'Installed' : `$${CLAW_MACHINE_COST.toLocaleString()}`}
                    </span>
                  </button>
                </div>

                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {[
                    {
                      key: 'dance-pad',
                      label: 'Dance Pad',
                      sub: 'DDR rhythm · 1.35× pay & ♪',
                      owned: hud.hasDancePad,
                      canBuy: hud.canBuyDancePad,
                      cost: DANCE_PAD_COST,
                      onClick: onBuyDancePad,
                    },
                    {
                      key: 'pinball',
                      label: 'Pinball Deck',
                      sub: 'Neon bumpers · 1.45× pay',
                      owned: hud.hasPinballMachine,
                      canBuy: hud.canBuyPinballMachine,
                      cost: PINBALL_MACHINE_COST,
                      onClick: onBuyPinballMachine,
                    },
                    {
                      key: 'basketball',
                      label: 'Pop-a-Shot',
                      sub: '1.4× pay · +25% swish tip',
                      owned: hud.hasBasketballHoop,
                      canBuy: hud.canBuyBasketballHoop,
                      cost: BASKETBALL_HOOP_COST,
                      onClick: onBuyBasketballHoop,
                    },
                  ].map((game) => (
                    <button
                      key={game.key}
                      type="button"
                      disabled={game.owned || !game.canBuy}
                      onClick={game.onClick}
                      className={`flex flex-col items-start justify-between rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                        game.owned
                          ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                          : game.canBuy
                            ? 'border-[#C6BFE0] bg-white text-[#2B1D17] hover:border-[#6A4EC2] hover:bg-[#FAF8FF] cursor-pointer'
                            : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                      }`}
                    >
                      <div className="w-full min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[11px] font-semibold truncate">{game.label}</span>
                          {game.owned && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                        </div>
                        <div className="mt-0.5 font-mono text-[9px] leading-tight text-[#5C4E73] line-clamp-2">
                          {game.sub}
                        </div>
                      </div>
                      <div
                        className={`mt-1.5 font-mono text-[10px] font-bold tabular-nums ${
                          game.owned
                            ? 'text-[#3A8446]'
                            : game.canBuy
                              ? 'text-[#593F9E]'
                              : 'text-[#9B8776]'
                        }`}
                      >
                        {game.owned ? 'Installed' : `$${game.cost.toLocaleString()}`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={13} className="text-[#B03C82] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#2B1D17]">
                      3F Arcade Decor Perks
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#6B5478]">
                    Permanent arcade bonuses
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    disabled={hud.hasArcadeNeonSign || !hud.canBuyArcadeNeonSign}
                    onClick={onBuyArcadeNeonSign}
                    className={`flex flex-col items-start justify-between rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                      hud.hasArcadeNeonSign
                        ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                        : hud.canBuyArcadeNeonSign
                          ? 'border-[#C6BFE0] bg-white text-[#2B1D17] hover:border-[#6A4EC2] hover:bg-[#FAF8FF] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold truncate">ARCADE Neon</span>
                        {hud.hasArcadeNeonSign && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                      </div>
                      <div className="mt-0.5 font-mono text-[9px] leading-tight text-[#5C4E73]">
                        +10% arcade arrivals · Wall glow
                      </div>
                    </div>
                    <div
                      className={`mt-1.5 font-mono text-[10px] font-bold tabular-nums ${
                        hud.hasArcadeNeonSign
                          ? 'text-[#3A8446]'
                          : hud.canBuyArcadeNeonSign
                            ? 'text-[#593F9E]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {hud.hasArcadeNeonSign ? 'Active' : `$${ARCADE_NEON_SIGN_COST.toLocaleString()}`}
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={hud.hasHighScoreBoard || !hud.canBuyHighScoreBoard}
                    onClick={onBuyHighScoreBoard}
                    className={`flex flex-col items-start justify-between rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                      hud.hasHighScoreBoard
                        ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                        : hud.canBuyHighScoreBoard
                          ? 'border-[#C6BFE0] bg-white text-[#2B1D17] hover:border-[#6A4EC2] hover:bg-[#FAF8FF] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold truncate">Score Board</span>
                        {hud.hasHighScoreBoard && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                      </div>
                      <div className="mt-0.5 font-mono text-[9px] leading-tight text-[#5C4E73]">
                        +5% High-Score Jackpot chance
                      </div>
                    </div>
                    <div
                      className={`mt-1.5 font-mono text-[10px] font-bold tabular-nums ${
                        hud.hasHighScoreBoard
                          ? 'text-[#3A8446]'
                          : hud.canBuyHighScoreBoard
                            ? 'text-[#593F9E]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {hud.hasHighScoreBoard ? 'Active' : `$${HIGH_SCORE_BOARD_COST.toLocaleString()}`}
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={
                      hud.nextArcadeCarpetCost === null ||
                      hud.coins < hud.nextArcadeCarpetCost
                    }
                    onClick={onBuyArcadeCarpet}
                    className={`flex flex-col items-start justify-between rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                      hud.nextArcadeCarpetCost === null
                        ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                        : hud.coins >= hud.nextArcadeCarpetCost
                          ? 'border-[#C6BFE0] bg-white text-[#2B1D17] hover:border-[#6A4EC2] hover:bg-[#FAF8FF] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold truncate">
                          Carpet Lv.{hud.arcadeCarpetLevel}/{MAX_ARCADE_CARPET_LEVEL}
                        </span>
                        {hud.nextArcadeCarpetCost === null && (
                          <Check size={11} className="shrink-0 text-[#3A8446]" />
                        )}
                      </div>
                      <div className="mt-0.5 font-mono text-[9px] leading-tight text-[#5C4E73] truncate">
                        {hud.arcadeCarpetLabel} · +{hud.arcadeCarpetLevel * 4}% pay · +{hud.arcadeCarpetLevel * 2}% calm
                      </div>
                    </div>
                    <div
                      className={`mt-1.5 font-mono text-[10px] font-bold tabular-nums ${
                        hud.nextArcadeCarpetCost === null
                          ? 'text-[#3A8446]'
                          : hud.coins >= hud.nextArcadeCarpetCost
                            ? 'text-[#593F9E]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {hud.nextArcadeCarpetCost === null
                        ? 'Maxed'
                        : `$${hud.nextArcadeCarpetCost.toLocaleString()}`}
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={hud.hasArcadePosters || !hud.canBuyArcadePosters}
                    onClick={onBuyArcadePosters}
                    className={`flex flex-col items-start justify-between rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                      hud.hasArcadePosters
                        ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                        : hud.canBuyArcadePosters
                          ? 'border-[#C6BFE0] bg-white text-[#2B1D17] hover:border-[#6A4EC2] hover:bg-[#FAF8FF] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold truncate">Game Posters</span>
                        {hud.hasArcadePosters && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                      </div>
                      <div className="mt-0.5 font-mono text-[9px] leading-tight text-[#5C4E73]">
                        +{ARCADE_POSTERS_PAYOUT_BONUS_PCT}% Arcade payout
                      </div>
                    </div>
                    <div
                      className={`mt-1.5 font-mono text-[10px] font-bold tabular-nums ${
                        hud.hasArcadePosters
                          ? 'text-[#3A8446]'
                          : hud.canBuyArcadePosters
                            ? 'text-[#593F9E]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {hud.hasArcadePosters ? 'Placed' : `$${ARCADE_POSTERS_COST.toLocaleString()}`}
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={hud.hasGachaponTower || !hud.canBuyGachaponTower}
                    onClick={onBuyGachaponTower}
                    className={`flex flex-col items-start justify-between rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                      hud.hasGachaponTower
                        ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                        : hud.canBuyGachaponTower
                          ? 'border-[#C6BFE0] bg-white text-[#2B1D17] hover:border-[#6A4EC2] hover:bg-[#FAF8FF] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold truncate">Gachapon Tower</span>
                        {hud.hasGachaponTower && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                      </div>
                      <div className="mt-0.5 font-mono text-[9px] leading-tight text-[#5C4E73]">
                        +$4–$10 bonus capsules on exit
                      </div>
                    </div>
                    <div
                      className={`mt-1.5 font-mono text-[10px] font-bold tabular-nums ${
                        hud.hasGachaponTower
                          ? 'text-[#3A8446]'
                          : hud.canBuyGachaponTower
                            ? 'text-[#593F9E]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {hud.hasGachaponTower ? 'Placed' : `$${GACHAPON_TOWER_COST.toLocaleString()}`}
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={hud.hasNeonPalm || !hud.canBuyNeonPalm}
                    onClick={onBuyNeonPalm}
                    className={`flex flex-col items-start justify-between rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                      hud.hasNeonPalm
                        ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                        : hud.canBuyNeonPalm
                          ? 'border-[#C6BFE0] bg-white text-[#2B1D17] hover:border-[#6A4EC2] hover:bg-[#FAF8FF] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold truncate">Neon Palm</span>
                        {hud.hasNeonPalm && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                      </div>
                      <div className="mt-0.5 font-mono text-[9px] leading-tight text-[#5C4E73]">
                        +15% dwell · 2nd-round chance
                      </div>
                    </div>
                    <div
                      className={`mt-1.5 font-mono text-[10px] font-bold tabular-nums ${
                        hud.hasNeonPalm
                          ? 'text-[#3A8446]'
                          : hud.canBuyNeonPalm
                            ? 'text-[#593F9E]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {hud.hasNeonPalm ? 'Placed' : `$${NEON_PALM_COST.toLocaleString()}`}
                    </div>
                  </button>
                </div>
              </div>

              <div className="py-3">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-[#D4CBEB] bg-[#F7F4FC] px-3 py-2.5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <Coins size={13} className="text-[#C68A1E] shrink-0" aria-hidden="true" />
                      <span className="text-xs font-semibold text-[#2B1D17] truncate">
                        Cabinet Value · {hud.arcadeRevenueLabel}
                      </span>
                      <span className="font-mono text-[10px] text-[#6B5478] whitespace-nowrap">
                        Lv.{hud.arcadeRevenueLevel}/{MAX_ARCADE_REVENUE_LEVEL}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#5C4E73] truncate">
                      Base ${hud.arcadeBasePayout}/play · High-Score Jackpot +${hud.arcadeJackpotBonus} · Passive Mood +1
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={
                      hud.nextArcadeRevenueCost === null ||
                      hud.coins < hud.nextArcadeRevenueCost
                    }
                    onClick={onBuyArcadeRevenue}
                    className={`min-w-[88px] rounded-md px-2.5 py-1.5 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                      hud.nextArcadeRevenueCost === null
                        ? 'bg-[#EEF6EC] text-[#3A8446] cursor-default'
                        : hud.coins >= hud.nextArcadeRevenueCost
                          ? 'bg-[#3B256B] text-[#FFE27A] hover:bg-[#4B3185] cursor-pointer'
                          : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                    }`}
                  >
                    {hud.nextArcadeRevenueCost === null
                      ? 'Maxed'
                      : `$${hud.nextArcadeRevenueCost.toLocaleString()}`}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'style' && (
        <div className="divide-y divide-[#E7DAC8] px-4">
          <div className="space-y-2.5 py-3">
            <div className="flex items-center gap-1.5">
              <Paintbrush size={14} className="text-[#B55422] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#2B1D17]">Redecorate Diner</span>
              <span className="text-xs text-[#7D6655]">· Swap styles anytime</span>
            </div>

            <StyleGroup
              title="Wallpaper"
              options={WALLPAPER_OPTIONS}
              ownedIds={hud.upgrades.ownedStyles.wallpapers}
              activeId={hud.upgrades.activeStyles.wallpaper}
              coins={hud.coins}
              onSelect={onSelectWallpaper}
            />
            <StyleGroup
              title="Floor"
              options={FLOOR_OPTIONS}
              ownedIds={hud.upgrades.ownedStyles.floors}
              activeId={hud.upgrades.activeStyles.floor}
              coins={hud.coins}
              onSelect={onSelectFloor}
            />
            <StyleGroup
              title="Table Design"
              options={TABLE_DESIGN_OPTIONS}
              ownedIds={hud.upgrades.ownedStyles.tables}
              activeId={hud.upgrades.activeStyles.tableDesign}
              coins={hud.coins}
              onSelect={onSelectTableDesign}
            />
            <StyleGroup
              title="Staff Uniform"
              options={UNIFORM_OPTIONS}
              ownedIds={hud.upgrades.ownedStyles.uniforms}
              activeId={hud.upgrades.activeStyles.uniform}
              coins={hud.coins}
              onSelect={onSelectUniform}
            />
          </div>

          <div className="py-3">
            <div className="mb-2 flex items-center gap-1.5">
              <Cat size={14} className="text-[#D07335] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#2B1D17]">Diner Mascot</span>
              <span className="text-xs text-[#7D6655]">· Click to pet for a mood boost</span>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-lg border border-[#E5CFAF] bg-[#FFF8EC] px-3 py-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-[#2B1D17] truncate">
                    Sleepy Pixel Cat
                  </span>
                  {hud.hasDinerCat && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                </div>
                <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#7A6454] truncate">
                  {hud.hasDinerCat
                    ? `${hud.rooftopUnlocked ? 'Napping on 4F Terrace' : 'Napping in 1F Corner'} · ${hud.catPetReady ? 'Ready to pet (Mood +14 ♥)' : 'Purring happily ♥'}`
                    : 'Cozy cushion & sleepy cat · Tap anytime for a hop, ♥ & mood boost'}
                </div>
              </div>
              <button
                type="button"
                disabled={hud.hasDinerCat || !hud.canBuyDinerCat}
                onClick={onBuyDinerCat}
                className={`min-w-[82px] rounded-md px-2.5 py-1.5 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                  hud.hasDinerCat
                    ? 'bg-[#EEF6EC] text-[#3A8446] cursor-default'
                    : hud.canBuyDinerCat
                      ? 'bg-[#2B1D17] text-[#FFE27A] hover:bg-[#3F2A20] cursor-pointer'
                      : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                }`}
              >
                {hud.hasDinerCat ? 'Adopted' : `$${DINER_CAT_COST}`}
              </button>
            </div>
          </div>

          <div className="py-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Award size={14} className="text-[#C68A1E] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#2B1D17]">
                  Collectible Wall Plaques
                </span>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-[#7D6655]">
                {hud.wallPlaques.length}/{WALL_PLAQUES.length} mounted · Shown on Diner Card
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {WALL_PLAQUES.map((plaque) => {
                const owned = hud.wallPlaques.includes(plaque.id);
                const affordable = !owned && hud.coins >= plaque.cost;
                return (
                  <button
                    key={plaque.id}
                    type="button"
                    disabled={owned || !affordable}
                    onClick={() => onBuyWallPlaque(plaque.id)}
                    className={`flex flex-col items-start justify-between rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                      owned
                        ? 'border-[#E6C77A] bg-[#FFF8E4] text-[#4E3516] cursor-default'
                        : affordable
                          ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#C68A1E] hover:bg-[#FFFBF2] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold truncate">{plaque.name}</span>
                        {owned && <Check size={11} className="shrink-0 text-[#B87D1B]" />}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-[#7D6655] truncate">
                        {plaque.mountLabel}
                      </div>
                    </div>
                    <div
                      className={`mt-2 font-mono text-[11px] font-bold tabular-nums ${
                        owned
                          ? 'text-[#B87D1B]'
                          : affordable
                            ? 'text-[#B55422]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {owned ? 'Mounted' : `$${plaque.cost.toLocaleString()}`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="py-3">
            <div className="mb-2 flex items-center gap-1.5">
              <Sparkles size={14} className="text-[#3C8A7A] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#2B1D17]">Diner Decor Perks</span>
              <span className="text-xs text-[#7D6655]">· 8 live upgrades with real perks</span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {DECOR_ITEMS.map((item) => {
                const owned = hud.upgrades.decor[item.id];
                const affordable = !owned && hud.coins >= item.cost;

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={owned || !affordable}
                    onClick={() => onBuyDecor(item.id)}
                    className={`flex flex-col items-start justify-between rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                      owned
                        ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                        : affordable
                          ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#B78B5B] hover:bg-[#FFFBF4] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold leading-tight truncate">
                          {item.name}
                        </span>
                        {owned && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                      </div>
                      <div className="mt-0.5 text-[10px] leading-snug text-[#7A6454]">
                        {item.perkLabel}
                      </div>
                    </div>
                    <div
                      className={`mt-1.5 font-mono text-[11px] font-bold tabular-nums ${
                        owned
                          ? 'text-[#3A8446]'
                          : affordable
                            ? 'text-[#B55422]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {owned ? 'Placed' : `$${item.cost}`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 py-3">
            <div className="flex items-center gap-1.5">
              <Wine size={14} className="text-[#7A3E91] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#2B1D17]">2F Bar &amp; Lounge Style</span>
              <span className="text-xs text-[#7D6655]">
                {hud.secondFloorUnlocked ? '· Custom 2nd floor vibe' : `· Unlocks at Lv.${STAIRS_UNLOCK_LEVEL}`}
              </span>
            </div>

            {!hud.secondFloorUnlocked ? (
              <p className="text-xs text-[#7A6454]">
                Unlock the 2nd Floor Bar at Lv.{STAIRS_UNLOCK_LEVEL} to customize 2F lounge walls, bar counters, lighting, and decor perks.
              </p>
            ) : (
              <>
                <StyleGroup
                  title="2F Bar Wall"
                  options={BAR_WALL_OPTIONS}
                  ownedIds={hud.upgrades.ownedStyles.barWalls}
                  activeId={hud.upgrades.activeStyles.barWall}
                  coins={hud.coins}
                  onSelect={onSelectBarWall}
                />
                <StyleGroup
                  title="2F Bar Counter & Stools"
                  options={BAR_COUNTER_OPTIONS}
                  ownedIds={hud.upgrades.ownedStyles.barCounters}
                  activeId={hud.upgrades.activeStyles.barCounter}
                  coins={hud.coins}
                  onSelect={onSelectBarCounter}
                />
                <StyleGroup
                  title="2F Lounge Lighting"
                  options={BAR_LIGHTING_OPTIONS}
                  ownedIds={hud.upgrades.ownedStyles.barLightings}
                  activeId={hud.upgrades.activeStyles.barLighting}
                  coins={hud.coins}
                  onSelect={onSelectBarLighting}
                />

                <div className="pt-1">
                  <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#7A6454]">
                    2F Lounge Decor Perks
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {BAR_DECOR_ITEMS.map((item) => {
                      const owned = hud.upgrades.barDecor[item.id];
                      const affordable = !owned && hud.coins >= item.cost;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          disabled={owned || !affordable}
                          onClick={() => onBuyBarDecor(item.id)}
                          className={`flex flex-col items-start justify-between rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                            owned
                              ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                              : affordable
                                ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#8A5A9E] hover:bg-[#FCF9FF] cursor-pointer'
                                : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                          }`}
                        >
                          <div className="w-full min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[11px] font-semibold leading-tight truncate">
                                {item.name}
                              </span>
                              {owned && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                            </div>
                            <div className="mt-0.5 text-[10px] leading-snug text-[#7A6454]">
                              {item.perkLabel}
                            </div>
                          </div>
                          <div
                            className={`mt-1.5 font-mono text-[11px] font-bold tabular-nums ${
                              owned
                                ? 'text-[#3A8446]'
                                : affordable
                                  ? 'text-[#7A3E91]'
                                  : 'text-[#9B8776]'
                            }`}
                          >
                            {owned ? 'Placed' : `$${item.cost}`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="space-y-2.5 py-3">
            <div className="flex items-center gap-1.5">
              <Gamepad2 size={14} className="text-[#593F9E] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#2B1D17]">3F Arcade Decor Perks</span>
              <span className="text-xs text-[#7D6655]">
                {hud.hasArcadeFloor ? '· 6 glowing retro upgrades' : `· Unlocks at 3F Arcade`}
              </span>
            </div>

            {!hud.hasArcadeFloor ? (
              <p className="text-xs text-[#7A6454]">
                Build the 3F Retro Arcade in the Arcade 3F tab to place glowing neon signs, leaderboards, retro posters, a gachapon tower, neon palm, and upgraded carpet.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  {
                    key: 'style-arcade-neon',
                    name: 'ARCADE Neon',
                    perk: '+10% Arcade arrivals · Wall glow',
                    owned: hud.hasArcadeNeonSign,
                    canBuy: hud.canBuyArcadeNeonSign,
                    costLabel: `$${ARCADE_NEON_SIGN_COST.toLocaleString()}`,
                    ownedLabel: 'Active',
                    onClick: onBuyArcadeNeonSign,
                  },
                  {
                    key: 'style-arcade-board',
                    name: 'High-Score Board',
                    perk: '+5% High-Score Jackpot chance',
                    owned: hud.hasHighScoreBoard,
                    canBuy: hud.canBuyHighScoreBoard,
                    costLabel: `$${HIGH_SCORE_BOARD_COST.toLocaleString()}`,
                    ownedLabel: 'Active',
                    onClick: onBuyHighScoreBoard,
                  },
                  {
                    key: 'style-arcade-carpet',
                    name: `Carpet Lv.${hud.arcadeCarpetLevel}/${MAX_ARCADE_CARPET_LEVEL}`,
                    perk: `${hud.arcadeCarpetLabel} · +${hud.arcadeCarpetLevel * 4}% pay`,
                    owned: hud.nextArcadeCarpetCost === null,
                    canBuy:
                      hud.nextArcadeCarpetCost !== null &&
                      hud.coins >= hud.nextArcadeCarpetCost,
                    costLabel:
                      hud.nextArcadeCarpetCost !== null
                        ? `$${hud.nextArcadeCarpetCost.toLocaleString()}`
                        : 'Maxed',
                    ownedLabel: 'Maxed',
                    onClick: onBuyArcadeCarpet,
                  },
                  {
                    key: 'style-arcade-posters',
                    name: 'Vintage Game Posters',
                    perk: `+${ARCADE_POSTERS_PAYOUT_BONUS_PCT}% Arcade payout`,
                    owned: hud.hasArcadePosters,
                    canBuy: hud.canBuyArcadePosters,
                    costLabel: `$${ARCADE_POSTERS_COST.toLocaleString()}`,
                    ownedLabel: 'Placed',
                    onClick: onBuyArcadePosters,
                  },
                  {
                    key: 'style-arcade-gachapon',
                    name: 'Coin-Op Gachapon',
                    perk: '+$4–$10 bonus capsules on exit',
                    owned: hud.hasGachaponTower,
                    canBuy: hud.canBuyGachaponTower,
                    costLabel: `$${GACHAPON_TOWER_COST.toLocaleString()}`,
                    ownedLabel: 'Placed',
                    onClick: onBuyGachaponTower,
                  },
                  {
                    key: 'style-arcade-palm',
                    name: 'Potted Neon Palm',
                    perk: '+15% dwell · 2nd-round chance',
                    owned: hud.hasNeonPalm,
                    canBuy: hud.canBuyNeonPalm,
                    costLabel: `$${NEON_PALM_COST.toLocaleString()}`,
                    ownedLabel: 'Placed',
                    onClick: onBuyNeonPalm,
                  },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    disabled={item.owned || !item.canBuy}
                    onClick={item.onClick}
                    className={`flex flex-col items-start justify-between rounded-lg border px-2 py-1.5 text-left transition-colors duration-150 ${
                      item.owned
                        ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                        : item.canBuy
                          ? 'border-[#C6BFE0] bg-white text-[#2B1D17] hover:border-[#6A4EC2] hover:bg-[#FAF8FF] cursor-pointer'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="w-full min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold leading-tight truncate">
                          {item.name}
                        </span>
                        {item.owned && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                      </div>
                      <div className="mt-0.5 text-[10px] leading-snug text-[#5C4E73]">
                        {item.perk}
                      </div>
                    </div>
                    <div
                      className={`mt-1.5 font-mono text-[11px] font-bold tabular-nums ${
                        item.owned
                          ? 'text-[#3A8446]'
                          : item.canBuy
                            ? 'text-[#593F9E]'
                            : 'text-[#9B8776]'
                      }`}
                    >
                      {item.owned ? item.ownedLabel : item.costLabel}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2.5 py-3">
            <div className="flex items-center gap-1.5">
              <Sprout size={14} className="text-[#3C8347] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#2B1D17]">4F Rooftop Patio Decor</span>
              <span className="text-xs text-[#7D6655]">
                {hud.rooftopUnlocked ? '· Tap sparkling herbs for +15% tips' : `· Unlocks at 4F Rooftop`}
              </span>
            </div>

            {!hud.rooftopUnlocked ? (
              <p className="text-xs text-[#7A6454]">
                Build the 4F Rooftop Garden Patio in the Diner tab to customize open-air lighting, terrace flooring, and greenery.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div className="space-y-1">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-[#7A6454]">
                    Lighting
                  </div>
                  <div className="grid grid-cols-2 gap-1 sm:grid-cols-1">
                    {ROOFTOP_LIGHTING_OPTIONS.map((opt) => {
                      const active = hud.rooftopStyle.lighting === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onSelectRooftopStyle({ lighting: opt.id })}
                          className={`flex items-center justify-between gap-1.5 rounded-md border px-2 py-1.5 text-left text-[11px] font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#3C8347] bg-[#EEF6EB] text-[#24452B]'
                              : 'border-[#E2D4C1] bg-white text-[#5B4638] hover:bg-[#FFFBF4]'
                          }`}
                        >
                          <span className="flex items-center gap-1.5 min-w-0">
                            <span
                              className="inline-flex h-2.5 w-2.5 shrink-0 overflow-hidden rounded-sm border border-[#2C1D18]/30"
                              style={{
                                background: `linear-gradient(135deg, ${opt.swatchA} 50%, ${opt.swatchB} 50%)`,
                              }}
                              aria-hidden="true"
                            />
                            <span className="truncate">{opt.label}</span>
                          </span>
                          {active && <Check size={11} className="shrink-0 text-[#3C8347]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-[#7A6454]">
                    Flooring
                  </div>
                  <div className="grid grid-cols-2 gap-1 sm:grid-cols-1">
                    {ROOFTOP_FLOOR_OPTIONS.map((opt) => {
                      const active = hud.rooftopStyle.floor === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onSelectRooftopStyle({ floor: opt.id })}
                          className={`flex items-center justify-between gap-1.5 rounded-md border px-2 py-1.5 text-left text-[11px] font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#3C8347] bg-[#EEF6EB] text-[#24452B]'
                              : 'border-[#E2D4C1] bg-white text-[#5B4638] hover:bg-[#FFFBF4]'
                          }`}
                        >
                          <span className="flex items-center gap-1.5 min-w-0">
                            <span
                              className="inline-flex h-2.5 w-2.5 shrink-0 overflow-hidden rounded-sm border border-[#2C1D18]/30"
                              style={{
                                background: `linear-gradient(135deg, ${opt.swatchA} 50%, ${opt.swatchB} 50%)`,
                              }}
                              aria-hidden="true"
                            />
                            <span className="truncate">{opt.label}</span>
                          </span>
                          {active && <Check size={11} className="shrink-0 text-[#3C8347]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-[#7A6454]">
                    Greenery
                  </div>
                  <div className="grid grid-cols-2 gap-1 sm:grid-cols-1">
                    {ROOFTOP_GREENERY_OPTIONS.map((opt) => {
                      const active = hud.rooftopStyle.greenery === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onSelectRooftopStyle({ greenery: opt.id })}
                          className={`flex items-center justify-between gap-1.5 rounded-md border px-2 py-1.5 text-left text-[11px] font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#3C8347] bg-[#EEF6EB] text-[#24452B]'
                              : 'border-[#E2D4C1] bg-white text-[#5B4638] hover:bg-[#FFFBF4]'
                          }`}
                        >
                          <span className="flex items-center gap-1.5 min-w-0">
                            <span
                              className="inline-flex h-2.5 w-2.5 shrink-0 overflow-hidden rounded-sm border border-[#2C1D18]/30"
                              style={{
                                background: `linear-gradient(135deg, ${opt.swatchA} 50%, ${opt.swatchB} 50%)`,
                              }}
                              aria-hidden="true"
                            />
                            <span className="truncate">{opt.label}</span>
                          </span>
                          {active && <Check size={11} className="shrink-0 text-[#3C8347]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'care' && (
        <div className="divide-y divide-[#E7DAC8] px-4">
          <div className="py-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <AlertTriangle
                  size={14}
                  className={hud.unsatisfaction >= 45 ? 'text-[#D14B3C] shrink-0' : 'text-[#B57B3A] shrink-0'}
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-[#2B1D17]">Unsatisfaction Meter</span>
                <span className="text-xs font-medium text-[#7D6655]">· {hud.unsatisfactionLabel}</span>
              </div>
              <span
                className={`font-mono text-xs font-bold tabular-nums ${
                  hud.unsatisfaction >= 70
                    ? 'text-[#B63E31]'
                    : hud.unsatisfaction >= 45
                      ? 'text-[#B55422]'
                      : 'text-[#2B1D17]'
                }`}
              >
                {hud.unsatisfaction}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E7DAC8]">
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: `${hud.unsatisfaction}%`,
                  backgroundColor:
                    hud.unsatisfaction >= 70
                      ? '#D14B3C'
                      : hud.unsatisfaction >= 45
                        ? '#D9942A'
                        : hud.unsatisfaction >= 20
                          ? '#DFB03A'
                          : '#4DA862',
                }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-[#7A6454]">
              <span className="font-mono tabular-nums">
                Walkout: -${hud.walkoutCoinPenalty} (min ${WALKOUT_COIN_FLOOR} safe) · +{UNSATISFACTION_WALKOUT_GAIN}% unhappy
              </span>
              <span className="font-mono tabular-nums">
                {hud.unsatisfactionTipPenaltyPct > 0
                  ? `Active: -${hud.unsatisfactionTipPenaltyPct}% tips`
                  : 'No tip penalty'}
              </span>
            </div>
          </div>

          <div className="py-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Sparkles size={14} className="text-[#3C8A7A] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#2B1D17]">Cleanliness</span>
                <span className="text-xs font-medium text-[#7D6655]">· {cleanlinessLabel}</span>
              </div>
              <span className="font-mono text-xs font-bold tabular-nums text-[#2B1D17]">
                {hud.cleanliness}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E7DAC8]">
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: `${hud.cleanliness}%`,
                  backgroundColor: getConditionColor(hud.cleanliness),
                }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#7A6454]">
              <span className="font-mono tabular-nums">
                {hud.messCount === 0 && hud.barTrashCount === 0
                  ? 'No spills or 2F trash'
                  : hud.barTrashCount > 0
                    ? `${hud.messCount} 1F ${hud.messCount === 1 ? 'spill' : 'spills'} · ${hud.barTrashCount} 2F trash`
                    : `${hud.messCount} ${hud.messCount === 1 ? 'spill' : 'spills'} to clean`}
              </span>
              <span>Click messes or call help</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-[#3C8A9E] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#2B1D17] whitespace-nowrap">
                  Temp Cleaner
                </span>
                <span className="font-mono text-xs tabular-nums text-[#7D6655] whitespace-nowrap">
                  {hud.cleanerActive
                    ? `· ${hud.cleanerRemainingSec}s left`
                    : `· ${CLEANER_SHIFT_DURATION_SEC}s shift`}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#6E594A] font-mono tabular-nums">
                {hud.cleanerActive
                  ? 'Cleaning 1F spills & 2F bar trash · No repair cost'
                  : 'Cleans 1F spills & 2F bar trash before TidyBot'}
              </p>
            </div>

            {(() => {
              const atCap = hud.cleanerRemainingSec >= CLEANER_MAX_SHIFT_SEC;
              const affordable = !atCap && hud.coins >= CLEANER_HIRE_COST;
              return (
                <button
                  type="button"
                  disabled={!affordable}
                  onClick={onHireCleaner}
                  className={`min-w-[84px] rounded-lg px-3 py-1.5 text-xs font-bold font-mono tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    atCap
                      ? 'bg-[#EAE0D0] text-[#7D6655] cursor-default'
                      : affordable
                        ? 'bg-[#2E6F80] text-[#FAF4E8] hover:bg-[#245A68] cursor-pointer'
                        : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                  }`}
                >
                  {atCap
                    ? 'Max 4m'
                    : hud.cleanerActive
                      ? `+${CLEANER_SHIFT_DURATION_SEC}s $${CLEANER_HIRE_COST}`
                      : `Hire $${CLEANER_HIRE_COST}`}
                </button>
              );
            })()}
          </div>

          <div className="space-y-2 py-3">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Bot size={14} className="text-[#2E7E94] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#2B1D17] whitespace-nowrap">
                    {hud.upgrades.robotHired ? currentRobotTier.label : 'TidyBot (Permanent)'}
                  </span>
                  {hud.upgrades.robotHired && (
                    <span className="font-mono text-xs tabular-nums text-[#7D6655] whitespace-nowrap">
                      · Lv.{hud.upgrades.robotLevel}/{ROBOT_TIERS.length} · {hud.tidyBotCount}/{MAX_ROBOTS} bots
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[#6E594A] font-mono tabular-nums">
                  {!hud.upgrades.robotHired
                    ? 'Auto-cleans 1F spills & 2F bar trash (Lv.5+: Spotless Aura tips)'
                    : (() => {
                        const aura = getRobotSpotlessAuraPct(
                          true,
                          hud.upgrades.robotLevel,
                          hud.cleanliness
                        );
                        const auraLabel =
                          hud.upgrades.robotLevel >= 5
                            ? aura > 0
                              ? ` · +${aura}% Spotless Aura`
                              : ` · +${(hud.upgrades.robotLevel - 4) * 2}% at ≥90% clean`
                            : ' · Lv.5+ Spotless Aura';
                        return nextRobotTier
                          ? `${hud.robotCleanTimeSec.toFixed(2)}s scrub → ${nextRobotTier.cleanTimeSec.toFixed(2)}s${auraLabel}`
                          : `${hud.robotCleanTimeSec.toFixed(2)}s scrub · Max${auraLabel}`;
                      })()}
                </p>
              </div>

              {!hud.upgrades.robotHired ? (
                <button
                  type="button"
                  disabled={!canHireRobot}
                  onClick={onHireRobot}
                  className={`min-w-[84px] rounded-lg px-3 py-1.5 text-xs font-bold font-mono tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    canHireRobot
                      ? 'bg-[#2B1D17] text-[#89E7FF] hover:bg-[#3F2A20] cursor-pointer'
                      : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                  }`}
                >
                  Hire ${ROBOT_HIRE_COST}
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!canUpgradeRobot}
                  onClick={onUpgradeRobot}
                  className={`min-w-[84px] rounded-lg px-3 py-1.5 text-xs font-bold font-mono tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    nextRobotTier === null
                      ? 'bg-[#EAE0D0] text-[#7D6655] cursor-default'
                      : canUpgradeRobot
                        ? 'bg-[#2B1D17] text-[#89E7FF] hover:bg-[#3F2A20] cursor-pointer'
                        : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                  }`}
                >
                  {nextRobotTier ? `$${nextRobotTier.cost}` : 'Maxed'}
                </button>
              )}
            </div>

            {hud.upgrades.robotHired && (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-[#D8C6A8] bg-[#FCF7ED] px-2.5 py-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Bot size={12} className="text-[#B84A39] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#2B1D17] whitespace-nowrap">
                      TidyBot #2 (2nd Clean Bot)
                    </span>
                    {hud.tidyBotCount >= MAX_ROBOTS && (
                      <Check size={11} className="shrink-0 text-[#3A8446]" />
                    )}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#6E594A] truncate">
                    {hud.tidyBotCount >= MAX_ROBOTS
                      ? 'Active · Splits 1F & 2F messes with TidyBot #1 (shares upgrades)'
                      : 'Coordinates with TidyBot #1 to split 1F & 2F cleanup'}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={hud.tidyBotCount >= MAX_ROBOTS || !hud.canHireSecondRobot}
                  onClick={onHireSecondRobot}
                  className={`min-w-[82px] rounded-md px-2.5 py-1.5 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    hud.tidyBotCount >= MAX_ROBOTS
                      ? 'bg-[#EEF6EC] text-[#3A8446] cursor-default'
                      : hud.canHireSecondRobot
                        ? 'bg-[#2B1D17] text-[#FFE27A] hover:bg-[#3F2A20] cursor-pointer'
                        : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                  }`}
                >
                  {hud.tidyBotCount >= MAX_ROBOTS ? 'Active' : `$${ROBOT_2_HIRE_COST}`}
                </button>
              </div>
            )}
          </div>

          <div className="py-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <Bug size={14} className="text-[#C84B3B] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#2B1D17] whitespace-nowrap">
                  Pest Control
                </span>
                <span
                  className={`font-mono text-xs tabular-nums whitespace-nowrap ${
                    hud.pestCount > 0 ? 'font-bold text-[#B63E31]' : 'text-[#3A8446]'
                  }`}
                >
                  {hud.pestCount === 0
                    ? '· Clear'
                    : `· ${hud.ratCount} ${hud.ratCount === 1 ? 'rat' : 'rats'}, ${hud.insectCount} ${hud.insectCount === 1 ? 'bug' : 'bugs'}`}
                </span>
              </div>
              <span className="text-[11px] text-[#7A6454] whitespace-nowrap">
                {hud.level < 4
                  ? 'Bugs appear at Lv.4'
                  : hud.level === 4
                    ? 'Rats appear at Lv.5'
                    : 'Click pests to shoo'}
              </span>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={!canHireExterminator}
                onClick={onHireExterminator}
                className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                  exterminatorAtCap
                    ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                    : canHireExterminator
                      ? 'border-[#A7CEC2] bg-[#F2FBF7] text-[#2B1D17] hover:border-[#3A8466] hover:bg-[#E7F6EF] cursor-pointer'
                      : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold leading-tight truncate">
                    Temp Exterminator
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#6E594A]">
                    {hud.exterminatorActive
                      ? `Rats & bugs · ${hud.exterminatorRemainingSec}s left`
                      : `Rats & bugs · ${hud.exterminatorShiftDurationSec}s shift`}
                  </div>
                </div>
                <span
                  className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                    exterminatorAtCap
                      ? 'text-[#3A8446]'
                      : canHireExterminator
                        ? 'text-[#286B51]'
                        : 'text-[#9B8776]'
                  }`}
                >
                  {exterminatorAtCap
                    ? 'Max 4m'
                    : hud.exterminatorActive
                      ? `+${hud.exterminatorShiftDurationSec}s $${EXTERMINATOR_HIRE_COST}`
                      : `$${EXTERMINATOR_HIRE_COST}`}
                </span>
              </button>

              <button
                type="button"
                disabled={nextExtTier === null || !canUpgradeExterminator}
                onClick={onUpgradeExterminator}
                className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                  nextExtTier === null
                    ? 'border-[#C7DEC9] bg-[#EEF6EC] text-[#2D5A36] cursor-default'
                    : canUpgradeExterminator
                      ? 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:border-[#B78B5B] hover:bg-[#FFFBF4] cursor-pointer'
                      : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold leading-tight truncate">
                    {currentExtTier.label}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#7A6454]">
                    {nextExtTier
                      ? `+8s shift · -${hud.exterminatorDeterrentPct + 4}% pests · -${SONIC_REPELLER_EXT_SYNERGY_SEC.toFixed(1)}s zap${hud.repairmanPermanent ? ' · +$2/day mechanic' : ''}`
                      : `${hud.exterminatorShiftDurationSec}s shift · -${hud.exterminatorDeterrentPct}% pests · ${hud.sonicRepellerZapIntervalSec.toFixed(1)}s zap`}
                  </div>
                </div>
                <span
                  className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                    nextExtTier === null
                      ? 'text-[#3A8446]'
                      : canUpgradeExterminator
                        ? 'text-[#B55422]'
                        : 'text-[#9B8776]'
                  }`}
                >
                  {nextExtTier === null ? 'Maxed' : `$${nextExtTier.cost}`}
                </span>
              </button>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2">
              {(() => {
                const onCooldown = hud.bugTrapCooldownSec > 0;
                const full = hud.activeBugTraps >= TRAP_MAX_ACTIVE_PER_KIND;
                const canPlace = !onCooldown && !full && hud.coins >= BUG_TRAP_COST;
                return (
                  <button
                    type="button"
                    disabled={!canPlace}
                    onClick={() => onPlaceTrap('insect')}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                      canPlace
                        ? 'border-[#C2D8C9] bg-white text-[#2B1D17] hover:border-[#4B8F6A] hover:bg-[#F3FBF6] cursor-pointer'
                        : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold leading-tight">
                        Bug Trap
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#7A6454]">
                        {hud.activeBugTraps > 0
                          ? `${hud.activeBugTraps}/${TRAP_MAX_ACTIVE_PER_KIND} active · ${BUG_TRAP_CHARGES} bugs`
                          : `${BUG_TRAP_CHARGES} bugs · ${BUG_TRAP_COOLDOWN_SEC}s cd`}
                      </div>
                    </div>
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                        onCooldown
                          ? 'text-[#7D6655]'
                          : full
                            ? 'text-[#3A8446]'
                            : canPlace
                              ? 'text-[#B55422]'
                              : 'text-[#9B8776]'
                      }`}
                    >
                      {onCooldown
                        ? `${hud.bugTrapCooldownSec}s`
                        : full
                          ? 'Full'
                          : `$${BUG_TRAP_COST}`}
                    </span>
                  </button>
                );
              })()}

              {(() => {
                const onCooldown = hud.ratTrapCooldownSec > 0;
                const full = hud.activeRatTraps >= TRAP_MAX_ACTIVE_PER_KIND;
                const canPlace = !onCooldown && !full && hud.coins >= RAT_TRAP_COST;
                return (
                  <button
                    type="button"
                    disabled={!canPlace}
                    onClick={() => onPlaceTrap('rat')}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 ${
                      canPlace
                        ? 'border-[#DFC6A6] bg-white text-[#2B1D17] hover:border-[#B57B3A] hover:bg-[#FFF9F0] cursor-pointer'
                        : 'border-[#E7DAC8] bg-[#F4EDE2] text-[#8E7A6A] cursor-not-allowed'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold leading-tight">
                        Rat Trap
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#7A6454]">
                        {hud.activeRatTraps > 0
                          ? `${hud.activeRatTraps}/${TRAP_MAX_ACTIVE_PER_KIND} active · ${RAT_TRAP_CHARGES} rats`
                          : `${RAT_TRAP_CHARGES} rats · ${RAT_TRAP_COOLDOWN_SEC}s cd`}
                      </div>
                    </div>
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 ${
                        onCooldown
                          ? 'text-[#7D6655]'
                          : full
                            ? 'text-[#3A8446]'
                            : canPlace
                              ? 'text-[#B55422]'
                              : 'text-[#9B8776]'
                      }`}
                    >
                      {onCooldown
                        ? `${hud.ratTrapCooldownSec}s`
                        : full
                          ? 'Full'
                          : `$${RAT_TRAP_COST}`}
                    </span>
                  </button>
                );
              })()}
            </div>

            {(() => {
              const owned = hud.sonicRepellerOwned;
              const affordable = !owned && hud.coins >= SONIC_REPELLER_COST;
              return (
                <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-[#BFE0E8] bg-[#F3FBFD] px-2.5 py-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <Radio size={12} className="text-[#237B96] shrink-0" aria-hidden="true" />
                      <span className="text-xs font-semibold text-[#2B1D17] whitespace-nowrap">
                        Sonic Pest Repeller (Permanent)
                      </span>
                      {owned && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#5A6C73] truncate">
                      {owned
                        ? `Active: -45% pest spawns & zaps every ${hud.sonicRepellerZapIntervalSec.toFixed(1)}s`
                        : `-45% pest spawns & zaps every ${hud.sonicRepellerZapIntervalSec.toFixed(1)}s (faster w/ Exterminator)`}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={owned || !affordable}
                    onClick={onBuySonicRepeller}
                    className={`min-w-[82px] rounded-md px-2.5 py-1.5 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      owned
                        ? 'bg-[#EEF6EC] text-[#3A8446] cursor-default'
                        : affordable
                          ? 'bg-[#2B1D17] text-[#89E7FF] hover:bg-[#3F2A20] cursor-pointer'
                          : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                    }`}
                  >
                    {owned ? 'Active' : `$${SONIC_REPELLER_COST}`}
                  </button>
                </div>
              );
            })()}

            {hud.rooftopUnlocked && (
              <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-[#BBD6B4] bg-[#EEF6EB] px-2.5 py-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Droplets size={12} className="text-[#237B96] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#2B1D17] whitespace-nowrap">
                      4F Auto-Harvester Sprinkler
                    </span>
                    {hud.hasAutoHarvester && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#4E6E54] truncate">
                    {hud.hasAutoHarvester
                      ? 'Active · Auto-triggers Fresh Harvest (×1.15, 40s / 55s cd)'
                      : 'Auto-triggers 4F Fresh Harvest (×1.15) hands-free'}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={hud.hasAutoHarvester || !hud.canBuyAutoHarvester}
                  onClick={onBuyAutoHarvester}
                  className={`min-w-[82px] rounded-md px-2.5 py-1.5 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    hud.hasAutoHarvester
                      ? 'bg-[#E2F0DE] text-[#3A8446] cursor-default'
                      : hud.canBuyAutoHarvester
                        ? 'bg-[#2B1D17] text-[#89E7FF] hover:bg-[#3F2A20] cursor-pointer'
                        : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                  }`}
                >
                  {hud.hasAutoHarvester ? 'Active' : `$${AUTO_HARVESTER_COST}`}
                </button>
              </div>
            )}
          </div>

          <div className="py-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Wrench size={14} className="text-[#8E5B32] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#2B1D17]">Equipment Repairs</span>
              </div>
              {hud.repairCosts.total > 0 && (
                <button
                  type="button"
                  disabled={hud.coins < hud.repairCosts.total}
                  onClick={onRepairAll}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap transition-colors duration-150 ${
                    hud.coins >= hud.repairCosts.total
                      ? 'bg-[#2B1D17] text-[#8FF2A6] hover:bg-[#3F2A20] cursor-pointer'
                      : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                  }`}
                >
                  Repair All ${hud.repairCosts.total}
                </button>
              )}
            </div>

            <div className="mb-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {(() => {
                const permanent = hud.repairmanPermanent;
                const atCap = hud.repairmanRemainingSec >= REPAIRMAN_MAX_SHIFT_SEC;
                const affordable = !permanent && !atCap && hud.coins >= REPAIRMAN_HIRE_COST;
                return (
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-[#DEC9A6] bg-[#FFFBF2] px-2.5 py-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <Wrench size={12} className="text-[#B56822] shrink-0" aria-hidden="true" />
                        <span className="text-xs font-semibold text-[#2B1D17] whitespace-nowrap">
                          Temp Repairman
                        </span>
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#6E594A] truncate">
                        {permanent
                          ? 'Covered by Chief Mechanic'
                          : hud.repairmanActive
                            ? `${hud.repairmanRemainingSec}s left · -35% wear`
                            : `${REPAIRMAN_SHIFT_DURATION_SEC}s · fixes 1F & 2F`}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!affordable}
                      onClick={onHireRepairman}
                      className={`min-w-[74px] rounded-md px-2 py-1.5 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        permanent
                          ? 'bg-[#EEF6EC] text-[#3A8446] cursor-default'
                          : atCap
                            ? 'bg-[#EAE0D0] text-[#7D6655] cursor-default'
                            : affordable
                              ? 'bg-[#B56822] text-white hover:bg-[#995519] cursor-pointer'
                              : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                      }`}
                    >
                      {permanent
                        ? 'Covered'
                        : atCap
                          ? 'Max 4m'
                          : hud.repairmanActive
                            ? `+${REPAIRMAN_SHIFT_DURATION_SEC}s $${REPAIRMAN_HIRE_COST}`
                            : `$${REPAIRMAN_HIRE_COST}`}
                    </button>
                  </div>
                );
              })()}

              {(() => {
                const owned = hud.repairmanPermanent;
                const affordable = !owned && hud.coins >= REPAIRMAN_PERMANENT_COST;
                return (
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-[#D4C09A] bg-[#FBF4E4] px-2.5 py-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <Wrench size={12} className="text-[#8E5B32] shrink-0" aria-hidden="true" />
                        <span className="text-xs font-semibold text-[#2B1D17] whitespace-nowrap">
                          Chief Mechanic
                        </span>
                        {owned && <Check size={11} className="shrink-0 text-[#3A8446]" />}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#6E594A] truncate">
                        {owned
                          ? 'Permanent · -35% wear & +8% speed'
                          : 'Permanent · auto-fixes 1F & 2F'}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={owned || !affordable}
                      onClick={onHirePermanentRepairman}
                      className={`min-w-[74px] rounded-md px-2 py-1.5 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        owned
                          ? 'bg-[#EEF6EC] text-[#3A8446] cursor-default'
                          : affordable
                            ? 'bg-[#2B1D17] text-[#FFE27A] hover:bg-[#3F2A20] cursor-pointer'
                            : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                      }`}
                    >
                      {owned ? 'Hired' : `$${REPAIRMAN_PERMANENT_COST}`}
                    </button>
                  </div>
                );
              })()}
            </div>

            <div className="space-y-2">
              {repairRows.map((row) => {
                const needsRepair = row.cost > 0;
                const affordable = needsRepair && hud.coins >= row.cost;
                return (
                  <div
                    key={row.key}
                    className="flex items-center gap-3 rounded-lg border border-[#E7DAC8] bg-white px-2.5 py-2"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#2B1D17]">{row.label}</span>
                        <span className="font-mono text-[11px] tabular-nums text-[#6E594A]">
                          {row.pct}% · {row.note}
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#EFE5D6]">
                        <div
                          className="h-full rounded-full transition-all duration-200"
                          style={{
                            width: `${row.pct}%`,
                            backgroundColor: getConditionColor(row.pct),
                          }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!affordable}
                      onClick={() => onRepairItem(row.key)}
                      className={`min-w-[66px] rounded-md px-2 py-1 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        !needsRepair
                          ? 'bg-[#EEF6EC] text-[#3A8446] cursor-default'
                          : affordable
                            ? 'bg-[#D14B3C] text-white hover:bg-[#B83E30] cursor-pointer'
                            : 'bg-[#F4EDE2] text-[#9B8776] cursor-not-allowed'
                      }`}
                    >
                      {!needsRepair ? 'Good' : `Fix $${row.cost}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="py-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <Heart size={14} className="text-[#D44D63] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#2B1D17] truncate">
                  &ldquo;Feed the Block&rdquo; Charity Drive
                </span>
                {hud.charityMilestoneTitle && (
                  <span className="rounded border border-[#EBC0CA] bg-[#FFF1F4] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#B83B52] whitespace-nowrap shrink-0">
                    ♥ {hud.charityMilestoneTitle}
                  </span>
                )}
              </div>
              <span className="font-mono text-[11px] font-bold tabular-nums text-[#B83B52] whitespace-nowrap shrink-0">
                {hud.mealsDonated.toLocaleString()}/{hud.charityNextTarget.toLocaleString()} ♥
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-lg border border-[#E8C5CC] bg-[#FFF4F6] px-3 py-2.5">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#2B1D17]">
                  Sponsor +{DONATION_MEALS_PER_DRIVE} Neighborhood Meals
                </div>
                <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#7A5660] truncate">
                  Spreads ♥ across all floors, boosts mood &amp; stamps your Diner Card PNG
                </div>
              </div>
              <button
                type="button"
                disabled={!hud.canDonateMeals}
                onClick={onDonateFeedTheBlock}
                className={`min-w-[96px] rounded-md px-3 py-1.5 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  hud.canDonateMeals
                    ? 'bg-[#C83D58] text-white hover:bg-[#AE314A] cursor-pointer'
                    : 'bg-[#EDE3D5] text-[#9E8875] cursor-not-allowed'
                }`}
              >
                ${hud.nextDonationCost.toLocaleString()}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'crew' && (
        <div className="divide-y divide-[#E7DAC8] px-4">
          <div className="py-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Timer size={14} className="text-[#2E7D4A] shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#2B1D17]">
                  Pomodoro Focus Companion
                </span>
              </div>
              <span className="font-mono text-[11px] font-bold tabular-nums text-[#4E6E54]">
                {hud.breakRushRemainingSec > 0
                  ? `Break Rush ${hud.breakRushTier === 'deep' ? '2.5x' : '2x'} · ${formatTimer(hud.breakRushRemainingSec)}`
                  : hud.focusMode !== 'off'
                    ? `${formatTimer(hud.focusRemainingSec)} left`
                    : 'Off'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(['off', '25m', '50m'] as FocusMode[]).map((mode) => {
                const active = hud.focusMode === mode;
                const label = mode === 'off' ? 'Off' : mode === '25m' ? '25m Focus' : '50m Deep';
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onSetFocusMode(mode)}
                    className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#2E7D4A] bg-[#EAF6EE] text-[#1F5834]'
                        : 'border-[#D5C0A7] bg-white text-[#2B1D17] hover:bg-[#FFFBF4]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-[11px] text-[#6E594A]">
              25m focus → 5m Break Rush (2× Tip Jar, min +15%). 50m deep focus → 10m Break Rush (2.5× Tip Jar, min +25%). Zero penalty if ignored.
            </p>
          </div>

          <div className="py-3 space-y-2.5">
            <div className="flex items-center gap-1.5">
              <Users size={14} className="text-[#8E5B32] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#2B1D17]">Staff Customization</span>
              <span className="text-xs text-[#7D6655]">· Click staff in diner to greet</span>
            </div>

            {(
              [
                { role: 'chef' as StaffRole, title: 'Head Chef', icon: ChefHat, accent: 'text-[#C84B3B]' },
                { role: 'waiter' as StaffRole, title: 'Lead Waiter', icon: Coffee, accent: 'text-[#2E7E94]' },
                { role: 'bouncer' as StaffRole, title: 'VIP Bouncer', icon: Shield, accent: 'text-[#5A3F91]' },
              ] as const
            ).map(({ role, title, icon: RoleIcon, accent }) => {
              const member = hud.crew[role];
              return (
                <div
                  key={role}
                  className="rounded-lg border border-[#E5D7C4] bg-white p-2.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <RoleIcon size={13} className={accent} aria-hidden="true" />
                      <span className="text-xs font-semibold text-[#2B1D17]">{title}</span>
                    </div>
                    <input
                      type="text"
                      value={member.name}
                      maxLength={14}
                      onChange={(e) => onUpdateCrew(role, { name: e.target.value })}
                      aria-label={`${title} name`}
                      className="w-32 rounded border border-[#D7C4AE] bg-[#FAF5EC] px-2 py-0.5 text-xs font-medium text-[#2B1D17] focus:border-[#B56822] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1 flex-wrap">
                      {STAFF_HAT_OPTIONS.map((hat) => {
                        const selected = member.hat === hat.id;
                        return (
                          <button
                            key={hat.id}
                            type="button"
                            onClick={() => onUpdateCrew(role, { hat: hat.id })}
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#2B1D17] text-[#FFE27A]'
                                : 'bg-[#F3EBDE] text-[#6E594A] hover:bg-[#E7DAC8]'
                            }`}
                          >
                            {hat.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-1">
                      {STAFF_COLOR_PRESETS.map((preset) => {
                        const selected = member.color === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            title={`Outfit color: ${preset.label}`}
                            aria-label={`${title} outfit color ${preset.label}`}
                            onClick={() => onUpdateCrew(role, { color: preset.id })}
                            className={`h-4 w-4 rounded-full border transition-transform cursor-pointer ${
                              selected
                                ? 'border-[#2B1D17] scale-110 ring-1 ring-[#2B1D17]'
                                : 'border-[#2B1D17]/25 hover:scale-105'
                            }`}
                            style={{ backgroundColor: preset.primary }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="py-3">
            <div className="mb-2 flex items-center gap-1.5">
              <Star size={13} className="text-[#D4931E] fill-[#F4BC3F] shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#2B1D17]">VIP Regulars</span>
              <span className="text-[11px] text-[#7D6655]">· Rare visiting guests</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-[10px]">
              <div className="rounded-lg border border-[#E5D7C4] bg-[#FDF9F2] p-2">
                <div className="font-semibold text-[#2C5B7A]">Sleepy Dev</div>
                <div className="mt-0.5 text-[#6E594A]">Orders Coffee only · leaves generous 2x tip</div>
              </div>
              <div className="rounded-lg border border-[#E6C56B] bg-[#FFF9E6] p-2">
                <div className="font-semibold text-[#9C6514]">Food Critic</div>
                <div className="mt-0.5 text-[#6E594A]">Clean service → 60s +50% Coin Review</div>
              </div>
              <div className="rounded-lg border border-[#C9DEC4] bg-[#F2FAF0] p-2">
                <div className="font-semibold text-[#2F6D3C]">Cozy Regular</div>
                <div className="mt-0.5 text-[#6E594A]">Drops a cheerful +32 bonus XP burst</div>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </aside>
    </>
  );
}
