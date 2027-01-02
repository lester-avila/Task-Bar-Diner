import {
  BarChart3,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  HelpCircle,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Sprout,
  Star,
  Timer,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getDinerCssHeight, STRIP_CSS_HEIGHT } from '../game/config';
import type { HudSnapshot, ViewMode } from '../game/types';

interface FloatingHudBarProps {
  hud: HudSnapshot;
  isDrawerOpen: boolean;
  isStatusOpen: boolean;
  isWelcomeOpen: boolean;
  overlayMode: boolean;
  viewMode: ViewMode;
  onToggleDrawer: () => void;
  onToggleStatus: () => void;
  onToggleWelcome: () => void;
  onOpenCare: () => void;
  onTogglePause: () => void;
  onToggleMute: () => void;
  onToggleOverlay: () => void;
  onCycleViewMode: () => void;
  onCycleFocus: () => void;
}

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function FloatingHudBar({
  hud,
  isDrawerOpen,
  isStatusOpen,
  isWelcomeOpen,
  overlayMode,
  viewMode,
  onToggleDrawer,
  onToggleStatus,
  onToggleWelcome,
  onOpenCare,
  onTogglePause,
  onToggleMute,
  onToggleOverlay,
  onCycleViewMode,
  onCycleFocus,
}: FloatingHudBarProps) {
  const xpRatio = Math.min(100, Math.round((hud.xp / Math.max(1, hud.xpForNextLevel)) * 100));
  const needsPests = hud.pestCount > 0;
  const needsBarTrash = hud.barTrashCount > 0;
  const needsClean = hud.cleanliness < 60;
  const needsRepair =
    hud.condition.stoves < 40 ||
    hud.condition.tables < 40 ||
    (hud.upgrades.robotHired && hud.condition.robot < 40) ||
    (hud.upgrades.secondFloorUnlocked && hud.condition.bar < 40);
  const careLabel = needsPests
    ? `${hud.pestCount} ${hud.pestCount === 1 ? 'pest' : 'pests'}`
    : needsRepair
      ? 'Repair'
      : needsBarTrash
        ? `${hud.barTrashCount} 2F trash`
        : 'Clean';

  const unsatBarColor =
    hud.unsatisfaction >= 70
      ? '#FF614E'
      : hud.unsatisfaction >= 45
        ? '#FFA54C'
        : hud.unsatisfaction >= 20
          ? '#F6D155'
          : '#7FD164';

  const unsatTextClass =
    hud.unsatisfaction >= 70
      ? 'text-[#FF8575]'
      : hud.unsatisfaction >= 45
        ? 'text-[#FFB86C]'
        : hud.unsatisfaction >= 20
          ? 'text-[#FFE27A]'
          : 'text-[#B4E8A5]';

  const soundTitle =
    hud.soundMode === 'normal'
      ? 'Sound: Normal — click for Quiet'
      : hud.soundMode === 'quiet'
        ? 'Sound: Quiet — click to Mute'
        : 'Sound: Muted — click for Normal';

  const breakRushMultLabel = hud.breakRushTier === 'deep' ? '2.5x' : '2x';
  const focusTitle =
    hud.breakRushRemainingSec > 0
      ? `Break Rush! ${breakRushMultLabel} Tip Jar active (${formatClock(hud.breakRushRemainingSec)} left) — click to start a new Focus block`
      : hud.focusMode === 'off'
        ? 'Focus Timer: Off — click for 25m Pomodoro'
        : hud.focusMode === '25m'
          ? `Focus Timer: 25m (${formatClock(hud.focusRemainingSec)} left) — click for 50m`
          : `Focus Timer: 50m (${formatClock(hud.focusRemainingSec)} left) — click to turn Off`;

  const hasUpperFloors =
    hud.secondFloorUnlocked || hud.hasArcadeFloor || hud.rooftopUnlocked;
  const viewModeTitle =
    viewMode === 'full'
      ? hasUpperFloors
        ? 'View: Full Diner — click for 1F Compact view'
        : 'View: Full Diner — click for Pill Bar only'
      : viewMode === 'compact'
        ? 'View: 1F Compact — click for Pill Bar only'
        : 'View: Pill Bar only — click to expand Diner';

  const fullCssHeight = getDinerCssHeight(
    hud.secondFloorUnlocked,
    hud.hasArcadeFloor,
    hud.rooftopUnlocked
  );
  const barBottomStyle =
    viewMode === 'pill'
      ? '12px'
      : viewMode === 'compact'
        ? `${STRIP_CSS_HEIGHT + 10}px`
        : `min(${fullCssHeight + 10}px, calc(100vh - 52px))`;

  return (
    <div
      role="region"
      aria-label="Diner status and controls"
      style={{ bottom: barBottomStyle }}
      className="fixed left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 max-w-[calc(100vw-16px)] overflow-x-auto [scrollbar-width:none] rounded-full border border-[#4E3529] bg-[#2B1D17] px-3 py-1.5 text-[#FAF1E4] shadow-[0_6px_18px_rgba(43,29,23,0.18)] select-none"
    >
      <div className="flex items-center gap-1.5 pl-0.5 shrink-0" title="Diner Coins">
        <svg
          width="14"
          height="14"
          viewBox="0 0 8 8"
          aria-hidden="true"
          className="shrink-0"
          shapeRendering="crispEdges"
        >
          <rect x="2" y="1" width="4" height="6" fill="#2A1A14" />
          <rect x="1" y="2" width="6" height="4" fill="#2A1A14" />
          <rect x="2" y="2" width="4" height="4" fill="#F4BC3F" />
          <rect x="3" y="2" width="1" height="4" fill="#FFE685" />
          <rect x="4" y="3" width="1" height="2" fill="#D59122" />
        </svg>
        <span className="font-mono text-xs font-bold tabular-nums tracking-tight text-[#FFE27A] whitespace-nowrap">
          ${hud.coins.toLocaleString()}
        </span>
      </div>

      <span className="h-3.5 w-px bg-[#4E3529] shrink-0" aria-hidden="true" />

      <div
        className="flex items-center gap-2 shrink-0"
        title={`Level ${hud.level} — ${hud.xp} / ${hud.xpForNextLevel} XP`}
      >
        <span className="font-pixel text-[10px] leading-none text-[#F6E4CC] whitespace-nowrap">
          Lv.{hud.level}
        </span>
        <div
          className="h-1.5 w-12 overflow-hidden rounded-full bg-[#473025]"
          role="progressbar"
          aria-valuenow={hud.xp}
          aria-valuemin={0}
          aria-valuemax={hud.xpForNextLevel}
          aria-label="Level experience progress"
        >
          <div
            className="h-full rounded-full bg-[#7FD164] transition-transform duration-200 ease-out origin-left"
            style={{ transform: `scaleX(${xpRatio / 100})` }}
          />
        </div>
        <span className="hidden sm:inline font-mono text-[11px] tabular-nums text-[#C9B49F] whitespace-nowrap">
          {hud.xp}/{hud.xpForNextLevel}
        </span>
      </div>

      <span className="h-3.5 w-px bg-[#4E3529] shrink-0" aria-hidden="true" />

      <button
        type="button"
        onClick={onOpenCare}
        title={`Unsatisfaction Meter: ${hud.unsatisfaction}% (${hud.unsatisfactionLabel})${hud.unsatisfactionTipPenaltyPct > 0 ? ` — -${hud.unsatisfactionTipPenaltyPct}% tips` : ''}`}
        className="flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90"
      >
        <span className={`font-mono text-[10px] font-bold uppercase tracking-tight ${unsatTextClass}`}>
          {hud.unsatisfaction >= 20 ? 'Unhappy' : 'Mood'}
        </span>
        <div
          className="h-1.5 w-10 overflow-hidden rounded-full bg-[#473025]"
          role="progressbar"
          aria-valuenow={hud.unsatisfaction}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Customer unsatisfaction meter"
        >
          <div
            className="h-full rounded-full transition-transform duration-200 ease-out origin-left"
            style={{
              transform: `scaleX(${Math.max(0.05, hud.unsatisfaction / 100)})`,
              backgroundColor: unsatBarColor,
            }}
          />
        </div>
        <span className={`font-mono text-[11px] font-bold tabular-nums ${unsatTextClass}`}>
          {hud.unsatisfaction}%
        </span>
      </button>

      {hud.goldenReviewRemainingSec > 0 && (
        <>
          <span className="h-3.5 w-px bg-[#4E3529] shrink-0" aria-hidden="true" />
          <span
            title={`Golden Review from Food Critic: +50% Coins for ${hud.goldenReviewRemainingSec}s`}
            className="flex items-center gap-1 font-mono text-[11px] font-bold tabular-nums text-[#FFE27A] whitespace-nowrap shrink-0"
          >
            <Star size={11} className="fill-[#FFE27A] text-[#FFE27A] shrink-0" aria-hidden="true" />
            <span>+50% {hud.goldenReviewRemainingSec}s</span>
          </span>
        </>
      )}

      {hud.freshHarvestRemainingSec > 0 && (
        <>
          <span className="h-3.5 w-px bg-[#4E3529] shrink-0" aria-hidden="true" />
          <span
            title={`Fresh Harvest from 4F Rooftop: ×1.15 recipe payouts for ${hud.freshHarvestRemainingSec}s`}
            className="flex items-center gap-1 font-mono text-[11px] font-bold tabular-nums text-[#9EF5AE] whitespace-nowrap shrink-0"
          >
            <Sprout size={11} className="text-[#9EF5AE] shrink-0" aria-hidden="true" />
            <span>+15% {hud.freshHarvestRemainingSec}s</span>
          </span>
        </>
      )}

      {hud.rushActive && !hud.paused && (
        <>
          <span className="h-3.5 w-px bg-[#4E3529] shrink-0" aria-hidden="true" />
          <span
            title="Rush Wave active: faster guests and +25% bonus tips!"
            className="font-mono text-[11px] font-bold tabular-nums text-[#FFD166] whitespace-nowrap shrink-0"
          >
            RUSH {hud.rushRemainingSec}s
          </span>
        </>
      )}

      {hud.walkouts > 0 && (
        <>
          <span className="h-3.5 w-px bg-[#4E3529] shrink-0" aria-hidden="true" />
          <span
            title={`${hud.walkouts} unhappy customer${hud.walkouts === 1 ? '' : 's'} left (-$${hud.walkoutCoinPenalty} penalty each)`}
            className="font-mono text-[11px] font-bold tabular-nums text-[#FF8778] whitespace-nowrap shrink-0"
          >
            {hud.walkouts} left
          </span>
        </>
      )}

      {(needsPests || needsClean || needsRepair || needsBarTrash) && (
        <>
          <span className="h-3.5 w-px bg-[#4E3529] shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={onOpenCare}
            title={`Cleanliness ${hud.cleanliness}%${needsBarTrash ? ` · ${hud.barTrashCount} 2F bar trash` : ''} — open Care tab`}
            className={`font-mono text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 cursor-pointer hover:underline ${
              needsPests || needsRepair ? 'text-[#FF8A75]' : 'text-[#FFD166]'
            }`}
          >
            {careLabel}
          </button>
        </>
      )}

      <span className="h-3.5 w-px bg-[#4E3529] shrink-0" aria-hidden="true" />

      <button
        type="button"
        onClick={onToggleDrawer}
        aria-expanded={isDrawerOpen}
        aria-controls="diner-upgrades-drawer"
        className={`relative flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4BC3F] cursor-pointer ${
          isDrawerOpen
            ? 'bg-[#E28A3F] text-[#22140E]'
            : hud.canAffordAny
              ? 'bg-[#462F24] text-[#FFE27A] hover:bg-[#573A2C]'
              : 'bg-[#3A271E] text-[#F2E4D2] hover:bg-[#4A3226]'
        }`}
      >
        <span>Upgrades</span>
        {!isDrawerOpen && hud.unseenDots.any && (
          <span
            aria-label="New unlock available"
            className="h-1.5 w-1.5 rounded-full bg-[#FFE27A] shrink-0"
          />
        )}
        <ChevronUp
          size={13}
          strokeWidth={2.4}
          aria-hidden="true"
          className={`transition-transform duration-200 ${isDrawerOpen ? 'rotate-180' : 'rotate-0'}`}
        />
      </button>

      <button
        type="button"
        onClick={onToggleStatus}
        aria-expanded={isStatusOpen}
        aria-controls="diner-status-window"
        title={`Establishment Status — Day ${hud.dayNumber} (${hud.dayProgressPct}%) · Profit & Loss, Payroll & Percentages`}
        className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4BC3F] cursor-pointer ${
          isStatusOpen
            ? 'bg-[#E28A3F] text-[#22140E]'
            : 'bg-[#3A271E] text-[#F2E4D2] hover:bg-[#4A3226]'
        }`}
      >
        <BarChart3 size={12} aria-hidden="true" className="shrink-0" />
        <span className="hidden md:inline">Status</span>
      </button>

      <div className="flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={onCycleFocus}
          aria-label={focusTitle}
          title={focusTitle}
          className={`flex items-center justify-center gap-1 rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4BC3F] cursor-pointer shrink-0 ${
            hud.breakRushRemainingSec > 0
              ? 'h-7 px-2 bg-[#6A4A18] text-[#FFE27A] hover:bg-[#7D581D]'
              : hud.focusMode !== 'off'
                ? 'h-7 px-2 bg-[#2B4938] text-[#A4F0B7] hover:bg-[#355A45]'
                : 'h-7 w-7 text-[#C9B49F] hover:bg-[#3F2A20] hover:text-[#FAF1E4]'
          }`}
        >
          <Timer size={13} strokeWidth={2.1} aria-hidden="true" />
          {hud.breakRushRemainingSec > 0 ? (
            <span className="font-mono text-[10px] font-bold tabular-nums whitespace-nowrap">
              {breakRushMultLabel} {formatClock(hud.breakRushRemainingSec)}
            </span>
          ) : hud.focusMode !== 'off' ? (
            <span className="font-mono text-[10px] font-bold tabular-nums whitespace-nowrap">
              {formatClock(hud.focusRemainingSec)}
            </span>
          ) : null}
        </button>

        <button
          type="button"
          onClick={onTogglePause}
          aria-pressed={hud.paused}
          aria-label={hud.paused ? 'Resume diner (Open)' : 'Pause diner (Closed sign)'}
          title={
            hud.paused
              ? 'Diner is Closed (paused) — click to reopen'
              : 'Close diner for a break (pauses guests, wear & pests)'
          }
          className={`flex items-center justify-center gap-1 rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4BC3F] cursor-pointer shrink-0 ${
            hud.paused
              ? 'h-7 px-2 bg-[#5E3121] text-[#FFE27A] hover:bg-[#733D29]'
              : 'h-7 w-7 text-[#C9B49F] hover:bg-[#3F2A20] hover:text-[#FAF1E4]'
          }`}
        >
          {hud.paused ? (
            <>
              <Play size={12} strokeWidth={2.3} />
              <span className="font-mono text-[10px] font-bold uppercase tracking-tight">Closed</span>
            </>
          ) : (
            <Pause size={13} strokeWidth={2.1} />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={soundTitle}
          title={soundTitle}
          className="flex h-7 w-7 items-center justify-center rounded-full text-[#C9B49F] transition-colors duration-150 hover:bg-[#3F2A20] hover:text-[#FAF1E4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4BC3F] cursor-pointer shrink-0"
        >
          {hud.soundMode === 'muted' ? (
            <VolumeX size={14} strokeWidth={2} />
          ) : hud.soundMode === 'quiet' ? (
            <Volume1 size={14} strokeWidth={2} className="text-[#FFE27A]" />
          ) : (
            <Volume2 size={14} strokeWidth={2} />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleOverlay}
          aria-pressed={overlayMode}
          aria-label={overlayMode ? 'Switch to paper backdrop' : 'Switch to transparent overlay mode'}
          title={
            overlayMode
              ? 'Transparent Overlay Mode ON (for desktop app) — click for Paper Backdrop'
              : 'Transparent Overlay Mode OFF — click to hide backdrop for desktop overlay'
          }
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4BC3F] cursor-pointer shrink-0 ${
            overlayMode
              ? 'bg-[#264652] text-[#89E7FF] hover:bg-[#305867]'
              : 'text-[#C9B49F] hover:bg-[#3F2A20] hover:text-[#FAF1E4]'
          }`}
        >
          {overlayMode ? <EyeOff size={14} strokeWidth={2} /> : <Eye size={14} strokeWidth={2} />}
        </button>

        <button
          type="button"
          onClick={onCycleViewMode}
          aria-label={viewModeTitle}
          title={viewModeTitle}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4BC3F] cursor-pointer shrink-0 ${
            viewMode === 'pill'
              ? 'bg-[#462F24] text-[#FFE27A] hover:bg-[#573A2C]'
              : viewMode === 'compact'
                ? 'bg-[#3C2F26] text-[#9EF5AE] hover:bg-[#4D3C30]'
                : 'text-[#C9B49F] hover:bg-[#3F2A20] hover:text-[#FAF1E4]'
          }`}
        >
          {viewMode === 'pill' ? (
            <Maximize2 size={13} strokeWidth={2.2} />
          ) : viewMode === 'compact' ? (
            <Minimize2 size={13} strokeWidth={2.2} />
          ) : (
            <ChevronDown size={14} strokeWidth={2.3} />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleWelcome}
          aria-expanded={isWelcomeOpen}
          aria-controls="diner-welcome-modal"
          aria-label="Open Welcome Note & How to Play"
          title="Welcome Note & How to Play"
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4BC3F] cursor-pointer shrink-0 ${
            isWelcomeOpen
              ? 'bg-[#E28A3F] text-[#22140E]'
              : 'text-[#C9B49F] hover:bg-[#3F2A20] hover:text-[#FAF1E4]'
          }`}
        >
          <HelpCircle size={14} strokeWidth={2.1} />
        </button>
      </div>
    </div>
  );
}
