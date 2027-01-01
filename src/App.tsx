import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { DinerCanvas } from './components/DinerCanvas';
import { FloatingHudBar } from './components/FloatingHudBar';
import type { DrawerTab } from './components/UpgradesDrawer';
import { DinerEngine } from './game/engine';
import { downloadDinerCardSnapshot } from './game/snapshot';
import { soundEngine } from './game/sound';
import type { DecorId, HudSnapshot } from './game/types';

const UpgradesDrawer = lazy(() =>
  import('./components/UpgradesDrawer').then((m) => ({ default: m.UpgradesDrawer }))
);

const OVERLAY_STORAGE_KEY = 'cozy_strip_diner_overlay_v1';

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

export default function App() {
  const [engine] = useState(() => new DinerEngine(typeof window !== 'undefined' ? window.innerWidth / 2 : 640));
  const [hud, setHud] = useState<HudSnapshot>(() => engine.getHudSnapshot());
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [hasOpenedDrawer, setHasOpenedDrawer] = useState(false);
  const [activeTab, setActiveTab] = useState<DrawerTab>('upgrades');
  const [overlayMode, setOverlayMode] = useState<boolean>(readInitialOverlayMode);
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false);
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
  }, [isDrawerOpen]);

  const handleOpenCare = () => {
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

  const handleDownloadSnapshot = (): boolean => {
    const canvas = canvasRef.current;
    if (!canvas) return false;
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
          className={`pointer-events-none absolute inset-0 bg-[radial-gradient(#DDD9D0_1px,transparent_1px)] [background-size:24px_24px] opacity-45 ${
            hud.rooftopUnlocked
              ? 'bottom-[408px]'
              : hud.secondFloorUnlocked
                ? 'bottom-[320px]'
                : 'bottom-[160px]'
          }`}
        />
      )}

      {!isDrawerOpen && hud.welcomeBackNotice && (
        <div
          role="status"
          className={`fixed left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 rounded-full border border-[#5B4031] bg-[#2B1D17] px-3.5 py-1.5 text-xs text-[#FAF1E4] shadow-[0_6px_18px_rgba(43,29,23,0.2)] whitespace-nowrap select-none ${
            hud.rooftopUnlocked
              ? 'bottom-[464px]'
              : hud.secondFloorUnlocked
                ? 'bottom-[376px]'
                : 'bottom-[216px]'
          }`}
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

      <FloatingHudBar
        hud={hud}
        isDrawerOpen={isDrawerOpen}
        overlayMode={overlayMode}
        onToggleDrawer={() => {
          setHasOpenedDrawer(true);
          setIsDrawerOpen((prev) => !prev);
        }}
        onOpenCare={handleOpenCare}
        onTogglePause={() => engine.togglePause()}
        onToggleMute={() => engine.toggleMute()}
        onToggleOverlay={() => setOverlayMode((prev) => !prev)}
        onCycleFocus={() => engine.cycleFocusMode()}
      />

      {hasOpenedDrawer && (
        <Suspense fallback={null}>
          <UpgradesDrawer
            isOpen={isDrawerOpen}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            hud={hud}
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
            onPrestigeNewBranch={(theme) => engine.prestigeNewBranch(theme)}
          />
        </Suspense>
      )}

      <DinerCanvas
        engine={engine}
        secondFloorUnlocked={hud.secondFloorUnlocked}
        rooftopUnlocked={hud.rooftopUnlocked}
        overlayMode={overlayMode}
        canvasRef={canvasRef}
      />
    </main>
  );
}
