import { useState } from 'react';
import {
  BarChart3,
  Clock,
  Coins,
  Gamepad2,
  Heart,
  Percent,
  Sprout,
  TrendingUp,
  Users,
  Utensils,
  Wine,
  X,
  Zap,
} from 'lucide-react';
import { APP_VERSION } from '../game/config';
import type { EstablishmentStatusReport, StatusPercentageRow } from '../game/types';

export type StatusTab = 'pnl' | 'payroll' | 'percentages';

interface StatusWindowProps {
  isOpen: boolean;
  dinerName: string;
  report: EstablishmentStatusReport;
  onClose: () => void;
}

function formatMoney(amount: number, signed = false): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString();
  if (signed) {
    return amount >= 0 ? `+$${abs}` : `-$${abs}`;
  }
  return `$${abs}`;
}

function formatClock(sec: number): string {
  const clamped = Math.max(0, Math.ceil(sec));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function tonePillClass(row: StatusPercentageRow): string {
  if (!row.active && row.tone === 'neutral') {
    return 'border-[#E2D6C5] bg-[#F2EBE0] text-[#8E7A6A]';
  }
  switch (row.tone) {
    case 'amber':
      return 'border-[#E6C56B] bg-[#FFF7DF] text-[#9A6310]';
    case 'green':
      return 'border-[#BBD9BE] bg-[#ECF7EE] text-[#286634]';
    case 'purple':
      return 'border-[#D1BBE0] bg-[#F5EEFA] text-[#6B3285]';
    case 'cyan':
      return 'border-[#B5DCE8] bg-[#EDF9FD] text-[#1D6B85]';
    case 'rose':
      return 'border-[#EBBAB5] bg-[#FDF0EE] text-[#A8382B]';
    default:
      return 'border-[#E2D6C5] bg-[#F4EDE2] text-[#6E594A]';
  }
}

function floorBadgeClass(tag: '1F' | '2F' | '3F' | '4F' | 'All'): string {
  switch (tag) {
    case '1F':
      return 'bg-[#F4E6D3] text-[#8A4A1C]';
    case '2F':
      return 'bg-[#F0E4F7] text-[#6B3285]';
    case '3F':
      return 'bg-[#E6EAFB] text-[#3E398A]';
    case '4F':
      return 'bg-[#E4F2E6] text-[#2B6636]';
    default:
      return 'bg-[#E8E2D8] text-[#5B493D]';
  }
}

function PercentageGroup({
  title,
  icon: Icon,
  iconClass,
  rows,
}: {
  title: string;
  icon: typeof Utensils;
  iconClass: string;
  rows: StatusPercentageRow[];
}) {
  return (
    <div className="py-2.5">
      <div className="mb-1.5 flex items-center gap-1.5">
        <Icon size={13} className={`${iconClass} shrink-0`} aria-hidden="true" />
        <span className="text-xs font-semibold text-[#2B1D17]">{title}</span>
      </div>
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {rows.map((row) => (
          <div
            key={row.key}
            className="flex items-center justify-between gap-2 rounded-lg border border-[#E7DAC8] bg-white px-2.5 py-1.5"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-[#2B1D17] truncate">
                {row.label}
              </div>
              {row.detail && (
                <div className="font-mono text-[9px] text-[#7D6655] truncate">
                  {row.detail}
                </div>
              )}
            </div>
            <span
              className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums whitespace-nowrap shrink-0 ${tonePillClass(row)}`}
            >
              {row.valueText}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatusWindow({
  isOpen,
  dinerName,
  report,
  onClose,
}: StatusWindowProps) {
  const [activeTab, setActiveTab] = useState<StatusTab>('pnl');

  const remainingDaySec = Math.max(0, report.dayDurationSec - report.dayElapsedSec);
  const y = report.yesterday;

  const tabs: { id: StatusTab; label: string; icon: typeof TrendingUp }[] = [
    { id: 'pnl', label: 'Profit & Loss', icon: TrendingUp },
    { id: 'payroll', label: 'Staff Payroll', icon: Users },
    { id: 'percentages', label: 'All Percentages', icon: Percent },
  ];

  const revenueRows: { label: string; today: number; yesterday: number | null }[] = [
    {
      label: '1F Diner Tables & Service',
      today: report.today.revenueByFloor.f1DinerCoins,
      yesterday: y ? y.revenueByFloor.f1DinerCoins : null,
    },
    {
      label: '1F Takeout / Delivery',
      today: report.today.revenueByFloor.f1TakeoutCoins,
      yesterday: y ? y.revenueByFloor.f1TakeoutCoins : null,
    },
    {
      label: '2F Bar & Lounge',
      today: report.today.revenueByFloor.f2BarCoins,
      yesterday: y ? y.revenueByFloor.f2BarCoins : null,
    },
    {
      label: '3F Retro Arcade',
      today: report.today.revenueByFloor.f3ArcadeCoins,
      yesterday: y ? y.revenueByFloor.f3ArcadeCoins : null,
    },
    {
      label: '4F Rooftop Patio & Honey',
      today: report.today.revenueByFloor.f4RooftopCoins,
      yesterday: y ? y.revenueByFloor.f4RooftopCoins : null,
    },
  ];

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
        id="diner-status-window"
        aria-label="Establishment Status"
        aria-hidden={!isOpen}
        className={`fixed left-1/2 top-1/2 -translate-x-1/2 z-50 flex flex-col overflow-hidden w-[min(580px,calc(100vw-32px))] max-h-[min(78vh,calc(100vh-110px))] rounded-xl border border-[#CBB49A] bg-[#FAF5EC] text-[#2B1D17] shadow-2xl transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen
            ? '-translate-y-1/2 opacity-100 pointer-events-auto'
            : '-translate-y-[47%] opacity-0 pointer-events-none'
        }`}
      >
        {/* Pinned Header */}
        <div className="shrink-0 flex items-center justify-between gap-2 border-b border-[#E7DAC8] px-4 py-2.5">
          <div className="flex items-center gap-2 min-w-0 flex-wrap">
            <BarChart3 size={15} className="text-[#B55422] shrink-0" aria-hidden="true" />
            <h2 className="font-pixel text-[11px] tracking-tight text-[#2B1D17] truncate max-w-[180px]">
              {dinerName}
            </h2>
            <span className="rounded border border-[#DFC9AB] bg-[#F4E8D6] px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums text-[#8A4A1C] whitespace-nowrap">
              Day {report.dayNumber}
            </span>
            {report.charityMilestoneTitle && (
              <span
                title={`Charity Milestone (${report.mealsDonated.toLocaleString()} meals donated)`}
                className="flex items-center gap-1 rounded border border-[#EBC0CA] bg-[#FFF1F4] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#B83B52] whitespace-nowrap"
              >
                <Heart size={10} className="fill-[#D44D63] text-[#D44D63] shrink-0" aria-hidden="true" />
                <span>{report.charityMilestoneTitle}</span>
              </span>
            )}
            <span
              title={`Day ${report.dayNumber} clock — next payroll in ${formatClock(remainingDaySec)}`}
              className="flex items-center gap-1 font-mono text-[10px] tabular-nums text-[#7D6655] whitespace-nowrap"
            >
              <Clock size={11} className="shrink-0" aria-hidden="true" />
              <span>{report.dayProgressPct}% · {formatClock(remainingDaySec)} left</span>
            </span>
            <span className="hidden sm:inline rounded border border-[#E2D3BE] bg-[#F3E9D8] px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[#8A7260] whitespace-nowrap">
              v{APP_VERSION}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close establishment status window"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[#856E5D] hover:bg-[#EDE2D2] hover:text-[#2B1D17] transition-colors cursor-pointer shrink-0"
          >
            <X size={15} />
          </button>
        </div>

        {/* Day Progress Strip */}
        <div className="shrink-0 h-1 w-full bg-[#EAE0D0]">
          <div
            className="h-full bg-[#C97B2C] transition-[width] duration-300 ease-out"
            style={{ width: `${report.dayProgressPct}%` }}
          />
        </div>

        {/* Pinned Tab Bar */}
        <div
          role="tablist"
          aria-label="Status report tabs"
          className="shrink-0 flex items-center gap-1 border-b border-[#E7DAC8] bg-[#F4EDE1] px-4 py-1.5"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#2B1D17] text-[#FFE27A] shadow-xs'
                    : 'text-[#6E594A] hover:bg-[#E9DEC9] hover:text-[#2B1D17]'
                }`}
              >
                <Icon size={12} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4">
          {activeTab === 'pnl' && (
            <div className="divide-y divide-[#E7DAC8] py-1">
              {/* Top KPI Summary Cards */}
              <div className="grid grid-cols-2 gap-2 py-3 sm:grid-cols-4">
                <div className="rounded-lg border border-[#D8C5AC] bg-white px-2.5 py-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-[#7D6655]">
                    Today Rev
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#2E7239]">
                    {formatMoney(report.today.totalRevenue)}
                  </div>
                </div>
                <div className="rounded-lg border border-[#D8C5AC] bg-white px-2.5 py-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-[#7D6655]">
                    Next Payroll
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#B55422]">
                    -{formatMoney(report.payroll.totalProjectedDailyExpenses)}
                  </div>
                </div>
                <div className="rounded-lg border border-[#D8C5AC] bg-white px-2.5 py-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-[#7D6655]">
                    Proj. Net
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-sm font-bold tabular-nums ${
                      report.today.projectedEndOfDayNet >= 0
                        ? 'text-[#2E7239]'
                        : 'text-[#C23F32]'
                    }`}
                  >
                    {formatMoney(report.today.projectedEndOfDayNet, true)}
                  </div>
                </div>
                <div className="rounded-lg border border-[#D8C5AC] bg-white px-2.5 py-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-[#7D6655]">
                    {y ? `Day ${y.dayNumber} Net` : 'Yesterday'}
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-sm font-bold tabular-nums ${
                      !y
                        ? 'text-[#8E7A6A]'
                        : y.netProfit >= 0
                          ? 'text-[#2E7239]'
                          : 'text-[#C23F32]'
                    }`}
                  >
                    {y ? formatMoney(y.netProfit, true) : '—'}
                  </div>
                </div>
              </div>

              {/* Revenue by Floor Table */}
              <div className="py-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#2B1D17]">
                    Revenue by Floor
                  </span>
                  <div className="flex items-center gap-4 font-mono text-[10px] font-semibold uppercase text-[#7D6655]">
                    <span className="w-16 text-right">Day {report.dayNumber}</span>
                    <span className="w-16 text-right">
                      {y ? `Day ${y.dayNumber}` : 'Prev'}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  {revenueRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between rounded-md bg-white/80 px-2.5 py-1.5 text-xs border border-[#EFE4D4]"
                    >
                      <span className="text-[#3E2D24] truncate">{row.label}</span>
                      <div className="flex items-center gap-4 font-mono text-[11px] tabular-nums shrink-0">
                        <span className="w-16 text-right font-semibold text-[#2B1D17]">
                          {formatMoney(row.today)}
                        </span>
                        <span className="w-16 text-right text-[#7D6655]">
                          {row.yesterday !== null ? formatMoney(row.yesterday) : '—'}
                        </span>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between rounded-md bg-[#EEF6EC] px-2.5 py-1.5 text-xs border border-[#C6DEC8]">
                    <span className="font-semibold text-[#234F2C]">
                      Total Operating Revenue
                    </span>
                    <div className="flex items-center gap-4 font-mono text-[11px] font-bold tabular-nums shrink-0">
                      <span className="w-16 text-right text-[#234F2C]">
                        {formatMoney(report.today.totalRevenue)}
                      </span>
                      <span className="w-16 text-right text-[#4E6E54]">
                        {y ? formatMoney(y.totalRevenue) : '—'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-2.5 pt-1 text-[10px] text-[#8A6D46]">
                    <span>Includes VIP, Golden Review &amp; Jackpot bonuses</span>
                    <div className="flex items-center gap-4 font-mono tabular-nums shrink-0">
                      <span className="w-16 text-right font-semibold">
                        {formatMoney(report.today.revenueByFloor.vipAndJackpotTips)}
                      </span>
                      <span className="w-16 text-right">
                        {y ? formatMoney(y.revenueByFloor.vipAndJackpotTips) : '—'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Operating Expenses Table */}
              <div className="py-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#2B1D17]">
                    Operating Expenses (Daily)
                  </span>
                  <span className="font-mono text-[10px] text-[#7D6655]">
                    Payroll settles at end of day
                  </span>
                </div>
                <div className="space-y-1">
                  {[
                    {
                      label: report.payroll.day1GrandOpeningDiscount
                        ? 'Staff Salaries & Utilities (Day 1 · 50% Off)'
                        : 'Staff Salaries (Projected today / Paid prev)',
                      today: report.payroll.day1GrandOpeningDiscount
                        ? report.payroll.totalProjectedDailyExpenses
                        : report.payroll.totalSalaries,
                      yesterday: y ? y.salariesPaid : null,
                    },
                    ...(report.payroll.day1GrandOpeningDiscount
                      ? []
                      : [
                          {
                            label: 'Floor Utilities & Power',
                            today: report.payroll.totalUtilities,
                            yesterday: y ? y.utilitiesPaid : null,
                          },
                        ]),
                    {
                      label: 'Manual Equipment Repairs',
                      today: report.today.expensesByCategory.manualRepairs,
                      yesterday: y ? y.expensesByCategory.manualRepairs : null,
                    },
                    {
                      label: 'Temp Shifts & Pest Traps',
                      today: report.today.expensesByCategory.tempStaffAndTraps ?? 0,
                      yesterday: y ? (y.expensesByCategory.tempStaffAndTraps ?? 0) : null,
                    },
                    ...((report.today.expensesByCategory.walkoutPenalties ?? 0) > 0 ||
                    (y && (y.expensesByCategory.walkoutPenalties ?? 0) > 0)
                      ? [
                          {
                            label: 'Walkout Penalties',
                            today: report.today.expensesByCategory.walkoutPenalties ?? 0,
                            yesterday: y ? (y.expensesByCategory.walkoutPenalties ?? 0) : null,
                          },
                        ]
                      : []),
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between rounded-md bg-white/80 px-2.5 py-1.5 text-xs border border-[#EFE4D4]"
                    >
                      <span className="text-[#3E2D24] truncate">{row.label}</span>
                      <div className="flex items-center gap-4 font-mono text-[11px] tabular-nums shrink-0">
                        <span className="w-16 text-right font-semibold text-[#A84A28]">
                          -{formatMoney(row.today)}
                        </span>
                        <span className="w-16 text-right text-[#7D6655]">
                          {row.yesterday !== null ? `-${formatMoney(row.yesterday)}` : '—'}
                        </span>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between rounded-md bg-[#FDF6EB] px-2.5 py-1.5 text-xs border border-[#E5CFAF]">
                    <span className="font-semibold text-[#2B1D17]">
                      Net Operating Profit
                    </span>
                    <div className="flex items-center gap-4 font-mono text-[11px] font-bold tabular-nums shrink-0">
                      <span
                        className={`w-16 text-right ${
                          report.today.projectedEndOfDayNet >= 0
                            ? 'text-[#2E7239]'
                            : 'text-[#C23F32]'
                        }`}
                      >
                        {formatMoney(report.today.projectedEndOfDayNet, true)}
                      </span>
                      <span
                        className={`w-16 text-right ${
                          !y
                            ? 'text-[#8E7A6A]'
                            : y.netProfit >= 0
                              ? 'text-[#2E7239]'
                              : 'text-[#C23F32]'
                        }`}
                      >
                        {y ? formatMoney(y.netProfit, true) : '—'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Separate CapEx & Charity Donations */}
              <div className="py-3">
                <div className="rounded-lg border border-[#E5D7C4] bg-[#F4EDE1] px-3 py-2">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#6E594A]">
                      CapEx / Upgrades &amp; Charity (Excluded from Operating P&amp;L)
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[11px] tabular-nums">
                    <div className="flex items-center justify-between rounded bg-white/80 px-2 py-1 border border-[#E9DEC9]">
                      <span className="text-[#6E594A]">Upgrades / CapEx</span>
                      <span className="font-bold text-[#2B1D17]">
                        {formatMoney(report.today.expensesByCategory.upgradesSpent)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded bg-white/80 px-2 py-1 border border-[#E9DEC9]">
                      <span className="text-[#6E594A]">Charity Donations</span>
                      <span className="font-bold text-[#B03C6E]">
                        {formatMoney(report.today.expensesByCategory.donations)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'payroll' && (
            <div className="divide-y divide-[#E7DAC8] py-1">
              <div className="py-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Users size={14} className="text-[#B55422] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#2B1D17]">
                      Active Staff Roster
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-bold tabular-nums text-[#8A4A1C]">
                    ${report.payroll.totalSalaries}/day salaries
                  </span>
                </div>

                <div className="space-y-1.5">
                  {report.payroll.roster.map((item) => (
                    <div
                      key={item.key}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 ${
                        item.active
                          ? 'border-[#E7DAC8] bg-white'
                          : 'border-[#E7DAC8] bg-[#F4EDE2] opacity-80'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold ${floorBadgeClass(item.floorTag)}`}
                          >
                            {item.floorTag}
                          </span>
                          <span className="text-xs font-semibold text-[#2B1D17] truncate">
                            {item.role}
                          </span>
                          {item.tierBadge && (
                            <span className="rounded border border-[#E5D7C3] bg-[#F6EFE4] px-1 py-0.5 font-mono text-[9px] font-semibold text-[#7A6454] whitespace-nowrap">
                              {item.tierBadge}
                            </span>
                          )}
                        </div>
                        {item.note && (
                          <div className="mt-0.5 font-mono text-[10px] text-[#7D6655] truncate">
                            {item.note}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums shrink-0">
                        <span className="text-[#7D6655]">
                          ${item.wagePerDay}/day × {item.count}
                        </span>
                        <span className="min-w-[44px] text-right font-bold text-[#2B1D17]">
                          ${item.subtotal}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="py-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Zap size={14} className="text-[#C68A1E] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#2B1D17]">
                      Floor Utilities &amp; Maintenance
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-bold tabular-nums text-[#8A4A1C]">
                    ${report.payroll.totalUtilities}/day utilities
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {report.payroll.utilities.map((u) => (
                    <div
                      key={u.floorTag}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 ${
                        u.unlocked
                          ? 'border-[#E7DAC8] bg-white'
                          : 'border-[#EAE0D0] bg-[#F4EDE2] text-[#9A8777]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold ${floorBadgeClass(u.floorTag)}`}
                          >
                            {u.floorTag}
                          </span>
                          <span className="text-[11px] font-medium truncate">{u.label}</span>
                        </div>
                        {u.detail && (
                          <div className="mt-0.5 font-mono text-[9px] text-[#7D6655] truncate">
                            {u.detail}
                          </div>
                        )}
                      </div>
                      <span className="font-mono text-[11px] font-bold tabular-nums shrink-0">
                        {u.unlocked ? `$${u.cost}` : 'Locked'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="py-3">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-[#D8C1A5] bg-[#FDF5E8] px-3 py-2.5">
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-bold text-[#2B1D17]">
                        Total Daily Payroll &amp; Utilities
                      </span>
                      {report.payroll.day1GrandOpeningDiscount && (
                        <span className="rounded bg-[#E4F2E6] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#2B6636]">
                          Day 1 · 50% Off
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-[10px] text-[#7D6655]">
                      Settles in {formatClock(remainingDaySec)} (safely clamped at $0 — never causes debt)
                    </div>
                  </div>
                  <div className="font-mono text-base font-bold tabular-nums text-[#B55422] whitespace-nowrap">
                    -${report.payroll.totalProjectedDailyExpenses}/day
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'percentages' && (
            <div className="divide-y divide-[#E7DAC8] py-1">
              {/* Top Effective Multiplier Banner */}
              <div className="py-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E2CA9D] bg-[#FFF8E8] px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <Coins size={14} className="text-[#C68A1E] shrink-0" aria-hidden="true" />
                    <span className="text-xs font-bold text-[#2B1D17]">
                      Effective Live Multipliers
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold tabular-nums">
                    <span className="rounded bg-[#F4E6D3] px-2 py-0.5 text-[#8A4A1C]">
                      1F ×{report.percentages.effective1FRecipeMult.toFixed(2)}
                    </span>
                    <span className="rounded bg-[#F0E4F7] px-2 py-0.5 text-[#6B3285]">
                      2F ×{report.percentages.effective2FRecipeMult.toFixed(2)}
                    </span>
                    <span className="rounded bg-[#E6EAFB] px-2 py-0.5 text-[#3E398A]">
                      3F ×{report.percentages.effective3FArcadeMult.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <PercentageGroup
                title="1F Diner Multipliers"
                icon={Utensils}
                iconClass="text-[#B55422]"
                rows={report.percentages.floor1}
              />
              <PercentageGroup
                title="2F Bar & Lounge Multipliers"
                icon={Wine}
                iconClass="text-[#7A3E91]"
                rows={report.percentages.floor2}
              />
              <PercentageGroup
                title="3F Retro Arcade Multipliers"
                icon={Gamepad2}
                iconClass="text-[#593F9E]"
                rows={report.percentages.floor3}
              />
              <PercentageGroup
                title="4F Rooftop & Global Multipliers"
                icon={Sprout}
                iconClass="text-[#3C8347]"
                rows={report.percentages.floor4AndGlobal}
              />
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
