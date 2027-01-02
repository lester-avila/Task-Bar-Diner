import {
  BarChart3,
  BookOpen,
  Coffee,
  Smile,
  Sparkles,
  Timer,
  Wrench,
  X,
} from 'lucide-react';
import { APP_VERSION } from '../game/config';

interface WelcomeModalProps {
  isOpen: boolean;
  onDismiss: () => void;
}

export function WelcomeModal({ isOpen, onDismiss }: WelcomeModalProps) {
  const guideItems = [
    {
      key: 'upgrades',
      icon: Sparkles,
      iconBg: 'bg-[#F5E6D3] text-[#B55422]',
      title: 'Upgrades',
      body: (
        <>
          Boost recipes, expand space, hire &amp; customize staff, and unlock{' '}
          <strong className="font-semibold text-[#2B1D17]">2F Bar</strong>,{' '}
          <strong className="font-semibold text-[#2B1D17]">3F Arcade</strong>, and{' '}
          <strong className="font-semibold text-[#2B1D17]">4F Rooftop</strong>.
        </>
      ),
    },
    {
      key: 'status',
      icon: BarChart3,
      iconBg: 'bg-[#EDE6F7] text-[#6B3285]',
      title: 'Status',
      body: (
        <>
          Check daily <strong className="font-semibold text-[#2B1D17]">Profit &amp; Loss</strong>,{' '}
          <strong className="font-semibold text-[#2B1D17]">Staff Payroll</strong>{' '}
          <em className="text-[#7A5D46]">(Day 1 is 50% off!)</em>, and{' '}
          <strong className="font-semibold text-[#2B1D17]">All Percentages</strong>.
        </>
      ),
    },
    {
      key: 'mood',
      icon: Smile,
      iconBg: 'bg-[#E5F3E8] text-[#2E7239]',
      title: 'Happy Meter (Mood) & Penalties',
      body: (
        <>
          Messes, pests, and walkouts drain{' '}
          <strong className="font-semibold text-[#2B1D17]">Mood</strong> and hurt tips. Click
          spills/pests to clear them—or automate with{' '}
          <strong className="font-semibold text-[#2B1D17]">TidyBot</strong>, traps, and{' '}
          <strong className="font-semibold text-[#2B1D17]">Sonic Repeller</strong>.
        </>
      ),
    },
    {
      key: 'repairs',
      icon: Wrench,
      iconBg: 'bg-[#FCECE6] text-[#B8452C]',
      title: 'Repairs & Wear Penalties',
      body: (
        <>
          Equipment wears down over time; broken gear slows service and applies{' '}
          <strong className="font-semibold text-[#2B1D17]">recipe value penalties</strong>. Call a{' '}
          <strong className="font-semibold text-[#2B1D17]">Repairman</strong> or hire the{' '}
          <strong className="font-semibold text-[#2B1D17]">Chief Mechanic</strong> for automatic
          upkeep.
        </>
      ),
    },
    {
      key: 'controls',
      icon: Timer,
      iconBg: 'bg-[#E6F4FA] text-[#206B85]',
      title: 'Taskbar Controls',
      body: (
        <>
          Use <strong className="font-semibold text-[#2B1D17]">Focus Timer</strong>{' '}
          <span className="font-mono text-[10px]">(25m/50m)</span> for Break Rush bonuses,{' '}
          <strong className="font-semibold text-[#2B1D17]">Minimize</strong> (Full / Compact /
          Pill), and <strong className="font-semibold text-[#2B1D17]">Overlay (Eye)</strong> for
          transparency.
        </>
      ),
    },
  ];

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onDismiss}
          className="fixed inset-0 z-40 bg-transparent"
        />
      )}
      <div
        id="diner-welcome-modal"
        role="dialog"
        aria-modal="false"
        aria-label="Welcome to Cozy Strip Diner"
        aria-hidden={!isOpen}
        className={`fixed left-1/2 top-1/2 -translate-x-1/2 z-50 flex flex-col overflow-hidden w-[min(680px,calc(100vw-32px))] max-h-[min(82vh,calc(100vh-110px))] rounded-xl border-2 border-[#2C1D18] bg-[#FAF5EC] text-[#2B1D17] shadow-2xl transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen
            ? '-translate-y-1/2 opacity-100 pointer-events-auto'
            : '-translate-y-[47%] opacity-0 pointer-events-none'
        }`}
      >
        {/* Warm Striped Diner Menu Top Trim */}
        <div
          aria-hidden="true"
          className="shrink-0 h-2 w-full bg-[repeating-linear-gradient(90deg,#C84B3B_0px,#C84B3B_14px,#FAF1E4_14px,#FAF1E4_28px)] border-b border-[#2C1D18]/25"
        />

        {/* Pinned Header */}
        <div className="shrink-0 flex items-center justify-between gap-2 border-b border-[#E5D6C2] bg-[#F5ECDE] px-4 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <BookOpen size={14} className="text-[#B55422] shrink-0" aria-hidden="true" />
            <span className="font-pixel text-[10px] tracking-tight text-[#2B1D17] truncate">
              HOUSE MENU &amp; GUIDE
            </span>
            <span className="rounded border border-[#DFCBB0] bg-[#FAF5EC] px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[#856D5B] whitespace-nowrap">
              v{APP_VERSION}
            </span>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Close welcome guide"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[#856E5D] hover:bg-[#E9DCC8] hover:text-[#2B1D17] transition-colors cursor-pointer shrink-0"
          >
            <X size={15} />
          </button>
        </div>

        {/* Scrollable 2-Page Menu Book Spread */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left Page — Welcome */}
            <section className="flex flex-col justify-between gap-4 p-5 md:border-r md:border-[#E2D1BA] md:bg-[linear-gradient(to_left,rgba(44,29,24,0.04)_0%,transparent_12px)]">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E2CCA9] bg-[#FFF8EB] px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wide text-[#9A531C]">
                  <Coffee size={11} aria-hidden="true" />
                  <span>Open 24/7 on Your Taskbar</span>
                </div>

                <h2 className="font-pixel text-sm leading-relaxed text-[#2B1D17]">
                  Welcome to Cozy Strip Diner!
                </h2>

                <p className="text-xs leading-relaxed text-[#523E33]">
                  An idle pixel-art diner that sits quietly on your taskbar while you work, study,
                  or relax. Your chefs cook, waiters serve, and guests tip automatically—no game
                  overs, no stress. Pause anytime or turn on Overlay Mode to float it right over
                  your desktop.
                </p>

                <div className="rounded-lg border border-[#E5D4BC] bg-white/80 p-3 space-y-1.5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wide text-[#8A6D55]">
                    4-Floor Cozy Stack
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
                    <span className="rounded bg-[#F4E6D3] px-2 py-1 font-semibold text-[#8A4A1C]">
                      1F · Classic Diner
                    </span>
                    <span className="rounded bg-[#F0E4F7] px-2 py-1 font-semibold text-[#6B3285]">
                      2F · Cocktail Bar
                    </span>
                    <span className="rounded bg-[#E6EAFB] px-2 py-1 font-semibold text-[#3E398A]">
                      3F · Retro Arcade
                    </span>
                    <span className="rounded bg-[#E4F2E6] px-2 py-1 font-semibold text-[#2B6636]">
                      4F · Rooftop Patio
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-dashed border-[#DFCEB6] font-mono text-[10px] font-semibold text-[#856E5D]">
                Zero stress · Runs locally · Auto-saves
              </div>
            </section>

            {/* Right Page — How to Play */}
            <section className="p-5 border-t border-[#E2D1BA] md:border-t-0 md:bg-[linear-gradient(to_right,rgba(44,29,24,0.035)_0%,transparent_12px)]">
              <h3 className="mb-3 font-pixel text-xs text-[#2B1D17]">How to Play</h3>
              <ul className="space-y-2.5">
                {guideItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.key} className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${item.iconBg}`}
                        aria-hidden="true"
                      >
                        <Icon size={13} strokeWidth={2.2} />
                      </span>
                      <div className="min-w-0 text-[11px] leading-snug text-[#5B4638]">
                        <div className="font-semibold text-[#2B1D17]">{item.title}</div>
                        <p className="mt-0.5">{item.body}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        </div>

        {/* Pinned Footer CTA */}
        <div className="shrink-0 flex items-center justify-between gap-3 border-t border-[#E5D6C2] bg-[#F5ECDE] px-4 py-2.5">
          <span className="font-mono text-[10px] text-[#7D6655]">
            Reopen anytime via the <strong>?</strong> button on the HUD bar
          </span>
          <button
            type="button"
            onClick={onDismiss}
            className="rounded-lg border border-[#2C1D18] bg-[#2B1D17] px-4 py-1.5 font-mono text-xs font-bold text-[#FFE27A] hover:bg-[#3F2A20] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
          >
            Let&apos;s Open!
          </button>
        </div>
      </div>
    </>
  );
}
