import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { DinerCanvas } from './components/DinerCanvas';
import { FloatingHudBar } from './components/FloatingHudBar';
import type { DrawerTab } from './components/UpgradesDrawer';
import { DinerEngine } from './game/engine';
import { getDinerCssHeight, PIXEL_SCALE, STRIP_CSS_HEIGHT } from './game/config';
import { downloadDinerCardSnapshot } from './game/snapshot';
import { soundEngine } from './game/sound';
import type { DecorId, HudSnapshot, ViewMode } from './game/types';

const UpgradesDrawer = lazy(() =>
  import('./components/UpgradesDrawer').then((m) => ({ default: m.UpgradesDrawer }))
);
const StatusWindow = lazy(() =>
  import('./components/StatusWindow').then((m) => ({ default: m.StatusWindow }))
);
const WelcomeModal = lazy(() =>
  import('./components/WelcomeModal').then((m) => ({ default: m.WelcomeModal }))
);

const OVERLAY_STORAGE_KEY = 'cozy_strip_diner_overlay_v1';
const VIEW_MODE_STORAGE_KEY = 'cozy_strip_diner_view_mode_v1';

function readInitialOverlayMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('overlay') === '1' || params.get('transparent') === '1') {
      return true;
    }
    return window.localStorage.getItem(OVERLAY_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function readInitialViewMode(): ViewMode {
  if (typeof window === 'undefined') return 'full';
  try {
    const stored = window.localStorage.getItem(VIEW_MODE_STORAGE_KEY);
    if (stored === 'full' || stored === 'compact' || stored === 'pill') {
      return stored;
    }
  } catch {
    // Ignore storage failures
  }
  return 'full';
}

export default function App() {
  const [engine] = useState(() => new DinerEngine(typeof window !== 'undefined' ? window.innerWidth / 2 : 640));
  const [hud, setHud] = useState<HudSnapshot>(() => engine.getHudSnapshot());
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [hasOpenedDrawer, setHasOpenedDrawer] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [hasOpenedStatus, setHasOpenedStatus] = useState(false);
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(() => !hud.hasSeenWelcomeNote);
  const [hasOpenedWelcome, setHasOpenedWelcome] = useState(() => !hud.hasSeenWelcomeNote);
  const [, setStatusTick] = useState(0);
  const [activeTab, setActiveTab] = useState<DrawerTab>('upgrades');
  const [overlayMode, setOverlayMode] = useState<boolean>(readInitialOverlayMode);
  const [viewMode, setViewMode] = useState<ViewMode>(readInitialViewMode);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const unsubscribe = engine.subscribe(setHud);
    const flushOnClose = () => {
      engine.flushSaveNow();
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        engine.flushSaveNow();
      }
    };
    window.addEventListener('beforeunload', flushOnClose);
    window.addEventListener('pagehide', flushOnClose);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('beforeunload', flushOnClose);
      window.removeEventListener('pagehide', flushOnClose);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      engine.flushSaveNow();
      unsubscribe();
    };
  }, [engine]);

  useEffect(() => {
    if (!isStatusOpen) return;
    const id = window.setInterval(() => {
      setStatusTick((t) => (t + 1) % 10000);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isStatusOpen]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    if (
      activeTab === 'upgrades' ||
      activeTab === 'bar' ||
      activeTab === 'style' ||
      activeTab === 'crew'
    ) {
      engine.markTabSeen(activeTab);
    }
  }, [engine, isDrawerOpen, activeTab]);

  useEffect(() => {
    try {
      window.localStorage.setItem(OVERLAY_STORAGE_KEY, overlayMode ? '1' : '0');
    } catch {
      // Ignore storage failures
    }
    const bg = overlayMode ? 'transparent' : '';
    document.documentElement.style.background = bg;
    document.body.style.background = bg;
    return () => {
      document.documentElement.style.background = '';
      document.body.style.background = '';
    };
  }, [overlayMode]);

  const handleDismissWelcome = () => {
    setIsWelcomeOpen(false);
    engine.dismissWelcomeNote();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isDrawerOpen) setIsDrawerOpen(false);
        if (isStatusOpen) setIsStatusOpen(false);
        if (isWelcomeOpen) {
          setIsWelcomeOpen(false);
          engine.dismissWelcomeNote();
        }
      }
    };
    const unlockAudio = () => {
      soundEngine.unlock();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', unlockAudio, { once: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', unlockAudio);
    };
  }, [engine, isDrawerOpen, isStatusOpen, isWelcomeOpen]);

  const handleOpenCare = () => {
    setIsStatusOpen(false);
    setIsWelcomeOpen(false);
    setActiveTab('care');
    setHasOpenedDrawer(true);
    setIsDrawerOpen(true);
  };

  const handleBuyChefSpeed = () => {
    engine.buyChefSpeedUpgrade();
  };

  const handleBuyMenu = () => {
    engine.buyMenuUpgrade();
  };

  const handleBuyDecor = (id: DecorId) => {
    engine.buyDecor(id);
  };

  const handleReset = () => {
    engine.resetProgress();
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(VIEW_MODE_STORAGE_KEY, viewMode);
    } catch {
      // Ignore storage failures
    }
  }, [viewMode]);

  const handleCycleViewMode = () => {
    const hasUpperFloors =
      hud.secondFloorUnlocked || hud.hasArcadeFloor || hud.rooftopUnlocked;
    setViewMode((prev) => {
      if (prev === 'full') return hasUpperFloors ? 'compact' : 'pill';
      if (prev === 'compact') return 'pill';
      return 'full';
    });
  };

  const fullCssHeight = getDinerCssHeight(
    hud.secondFloorUnlocked,
    hud.hasArcadeFloor,
    hud.rooftopUnlocked
  );
  const activeStripCssHeight =
    viewMode === 'pill'
      ? 0
      : viewMode === 'compact'
        ? STRIP_CSS_HEIGHT
        : fullCssHeight;

  const handleDownloadSnapshot = (): boolean => {
    const canvas = canvasRef.current;
    if (!canvas) return false;
    if (viewMode === 'pill') {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(PIXEL_SCALE, 0, 0, PIXEL_SCALE, 0, 0);
        ctx.imageSmoothingEnabled = false;
        engine.render(ctx, overlayMode);
      }
    }
    return downloadDinerCardSnapshot(canvas, engine.getLayout(), engine.getHudSnapshot());
  };

  return (
    <main
      className={`relative h-screen w-screen overflow-hidden ${
        overlayMode ? 'bg-transparent' : 'bg-[#F3F2EE]'
      }`}
    >
      {!overlayMode && (
        <div
          aria-hidden="true"
          style={{ bottom: `${activeStripCssHeight}px` }}
          className="pointer-events-none absolute inset-x-0 top-0 bg-[radial-gradient(#DDD9D0_1px,transparent_1px)] [background-size:24px_24px] opacity-45"
        />
      )}

      {!isDrawerOpen && hud.welcomeBackNotice && (
        <div
          role="status"
          style={{
            bottom:
              viewMode === 'pill'
                ? '58px'
                : `min(${activeStripCssHeight + 56}px, calc(100vh - 96px))`,
          }}
          className="fixed left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 rounded-full border border-[#5B4031] bg-[#2B1D17] px-3.5 py-1.5 text-xs text-[#FAF1E4] shadow-[0_6px_18px_rgba(43,29,23,0.2)] whitespace-nowrap select-none"
        >
          <span className="font-semibold text-[#FFE27A] font-mono tabular-nums">
            Welcome back! +${hud.welcomeBackNotice.coins.toLocaleString()}
          </span>
          <span className="text-[11px] text-[#C9B49F] font-mono tabular-nums">
            ({hud.welcomeBackNotice.minutes}m away)
          </span>
          <button
            type="button"
            onClick={() => engine.dismissWelcomeBack()}
            aria-label="Dismiss welcome back notice"
            className="flex h-5 w-5 items-center justify-center rounded-full text-[#C9B49F] hover:bg-[#3F2A20] hover:text-[#FAF1E4] transition-colors cursor-pointer"
          >
            <X size={12} />
          </button>
        </div>
      )}

      {!isDrawerOpen && !isStatusOpen && !hud.welcomeBackNotice && hud.payrollNotice && (
        <div
          role="status"
          style={{
            bottom:
              viewMode === 'pill'
                ? '58px'
                : `min(${activeStripCssHeight + 56}px, calc(100vh - 96px))`,
          }}
          className="fixed left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-full border border-[#5B4031] bg-[#2B1D17] px-3.5 py-1.5 text-xs text-[#FAF1E4] shadow-[0_6px_18px_rgba(43,29,23,0.2)] whitespace-nowrap select-none"
        >
          <button
            type="button"
            onClick={() => {
              setHasOpenedStatus(true);
              setIsStatusOpen(true);
              engine.dismissPayrollNotice();
            }}
            className="flex items-center gap-2 font-mono text-[11px] tabular-nums cursor-pointer hover:opacity-90"
          >
            <span className="font-semibold text-[#FFE27A]">
              Day {hud.payrollNotice.dayNumber} Payroll: -${hud.payrollNotice.payrollPaid.toLocaleString()}
            </span>
            <span className="text-[#C9B49F]">·</span>
            <span
              className={
                hud.payrollNotice.netProfit >= 0
                  ? 'font-bold text-[#9EF5AE]'
                  : 'font-bold text-[#FF8A75]'
              }
            >
              Net {hud.payrollNotice.netProfit >= 0 ? '+' : '-'}$
              {Math.abs(hud.payrollNotice.netProfit).toLocaleString()}
            </span>
          </button>
          <button
            type="button"
            onClick={() => engine.dismissPayrollNotice()}
            aria-label="Dismiss payroll notice"
            className="flex h-5 w-5 items-center justify-center rounded-full text-[#C9B49F] hover:bg-[#3F2A20] hover:text-[#FAF1E4] transition-colors cursor-pointer"
          >
            <X size={12} />
          </button>
        </div>
      )}

      <FloatingHudBar
        hud={hud}
        isDrawerOpen={isDrawerOpen}
        isStatusOpen={isStatusOpen}
        isWelcomeOpen={isWelcomeOpen}
        overlayMode={overlayMode}
        viewMode={viewMode}
        onToggleDrawer={() => {
          setIsStatusOpen(false);
          setIsWelcomeOpen(false);
          setHasOpenedDrawer(true);
          setIsDrawerOpen((prev) => !prev);
        }}
        onToggleStatus={() => {
          setIsDrawerOpen(false);
          setIsWelcomeOpen(false);
          setHasOpenedStatus(true);
          setIsStatusOpen((prev) => !prev);
        }}
        onToggleWelcome={() => {
          setIsDrawerOpen(false);
          setIsStatusOpen(false);
          setHasOpenedWelcome(true);
          setIsWelcomeOpen((prev) => {
            if (prev) {
              engine.dismissWelcomeNote();
            }
            return !prev;
          });
        }}
        onOpenCare={handleOpenCare}
        onTogglePause={() => engine.togglePause()}
        onToggleMute={() => engine.toggleMute()}
        onToggleOverlay={() => setOverlayMode((prev) => !prev)}
        onCycleViewMode={handleCycleViewMode}
        onCycleFocus={() => engine.cycleFocusMode()}
      />

      {hasOpenedDrawer && (
        <Suspense fallback={null}>
          <UpgradesDrawer
            isOpen={isDrawerOpen}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            hud={hud}
            viewMode={viewMode}
            onClose={() => setIsDrawerOpen(false)}
            onBuyChefSpeed={handleBuyChefSpeed}
            onBuyTipJar={() => engine.buyTipJarUpgrade()}
            onBuyPrep={() => engine.buyPrepUpgrade()}
            onBuyMenu={handleBuyMenu}
            onBuyTableUpgrade={() => engine.buyTableUpgrade()}
            onBuyStoveUpgrade={() => engine.buyStoveUpgrade()}
            onBuySpace={() => engine.buySpaceUpgrade()}
            onBuyTable={() => engine.buyExtraTable()}
            onHireChef={() => engine.hireExtraChef()}
            onHireWaiter={() => engine.hireExtraWaiter()}
            onBuyWaiterTray={() => engine.buyWaiterTrayUpgrade()}
            onBuyTakeoutWindow={() => engine.buyTakeoutWindowUpgrade()}
            onBuyAutoHarvester={() => engine.buyAutoHarvester()}
            onBuyDinerCat={() => engine.buyDinerCat()}
            onBuyRooftopPlanter={() => engine.buyRooftopPlanterUpgrade()}
            onBuyWallPlaque={(id) => engine.buyWallPlaque(id)}
            onDonateFeedTheBlock={() => engine.donateFeedTheBlock()}
            onBuyDecor={handleBuyDecor}
            onHireCleaner={() => engine.hireTempCleaner()}
            onHireRepairman={() => engine.hireTempRepairman()}
            onHirePermanentRepairman={() => engine.hirePermanentRepairman()}
            onHireRobot={() => engine.hireRobot()}
            onHireSecondRobot={() => engine.hireSecondRobot()}
            onUpgradeRobot={() => engine.upgradeRobot()}
            onHireExterminator={() => engine.hireExterminator()}
            onUpgradeExterminator={() => engine.upgradeExterminator()}
            onBuySonicRepeller={() => engine.buySonicRepeller()}
            onPlaceTrap={(kind) => engine.placePestTrap(kind)}
            onSelectWallpaper={(id) => engine.selectWallpaper(id)}
            onSelectFloor={(id) => engine.selectFloor(id)}
            onSelectTableDesign={(id) => engine.selectTableDesign(id)}
            onSelectUniform={(id) => engine.selectUniform(id)}
            onRepairItem={(target) => engine.repairItem(target)}
            onRepairAll={() => engine.repairAll()}
            onUnlockSecondFloor={() => engine.unlockSecondFloor()}
            onBuyBarMenu={() => engine.buyBarMenuUpgrade()}
            onBuyBarSpeed={() => engine.buyBarSpeedUpgrade()}
            onBuyBarSeat={() => engine.buyBarSeat()}
            onHireBartender={() => engine.hireBartender()}
            onBuySoundSystem={() => engine.buySoundSystemUpgrade()}
            onBuyDanceFloor={() => engine.buyDanceFloorUpgrade()}
            onHireTempBouncer={() => engine.hireTempBouncer()}
            onHirePermanentBouncer={() => engine.hirePermanentBouncer()}
            onSelectBarWall={(id) => engine.selectBarWall(id)}
            onSelectBarCounter={(id) => engine.selectBarCounter(id)}
            onSelectBarLighting={(id) => engine.selectBarLighting(id)}
            onBuyBarDecor={(id) => engine.buyBarDecor(id)}
            onExportSave={() => engine.exportSaveString()}
            onImportSave={(raw) => engine.importSaveString(raw)}
            onReset={handleReset}
            onSetDinerName={(name) => engine.setDinerName(name)}
            onCycleWeather={() => engine.cycleWeather()}
            onDownloadSnapshot={handleDownloadSnapshot}
            onSetFocusMode={(mode) => engine.setFocusMode(mode)}
            onUpdateCrew={(role, patch) => engine.updateCrewMember(role, patch)}
            onUnlockRooftop={() => engine.unlockRooftop()}
            onToggleRooftopGuitarist={() => engine.toggleRooftopGuitarist()}
            onSelectRooftopStyle={(patch) => engine.setRooftopStyle(patch)}
            onUnlockArcadeFloor={() => engine.unlockArcadeFloor()}
            onBuyArcadeCabinet={() => engine.buyArcadeCabinet()}
            onBuyClawMachine={() => engine.buyClawMachine()}
            onBuyArcadeRevenue={() => engine.buyArcadeRevenueUpgrade()}
            onBuyDancePad={() => engine.buyDancePad()}
            onBuyPinballMachine={() => engine.buyPinballMachine()}
            onBuyBasketballHoop={() => engine.buyBasketballHoop()}
            onBuyArcadeNeonSign={() => engine.buyArcadeNeonSign()}
            onBuyHighScoreBoard={() => engine.buyHighScoreBoard()}
            onBuyArcadeCarpet={() => engine.buyArcadeCarpetUpgrade()}
            onBuyArcadePosters={() => engine.buyArcadePosters()}
            onBuyGachaponTower={() => engine.buyGachaponTower()}
            onBuyNeonPalm={() => engine.buyNeonPalm()}
            onBuyTelescope={() => engine.buyTelescope()}
            onBuyFirePit={() => engine.buyFirePit()}
            onBuyBeehiveBox={() => engine.buyBeehiveBox()}
            onPrestigeNewBranch={(theme) => engine.prestigeNewBranch(theme)}
          />
        </Suspense>
      )}

      {hasOpenedStatus && (
        <Suspense fallback={null}>
          <StatusWindow
            isOpen={isStatusOpen}
            dinerName={hud.dinerName}
            report={engine.getStatusReport()}
            onClose={() => setIsStatusOpen(false)}
          />
        </Suspense>
      )}

      {hasOpenedWelcome && (
        <Suspense fallback={null}>
          <WelcomeModal
            isOpen={isWelcomeOpen}
            onDismiss={handleDismissWelcome}
          />
        </Suspense>
      )}

      <DinerCanvas
        engine={engine}
        secondFloorUnlocked={hud.secondFloorUnlocked}
        hasArcadeFloor={hud.hasArcadeFloor}
        rooftopUnlocked={hud.rooftopUnlocked}
        overlayMode={overlayMode}
        viewMode={viewMode}
        canvasRef={canvasRef}
      />
    </main>
  );
}
