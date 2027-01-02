import {
  ARCADE_CABINET_THEMES,
  ARCADE_FLOOR_LOGICAL_HEIGHT,
  ARCADE_FLOOR_TOTAL_HEIGHT,
  ARCADE_PLAY_Y,
  ARCADE_WALK_Y,
  FIVE_STAR_UNLOCK_LEVEL,
  FLOOR1_SEAT_Y,
  FLOOR1_TABLE_Y,
  FLOOR1_WALK_Y,
  FLOOR2_SEAT_Y,
  FLOOR2_STOOL_TOP_Y,
  FLOOR2_WALK_Y,
  FLOOR_DIVIDER_HEIGHT,
  getDishMasteryStars,
  getSpaceTier,
  getStaffColorPreset,
  getStorefrontTheme,
  HAPPY_HOUR_UNLOCK_LEVEL,
  LOGICAL_HEIGHT,
  MAX_ARCADE_CABINETS,
  MAX_BAR_SEATS,
  MAX_ROOM_LOGICAL_WIDTH,
  MIN_ARCADE_CABINETS,
  MIN_BAR_SEATS,
  ROOFTOP_LOGICAL_HEIGHT,
  SECOND_FLOOR_LOGICAL_HEIGHT,
} from './config';
import {
  getAquariumSprite,
  getArcadeCabinetSprite,
  getBarDishSprite,
  getBartenderSprite,
  getBasketballHoopSprite,
  getBookshelfSprite,
  getBouncerSprite,
  getCatSprite,
  getChefSprite,
  getClawMachineSprite,
  getCleanerSprite,
  getCourierSprite,
  getCustomerSprite,
  getDancePadSprite,
  getDishSprite,
  getEmoteSprite,
  getEspressoSprite,
  getExterminatorSprite,
  getFireplaceSprite,
  getInsectSprite,
  getJukeboxSprite,
  getPinballSprite,
  getPlantSprite,
  getRatSprite,
  getRepairmanSprite,
  getRobotSprite,
  getTokenMachineSprite,
  getWaiterSprite,
} from './sprites';
import type {
  ArcadeVisitor,
  BarCounterStyleId,
  BarCustomer,
  BarDishType,
  BarLightingId,
  BarTrashSpot,
  BarWallId,
  Bartender,
  Bouncer,
  Chef,
  Cleaner,
  ConditionState,
  CrewCustomization,
  Customer,
  DinerCat,
  DinerLayout,
  DishMasteryCounts,
  DishType,
  EmptyPlate,
  Exterminator,
  FloatingText,
  MessSpot,
  Particle,
  Pest,
  PestTrap,
  ReadyBarDish,
  ReadyDish,
  Repairman,
  ResolvedWeather,
  Robot,
  RooftopVisitor,
  ShootingStar,
  SparkleArc,
  StaffColorPresetId,
  StaffHatId,
  StorefrontThemeId,
  TableDesignId,
  TakeoutCourier,
  TimeOfDay,
  UniformId,
  UpgradeState,
  Waiter,
  WallPlaqueId,
} from './types';

export interface RenderState {
  layout: DinerLayout;
  overlayMode?: boolean;
  time: number;
  doorBellShake: number;
  rightDoorBellShake?: number;
  serviceBellPulse: number;
  chefs: Chef[];
  waiters: Waiter[];
  customers: Customer[];
  readyDishes: ReadyDish[];
  readyBarDishes?: ReadyBarDish[];
  messSpots: MessSpot[];
  robots: Robot[];
  cleaner: Cleaner | null;
  repairman: Repairman | null;
  pests: Pest[];
  pestTraps: PestTrap[];
  exterminators: Exterminator[];
  bartenders: Bartender[];
  barCustomers: BarCustomer[];
  barTrash: BarTrashSpot[];
  bouncer: Bouncer | null;
  arcadeVisitors?: ArcadeVisitor[];
  rooftopVisitors?: RooftopVisitor[];
  herbSparkleReady?: boolean;
  freshHarvestActive?: boolean;
  condition: ConditionState;
  particles: Particle[];
  floatingTexts: FloatingText[];
  sparkleArcs?: SparkleArc[];
  emptyPlates?: EmptyPlate[];
  shootingStars?: ShootingStar[];
  takeoutCourier?: TakeoutCourier | null;
  dinerCat?: DinerCat | null;
  upgrades: UpgradeState;
  level: number;
  paused?: boolean;
  timeOfDay?: TimeOfDay;
  resolvedWeather?: ResolvedWeather;
  dishMastery?: DishMasteryCounts;
  crew?: CrewCustomization;
  storefrontTheme?: StorefrontThemeId;
  goldenReviewActive?: boolean;
  breakRushActive?: boolean;
  rushActive?: boolean;
  prestigeLevel?: number;
}

export function getMaxBarStoolsForLayout(layout: DinerLayout): number {
  const barCounterW = layout.barCounterRightX - layout.barCounterLeftX;
  // ~26px per stool gives Lv.3 = 6 stools, Lv.4 = 7 stools, Lv.5-6 = 8 stools with crisp drink-bubble gaps
  return Math.min(MAX_BAR_SEATS, Math.max(MIN_BAR_SEATS, Math.floor((barCounterW - 12) / 26) + 1));
}

export function computeReadyDishPositions(
  layout: DinerLayout,
  readyDishes: ReadyDish[]
): Map<number, number> {
  const positions = new Map<number, number>();
  const minX = Math.max(layout.counterLeftX + 3, layout.roomLeftX + 5);
  const maxX = Math.min(layout.counterRightX - 12, layout.roomRightX - 15);
  if (maxX <= minX) {
    readyDishes.forEach((dish) => positions.set(dish.orderId, Math.round(minX)));
    return positions;
  }

  const placedX: number[] = [];
  const offsets = [9, 20, -19, 31, -30, 42, -41, 53, -52];

  for (const dish of readyDishes) {
    const stationIdx = dish.chefStationIndex ?? 0;
    const anchorX = layout.stovePositions[stationIdx] ?? layout.pickupX;
    let chosen: number | null = null;

    for (const offset of offsets) {
      const cand = Math.round(Math.max(minX, Math.min(maxX, anchorX + offset)));
      if (placedX.every((px) => Math.abs(px - cand) >= 10)) {
        chosen = cand;
        break;
      }
    }

    if (chosen === null) {
      for (let scan = minX; scan <= maxX; scan += 10) {
        const cand = Math.round(scan);
        if (placedX.every((px) => Math.abs(px - cand) >= 10)) {
          chosen = cand;
          break;
        }
      }
    }

    if (chosen === null) {
      chosen = Math.round(
        Math.max(minX, Math.min(maxX, anchorX + 9 + (placedX.length % 4) * 3))
      );
    }

    placedX.push(chosen);
    positions.set(dish.orderId, chosen);
  }

  return positions;
}

function computeReadyBarDishPositions(
  layout: DinerLayout,
  readyBarDishes: ReadyBarDish[]
): Map<number, number> {
  const positions = new Map<number, number>();
  const minX = Math.max(layout.barCounterLeftX + 3, layout.roomLeftX + 5);
  const maxX = Math.min(layout.barCounterRightX - 12, layout.roomRightX - 15);
  if (maxX <= minX) {
    readyBarDishes.forEach((dish) => positions.set(dish.orderId, Math.round(minX)));
    return positions;
  }

  const placedX: number[] = [];
  const offsets = [9, 20, -19, 31, -30, 42, -41];

  for (const dish of readyBarDishes) {
    const anchorX =
      layout.bartenderPositions[dish.bartenderStationIndex] ??
      Math.round((layout.barCounterLeftX + layout.barCounterRightX) / 2);
    let chosen: number | null = null;

    for (const offset of offsets) {
      const cand = Math.round(Math.max(minX, Math.min(maxX, anchorX + offset)));
      if (placedX.every((px) => Math.abs(px - cand) >= 10)) {
        chosen = cand;
        break;
      }
    }

    if (chosen === null) {
      chosen = Math.round(
        Math.max(minX, Math.min(maxX, anchorX + 9 + (placedX.length % 3) * 4))
      );
    }

    placedX.push(chosen);
    positions.set(dish.orderId, chosen);
  }

  return positions;
}

export function computeDinerLayout(
  logicalWidth: number,
  tableCount = 1,
  chefCount = 1,
  spaceLevel = 1,
  secondFloorUnlocked = false,
  barSeatCount = MIN_BAR_SEATS,
  bartenderCount = 1,
  rooftopUnlocked = false,
  hasArcadeFloor = false,
  arcadeCabinets = MIN_ARCADE_CABINETS,
  hasClawMachine = false,
  arcadeExtras?: {
    hasDancePad?: boolean;
    hasPinballMachine?: boolean;
    hasBasketballHoop?: boolean;
    hasGachaponTower?: boolean;
  }
): DinerLayout {
  const width = Math.max(220, Math.round(logicalWidth));
  const centerX = Math.round(width / 2);

  // Physically size the diner room to the active Space tier (strictly capped at 480 logical px = 960px CSS)
  const tier = getSpaceTier(spaceLevel);
  const maxViewportRoom = Math.max(200, width - 8);
  const roomWidth = Math.min(maxViewportRoom, MAX_ROOM_LOGICAL_WIDTH, tier.roomLogicalWidth);
  const roomLeftX = Math.round(centerX - roomWidth / 2);
  const roomRightX = roomLeftX + roomWidth;

  const doorInset = roomWidth <= 300 ? 6 : 8;
  const doorLeftX = roomLeftX + doorInset;
  const doorRightX = roomRightX - doorInset - 16;

  // Counter scales warmly with room width while keeping room for doors, chefs, and plated dishes beside chefs
  const innerSpan = Math.max(118, roomWidth - (doorInset + 20) * 2);
  const counterW = Math.min(
    innerSpan,
    Math.max(118, Math.round(roomWidth * 0.62), chefCount * 42 + 64)
  );
  const counterLeftX = Math.round(centerX - counterW / 2);
  const counterRightX = Math.round(centerX + counterW / 2);

  const pickupReserve = Math.min(48, Math.max(28, Math.round(counterW * 0.22)));
  const pickupX = Math.round(counterRightX - pickupReserve);

  // Distribute chef stove stations cleanly across the kitchen portion of the counter
  const kitchenLeft = counterLeftX + 16;
  const kitchenRight = Math.max(kitchenLeft + 12, pickupX - 16);
  const stovePositions: number[] = [];
  if (chefCount <= 1) {
    stovePositions.push(Math.round((kitchenLeft + kitchenRight) / 2));
  } else {
    for (let i = 0; i < chefCount; i++) {
      const t = i / (chefCount - 1);
      stovePositions.push(Math.round(kitchenLeft + t * (kitchenRight - kitchenLeft)));
    }
  }

  // Evenly distribute 1..12 customer tables cleanly inside roomLeftX..roomRightX (<= 480 logical px)
  // Chair+table pair spans [seatX - 13 .. seatX + 17] (30px), fitting up to 12 tables with ~10px open gaps at 480px
  const seatMinX =
    tableCount >= 8
      ? roomLeftX + 20
      : Math.max(roomLeftX + 24, doorLeftX + 24);
  const seatMaxX =
    tableCount >= 8
      ? roomRightX - 22
      : Math.min(roomRightX - 24, doorRightX - 18);
  const seatPositions: number[] = [];
  if (tableCount <= 1) {
    seatPositions.push(centerX);
  } else {
    const safeMin = Math.min(seatMinX, centerX - 18);
    const safeMax = Math.max(seatMaxX, centerX + 18);
    const availSpan = Math.max(36, safeMax - safeMin);
    const edgeInset =
      tableCount <= 2
        ? Math.round(availSpan * 0.16)
        : tableCount <= 4
          ? Math.round(availSpan * 0.07)
          : 0;
    const leftX = safeMin + edgeInset;
    const rightX = Math.max(leftX + 28, safeMax - edgeInset);
    for (let i = 0; i < tableCount; i++) {
      const t = i / (tableCount - 1);
      seatPositions.push(Math.round(leftX + t * (rightX - leftX)));
    }
  }

  // Decor anchor positions kept strictly inside the diner walls
  const clampDecorX = (x: number, w = 16) =>
    Math.round(Math.max(roomLeftX + 4, Math.min(roomRightX - w - 4, x)));
  const plantX = clampDecorX(
    Math.max(doorLeftX + 16, Math.min(counterLeftX - 14, doorLeftX + 18)),
    14
  );
  const neonX = clampDecorX(
    Math.min(counterRightX - 30, Math.max(counterLeftX + 6, counterRightX - 32)),
    28
  );
  const jukeboxX = clampDecorX(
    Math.min(doorRightX - 18, Math.max(counterRightX + 2, doorRightX - 20)),
    16
  );
  const aquariumX = clampDecorX(
    Math.max(
      doorLeftX + 20,
      Math.min(counterLeftX - 18, Math.round((doorLeftX + 18 + counterLeftX) / 2) - 8)
    ),
    14
  );
  const bookshelfX = clampDecorX(
    Math.min(
      doorRightX - 18,
      Math.max(counterRightX + 4, Math.round((counterRightX + doorRightX) / 2) - 7)
    ),
    14
  );
  const fireplaceX = clampDecorX(
    Math.max(roomLeftX + 24, Math.min(counterLeftX - 20, counterLeftX - 22)),
    18
  );
  const chandelierX = Math.round((counterLeftX + counterRightX) / 2);

  // 2nd Floor Bar & Lounge Layout Anchors (ALL stairs aligned in one left-side vertical column!)
  const stairsX = Math.min(
    roomRightX - 36,
    Math.max(roomLeftX + 10, doorLeftX + 12)
  );
  const stairs2FRightX = stairsX;

  const usableLeft2F = stairsX + 26;
  const usableRight2F = roomRightX - 8;
  const usableSpan2F = Math.max(120, usableRight2F - usableLeft2F);

  const danceFloorWidth = Math.max(
    46,
    Math.min(124, Math.round(usableSpan2F * 0.3))
  );
  const danceFloorLeftX = Math.max(usableLeft2F + 64, usableRight2F - danceFloorWidth);

  const soundSystemGap = roomWidth >= 400 ? 25 : 23;
  const soundSystemX = Math.max(usableLeft2F + 48, danceFloorLeftX - soundSystemGap);

  const barCounterLeftX = usableLeft2F + 2;
  const barCounterRightX = Math.max(barCounterLeftX + 52, soundSystemX - 12);

  const bartenderPositions: number[] = [];
  const barMidLeft = barCounterLeftX + 16;
  const barMidRight = Math.max(barMidLeft + 10, barCounterRightX - 16);
  if (bartenderCount <= 1) {
    bartenderPositions.push(Math.round((barMidLeft + barMidRight) / 2));
  } else {
    for (let i = 0; i < bartenderCount; i++) {
      const t = i / (bartenderCount - 1);
      bartenderPositions.push(Math.round(barMidLeft + t * (barMidRight - barMidLeft)));
    }
  }

  const barSeatPositions: number[] = [];
  const stoolPad = barCounterRightX - barCounterLeftX >= 160 ? 12 : 10;
  const bSeatMin = Math.max(roomLeftX + 10, barCounterLeftX + stoolPad);
  const bSeatMax = Math.min(
    roomRightX - 10,
    Math.max(bSeatMin + 16, barCounterRightX - stoolPad)
  );
  const maxFitBarStools = Math.min(
    MAX_BAR_SEATS,
    Math.max(MIN_BAR_SEATS, Math.floor((barCounterRightX - barCounterLeftX - 12) / 26) + 1)
  );
  const safeBarSeats = Math.max(1, Math.min(barSeatCount, maxFitBarStools));
  if (safeBarSeats === 1) {
    barSeatPositions.push(Math.round((bSeatMin + bSeatMax) / 2));
  } else {
    const barSpan = Math.max(16, bSeatMax - bSeatMin);
    const edgeInset = safeBarSeats <= 3 && barSpan > 90 ? Math.round(barSpan * 0.08) : 0;
    const leftX = bSeatMin + edgeInset;
    const rightX = Math.max(leftX + 14, bSeatMax - edgeInset);
    for (let i = 0; i < safeBarSeats; i++) {
      const t = i / (safeBarSeats - 1);
      barSeatPositions.push(Math.round(leftX + t * (rightX - leftX)));
    }
  }

  const arcadeActive = secondFloorUnlocked && hasArcadeFloor;
  const rooftopActive = secondFloorUnlocked && rooftopUnlocked;
  const arcadeOffsetY = rooftopActive ? ROOFTOP_LOGICAL_HEIGHT : 0;
  const floor2OffsetY = arcadeOffsetY + (arcadeActive ? ARCADE_FLOOR_TOTAL_HEIGHT : 0);
  const floor1OffsetY =
    floor2OffsetY + (secondFloorUnlocked ? SECOND_FLOOR_LOGICAL_HEIGHT + FLOOR_DIVIDER_HEIGHT : 0);
  const totalLogicalHeight = floor1OffsetY + LOGICAL_HEIGHT;

  // 3rd Floor Retro Arcade anchors (left-aligned stair column + Neon Palm nook + Token Machine + Gachapon + attractions)
  const stairs3FLeftX = Math.round(stairsX);
  const neonPalmX = Math.round(roomLeftX + Math.max(7, Math.floor((stairsX - roomLeftX) / 2)));
  const tokenMachineX = Math.round(Math.min(roomRightX - 18, stairsX + 28));
  const gachaponX = Math.round(Math.min(roomRightX - 14, tokenMachineX + 11));
  const safeCabinetCount = Math.max(
    MIN_ARCADE_CABINETS,
    Math.min(MAX_ARCADE_CABINETS, arcadeCabinets)
  );
  const hasDancePad = Boolean(arcadeExtras?.hasDancePad);
  const hasPinballMachine = Boolean(arcadeExtras?.hasPinballMachine);
  const hasBasketballHoop = Boolean(arcadeExtras?.hasBasketballHoop);
  const hasGachaponTower = Boolean(arcadeExtras?.hasGachaponTower);

  type ArcadeSlot =
    | { kind: 'cabinet'; idx: number }
    | { kind: 'claw' }
    | { kind: 'dance' }
    | { kind: 'pinball' }
    | { kind: 'basketball' };
  const slots: ArcadeSlot[] = [];
  for (let i = 0; i < safeCabinetCount; i++) {
    slots.push({ kind: 'cabinet', idx: i });
  }
  if (hasPinballMachine) slots.push({ kind: 'pinball' });
  if (hasDancePad) slots.push({ kind: 'dance' });
  if (hasClawMachine) slots.push({ kind: 'claw' });
  if (hasBasketballHoop) slots.push({ kind: 'basketball' });

  const arcadeMinX = Math.round(tokenMachineX + (hasGachaponTower ? 24 : 18));
  const arcadeMaxX = Math.round(Math.max(arcadeMinX + 24, roomRightX - 14));
  const arcadeSpan = arcadeMaxX - arcadeMinX;
  const edgeInset = slots.length <= 3 && arcadeSpan > 80 ? Math.round(arcadeSpan * 0.08) : 0;
  const leftSlotX = arcadeMinX + edgeInset;
  const rightSlotX = Math.max(leftSlotX + 16, arcadeMaxX - edgeInset);

  const arcadeCabinetPositions: number[] = new Array(safeCabinetCount).fill(leftSlotX);
  let clawMachineX = Math.round((leftSlotX + rightSlotX) / 2);
  let dancePadX = Math.round((leftSlotX + rightSlotX) / 2);
  let pinballX = Math.round((leftSlotX + rightSlotX) / 2);
  let basketballX = rightSlotX;

  slots.forEach((slot, i) => {
    const pos =
      slots.length === 1
        ? Math.round((leftSlotX + rightSlotX) / 2)
        : Math.round(leftSlotX + (i / (slots.length - 1)) * (rightSlotX - leftSlotX));
    if (slot.kind === 'cabinet') arcadeCabinetPositions[slot.idx] = pos;
    else if (slot.kind === 'claw') clawMachineX = pos;
    else if (slot.kind === 'dance') dancePadX = pos;
    else if (slot.kind === 'pinball') pinballX = pos;
    else if (slot.kind === 'basketball') basketballX = pos;
  });

  // 4th Floor Rooftop anchors (left-aligned hatch + Telescope + Fire Pit + Acoustic Guitarist + Beehive Box)
  const beehiveX = Math.round(roomRightX - 14);
  const rooftopGuitaristX = Math.min(
    beehiveX - 24,
    Math.round(roomLeftX + roomWidth * 0.72)
  );
  const telescopeX = Math.round(
    Math.max(stairs3FLeftX + 24, Math.min(rooftopGuitaristX - 44, roomLeftX + roomWidth * 0.34))
  );
  const firePitX = Math.round(
    Math.max(telescopeX + 22, Math.min(rooftopGuitaristX - 22, roomLeftX + roomWidth * 0.54))
  );

  return {
    width,
    height: LOGICAL_HEIGHT,
    totalLogicalHeight,
    arcadeOffsetY,
    floor2OffsetY,
    floor1OffsetY,
    secondFloorActive: secondFloorUnlocked,
    arcadeActive,
    rooftopActive,
    roomLeftX,
    roomRightX,
    roomWidth,
    doorLeftX,
    doorRightX,
    counterLeftX,
    counterRightX,
    stovePositions,
    pickupX,
    seatPositions,
    plantX,
    neonX,
    jukeboxX,
    aquariumX,
    bookshelfX,
    fireplaceX,
    chandelierX,
    floor1TableY: FLOOR1_TABLE_Y,
    floor1SeatY: FLOOR1_SEAT_Y,
    floor1WalkY: FLOOR1_WALK_Y,
    stairsX,
    stairs2FRightX,
    barCounterLeftX,
    barCounterRightX,
    bartenderPositions,
    barSeatPositions,
    floor2StoolTopY: FLOOR2_STOOL_TOP_Y,
    floor2SeatY: FLOOR2_SEAT_Y,
    floor2WalkY: FLOOR2_WALK_Y,
    soundSystemX,
    danceFloorLeftX,
    danceFloorWidth,
    arcadeWalkY: ARCADE_WALK_Y,
    arcadePlayY: ARCADE_PLAY_Y,
    stairs3FLeftX,
    tokenMachineX,
    gachaponX,
    neonPalmX,
    clawMachineX,
    dancePadX,
    pinballX,
    basketballX,
    arcadeCabinetPositions,
    rooftopGuitaristX,
    telescopeX,
    firePitX,
    beehiveX,
  };
}

const WARM_OUTLINE = '#2C1D18';
const COOL_OUTLINE = '#24172B';

function drawPixelRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawContactShadow(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  rx: number,
  ry: number,
  color = 'rgba(44, 29, 24, 0.25)'
): void {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(
    Math.round(centerX),
    Math.round(centerY),
    Math.max(1, rx),
    Math.max(1, ry),
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();
  ctx.restore();
}

function computeHopOffset(hopTimer?: number): number {
  if (!hopTimer || hopTimer <= 0) return 0;
  const t = Math.min(1, Math.max(0, hopTimer / 0.26));
  return -Math.round(Math.sin(t * Math.PI) * 2);
}

function shouldBlink(time: number, seed: number): boolean {
  const cycle = (time * 0.95 + seed * 1.37) % 3.6;
  return cycle > 3.46;
}

function idleBreathBob(time: number, seed: number): number {
  return Math.sin((time * Math.PI * 2) / 1.2 + seed * 1.7) > 0.35 ? -1 : 0;
}

function drawRadialLightHalo(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  innerColor: string,
  midColor: string,
  outerColor = 'rgba(255, 210, 120, 0)'
): void {
  const rx = Math.round(cx);
  const ry = Math.round(cy);
  const grad = ctx.createRadialGradient(rx, ry, 0.5, rx, ry, radius);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.55, midColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.fillRect(
    Math.round(rx - radius),
    Math.round(ry - radius),
    Math.ceil(radius * 2),
    Math.ceil(radius * 2)
  );
}

function drawRisingSteam(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  baseY: number,
  time: number,
  seed = 0
): void {
  const frame = Math.floor(time * 2.8 + seed) % 2;
  const cx = Math.round(centerX);
  const by = Math.round(baseY);
  ctx.save();
  if (frame === 0) {
    ctx.globalAlpha = 0.75;
    drawPixelRect(ctx, cx - 2, by - 1, 1, 2, '#FFF9EE');
    drawPixelRect(ctx, cx + 1, by - 2, 1, 2, '#FFF9EE');
    ctx.globalAlpha = 0.42;
    drawPixelRect(ctx, cx - 1, by - 4, 1, 1, '#FFF9EE');
    drawPixelRect(ctx, cx + 2, by - 5, 1, 1, '#FFF9EE');
  } else {
    ctx.globalAlpha = 0.75;
    drawPixelRect(ctx, cx - 1, by - 2, 1, 2, '#FFF9EE');
    drawPixelRect(ctx, cx + 2, by - 1, 1, 2, '#FFF9EE');
    ctx.globalAlpha = 0.42;
    drawPixelRect(ctx, cx - 2, by - 5, 1, 1, '#FFF9EE');
    drawPixelRect(ctx, cx + 1, by - 4, 1, 1, '#FFF9EE');
  }
  ctx.restore();
}

function drawStaffHat(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  headTopY: number,
  hat: StaffHatId,
  colorId: StaffColorPresetId,
  outlineColor = WARM_OUTLINE
): void {
  if (hat === 'default') return;
  const preset = getStaffColorPreset(colorId);
  const cx = Math.round(centerX);
  const hy = Math.round(headTopY);

  if (hat === 'beanie') {
    drawPixelRect(ctx, cx - 4, hy - 2, 8, 3, outlineColor);
    drawPixelRect(ctx, cx - 3, hy - 1, 6, 2, preset.primary);
    drawPixelRect(ctx, cx - 3, hy, 6, 1, preset.accent);
    drawPixelRect(ctx, cx - 1, hy - 3, 2, 1, preset.accent);
  } else if (hat === 'cap') {
    drawPixelRect(ctx, cx - 4, hy - 2, 8, 2, outlineColor);
    drawPixelRect(ctx, cx - 3, hy - 1, 6, 1, preset.primary);
    drawPixelRect(ctx, cx - 2, hy, 7, 1, preset.primary);
    drawPixelRect(ctx, cx, hy - 1, 2, 1, preset.accent);
  } else if (hat === 'beret') {
    drawPixelRect(ctx, cx - 5, hy - 2, 9, 2, outlineColor);
    drawPixelRect(ctx, cx - 4, hy - 1, 7, 2, preset.primary);
    drawPixelRect(ctx, cx, hy - 3, 1, 1, outlineColor);
  } else if (hat === 'headband') {
    drawPixelRect(ctx, cx - 4, hy + 1, 8, 2, preset.primary);
    drawPixelRect(ctx, cx + 3, hy + 1, 2, 2, preset.accent);
  } else if (hat === 'crown') {
    drawPixelRect(ctx, cx - 3, hy - 2, 6, 2, '#D8961C');
    drawPixelRect(ctx, cx - 3, hy - 3, 1, 1, '#FFE873');
    drawPixelRect(ctx, cx, hy - 3, 1, 1, '#FFF7C2');
    drawPixelRect(ctx, cx + 2, hy - 3, 1, 1, '#FFE873');
    drawPixelRect(ctx, cx - 2, hy - 1, 4, 1, '#FFE169');
  }
}

function drawWindow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  timeOfDay: TimeOfDay = 'afternoon',
  weather: ResolvedWeather = 'sunny',
  storefrontTheme: StorefrontThemeId = 'retro_diner',
  time = 0
): void {
  const theme = getStorefrontTheme(storefrontTheme);
  // Outer dark wood frame
  drawPixelRect(ctx, x, y, w, h, '#4B2B1B');
  drawPixelRect(ctx, x + 1, y + 1, w - 2, h - 2, '#9E6137');

  // Time-of-day sky glass bands
  const isRainy = weather === 'rainy';
  let skyTop = '#C6DDE4';
  let skyMid = '#E8DFC8';
  let skyLow = '#F4C992';
  if (timeOfDay === 'morning') {
    skyTop = isRainy ? '#9EB1BE' : '#B9DDE8';
    skyMid = isRainy ? '#B7C4CE' : '#F3E3C1';
    skyLow = isRainy ? '#C4C9CE' : '#F9C98E';
  } else if (timeOfDay === 'afternoon') {
    skyTop = isRainy ? '#8EA3B5' : '#A6D7EC';
    skyMid = isRainy ? '#A7B8C6' : '#CFEBF5';
    skyLow = isRainy ? '#BDC9D4' : '#EEF6F8';
  } else if (timeOfDay === 'sunset') {
    skyTop = isRainy ? '#6B586E' : '#B86A5B';
    skyMid = isRainy ? '#8B6F78' : '#E69862';
    skyLow = isRainy ? '#A48882' : '#F8CA7D';
  } else {
    skyTop = '#182442';
    skyMid = '#223359';
    skyLow = '#31446D';
  }

  drawPixelRect(ctx, x + 2, y + 2, w - 4, h - 4, skyTop);
  drawPixelRect(ctx, x + 2, y + Math.floor(h * 0.45), w - 4, Math.floor(h * 0.3), skyMid);
  drawPixelRect(ctx, x + 2, y + Math.floor(h * 0.72), w - 4, h - 2 - Math.floor(h * 0.72), skyLow);

  // Crisp night-sky stars & subtle crescent glint inside window pane
  if (timeOfDay === 'night' && !isRainy) {
    const twinkle = Math.floor(time * 2.5) % 2 === 0;
    // Tiny warm crescent moon glint in upper-left glass pane
    drawPixelRect(ctx, x + 4, y + 6, 2, 2, '#FFF5C4');
    drawPixelRect(ctx, x + 5, y + 6, 1, 1, skyTop);
    // Sharpened twinkling star pixels
    const starX = x + w - 6;
    const starY = y + 7;
    drawPixelRect(ctx, starX, starY, 1, 1, '#FFFDF0');
    if (twinkle) {
      drawPixelRect(ctx, starX - 1, starY, 1, 1, '#C9DEFF');
      drawPixelRect(ctx, starX + 1, starY, 1, 1, '#C9DEFF');
      drawPixelRect(ctx, starX, starY - 1, 1, 1, '#C9DEFF');
      drawPixelRect(ctx, starX, starY + 1, 1, 1, '#C9DEFF');
    }
    drawPixelRect(ctx, x + Math.floor(w * 0.42), y + 8, 1, 1, twinkle ? '#C9DEFF' : '#FFFBE0');
    drawPixelRect(ctx, x + Math.floor(w * 0.68), y + 11, 1, 1, '#FFE8A3');
    drawPixelRect(ctx, x + 6, y + 12, 1, 1, twinkle ? '#FFF5C4' : '#9EB8E0');
  }

  // Animated diagonal pixel rain streaks (3-frame slide) & drops strictly clipped inside window glass
  if (isRainy) {
    const innerX = Math.round(x + 2);
    const innerY = Math.round(y + 5);
    const innerW = Math.max(2, Math.round(w - 4));
    const innerH = Math.max(2, Math.round(h - 7));
    ctx.save();
    ctx.beginPath();
    ctx.rect(innerX, innerY, innerW, innerH);
    ctx.clip();
    const dropColor = timeOfDay === 'night' ? '#8EC5F0' : '#DCEEFB';
    const streakColor = timeOfDay === 'night' ? 'rgba(176, 222, 255, 0.58)' : 'rgba(240, 250, 255, 0.72)';
    const streakFrame = Math.floor(time * 6) % 3;
    for (let s = 0; s < 4; s++) {
      const sx = innerX + 3 + ((s * 5 + streakFrame * 2) % Math.max(3, innerW - 3));
      const sy = innerY + ((s * 3 + Math.floor(time * 18 + s * 4)) % Math.max(3, innerH));
      drawPixelRect(ctx, sx, sy, 1, 1, streakColor);
      drawPixelRect(ctx, sx - 1, sy + 1, 1, 1, streakColor);
      drawPixelRect(ctx, sx - 2, sy + 2, 1, 1, dropColor);
    }
    for (let d = 0; d < 5; d++) {
      const rx = innerX + ((d * 5 + Math.floor(time * 9 + d * 3)) % Math.max(2, innerW - 1));
      const ry = innerY + ((d * 3 + Math.floor(time * 24 + d * 7)) % Math.max(2, innerH - 1));
      drawPixelRect(ctx, rx, ry, 1, 2, dropColor);
    }
    ctx.restore();
  }

  // Subtle diagonal glass glare streaks strictly clipped inside glass pane
  ctx.save();
  ctx.beginPath();
  ctx.rect(Math.round(x + 2), Math.round(y + 5), Math.round(w - 4), Math.round(h - 7));
  ctx.clip();
  const glareCol =
    timeOfDay === 'night'
      ? 'rgba(218, 236, 255, 0.14)'
      : 'rgba(255, 253, 245, 0.28)';
  const glareSub =
    timeOfDay === 'night'
      ? 'rgba(218, 236, 255, 0.08)'
      : 'rgba(255, 253, 245, 0.16)';
  for (let i = 0; i < h - 5; i++) {
    drawPixelRect(ctx, x + 3 + i, y + 5 + i, 2, 1, glareCol);
    drawPixelRect(ctx, x + 8 + i, y + 5 + i, 1, 1, glareSub);
  }
  ctx.restore();

  // Mullions
  drawPixelRect(ctx, x + Math.floor(w / 2), y + 2, 1, h - 4, '#7E4A27');
  drawPixelRect(ctx, x + 2, y + Math.floor(h * 0.56), w - 4, 1, '#7E4A27');

  // Storefront-themed valance / noren awning
  if (storefrontTheme === 'tokyo_ramen') {
    for (let i = 0; i < w - 4; i += 4) {
      drawPixelRect(ctx, x + 2 + i, y + 2, 3, 4, theme.awningA);
      drawPixelRect(ctx, x + 3 + i, y + 3, 1, 1, theme.awningB);
    }
  } else {
    for (let i = 0; i < w - 4; i += 2) {
      const even = (i / 2) % 2 === 0;
      drawPixelRect(ctx, x + 2 + i, y + 2, 2, 3, even ? theme.awningA : theme.awningB);
      drawPixelRect(ctx, x + 2 + i, y + 5, 1, 1, even ? theme.trim : '#DFCFAF');
    }
  }
  // Sill + subtle 1px underside AO shadow
  drawPixelRect(ctx, x - 1, y + h, w + 2, 2, '#6A3D21');
  drawPixelRect(ctx, x - 1, y + h + 2, w + 2, 1, 'rgba(44, 29, 24, 0.24)');
}

function drawDoor(
  ctx: CanvasRenderingContext2D,
  x: number,
  isEntrance: boolean,
  bellShake: number,
  paused = false
): void {
  const y = 17;
  const w = 16;
  const h = 31;

  // Frame
  drawPixelRect(ctx, x, y, w, h, '#3B2115');
  drawPixelRect(ctx, x + 1, y + 1, w - 2, h - 1, '#7B4625');
  // Glass pane
  drawPixelRect(ctx, x + 3, y + 3, w - 6, 13, paused ? '#6D7A89' : '#B7D4DC');
  drawPixelRect(ctx, x + 3, y + 10, w - 6, 6, paused ? '#566070' : '#E8CEAA');
  drawPixelRect(ctx, x + 4, y + 4, 2, 3, paused ? '#9AA8B8' : '#EEF7F8');
  // Lower wood panel
  drawPixelRect(ctx, x + 3, y + 18, w - 6, 10, '#5E341B');
  drawPixelRect(ctx, x + 4, y + 19, w - 8, 8, '#703F21');
  // Brass handle
  drawPixelRect(ctx, isEntrance ? x + w - 4 : x + 3, y + 18, 1, 3, '#EFC663');

  // Tiny "OPEN" or "CLOSED" hanging placard on entrance door
  if (isEntrance) {
    drawPixelRect(ctx, x + 4, y + 8, 8, 5, WARM_OUTLINE);
    drawPixelRect(ctx, x + 5, y + 9, 6, 3, paused ? '#9C3B34' : '#3E8E5A');
    drawPixelRect(ctx, x + 6, y + 10, 4, 1, '#FAF0DF');

    // Brass shopkeeper bell above entrance (0.5s sway on entry/exit)
    const shakeOffset = bellShake > 0 ? Math.round(Math.sin(bellShake * 28) * 1.4) : 0;
    const bx = Math.round(x + 7 + shakeOffset);
    const by = y - 2;
    drawPixelRect(ctx, x + 7, y - 4, 2, 2, '#4A2C1B');
    drawPixelRect(ctx, bx, by, 3, 2, '#F4C95D');
    drawPixelRect(ctx, bx - 1, by + 2, 5, 1, '#D89E32');
    drawPixelRect(ctx, bx + 1 + Math.sign(shakeOffset), by + 3, 1, 1, '#FFF2B2');

    // Ring waves when customer enters/exits
    if (bellShake > 0.06) {
      drawPixelRect(ctx, bx - 3, by, 1, 2, '#FFF2B2');
      drawPixelRect(ctx, bx + 5, by, 1, 2, '#FFF2B2');
    }
  } else {
    // Subtle EXIT sign + brass doorbell above right-side door (sways 0.5s when guests leave)
    drawPixelRect(ctx, x + 2, y - 4, 7, 3, WARM_OUTLINE);
    drawPixelRect(ctx, x + 3, y - 3, 5, 1, '#79C97E');

    const shakeOffset = bellShake > 0 ? Math.round(Math.sin(bellShake * 28) * 1.4) : 0;
    const bx = Math.round(x + 11 + shakeOffset);
    const by = y - 2;
    drawPixelRect(ctx, x + 11, y - 4, 2, 2, '#4A2C1B');
    drawPixelRect(ctx, bx, by, 3, 2, '#F4C95D');
    drawPixelRect(ctx, bx - 1, by + 2, 5, 1, '#D89E32');
    if (bellShake > 0.06) {
      drawPixelRect(ctx, bx + 1 + Math.sign(shakeOffset), by + 3, 1, 1, '#FFF2B2');
      drawPixelRect(ctx, bx - 2, by, 1, 2, '#FFF2B2');
      drawPixelRect(ctx, bx + 4, by, 1, 2, '#FFF2B2');
    }
  }
}

function drawExteriorBackdrop(ctx: CanvasRenderingContext2D, layout: DinerLayout): void {
  const { width, roomLeftX, roomRightX } = layout;

  // Keep canvas transparent outside the diner footprint for clean desktop overlay mode.
  // Draw only a crisp sidewalk curb apron tucked directly beneath & beside the shopfront.
  const pad = 14;
  const curbLeft = Math.max(0, roomLeftX - pad);
  const curbRight = Math.min(width, roomRightX + pad);
  const curbW = curbRight - curbLeft;

  drawPixelRect(ctx, curbLeft, 68, curbW, 1, '#D8D3C9');
  drawPixelRect(ctx, curbLeft, 69, curbW, 10, '#E2DDD3');
  drawPixelRect(ctx, curbLeft, 74, curbW, 1, '#D5CFC3');
  for (let x = curbLeft + 10; x < curbRight - 2; x += 22) {
    drawPixelRect(ctx, x, 69, 1, 10, '#D7D1C6');
  }
  drawPixelRect(ctx, curbLeft, LOGICAL_HEIGHT - 1, curbW, 1, '#B8B0A2');

  // Soft side drop shadows directly outside the expanding diner walls
  if (roomLeftX > 0) {
    ctx.save();
    ctx.globalAlpha = 0.16;
    drawPixelRect(ctx, roomLeftX - 4, 4, 4, LOGICAL_HEIGHT - 4, '#2B1D17');
    ctx.restore();
  }
  if (roomRightX < width) {
    ctx.save();
    ctx.globalAlpha = 0.16;
    drawPixelRect(ctx, roomRightX, 4, 4, LOGICAL_HEIGHT - 4, '#2B1D17');
    ctx.restore();
  }
}

function drawBackWall(ctx: CanvasRenderingContext2D, state: RenderState): void {
  const { layout, time, upgrades } = state;
  const {
    roomLeftX,
    roomRightX,
    roomWidth,
    counterLeftX,
    counterRightX,
    stovePositions,
    doorLeftX,
    doorRightX,
  } = layout;
  const firstStoveX = stovePositions[0] ?? Math.round((counterLeftX + counterRightX) / 2);
  const lastStoveX = stovePositions[stovePositions.length - 1] ?? firstStoveX;
  const wallpaper = upgrades.activeStyles?.wallpaper ?? 'cream';

  // Upper wall themed by selected Wallpaper style (bounded to active room)
  if (wallpaper === 'mint') {
    drawPixelRect(ctx, roomLeftX, 4, roomWidth, 23, '#D6ECE4');
    for (let x = roomLeftX; x < roomRightX; x += 8) {
      drawPixelRect(ctx, x, 4, 1, 23, '#B7D9CD');
    }
    drawPixelRect(ctx, roomLeftX, 26, roomWidth, 1, '#FAF2E6');
    drawPixelRect(ctx, roomLeftX, 27, roomWidth, 1, '#588276');
    drawPixelRect(ctx, roomLeftX, 28, roomWidth, 20, '#7AA396');
    for (let x = roomLeftX; x < roomRightX; x += 4) {
      drawPixelRect(ctx, x, 28, 1, 20, '#668F82');
    }
  } else if (wallpaper === 'brick') {
    drawPixelRect(ctx, roomLeftX, 4, roomWidth, 23, '#B8694F');
    for (let row = 0; row < 5; row++) {
      const by = 4 + row * 5;
      drawPixelRect(ctx, roomLeftX, by, roomWidth, 1, '#8F4934');
      const offset = row % 2 === 0 ? 0 : 5;
      for (let bx = roomLeftX + offset; bx < roomRightX; bx += 10) {
        drawPixelRect(ctx, bx, by, 1, 5, '#8F4934');
      }
    }
    drawPixelRect(ctx, roomLeftX, 26, roomWidth, 1, '#D59C68');
    drawPixelRect(ctx, roomLeftX, 27, roomWidth, 1, '#4E2A1A');
    drawPixelRect(ctx, roomLeftX, 28, roomWidth, 20, '#6E4229');
    for (let x = roomLeftX; x < roomRightX; x += 4) {
      drawPixelRect(ctx, x, 28, 1, 20, '#59331E');
    }
  } else if (wallpaper === 'midnight') {
    drawPixelRect(ctx, roomLeftX, 4, roomWidth, 23, '#2D3A52');
    // Subtle retro diamond/star motifs along midnight wall
    for (let x = roomLeftX + 6; x < roomRightX; x += 18) {
      const starY = (x - roomLeftX) % 36 === 6 ? 10 : 16;
      const twinkle = Math.sin(time * 2 + x) > 0.35;
      drawPixelRect(ctx, x, starY, 1, 1, twinkle ? '#FFE694' : '#7C93BA');
    }
    drawPixelRect(ctx, roomLeftX, 26, roomWidth, 1, '#C9A258');
    drawPixelRect(ctx, roomLeftX, 27, roomWidth, 1, '#1A2233');
    drawPixelRect(ctx, roomLeftX, 28, roomWidth, 20, '#3B4861');
    for (let x = roomLeftX; x < roomRightX; x += 4) {
      drawPixelRect(ctx, x, 28, 1, 20, '#2F3A4F');
    }
  } else {
    // Classic warm cream stripes
    drawPixelRect(ctx, roomLeftX, 4, roomWidth, 23, '#F2DFC2');
    for (let x = roomLeftX; x < roomRightX; x += 8) {
      drawPixelRect(ctx, x, 4, 1, 23, '#EAD3B1');
    }
    drawPixelRect(ctx, roomLeftX, 26, roomWidth, 1, '#C98A52');
    drawPixelRect(ctx, roomLeftX, 27, roomWidth, 1, '#683B1E');
    drawPixelRect(ctx, roomLeftX, 28, roomWidth, 20, '#9B5F37');
    for (let x = roomLeftX; x < roomRightX; x += 4) {
      drawPixelRect(ctx, x, 28, 1, 20, '#854E2A');
      drawPixelRect(ctx, x + 1, 29, 1, 16, '#A86A3E');
    }
  }
  // Subtle 1px wood-grain streaks across wainscoting planks
  const grainDark =
    wallpaper === 'mint'
      ? 'rgba(72, 110, 98, 0.35)'
      : wallpaper === 'midnight'
        ? 'rgba(28, 36, 52, 0.38)'
        : 'rgba(66, 35, 18, 0.28)';
  const grainLight =
    wallpaper === 'mint'
      ? 'rgba(182, 224, 210, 0.24)'
      : wallpaper === 'midnight'
        ? 'rgba(110, 132, 168, 0.18)'
        : 'rgba(222, 165, 108, 0.22)';
  for (let x = roomLeftX + 2; x < roomRightX - 3; x += 8) {
    const h = ((x - roomLeftX) * 13) & 7;
    const gy = 31 + h;
    drawPixelRect(ctx, x, gy, 1, 3, grainDark);
    if ((h & 1) === 0 && gy + 5 < 45) {
      drawPixelRect(ctx, x + 3, gy + 4, 1, 2, grainLight);
    }
  }
  // Crisp 1px ambient occlusion shadow lines beneath ceiling/joist, chair rail, and baseboard
  drawPixelRect(ctx, roomLeftX, 4, roomWidth, 1, 'rgba(44, 29, 24, 0.26)');
  drawPixelRect(ctx, roomLeftX, 28, roomWidth, 1, 'rgba(44, 29, 24, 0.26)');
  // Baseboard trim
  drawPixelRect(ctx, roomLeftX, 46, roomWidth, 2, '#532E19');
  drawPixelRect(ctx, roomLeftX, 46, roomWidth, 1, 'rgba(235, 182, 128, 0.18)');

  // Subway tile kitchen backsplash spanning all active stove stations
  const tileLeft = Math.max(counterLeftX + 2, firstStoveX - 18);
  const tileRight = Math.min(counterRightX - 2, lastStoveX + 18);
  const tileW = Math.max(36, tileRight - tileLeft);
  drawPixelRect(ctx, tileLeft, 15, tileW, 24, '#EFE5D6');
  for (let ty = 15; ty < 39; ty += 4) {
    drawPixelRect(ctx, tileLeft, ty, tileW, 1, '#D7C8B4');
    const stagger = (ty / 4) % 2 === 0 ? 0 : 4;
    for (let tx = tileLeft + stagger; tx < tileLeft + tileW; tx += 8) {
      drawPixelRect(ctx, tx, ty, 1, 4, '#D7C8B4');
    }
  }
  // Backsplash wood trim border
  drawPixelRect(ctx, tileLeft - 1, 15, 1, 24, '#6A3D21');
  drawPixelRect(ctx, tileLeft + tileW, 15, 1, 24, '#6A3D21');

  // Cozy diner windows on left & right wings if space permits
  const tod = state.timeOfDay ?? 'afternoon';
  const weather = state.resolvedWeather ?? 'sunny';
  const sfTheme = state.storefrontTheme ?? 'retro_diner';
  const leftWinSpace = counterLeftX - (doorLeftX + 18);
  if (leftWinSpace >= 30) {
    const wx = Math.round(doorLeftX + 18 + (leftWinSpace - 24) / 2);
    drawWindow(ctx, wx, 14, 24, 17, tod, weather, sfTheme, time);
  }
  const rightWinSpace = doorRightX - (counterRightX + 6);
  if (rightWinSpace >= 30) {
    const wx = Math.round(counterRightX + 6 + (rightWinSpace - 24) / 2);
    drawWindow(ctx, wx, 14, 24, 17, tod, weather, sfTheme, time);
  }

  // Retro wall menu chalkboard (to the left of the backsplash if room)
  const menuX = counterLeftX + 4;
  if (tileLeft - menuX >= 22) {
    drawPixelRect(ctx, menuX, 15, 18, 13, '#5A321C');
    drawPixelRect(ctx, menuX + 1, 16, 16, 11, '#2D3A35');
    // Tiny chalk lines
    drawPixelRect(ctx, menuX + 3, 18, 11, 1, '#F3E5C8');
    drawPixelRect(ctx, menuX + 3, 21, 8, 1, '#E6B86C');
    drawPixelRect(ctx, menuX + 12, 21, 3, 1, '#E6B86C');
    drawPixelRect(ctx, menuX + 3, 24, 7, 1, '#D9D2C4');
    drawPixelRect(ctx, menuX + 12, 24, 3, 1, '#D9D2C4');
  }

  // Ticking retro round diner clock above pickup area (if neon doesn't overlap)
  const clockX = tileLeft + tileW + 8;
  if (!state.upgrades.decor.neon && clockX + 10 < counterRightX) {
    drawPixelRect(ctx, clockX, 15, 9, 9, '#5E341B');
    drawPixelRect(ctx, clockX + 1, 16, 7, 7, '#FAF0DE');
    drawPixelRect(ctx, clockX + 4, 19, 1, 1, WARM_OUTLINE);
    const secTick = Math.floor(time * 2) % 4;
    if (secTick === 0) drawPixelRect(ctx, clockX + 4, 17, 1, 2, '#C84737');
    else if (secTick === 1) drawPixelRect(ctx, clockX + 5, 19, 2, 1, '#C84737');
    else if (secTick === 2) drawPixelRect(ctx, clockX + 4, 20, 1, 2, '#C84737');
    else drawPixelRect(ctx, clockX + 2, 19, 2, 1, '#C84737');
    drawPixelRect(ctx, clockX + 4, 18, 2, 1, WARM_OUTLINE);
  }

  // Entrance & Exit doors (both feature swaying brass doorbells)
  drawDoor(ctx, doorLeftX, true, state.doorBellShake, Boolean(state.paused));
  drawDoor(ctx, doorRightX, false, state.rightDoorBellShake ?? 0, false);

  // Neon Sign Decor (visibly mounted on the back wall when purchased, glow strictly clipped inside room!)
  if (state.upgrades.decor.neon) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(roomLeftX, 4, roomWidth, LOGICAL_HEIGHT - 4);
    ctx.clip();
    drawNeonSign(ctx, layout.neonX, 14, time);
    ctx.restore();
  }

  // Lv.12 Golden 5-Star Bistro Plaque mounted on upper wall
  if (state.level >= FIVE_STAR_UNLOCK_LEVEL) {
    const px = Math.round((counterLeftX + counterRightX) / 2) - 8;
    const py = 7;
    const twinkle = Math.floor(time * 4) % 5;
    drawPixelRect(ctx, px, py, 17, 7, '#4E2A1A');
    drawPixelRect(ctx, px + 1, py + 1, 15, 5, '#E2A832');
    drawPixelRect(ctx, px + 2, py + 2, 13, 3, '#FFF4D4');
    for (let s = 0; s < 5; s++) {
      const sx = px + 3 + s * 2 + (s >= 3 ? 1 : 0);
      drawPixelRect(
        ctx,
        sx,
        py + 3,
        1,
        1,
        twinkle === s ? '#FFFDF0' : '#D98E1A'
      );
    }
  }

  // Cozy Fireplace on left wing back wall when owned
  if (state.upgrades.decor.fireplace && counterLeftX - doorLeftX > 34) {
    const fFrame = Math.floor(time * 6) % 2;
    const fpSprite = getFireplaceSprite(fFrame);
    ctx.drawImage(fpSprite, Math.round(layout.fireplaceX), 30);
    const pulse = 0.2 + 0.06 * Math.sin(time * 9);
    ctx.save();
    ctx.beginPath();
    ctx.rect(roomLeftX, 4, roomWidth, LOGICAL_HEIGHT - 4);
    ctx.clip();
    drawRadialLightHalo(
      ctx,
      layout.fireplaceX + 7,
      36,
      16,
      `rgba(255, 176, 68, ${pulse})`,
      `rgba(255, 138, 46, ${pulse * 0.45})`,
      'rgba(255, 138, 46, 0)'
    );
    ctx.restore();
  }

  // Cozy Bookshelf on right wing back wall when owned
  if (state.upgrades.decor.bookshelf && doorRightX - counterRightX > 22) {
    const bsSprite = getBookshelfSprite();
    ctx.drawImage(bsSprite, Math.round(layout.bookshelfX), 31);
  }

  // Compact cozy Takeout / Delivery Pickup Hatch just inside the right-side entrance
  if ((state.upgrades.takeoutWindowLevel ?? 0) > 0) {
    const hatchW = 14;
    const hatchX = Math.round(
      Math.max(
        roomLeftX + 6,
        Math.min(doorRightX - hatchW - 1, roomRightX - hatchW - 18)
      )
    );
    const hatchY = 17;
    const theme = getStorefrontTheme(state.storefrontTheme ?? 'retro_diner');
    const glow = 0.72 + 0.28 * Math.sin(time * 2.4);

    // Warm dark wood pass-through frame + interior glow
    drawPixelRect(ctx, hatchX, hatchY, hatchW, 16, WARM_OUTLINE);
    drawPixelRect(ctx, hatchX + 1, hatchY + 1, hatchW - 2, 13, '#3B2418');
    drawPixelRect(ctx, hatchX + 2, hatchY + 4, hatchW - 4, 9, '#F7D8A0');
    drawPixelRect(ctx, hatchX + 2, hatchY + 4, hatchW - 4, 3, '#E8B872');
    // Striped mini awning across top of hatch
    for (let sx = 0; sx < hatchW - 2; sx += 2) {
      drawPixelRect(
        ctx,
        hatchX + 1 + sx,
        hatchY + 1,
        2,
        3,
        (sx / 2) % 2 === 0 ? theme.awningA : theme.awningB
      );
    }
    // Glowing cyan/gold TO-GO indicator LED dot above hatch
    ctx.save();
    ctx.globalAlpha = glow;
    drawPixelRect(ctx, hatchX + 3, hatchY - 2, hatchW - 6, 2, WARM_OUTLINE);
    drawPixelRect(ctx, hatchX + 4, hatchY - 2, hatchW - 8, 1, '#7CE8FF');
    ctx.restore();
    // Wooden pickup shelf lip
    drawPixelRect(ctx, hatchX - 1, hatchY + 14, hatchW + 2, 2, WARM_OUTLINE);
    drawPixelRect(ctx, hatchX, hatchY + 14, hatchW, 1, '#C48448');

    // Kraft takeout box resting on shelf while courier is picking up
    if (state.takeoutCourier?.state === 'WAITING_AT_WINDOW') {
      const bx = hatchX + 4;
      const by = hatchY + 9;
      drawPixelRect(ctx, bx, by, 6, 5, WARM_OUTLINE);
      drawPixelRect(ctx, bx + 1, by + 1, 4, 3, '#D8A26A');
      drawPixelRect(ctx, bx + 1, by + 1, 4, 1, '#F0C794');
      drawPixelRect(ctx, bx + 2, by - 1, 2, 1, WARM_OUTLINE);
    }
  }

  // Warm Wooden Staircase leading up to 2nd Floor Bar & Lounge
  if (layout.secondFloorActive) {
    drawStairsF1(ctx, layout);
  }

  // Collectible Framed Wall Plaques mounted on open 1F upper back wall (zero overlap with doors, windows, neon, or jukebox)
  const ownedPlaques = state.upgrades.wallPlaques ?? [];
  if (ownedPlaques.length > 0) {
    if (ownedPlaques.includes('golden_spatula')) {
      const gx = Math.round(Math.max(roomLeftX + 5, Math.min(roomRightX - 16, roomLeftX + 6)));
      drawWallPlaque(ctx, gx, 5, 'golden_spatula', time, false);
    }
    if (ownedPlaques.includes('block_legend')) {
      const bx = Math.round(Math.max(roomLeftX + 5, roomRightX - 18));
      drawWallPlaque(ctx, bx, 5, 'block_legend', time, false);
    }
    if (ownedPlaques.includes('platinum_record') && !layout.secondFloorActive) {
      const px = Math.round(
        Math.max(roomLeftX + 20, Math.min(roomRightX - 32, counterLeftX + 3))
      );
      drawWallPlaque(ctx, px, 5, 'platinum_record', time, false);
    }
  }
}

function drawWallPlaque(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  plaque: WallPlaqueId,
  time: number,
  coolFrame = false
): void {
  const px = Math.round(x);
  const py = Math.round(y);
  const frameCol = coolFrame ? COOL_OUTLINE : WARM_OUTLINE;
  const gleam = Math.floor(time * 2.6 + px * 0.2) % 4 === 0;

  // 11x9 framed wall plaque with #2c1d18 outline and 1px warm gold bevel highlight
  drawPixelRect(ctx, px, py, 11, 9, frameCol);
  drawPixelRect(ctx, px + 1, py + 1, 9, 7, '#D9A036');
  drawPixelRect(ctx, px + 1, py + 1, 9, 1, '#FFF2B2');
  drawPixelRect(ctx, px + 1, py + 1, 1, 7, '#F2C75C');

  if (plaque === 'golden_spatula') {
    // Deep crimson velvet mat + gleaming golden chef's spatula
    drawPixelRect(ctx, px + 2, py + 2, 7, 5, '#66232C');
    // Spatula blade (top-right) & angled handle (bottom-left)
    drawPixelRect(ctx, px + 5, py + 2, 3, 3, '#FFE169');
    drawPixelRect(ctx, px + 6, py + 3, 1, 1, '#B8781C');
    drawPixelRect(ctx, px + 4, py + 4, 1, 1, '#D99B29');
    drawPixelRect(ctx, px + 3, py + 5, 1, 1, '#FFE169');
    if (gleam) {
      drawPixelRect(ctx, px + 5, py + 2, 1, 1, '#FFFFFF');
    }
  } else if (plaque === 'platinum_record') {
    // Midnight lounge velvet mat + gleaming platinum vinyl record
    drawPixelRect(ctx, px + 2, py + 2, 7, 5, '#1D2338');
    drawPixelRect(ctx, px + 4, py + 2, 3, 5, '#C8D6E5');
    drawPixelRect(ctx, px + 3, py + 3, 5, 3, '#DCE6F0');
    drawPixelRect(ctx, px + 5, py + 4, 1, 1, '#E85D68');
    drawPixelRect(ctx, px + 4, py + 3, 1, 1, gleam ? '#FFFFFF' : '#F4F8FC');
  } else {
    // Block Legend Award: royal navy mat + gilded crown/star crest & laurels
    drawPixelRect(ctx, px + 2, py + 2, 7, 5, '#1A2D4A');
    drawPixelRect(ctx, px + 3, py + 4, 1, 2, '#9BD47E');
    drawPixelRect(ctx, px + 7, py + 4, 1, 2, '#9BD47E');
    drawPixelRect(ctx, px + 5, py + 2, 1, 4, '#FFE875');
    drawPixelRect(ctx, px + 4, py + 3, 3, 2, '#FFD166');
    drawPixelRect(ctx, px + 4, py + 6, 3, 1, '#D99B29');
    if (gleam) {
      drawPixelRect(ctx, px + 5, py + 2, 1, 1, '#FFFFFF');
    }
  }
}

function drawStairsF1(ctx: CanvasRenderingContext2D, layout: DinerLayout): void {
  const sx = Math.round(layout.stairsX);
  // Staircase dark recessed stairwell frame on back wall
  drawPixelRect(ctx, sx, 0, 20, 48, '#2C1810');
  drawPixelRect(ctx, sx + 1, 0, 18, 47, '#47271A');

  // Ascending wooden stair treads from bottom-left up to top-right
  const steps = 8;
  for (let i = 0; i < steps; i++) {
    const stepY = 44 - i * 5;
    const stepX = sx + 1 + Math.floor(i * 0.9);
    const stepW = Math.max(9, 17 - Math.floor(i * 0.6));
    drawPixelRect(ctx, stepX, stepY, stepW, 2, '#D79A5A');
    drawPixelRect(ctx, stepX, stepY + 2, stepW, 2, '#8F5328');
    drawPixelRect(ctx, stepX, stepY + 4, stepW, 1, '#582F16');
  }

  // Brass handrail posts & angled rail
  drawPixelRect(ctx, sx + 1, 24, 1, 24, '#6A3A1E');
  drawPixelRect(ctx, sx + 18, 2, 1, 46, '#6A3A1E');
  for (let i = 0; i < 16; i++) {
    const rx = sx + 1 + i;
    const ry = Math.round(38 - i * 2.1);
    if (ry >= 1) {
      drawPixelRect(ctx, rx, ry, 2, 1, '#F2C75C');
    }
  }
  // Tiny "2F BAR" neon-gold arrow sign beside stairs
  drawPixelRect(ctx, sx + 3, 5, 14, 5, '#1D1418');
  drawPixelRect(ctx, sx + 4, 6, 12, 3, '#3B2235');
  drawPixelRect(ctx, sx + 5, 7, 3, 1, '#FFE169');
  drawPixelRect(ctx, sx + 9, 7, 2, 1, '#FF80C0');
  drawPixelRect(ctx, sx + 12, 7, 3, 1, '#7CE8D8');
}

function drawNeonSign(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number
): void {
  // Gentle breathing neon glow pulse
  const pulse = 0.76 + 0.24 * Math.sin(time * 2.1);
  const flicker = Math.sin(time * 23) > 0.98 ? 0.72 : 1;
  const glow = pulse * flicker;

  // Soft circular warm glow halo onto wall
  ctx.save();
  drawRadialLightHalo(
    ctx,
    x + 14,
    y + 5.5,
    22,
    `rgba(255, 132, 86, ${(0.22 * glow).toFixed(3)})`,
    `rgba(100, 229, 210, ${(0.11 * glow).toFixed(3)})`,
    'rgba(100, 229, 210, 0)'
  );
  // Faint 2px tinted neon color bounce onto the wall/trim directly beneath the sign
  ctx.globalAlpha = 0.24 * glow;
  drawPixelRect(ctx, x + 1, y + 11, 26, 1, '#72F0DE');
  ctx.globalAlpha = 0.14 * glow;
  drawPixelRect(ctx, x + 3, y + 12, 22, 1, '#FF8764');
  ctx.restore();

  // Dark backing plate (warm night-plum tone)
  drawPixelRect(ctx, x, y, 28, 11, COOL_OUTLINE);
  // Glowing teal-mint tube border
  const borderCol = glow > 0.8 ? '#72F0DE' : '#53BFA9';
  drawPixelRect(ctx, x + 1, y + 1, 26, 1, borderCol);
  drawPixelRect(ctx, x + 1, y + 9, 26, 1, borderCol);
  drawPixelRect(ctx, x + 1, y + 1, 1, 9, borderCol);
  drawPixelRect(ctx, x + 26, y + 1, 1, 9, borderCol);

  // Pixel lettering: "OPEN" in warm glowing coral-amber neon
  const letterCol = glow > 0.8 ? '#FF8764' : '#E05D42';
  const letterHi = '#FFE4A3';
  // O
  drawPixelRect(ctx, x + 4, y + 3, 4, 5, letterCol);
  drawPixelRect(ctx, x + 5, y + 4, 2, 3, '#22171A');
  // P
  drawPixelRect(ctx, x + 10, y + 3, 1, 5, letterCol);
  drawPixelRect(ctx, x + 11, y + 3, 2, 3, letterCol);
  drawPixelRect(ctx, x + 11, y + 4, 1, 1, '#22171A');
  // E
  drawPixelRect(ctx, x + 15, y + 3, 1, 5, letterCol);
  drawPixelRect(ctx, x + 16, y + 3, 2, 1, letterCol);
  drawPixelRect(ctx, x + 16, y + 5, 2, 1, letterHi);
  drawPixelRect(ctx, x + 16, y + 7, 2, 1, letterCol);
  // N
  drawPixelRect(ctx, x + 20, y + 3, 1, 5, letterCol);
  drawPixelRect(ctx, x + 21, y + 4, 1, 1, letterHi);
  drawPixelRect(ctx, x + 22, y + 5, 1, 1, letterHi);
  drawPixelRect(ctx, x + 23, y + 3, 1, 5, letterCol);
}

function drawCeilingAndStringLights(
  ctx: CanvasRenderingContext2D,
  layout: DinerLayout,
  time: number,
  hasChandelier: boolean
): void {
  const { roomLeftX, roomRightX, roomWidth } = layout;

  // Shopfront roof beam (when 2F is active, Floor Divider acts as Floor 1 ceiling)
  if (!layout.secondFloorActive) {
    const eaveLeft = Math.max(0, roomLeftX - 3);
    const eaveRight = Math.min(layout.width, roomRightX + 3);
    const eaveW = eaveRight - eaveLeft;
    drawPixelRect(ctx, eaveLeft, 0, eaveW, 3, '#4B2D1E');
    drawPixelRect(ctx, eaveLeft, 3, eaveW, 1, '#28160E');
    drawPixelRect(ctx, eaveLeft + 1, 1, Math.max(0, eaveW - 2), 1, '#6D412B');
  }

  // Crisp 1px AO shadow directly under the 2F floor joist divider inside Floor 1
  if (layout.secondFloorActive) {
    drawPixelRect(ctx, roomLeftX, 0, roomWidth, 1, 'rgba(44, 29, 24, 0.36)');
  }

  // Repeating warm catenary string lights strictly clipped inside the active room
  const span = Math.min(44, Math.max(32, roomWidth / Math.max(3, Math.round(roomWidth / 44))));
  const bulbColors = ['#FFE580', '#FFC15E', '#FFF6D6'];

  ctx.save();
  ctx.beginPath();
  ctx.rect(roomLeftX, 4, roomWidth, LOGICAL_HEIGHT - 4);
  ctx.clip();

  for (let startX = roomLeftX; startX < roomRightX; startX += span) {
    const segLen = Math.min(span, roomRightX - startX);
    for (let dx = 0; dx < segLen; dx++) {
      const px = Math.round(startX + dx);
      if (px < roomLeftX + 2 || px >= roomRightX - 2) continue;
      const t = dx / span;
      const sag = Math.sin(t * Math.PI) * 5.0;
      const py = Math.round(4 + sag);
      drawPixelRect(ctx, px, py, 1, 1, '#3D271E');

      // Place 3 bulbs along each festoon arc with smooth circular radial warm halos
      if (
        Math.abs(dx - Math.round(span * 0.25)) === 0 ||
        Math.abs(dx - Math.round(span * 0.5)) === 0 ||
        Math.abs(dx - Math.round(span * 0.75)) === 0
      ) {
        const bulbIndex = Math.abs(Math.floor((startX + dx) / 11));
        const twinkle = 0.74 + 0.26 * Math.sin(time * 2.4 + bulbIndex * 1.3);
        const col = bulbColors[bulbIndex % bulbColors.length];

        drawRadialLightHalo(
          ctx,
          px + 0.5,
          py + 2.5,
          9.5,
          `rgba(255, 238, 166, ${(0.36 * twinkle).toFixed(3)})`,
          `rgba(255, 198, 92, ${(0.14 * twinkle).toFixed(3)})`,
          'rgba(255, 188, 72, 0)'
        );

        drawPixelRect(ctx, px, py + 1, 1, 1, '#4A3024');
        drawPixelRect(ctx, px, py + 2, 1, 2, col);
        drawPixelRect(ctx, px, py + 2, 1, 1, '#FFFDF0');
      }
    }
  }

  // Crystal Brass Chandelier hanging prominently in center when owned
  if (hasChandelier) {
    const cx = Math.round(layout.chandelierX);
    const cy = 4;
    const sparkle = 0.75 + 0.25 * Math.sin(time * 4.5);
    drawRadialLightHalo(
      ctx,
      cx,
      cy + 6,
      18,
      `rgba(255, 236, 152, ${(0.28 * sparkle).toFixed(3)})`,
      `rgba(255, 206, 108, ${(0.12 * sparkle).toFixed(3)})`,
      'rgba(255, 206, 108, 0)'
    );

    // Chain & brass arms
    drawPixelRect(ctx, cx, cy, 1, 5, '#C4943A');
    drawPixelRect(ctx, cx - 7, cy + 5, 15, 1, '#E6BE63');
    drawPixelRect(ctx, cx - 5, cy + 6, 11, 1, '#B8893A');
    // 3 glowing bulbs + crystal drops
    const bulbs = [-7, 0, 7];
    for (const bx of bulbs) {
      drawPixelRect(ctx, cx + bx, cy + 3, 1, 2, '#FFF9D6');
      drawPixelRect(ctx, cx + bx, cy + 6, 1, 2, '#D9F4FF');
    }
    drawPixelRect(ctx, cx - 3, cy + 7, 1, 2, '#EEF9FF');
    drawPixelRect(ctx, cx + 3, cy + 7, 1, 2, '#EEF9FF');
  }

  ctx.restore();
}

function drawRoomSideWalls(ctx: CanvasRenderingContext2D, layout: DinerLayout): void {
  const { roomLeftX, roomRightX } = layout;
  // Left architectural shopfront wall pillar
  drawPixelRect(ctx, roomLeftX, 3, 2, LOGICAL_HEIGHT - 3, '#3B2115');
  drawPixelRect(ctx, roomLeftX + 1, 4, 1, LOGICAL_HEIGHT - 5, '#7B4625');
  // Right architectural shopfront wall pillar
  drawPixelRect(ctx, roomRightX - 2, 3, 2, LOGICAL_HEIGHT - 3, '#3B2115');
  drawPixelRect(ctx, roomRightX - 2, 4, 1, LOGICAL_HEIGHT - 5, '#7B4625');
}

function drawStovesAndChefs(ctx: CanvasRenderingContext2D, state: RenderState): void {
  const { layout, chefs, time, upgrades } = state;
  const positions = layout.stovePositions;
  if (positions.length === 0) return;

  const stoveLv = upgrades.stoveLevel ?? 1;

  // Unified range hood visually upgrades with stoveLevel (1..5)
  const hoodLeft = positions[0] - 13;
  const hoodRight = positions[positions.length - 1] + 13;
  const hoodW = hoodRight - hoodLeft;
  const anyCooking = chefs.some((c) => c.state === 'COOKING');

  const hoodBody =
    stoveLv >= 5 ? '#594233' : stoveLv >= 4 ? '#6A4C3A' : stoveLv >= 3 ? '#8C97A0' : '#7C848A';
  const hoodTop =
    stoveLv >= 5 ? '#7E5E42' : stoveLv >= 4 ? '#8A6347' : stoveLv >= 3 ? '#B4BEC7' : '#9DA6AC';
  const hoodTrim =
    stoveLv >= 5 ? '#F2C75C' : stoveLv >= 4 ? '#D68E55' : stoveLv >= 3 ? '#D6DFE6' : '#BCC4C9';
  const hoodLip =
    stoveLv >= 5 ? '#3B281B' : stoveLv >= 4 ? '#4D3324' : '#636B70';
  const hoodLight =
    anyCooking
      ? stoveLv >= 4
        ? '#FFE894'
        : '#FFE694'
      : stoveLv >= 5
        ? '#F7D27C'
        : '#D4C3A3';

  drawPixelRect(ctx, hoodLeft, 4, hoodW, 7, hoodBody);
  drawPixelRect(ctx, hoodLeft + 1, 4, hoodW - 2, 5, hoodTop);
  drawPixelRect(ctx, hoodLeft - 1, 11, hoodW + 2, 3, hoodLip);
  drawPixelRect(ctx, hoodLeft, 12, hoodW, 1, hoodTrim);
  drawPixelRect(ctx, hoodLeft + 3, 14, hoodW - 6, 1, hoodLight);

  // Render each stove unit + assigned chef + cooking progress bar
  const stoveBody =
    stoveLv >= 5 ? '#3F2D25' : stoveLv >= 4 ? '#52392F' : stoveLv >= 3 ? '#68717A' : stoveLv >= 2 ? '#3A3D42' : '#4E5358';
  const stoveTrim =
    stoveLv >= 5 ? '#F2C75C' : stoveLv >= 4 ? '#D68E55' : stoveLv >= 3 ? '#C2CBD4' : '#2B2D30';

  for (const chef of chefs) {
    const sx = positions[chef.stationIndex] ?? chef.x;
    const isCooking = chef.state === 'COOKING';

    // Stove unit behind counter
    drawPixelRect(ctx, sx - 12, 33, 24, 8, stoveBody);
    drawPixelRect(ctx, sx - 11, 34, 22, 2, '#262324');
    if (stoveLv >= 2) {
      // Upgraded fascia trim & tiny brass/steel knobs
      drawPixelRect(ctx, sx - 12, 37, 24, 1, stoveTrim);
    }
    if (stoveLv >= 3) {
      // Pro indicator light dots
      drawPixelRect(ctx, sx - 10, 35, 1, 1, isCooking ? '#7FD164' : '#58A6C9');
      drawPixelRect(ctx, sx + 9, 35, 1, 1, isCooking ? '#FFE169' : '#64E5D2');
    }

    // Burners glow richer as stoveLevel increases (Master Flame burns blue-gold!)
    if (isCooking) {
      const flicker = Math.floor(time * 12 + chef.id) % 2 === 0;
      const flameA = stoveLv >= 5 ? '#75E7FF' : stoveLv >= 4 ? '#FFC845' : '#FF9E3D';
      const flameB = stoveLv >= 5 ? '#FFE57F' : '#FF6B2B';
      drawPixelRect(ctx, sx - 9, 34, 5, 1, flicker ? flameA : flameB);
      drawPixelRect(ctx, sx + 4, 34, 5, 1, flicker ? flameB : flameA);
      if (stoveLv >= 4) {
        drawPixelRect(ctx, sx - 2, 34, 4, 1, flicker ? '#FFE57F' : flameA);
      }
      // Simmering skillet / copper pot on stove + 2-frame rising steam puffs + sizzling highlight glint
      const potCol = stoveLv >= 4 ? '#A85B35' : WARM_OUTLINE;
      drawPixelRect(ctx, sx - 9, 31, 8, 3, potCol);
      drawPixelRect(ctx, sx - 8, 31, 6, 1, stoveLv >= 4 ? '#E5A25C' : '#D88D48');
      drawPixelRect(ctx, sx - 1, 32, 3, 1, WARM_OUTLINE);
      // Faint 2-frame sizzling highlight glint above active stove burners
      const sizzleFrame = Math.floor(time * 9 + chef.id) % 2;
      ctx.save();
      ctx.globalAlpha = 0.78;
      if (sizzleFrame === 0) {
        drawPixelRect(ctx, sx - 7, 30, 2, 1, '#FFF9D6');
        drawPixelRect(ctx, sx + 5, 32, 1, 1, '#FFE169');
      } else {
        drawPixelRect(ctx, sx - 4, 29, 1, 1, '#FFE169');
        drawPixelRect(ctx, sx + 6, 31, 2, 1, '#FFF9D6');
      }
      ctx.restore();
      drawRisingSteam(ctx, sx - 5, 30, time, chef.id * 1.7);
    } else {
      drawPixelRect(ctx, sx - 8, 34, 5, 1, stoveLv >= 3 ? '#757E85' : '#585D62');
      drawPixelRect(ctx, sx + 3, 34, 5, 1, stoveLv >= 3 ? '#757E85' : '#585D62');
      drawPixelRect(ctx, sx - 8, 32, 6, 2, stoveLv >= 4 ? '#8A4E2F' : '#35373B');
    }

    // Subtle grounded contact oval beneath chef standing behind counter
    drawContactShadow(ctx, sx, 38, 5, 1.4);

    // Chef sprite behind counter wearing active Uniform style + Crew customization
    const uniform = state.upgrades.activeStyles?.uniform ?? 'bistro';
    const chefCrew = state.crew?.chef;
    const chefSpeedLv = state.upgrades.chefSpeedLevel ?? 1;
    const cookRate = (chef.boostTimer ?? 0) > 0 ? 12 : 8.5;
    const cookFrame = isCooking ? Math.floor(chef.animTimer * cookRate) % 2 : 0;
    const isBlinking = !isCooking && shouldBlink(time, chef.id + 3);
    const isWiping = !isCooking && (chef.wipeTimer ?? 0) > 0;
    // Quick 1px chopping/stirring bounce when cooking; subtle 1px ~1.2s breathing bob when idle
    const motionBob = isCooking
      ? cookFrame === 1
        ? -1
        : 0
      : idleBreathBob(time, chef.id);
    const hopY = computeHopOffset(chef.hopTimer);
    const chefSprite = getChefSprite(
      isCooking,
      cookFrame,
      chef.variant,
      uniform,
      chefCrew?.color ?? 'classic',
      isBlinking,
      isWiping
    );
    const chefDrawY = Math.round(20 + motionBob + hopY);
    ctx.drawImage(chefSprite, Math.round(sx - 6), chefDrawY);

    // Taller puffy chef toque crown subtly bobs/grows with Chef Speed upgrades (when using default toque)
    if (!chefCrew || chefCrew.hat === 'default') {
      if (chefSpeedLv >= 3) {
        const toqueBounce =
          isCooking && cookFrame === 1
            ? -1
            : chefSpeedLv >= 5 && Math.sin(time * (4.5 + chefSpeedLv * 0.4) + chef.id) > 0.4
              ? -1
              : 0;
        const ty = chefDrawY - 1 + toqueBounce;
        drawPixelRect(ctx, sx - 3, ty, 6, 1, WARM_OUTLINE);
        drawPixelRect(ctx, sx - 2, ty + 1, 4, 1, '#FFFBF2');
      }
    } else {
      drawStaffHat(ctx, sx, chefDrawY + 4, chefCrew.hat, chefCrew.color);
    }

    // Tiny animated pixel sweat drop beside temple during active Rush Waves
    if (state.rushActive) {
      const dropPhase = Math.floor(time * 5 + chef.id) % 2;
      const dx = Math.round(sx + 5);
      const dy = chefDrawY + 5 + dropPhase;
      drawPixelRect(ctx, dx, dy, 2, 3, WARM_OUTLINE);
      drawPixelRect(ctx, dx, dy + 1, 1, 1, '#8BE8FF');
      drawPixelRect(ctx, dx + 1, dy + 1, 1, 1, '#E6FCFF');
    }

    // Subtle golden rush-boost spark beside chef when clicked during Rush Wave
    if ((chef.boostTimer ?? 0) > 0 && Math.floor(time * 14) % 2 === 0) {
      drawPixelRect(ctx, Math.round(sx - 7), chefDrawY + 7, 1, 2, '#FFE873');
      drawPixelRect(ctx, Math.round(sx + 6), chefDrawY + 9, 1, 2, '#FFE873');
    }

    // Tiny blinking wrench/spark indicator if stoves need repair
    if (state.condition.stoves < 40) {
      const blink = Math.floor(time * 6 + chef.id) % 2 === 0;
      if (blink) {
        drawPixelRect(ctx, sx + 7, 30, 3, 5, WARM_OUTLINE);
        drawPixelRect(ctx, sx + 8, 31, 1, 2, '#FFB347');
        drawPixelRect(ctx, sx + 8, 34, 1, 1, '#FF614E');
      }
    }

    // Tiny progress bar directly above this chef's stove when cooking
    if (isCooking && chef.currentOrder) {
      const progress = Math.min(
        1,
        Math.max(0, chef.cookElapsed / Math.max(0.1, chef.cookDuration))
      );
      const barW = 22;
      const barH = 5;
      const barX = Math.round(sx - barW / 2);
      const barY = 13;

      drawPixelRect(ctx, barX, barY, barW, barH, WARM_OUTLINE);
      drawPixelRect(ctx, barX + 1, barY + 1, barW - 2, barH - 2, '#4A3327');
      const fillW = Math.round((barW - 2) * progress);
      if (fillW > 0) {
        const fillColor =
          state.condition.stoves <= 0
            ? '#FF7557'
            : progress > 0.8
              ? '#7FD164'
              : stoveLv >= 4
                ? '#FFD159'
                : '#F6B442';
        drawPixelRect(ctx, barX + 1, barY + 1, fillW, barH - 2, fillColor);
        drawPixelRect(ctx, barX + 1, barY + 1, fillW, 1, '#FFF1B8');
      }
    }
  }
}

function drawWoodenCounter(ctx: CanvasRenderingContext2D, state: RenderState): void {
  const { layout, readyDishes, serviceBellPulse } = state;
  const x = layout.counterLeftX;
  const w = layout.counterRightX - layout.counterLeftX;
  const y = 38;

  // Countertop polished wood with crisp top bevel highlight & grain streaks
  drawPixelRect(ctx, x - 1, y, w + 2, 1, WARM_OUTLINE);
  drawPixelRect(ctx, x - 1, y + 1, w + 2, 1, '#EBB16E');
  drawPixelRect(ctx, x - 1, y + 2, w + 2, 1, '#D79150');
  drawPixelRect(ctx, x - 1, y + 3, w + 2, 1, '#A6612B');
  for (let gx = x + 3; gx < x + w - 4; gx += 11) {
    drawPixelRect(ctx, gx, y + 2, 4, 1, '#C47D3F');
  }
  // Front wooden slats + 1px under-lip AO + subtle wood grain
  drawPixelRect(ctx, x, y + 4, w, 6, '#894D25');
  drawPixelRect(ctx, x, y + 4, w, 1, 'rgba(44, 29, 24, 0.28)');
  for (let sx = x + 4; sx < x + w - 2; sx += 6) {
    drawPixelRect(ctx, sx, y + 4, 1, 6, '#6B3919');
    drawPixelRect(ctx, sx + 1, y + 5, 1, 4, '#9B5B2E');
    if (((sx - x) % 12) === 4) {
      drawPixelRect(ctx, sx + 3, y + 6, 1, 2, '#733D1B');
    }
  }
  // Bottom trim, brass footrail & crisp 1px horizontal floor AO line
  drawPixelRect(ctx, x, y + 10, w, 1, WARM_OUTLINE);
  drawPixelRect(ctx, x + 2, y + 9, w - 4, 1, '#E5BC63');
  drawPixelRect(ctx, x - 1, y + 11, w + 2, 1, 'rgba(44, 29, 24, 0.36)');

  // Cozy counter props (napkin dispenser + ketchup/mustard on left end)
  drawPixelRect(ctx, x + 6, y - 3, 4, 4, '#C9CFD4');
  drawPixelRect(ctx, x + 7, y - 2, 2, 2, '#FAF4E8');
  drawPixelRect(ctx, x + 13, y - 3, 2, 4, '#D64538'); // ketchup
  drawPixelRect(ctx, x + 16, y - 3, 2, 4, '#EBB938'); // mustard

  // Espresso Bar decor right on the counter when owned
  if (state.upgrades.decor.espresso) {
    const eFrame = Math.floor(state.time * 4) % 2;
    const espSprite = getEspressoSprite(eFrame);
    ctx.drawImage(espSprite, Math.round(x + 21), y - 9);
  }

  // Small brass service bell near pickup zone
  const bellX = layout.pickupX - 10;
  const bellLift = serviceBellPulse > 0 ? -1 : 0;
  drawPixelRect(ctx, bellX, y - 1, 5, 2, '#4E2914');
  drawPixelRect(ctx, bellX + 1, y - 2 + bellLift, 3, 2, '#F4C95D');
  if (serviceBellPulse > 0) {
    drawPixelRect(ctx, bellX + 2, y - 4, 1, 1, '#FFF5C4');
  }

  // Finished plated dishes resting on the pass counter right beside the chef who cooked them
  if (readyDishes.length > 0) {
    const dishPositions = computeReadyDishPositions(layout, readyDishes);
    ctx.save();
    ctx.beginPath();
    ctx.rect(
      Math.round(layout.roomLeftX + 2),
      0,
      Math.round(layout.roomWidth - 4),
      LOGICAL_HEIGHT
    );
    ctx.clip();
    readyDishes.forEach((dish) => {
      const dx = Math.round(dishPositions.get(dish.orderId) ?? layout.pickupX);
      const dy = Math.round(y - 7);
      // Grounded shadow beneath ceramic plate
      drawContactShadow(ctx, dx + 5, dy + 8, 5.5, 1.3, 'rgba(44, 29, 24, 0.28)');
      // Plated base with crisp #2C1D18 outline
      drawPixelRect(ctx, dx - 1, dy + 6, 12, 3, WARM_OUTLINE);
      drawPixelRect(ctx, dx, dy + 6, 10, 2, '#FAF2E3');
      drawPixelRect(ctx, dx + 1, dy + 7, 8, 1, '#D9C8AE');
      const sprite = getDishSprite(dish.dish);
      ctx.drawImage(sprite, dx, dy - 1);
      // Subtle steam puff on hot dishes freshly plated beside the chef
      if (dish.dish === 'burger' || dish.dish === 'ramen' || dish.dish === 'coffee') {
        drawRisingSteam(ctx, dx + 5, dy - 1, state.time, dish.orderId * 1.3);
      }
    });
    ctx.restore();
  }
}

function drawFloor(
  ctx: CanvasRenderingContext2D,
  layout: DinerLayout,
  floorId: string
): void {
  const { roomLeftX, roomRightX, roomWidth } = layout;
  const floorTop = 48;

  if (floorId === 'wood') {
    // Cozy horizontal honey-oak planks bounded to room with subtle grain variations
    for (let y = floorTop; y < LOGICAL_HEIGHT; y += 4) {
      const row = (y - floorTop) / 4;
      const plankCol = row % 2 === 0 ? '#C99663' : '#BD8956';
      drawPixelRect(ctx, roomLeftX, y, roomWidth, 4, plankCol);
      drawPixelRect(ctx, roomLeftX, y, roomWidth, 1, 'rgba(255, 226, 184, 0.14)');
      drawPixelRect(ctx, roomLeftX, y + 3, roomWidth, 1, '#9E6E42');
      const stagger = (row % 2) * 12;
      for (let x = roomLeftX + stagger; x < roomRightX; x += 24) {
        drawPixelRect(ctx, x, y, 1, 4, '#9E6E42');
        const h = ((row * 29 + Math.floor((x - roomLeftX) / 24) * 13) & 15);
        if (h < 2 && x + 8 < roomRightX) {
          drawPixelRect(ctx, x + 5 + h * 2, y + 1 + (h & 1), 3, 1, '#A77446');
        }
      }
    }
  } else {
    const tileW = 8;
    const tileH = 6;
    const palettes: Record<
      string,
      {
        light: string;
        dark: string;
        lightShade: string;
        darkShade: string;
        lightScuff: string;
        darkScuff: string;
      }
    > = {
      checker: {
        light: '#EFE2CC',
        dark: '#7A5646',
        lightShade: '#E2D2B8',
        darkShade: '#664638',
        lightScuff: '#DFCEB2',
        darkScuff: '#6B493B',
      },
      mint_tile: {
        light: '#EEF4F0',
        dark: '#5C9688',
        lightShade: '#DCE8E2',
        darkShade: '#4B7D71',
        lightScuff: '#D8E5DF',
        darkScuff: '#4E8275',
      },
      marble: {
        light: '#EAE6DF',
        dark: '#4B4747',
        lightShade: '#D7D1C9',
        darkShade: '#3A3636',
        lightScuff: '#D6D0C7',
        darkScuff: '#5C5757',
      },
    };
    const p = palettes[floorId] ?? palettes.checker;

    for (let row = 0; row * tileH < LOGICAL_HEIGHT - floorTop; row++) {
      const ty = floorTop + row * tileH;
      const isTopShadowRow = row === 0;
      for (let tx = roomLeftX; tx < roomRightX; tx += tileW) {
        const col = Math.floor((tx - roomLeftX) / tileW);
        const w = Math.min(tileW, roomRightX - tx);
        const isLight = (row + col) % 2 === 0;
        const color = isTopShadowRow
          ? isLight
            ? p.lightShade
            : p.darkShade
          : isLight
            ? p.light
            : p.dark;
        drawPixelRect(ctx, tx, ty, w, tileH, color);

        // Deterministic 1px scuff/variation speckles on ~12.5% of floor tiles to break up flat grid
        const hash = (row * 31 + col * 17 + 7) & 15;
        if ((hash === 0 || hash === 5) && w >= 4) {
          const sx = tx + 1 + ((row * 5 + col * 3) % Math.max(1, w - 2));
          const sy = ty + 1 + ((row * 3 + col * 7) % (tileH - 2));
          const scuffCol = isLight ? p.lightScuff : p.darkScuff;
          drawPixelRect(ctx, sx, sy, 1, 1, scuffCol);
          if (hash === 5 && sx + 1 < tx + w) {
            drawPixelRect(ctx, sx + 1, Math.min(ty + tileH - 1, sy + 1), 1, 1, scuffCol);
          }
        }
      }
    }
  }

  // Crisp 1px horizontal ambient occlusion line where wainscoting/baseboard meets floor
  drawPixelRect(ctx, roomLeftX, floorTop, roomWidth, 1, 'rgba(44, 29, 24, 0.36)');
  drawPixelRect(ctx, roomLeftX, floorTop + 1, roomWidth, 1, 'rgba(44, 29, 24, 0.14)');

  // Bottom warm border line anchoring the room edge
  drawPixelRect(ctx, roomLeftX, LOGICAL_HEIGHT - 1, roomWidth, 1, WARM_OUTLINE);
}

function drawMessSpots(
  ctx: CanvasRenderingContext2D,
  messSpots: MessSpot[],
  time: number
): void {
  for (const m of messSpots) {
    const mx = Math.round(m.x);
    const my = Math.round(m.y);
    if (m.kind === 'spill') {
      drawPixelRect(ctx, mx - 3, my, 7, 3, '#7C4B28');
      drawPixelRect(ctx, mx - 2, my - 1, 5, 4, '#9B6238');
      drawPixelRect(ctx, mx - 1, my, 2, 1, '#C98A54');
    } else if (m.kind === 'cup') {
      drawPixelRect(ctx, mx - 2, my, 5, 2, '#B37A48');
      drawPixelRect(ctx, mx - 3, my - 2, 3, 3, '#FAF0DF');
      drawPixelRect(ctx, mx - 2, my - 1, 1, 1, '#D95D48');
    } else {
      // Crumbs
      drawPixelRect(ctx, mx - 2, my, 2, 1, '#D9A14A');
      drawPixelRect(ctx, mx + 1, my + 1, 2, 1, '#B37735');
      drawPixelRect(ctx, mx, my - 1, 1, 1, '#F2CA66');
    }

    // Subtle rising stink/dust pixel cue if mess has lingered
    if (m.age > 6 && Math.floor(time * 3 + m.id) % 2 === 0) {
      drawPixelRect(ctx, mx, my - 4, 1, 2, '#9CB56B');
    }
  }
}

function drawRobot(ctx: CanvasRenderingContext2D, robot: Robot, robotLevel: number, needsRepair: boolean, time: number): void {
  const isCleaning = robot.state === 'CLEANING';
  const frame = robot.state === 'IDLE' ? 0 : Math.floor(robot.animTimer * (isCleaning ? 10 : 6)) % 2;
  const ledBlink = Math.floor(time * (needsRepair ? 8 : isCleaning ? 6 : 2.2) + robot.variant * 0.7) % 2 === 0;
  const hopY = computeHopOffset(robot.hopTimer);
  const sprite = getRobotSprite(frame, isCleaning, needsRepair, robotLevel, ledBlink, robot.variant);
  const rx = Math.round(robot.x - 6);
  const ry = Math.round(robot.y - 9 + hopY);

  // Grounded oval contact shadow
  drawContactShadow(ctx, robot.x, robot.y + 1, 5.5, 1.8);

  // Gentle glowing vacuum ring while actively scrubbing
  if (isCleaning) {
    ctx.save();
    ctx.globalAlpha = 0.28 + 0.14 * Math.sin(time * 16 + robot.variant * 2);
    drawPixelRect(ctx, rx - 1, robot.y - 1, 14, 3, robot.variant === 1 ? '#FFE07D' : '#88F5A6');
    ctx.restore();
  }

  ctx.drawImage(sprite, rx, ry);

  // Subtle cozy dual-dot badge on TidyBot #2's front trim for instant visual identity
  if (robot.variant === 1) {
    drawPixelRect(ctx, rx + 4, ry + 7, 1, 1, '#FFE685');
    drawPixelRect(ctx, rx + 7, ry + 7, 1, 1, '#FFE685');
  }

  // Tiny progress bar directly above the robot while cleaning a spill
  if (isCleaning) {
    const progress = Math.min(1, Math.max(0, robot.cleanElapsed / Math.max(0.1, robot.cleanDuration)));
    const barW = 14;
    const barH = 4;
    const bx = Math.round(robot.x - barW / 2);
    const by = ry - 6;
    drawPixelRect(ctx, bx, by, barW, barH, WARM_OUTLINE);
    drawPixelRect(ctx, bx + 1, by + 1, barW - 2, barH - 2, '#344955');
    const fillW = Math.round((barW - 2) * progress);
    if (fillW > 0) {
      drawPixelRect(ctx, bx + 1, by + 1, fillW, barH - 2, '#7FD164');
    }
  }
}

function drawCleaner(ctx: CanvasRenderingContext2D, cleaner: Cleaner, time: number): void {
  const isCleaning = cleaner.state === 'CLEANING';
  const isMoving =
    cleaner.state === 'ENTERING' ||
    cleaner.state === 'MOVING_TO_MESS' ||
    cleaner.state === 'EXITING';
  const frame = isCleaning
    ? Math.floor(cleaner.animTimer * 8) % 2
    : isMoving
      ? Math.floor(cleaner.animTimer * 7) % 2
      : 0;
  const sprite = getCleanerSprite(frame, isCleaning);
  const cx = Math.round(cleaner.x - 6);
  const cy = Math.round(cleaner.y - 14);

  // Grounded oval contact shadow
  drawContactShadow(ctx, cleaner.x, cleaner.y + 1, 4.5, 1.6);

  ctx.save();
  if (cleaner.facing === 'left') {
    ctx.translate(Math.round(cleaner.x), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, -6, cy);
  } else {
    ctx.drawImage(sprite, cx, cy);
  }
  ctx.restore();

  // Soft progress bar while sweeping a spill
  if (isCleaning) {
    const progress = Math.min(
      1,
      Math.max(0, cleaner.cleanElapsed / Math.max(0.1, cleaner.cleanDuration))
    );
    const barW = 14;
    const barH = 4;
    const bx = Math.round(cleaner.x - barW / 2);
    const by = cy - 5;
    drawPixelRect(ctx, bx, by, barW, barH, WARM_OUTLINE);
    drawPixelRect(ctx, bx + 1, by + 1, barW - 2, barH - 2, '#2E4752');
    const fillW = Math.round((barW - 2) * progress);
    if (fillW > 0) {
      drawPixelRect(ctx, bx + 1, by + 1, fillW, barH - 2, '#F2C968');
    }
  } else if (cleaner.state !== 'EXITING' && cleaner.shiftRemainingSec <= 10) {
    // Gentle blinking gold dot when shift is nearly over
    if (Math.floor(time * 6) % 2 === 0) {
      drawPixelRect(ctx, Math.round(cleaner.x - 1), cy - 4, 2, 2, '#FFD166');
    }
  }
}

function drawRepairman(ctx: CanvasRenderingContext2D, repairman: Repairman, time: number): void {
  const isRepairing = repairman.state === 'REPAIRING';
  const isMoving =
    repairman.state === 'ENTERING' ||
    repairman.state === 'MOVING_TO_TARGET' ||
    repairman.state === 'EXITING';
  const frame = isRepairing
    ? Math.floor(repairman.animTimer * 10) % 2
    : isMoving
      ? Math.floor(repairman.animTimer * 7) % 2
      : 0;
  const sprite = getRepairmanSprite(frame, isRepairing);
  const rx = Math.round(repairman.x - 6);
  const ry = Math.round(repairman.y - 14);

  // Grounded oval contact shadow
  drawContactShadow(ctx, repairman.x, repairman.y + 1, 4.5, 1.6);

  ctx.save();
  if (repairman.facing === 'left') {
    ctx.translate(Math.round(repairman.x), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, -6, ry);
  } else {
    ctx.drawImage(sprite, rx, ry);
  }
  ctx.restore();

  // Subtle gold wrench-master cap glint for Permanent Chief Mechanic
  if (repairman.isPermanent) {
    drawPixelRect(ctx, Math.round(repairman.x - 1), ry + 1, 2, 1, '#FFE873');
  }

  // Golden wrench progress bar while repairing worn gear
  if (isRepairing) {
    const progress = Math.min(
      1,
      Math.max(0, repairman.repairElapsed / Math.max(0.1, repairman.repairDuration))
    );
    const barW = 14;
    const barH = 4;
    const bx = Math.round(repairman.x - barW / 2);
    const by = ry - 5;
    drawPixelRect(ctx, bx, by, barW, barH, WARM_OUTLINE);
    drawPixelRect(ctx, bx + 1, by + 1, barW - 2, barH - 2, '#4A3327');
    const fillW = Math.round((barW - 2) * progress);
    if (fillW > 0) {
      drawPixelRect(ctx, bx + 1, by + 1, fillW, barH - 2, '#FFD166');
    }
    // Tiny sparks flying off wrench
    if (Math.floor(time * 14) % 2 === 0) {
      drawPixelRect(ctx, Math.round(repairman.x + (repairman.facing === 'right' ? 5 : -6)), ry + 5, 1, 1, '#FFF3B0');
    }
  } else if (!repairman.isPermanent && repairman.state !== 'EXITING' && repairman.shiftRemainingSec <= 10) {
    if (Math.floor(time * 6) % 2 === 0) {
      drawPixelRect(ctx, Math.round(repairman.x - 1), ry - 4, 2, 2, '#FFD166');
    }
  }
}

function drawPests(ctx: CanvasRenderingContext2D, pests: Pest[], time: number): void {
  for (const p of pests) {
    const frame = Math.floor(p.animTimer * (p.kind === 'rat' ? 12 : 14)) % 2;
    const sprite = p.kind === 'rat' ? getRatSprite(frame) : getInsectSprite(frame);
    const px = Math.round(p.x);
    const py = Math.round(p.y);

    // Grounded oval contact shadow
    drawContactShadow(ctx, px, py + 0.5, p.kind === 'rat' ? 4.2 : 2.6, 1.2);

    ctx.save();
    if (p.facing === 'left') {
      ctx.translate(px, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(sprite, -Math.floor(sprite.width / 2), py - sprite.height + 1);
    } else {
      ctx.drawImage(sprite, px - Math.floor(sprite.width / 2), py - sprite.height + 1);
    }
    ctx.restore();

    // Subtle alert speck on pests so players notice and can click them
    if (p.targetedById !== null && Math.floor(time * 8 + p.id) % 2 === 0) {
      drawPixelRect(ctx, px - 1, py - sprite.height - 2, 2, 1, '#8CF5B8');
    } else if (p.kind === 'rat' && Math.floor(time * 5 + p.id) % 3 === 0) {
      drawPixelRect(ctx, px + 3, py - sprite.height - 1, 1, 1, '#FF806E');
    }
  }
}

function drawPestTraps(
  ctx: CanvasRenderingContext2D,
  traps: PestTrap[],
  time: number
): void {
  for (const trap of traps) {
    const tx = Math.round(trap.x);
    const ty = Math.round(trap.y);
    const flash = trap.snapFlash > 0 && Math.floor(time * 24) % 2 === 0;

    if (trap.kind === 'insect') {
      // Sticky mint-glow bug trap pad
      drawPixelRect(ctx, tx - 4, ty - 1, 9, 4, '#1F2F33');
      drawPixelRect(ctx, tx - 3, ty, 7, 2, flash ? '#FFFFFF' : '#4BA89B');
      drawPixelRect(ctx, tx - 2, ty, 1, 1, '#B8FFE8');
      drawPixelRect(ctx, tx + 2, ty + 1, 1, 1, '#B8FFE8');
    } else {
      // Classic wooden snap rat trap with tiny cheese wedge
      drawPixelRect(ctx, tx - 5, ty - 1, 10, 4, '#3B2314');
      drawPixelRect(ctx, tx - 4, ty, 8, 2, flash ? '#FFF3C4' : '#B87A43');
      drawPixelRect(ctx, tx + 1, ty - 1, 3, 2, '#FFD159'); // cheese bait
      drawPixelRect(ctx, tx - 3, ty - 1, 2, 1, '#B8C2C9'); // metal bar
    }

    // Tiny pips showing remaining trap charges
    for (let c = 0; c < trap.chargesLeft; c++) {
      const pipX = tx - 2 + c * 3;
      drawPixelRect(ctx, pipX, ty - 3, 2, 1, trap.kind === 'insect' ? '#7CE8D8' : '#FFE07D');
    }
  }
}

function drawExterminators(
  ctx: CanvasRenderingContext2D,
  exterminators: Exterminator[],
  needsRepair: boolean,
  time: number
): void {
  for (const ext of exterminators) {
    const isSpraying = ext.state === 'SPRAYING';
    const isMoving =
      ext.state === 'ENTERING' ||
      ext.state === 'CHASING' ||
      ext.state === 'EXITING';
    const frame = isMoving ? Math.floor(ext.animTimer * 9) % 2 : 0;
    const sprite = getExterminatorSprite(frame, isSpraying, needsRepair, ext.variant);
    const ex = Math.round(ext.x - 6);
    const ey = Math.round(ext.y - 14);

    drawContactShadow(ctx, ext.x, ext.y + 1, 4.5, 1.6);

    ctx.save();
    if (ext.facing === 'left') {
      ctx.translate(Math.round(ext.x), 0);
      ctx.scale(-1, 1);
      ctx.drawImage(sprite, -6, ey);
    } else {
      ctx.drawImage(sprite, ex, ey);
    }
    ctx.restore();

    // Soft green spray mist plume & progress bar while spraying a pest
    if (isSpraying) {
      const dir = ext.facing === 'right' ? 1 : -1;
      const puffX = Math.round(ext.x + dir * (7 + (Math.floor(time * 16) % 3)));
      const puffY = ey + 7;
      ctx.save();
      ctx.globalAlpha = 0.45;
      drawPixelRect(ctx, puffX - 1, puffY - 1, 4, 3, '#A8F5C4');
      drawPixelRect(ctx, puffX + dir * 2, puffY, 3, 2, '#D7FFE6');
      ctx.restore();

      const progress = Math.min(
        1,
        Math.max(0, ext.sprayElapsed / Math.max(0.1, ext.sprayDuration))
      );
      const barW = 14;
      const barH = 4;
      const bx = Math.round(ext.x - barW / 2);
      const by = ey - 5;
      drawPixelRect(ctx, bx, by, barW, barH, WARM_OUTLINE);
      drawPixelRect(ctx, bx + 1, by + 1, barW - 2, barH - 2, '#294036');
      const fillW = Math.round((barW - 2) * progress);
      if (fillW > 0) {
        drawPixelRect(ctx, bx + 1, by + 1, fillW, barH - 2, needsRepair ? '#FF9A62' : '#73E6A8');
      }
    } else if (ext.state !== 'EXITING' && ext.shiftRemainingSec <= 10) {
      if (Math.floor(time * 6) % 2 === 0) {
        drawPixelRect(ctx, Math.round(ext.x - 1), ey - 4, 2, 2, '#8FF2A6');
      }
    }
  }
}

function drawTableAndChair(
  ctx: CanvasRenderingContext2D,
  seatX: number,
  servedDish: DishType | null,
  tableLevel: number,
  tableDesign: TableDesignId,
  needsRepair: boolean,
  time: number,
  isMastered = false,
  tableTopY = FLOOR1_TABLE_Y,
  timeOfDay: TimeOfDay = 'afternoon',
  hasEmptyPlate = false
): void {
  // Chair on left side of table (themed by tableDesign & upgraded by tableLevel)
  const chairX = seatX - 13;
  const chairY = Math.round(tableTopY);
  drawContactShadow(ctx, chairX + 4.5, chairY + 11, 5, 1.8);

  const designTheme: Record<
    TableDesignId,
    { woodDark: string; woodBack: string; top: string; cushion: string; runner: string; accent: string }
  > = {
    classic: {
      woodDark: tableLevel >= 4 ? '#381B11' : '#4E2A16',
      woodBack: tableLevel >= 4 ? '#693421' : '#8E532B',
      top: tableLevel >= 5 ? '#7D3E25' : tableLevel >= 4 ? '#9A522E' : '#D59352',
      cushion: tableLevel >= 5 ? '#7E2E3B' : tableLevel >= 3 ? '#9E3339' : '#C84B3B',
      runner: '#FAF0DF',
      accent: '#D05242',
    },
    picnic: {
      woodDark: '#5B341C',
      woodBack: '#9E6238',
      top: '#FAF0DF',
      cushion: '#C93D32',
      runner: '#FFFFFF',
      accent: '#D94D3E',
    },
    slate: {
      woodDark: '#23282E',
      woodBack: '#46505B',
      top: '#56606B',
      cushion: '#3A4A5A',
      runner: '#D8DFE6',
      accent: '#E6BE63',
    },
    sakura: {
      woodDark: '#6A464B',
      woodBack: '#A87980',
      top: '#F5E4E0',
      cushion: '#D97B8B',
      runner: '#FFF6F4',
      accent: '#E595A4',
    },
  };
  const dt = designTheme[tableDesign] ?? designTheme.classic;

  // Wooden backrest & cushion
  drawPixelRect(ctx, chairX, chairY - 2, 2, 12, dt.woodDark);
  drawPixelRect(ctx, chairX + 1, chairY - 1, 1, 7, dt.woodBack);
  drawPixelRect(ctx, chairX + 2, chairY + 5, 7, 2, dt.cushion);
  if (tableLevel >= 5) {
    drawPixelRect(ctx, chairX + 2, chairY + 5, 7, 1, '#E6BE63');
  }
  drawPixelRect(ctx, chairX + 2, chairY + 7, 7, 1, dt.woodDark);
  drawPixelRect(ctx, chairX + 7, chairY + 8, 2, 3, dt.woodDark);

  // Table to the right of the seat
  const tableX = seatX + 1;
  const tableY = Math.round(tableTopY);
  drawContactShadow(ctx, tableX + 8, tableY + 12, 7.5, 2.1);
  drawPixelRect(ctx, tableX + 6, tableY + 4, 4, 7, tableLevel >= 5 ? '#B8893A' : dt.woodDark);
  drawPixelRect(ctx, tableX + 4, tableY + 10, 8, 2, tableLevel >= 5 ? '#6B491A' : '#351D11');
  drawPixelRect(ctx, tableX, tableY, 16, 5, dt.woodDark);
  drawPixelRect(ctx, tableX + 1, tableY + 1, 14, 3, dt.top);

  if (tableDesign === 'picnic') {
    // Bold full gingham tabletop pattern
    for (let px = 1; px < 15; px += 2) {
      if (((px - 1) / 2) % 2 === 0) {
        drawPixelRect(ctx, tableX + px, tableY + 1, 2, 1, dt.accent);
        drawPixelRect(ctx, tableX + px, tableY + 3, 2, 1, dt.accent);
      } else {
        drawPixelRect(ctx, tableX + px, tableY + 2, 2, 1, dt.accent);
      }
    }
  } else if (tableLevel >= 5) {
    drawPixelRect(ctx, tableX + 1, tableY + 3, 14, 1, '#F2C75C');
    drawPixelRect(ctx, tableX + 4, tableY + 1, 8, 2, dt.runner);
  } else if (tableLevel >= 3) {
    drawPixelRect(ctx, tableX + 2, tableY + 1, 12, 3, dt.runner);
    drawPixelRect(ctx, tableX + 2, tableY + 3, 12, 1, dt.accent);
    drawPixelRect(ctx, tableX + 5, tableY + 1, 6, 2, dt.accent);
  } else if (tableLevel >= 2) {
    drawPixelRect(ctx, tableX + 3, tableY + 1, 10, 3, dt.runner);
    drawPixelRect(ctx, tableX + 4, tableY + 1, 2, 2, dt.accent);
    drawPixelRect(ctx, tableX + 8, tableY + 1, 2, 2, dt.accent);
    drawPixelRect(ctx, tableX + 6, tableY + 2, 2, 2, dt.accent);
  } else {
    drawPixelRect(ctx, tableX + 5, tableY + 1, 6, 3, dt.runner);
    drawPixelRect(ctx, tableX + 6, tableY + 1, 2, 2, dt.accent);
    drawPixelRect(ctx, tableX + 8, tableY + 2, 2, 2, dt.accent);
  }

  // Tiny wear/scuff indicator when tables need repair
  if (needsRepair) {
    drawPixelRect(ctx, tableX + 2, tableY + 2, 3, 1, WARM_OUTLINE);
    if (Math.floor(time * 4 + seatX) % 2 === 0) {
      drawPixelRect(ctx, tableX + 13, tableY - 2, 2, 2, '#FFB347');
    }
  }

  // Empty ceramic plate briefly resting on table after a guest finishes until cleared
  if (!servedDish && hasEmptyPlate) {
    const px = tableX + 2;
    const py = tableY - 2;
    drawPixelRect(ctx, px, py, 9, 3, WARM_OUTLINE);
    drawPixelRect(ctx, px + 1, py + 1, 7, 1, '#FAF2E3');
    drawPixelRect(ctx, px + 2, py + 1, 5, 1, '#DDD0BC');
    drawPixelRect(ctx, px + 4, py, 2, 1, '#FAF2E3');
    // Tiny leftover crumb speck
    drawPixelRect(ctx, px + 5, py + 1, 1, 1, '#B98C5E');
  }

  // Flickering 2-frame table candle on 1F dining tables + Sunset/Night edge & floor glints
  const isWarmShift = timeOfDay === 'sunset' || timeOfDay === 'night';
  const hasPlateOnTable = servedDish !== null || hasEmptyPlate;
  const cx = hasPlateOnTable ? tableX + 13 : tableX + 7;
  const cy = tableY - 2;
  const flameFrame = Math.floor(time * 7.5 + seatX * 0.37) % 2;
  const haloAlphaInner = isWarmShift ? (flameFrame === 0 ? 0.42 : 0.34) : 0.16;
  const haloAlphaMid = isWarmShift ? (flameFrame === 0 ? 0.17 : 0.12) : 0.06;

  ctx.save();
  drawRadialLightHalo(
    ctx,
    cx + 0.5,
    cy - 1,
    isWarmShift ? 7.5 : 5,
    `rgba(255, 210, 125, ${haloAlphaInner.toFixed(2)})`,
    `rgba(255, 184, 78, ${haloAlphaMid.toFixed(2)})`,
    'rgba(255, 184, 78, 0)'
  );
  ctx.restore();

  // Candle wax pillar + base holder
  drawPixelRect(ctx, cx, cy, 2, 3, '#FAF1DF');
  drawPixelRect(ctx, cx + 1, cy + 1, 1, 2, '#E5D5BC');
  if (tableLevel >= 5) {
    drawPixelRect(ctx, cx - 1, cy + 2, 4, 1, '#E6BE63');
  } else {
    drawPixelRect(ctx, cx, cy + 2, 2, 1, '#C9A875');
  }
  // 2-frame pixel candle flame (#ffd27d / #fff2b2)
  if (flameFrame === 0) {
    drawPixelRect(ctx, cx, cy - 2, 1, 1, '#FFF2B2');
    drawPixelRect(ctx, cx, cy - 1, 2, 1, '#FFD27D');
  } else {
    drawPixelRect(ctx, cx + 1, cy - 2, 1, 1, '#FFD27D');
    drawPixelRect(ctx, cx, cy - 1, 2, 1, '#FFF2B2');
  }

  // Soft warm 1px–2px glow glint on table edge and nearby checkered tiles during Sunset/Night
  if (isWarmShift) {
    ctx.save();
    ctx.globalAlpha = flameFrame === 0 ? 0.45 : 0.32;
    drawPixelRect(ctx, Math.max(tableX + 1, cx - 1), tableY + 3, 3, 1, '#FFF2B2');
    ctx.globalAlpha = flameFrame === 0 ? 0.22 : 0.14;
    drawPixelRect(ctx, tableX + 5 + flameFrame, tableY + 12, 2, 1, '#FFD27D');
    drawPixelRect(ctx, tableX + 9 - flameFrame, tableY + 13, 2, 1, '#FFF2B2');
    ctx.restore();
  }

  // Plated dish on top of table when customer is eating
  if (servedDish) {
    const dx = tableX + 3;
    const dy = tableY - 6;
    drawPixelRect(ctx, dx - 1, dy + 6, 11, 2, isMastered ? '#FFE27A' : '#FAF2E3');
    if (isMastered) {
      drawPixelRect(ctx, dx, dy + 7, 9, 1, '#D89E28');
    }
    const sprite = getDishSprite(servedDish);
    ctx.drawImage(sprite, Math.round(dx), Math.round(dy));

    // Gentle rising pixel steam puffs above hot Ramen & Coffee orders
    if (servedDish === 'ramen' || servedDish === 'coffee') {
      drawRisingSteam(ctx, dx + 5, dy, time, seatX * 0.37);
    }

    // Subtle golden sparkle animation for 3★ mastered dishes
    if (isMastered) {
      const phase = Math.floor(time * 5 + seatX) % 4;
      const sx1 = dx + (phase % 2 === 0 ? 0 : 8);
      const sy1 = dy - 1 + (phase < 2 ? 0 : 2);
      const sx2 = dx + (phase % 2 === 0 ? 9 : 1);
      const sy2 = dy + 2 - (phase < 2 ? 0 : 2);
      drawPixelRect(ctx, sx1, sy1, 1, 1, '#FFF8C4');
      drawPixelRect(ctx, sx1 + 1, sy1, 1, 1, '#F6C945');
      drawPixelRect(ctx, sx2, sy2, 1, 1, '#FFE27A');
    }
  }
}

function drawThoughtBubble(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  topY: number,
  dish: DishType,
  time: number,
  isRude: boolean,
  patienceRatio: number
): void {
  const urgent = isRude && patienceRatio < 0.35;
  const bob = urgent
    ? Math.round(Math.sin(time * 24 + centerX) * 0.9)
    : Math.round(Math.sin(time * 3.6 + centerX * 0.1) * 0.9);
  const jitterX = urgent ? (Math.floor(time * 16 + centerX) % 2 === 0 ? 0 : 1) : 0;
  const bx = Math.round(centerX - 8 + jitterX);
  const by = Math.round(topY + bob - (isRude ? 3 : 0));

  const outlineCol = urgent ? '#8F231C' : WARM_OUTLINE;
  const fillCol = urgent ? '#FFF0EE' : '#FFFBF2';

  // Crisp pixel speech bubble (16x13)
  drawPixelRect(ctx, bx + 1, by, 14, 1, outlineCol);
  drawPixelRect(ctx, bx + 1, by + 12, 14, 1, outlineCol);
  drawPixelRect(ctx, bx, by + 1, 1, 11, outlineCol);
  drawPixelRect(ctx, bx + 15, by + 1, 1, 11, outlineCol);
  drawPixelRect(ctx, bx + 1, by + 1, 14, 11, fillCol);
  drawPixelRect(ctx, bx + 1, by + 11, 14, 1, urgent ? '#F2C6C2' : '#EADCC4');
  // Pointer tail
  drawPixelRect(ctx, bx + 6, by + 13, 3, 1, outlineCol);
  drawPixelRect(ctx, bx + 7, by + 12, 2, 2, fillCol);
  drawPixelRect(ctx, bx + 7, by + 14, 1, 1, outlineCol);

  // Crisp pixel dish icon centered inside
  const sprite = getDishSprite(dish);
  ctx.drawImage(
    sprite,
    Math.round(bx + 8 - sprite.width / 2),
    Math.round(by + 6.5 - sprite.height / 2)
  );

  // Impatient rude customer patience meter directly above the bubble
  if (isRude) {
    const barW = 16;
    const barH = 4;
    const barX = bx;
    const barY = by - 5;
    const clamped = Math.max(0, Math.min(1, patienceRatio));

    drawPixelRect(ctx, barX, barY, barW, barH, WARM_OUTLINE);
    drawPixelRect(ctx, barX + 1, barY + 1, barW - 2, barH - 2, '#4A3327');
    const fillW = Math.round((barW - 2) * clamped);
    if (fillW > 0) {
      const fillColor =
        clamped > 0.55 ? '#7FD164' : clamped > 0.28 ? '#F6B442' : '#E84B3E';
      drawPixelRect(ctx, barX + 1, barY + 1, fillW, barH - 2, fillColor);
    }

    // Little red "!" warning spark on top-right corner when patience drops low
    if (urgent) {
      drawPixelRect(ctx, bx + 14, by - 2, 3, 5, WARM_OUTLINE);
      drawPixelRect(ctx, bx + 15, by - 1, 1, 2, '#FF5C4D');
      drawPixelRect(ctx, bx + 15, by + 2, 1, 1, '#FF5C4D');
    }
  }
}

function drawDecorFloorItems(ctx: CanvasRenderingContext2D, state: RenderState): void {
  const { layout, upgrades, time } = state;

  // Potted Plant on left side near counter/door
  if (upgrades.decor.plant) {
    const px = layout.plantX;
    const py = 40;
    const sway = Math.sin(time * 2.1) > 0.72 ? 1 : 0;
    drawContactShadow(ctx, px + 7, py + 13, 5.5, 1.8);
    const plant = getPlantSprite();
    // Draw pot static, leaves with tiny subtle sway
    ctx.drawImage(plant, 0, 7, 14, 6, Math.round(px), Math.round(py + 7), 14, 6);
    ctx.drawImage(plant, 0, 0, 14, 7, Math.round(px + sway), Math.round(py), 14, 7);
  }

  // Cozy Aquarium standing tank on left wing when owned
  if (upgrades.decor.aquarium) {
    const ax = layout.aquariumX;
    const ay = 36;
    const frame = Math.floor(time * 2.2) % 2;
    drawContactShadow(ctx, ax + 6, ay + 12, 6.5, 1.8);
    ctx.save();
    ctx.beginPath();
    ctx.rect(layout.roomLeftX, 4, layout.roomWidth, LOGICAL_HEIGHT - 4);
    ctx.clip();
    drawRadialLightHalo(
      ctx,
      ax + 6,
      ay + 4,
      12,
      'rgba(111, 227, 245, 0.22)',
      'rgba(111, 227, 245, 0.08)',
      'rgba(111, 227, 245, 0)'
    );
    ctx.restore();
    const aqSprite = getAquariumSprite(frame);
    ctx.drawImage(aqSprite, Math.round(ax), Math.round(ay));
  }

  // Retro Jukebox on right wing near counter/exit
  if (upgrades.decor.jukebox) {
    const jx = layout.jukeboxX;
    const jy = 34;
    const frame = Math.floor(time * 2.5) % 2;
    drawContactShadow(ctx, jx + 8, jy + 18, 7.5, 2.0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(layout.roomLeftX, 4, layout.roomWidth, LOGICAL_HEIGHT - 4);
    ctx.clip();
    drawRadialLightHalo(
      ctx,
      jx + 8,
      jy + 8,
      15,
      frame === 0 ? 'rgba(255, 206, 92, 0.2)' : 'rgba(100, 229, 210, 0.2)',
      frame === 0 ? 'rgba(255, 180, 72, 0.08)' : 'rgba(100, 229, 210, 0.08)',
      'rgba(255, 206, 92, 0)'
    );
    ctx.restore();
    const jukebox = getJukeboxSprite(frame);
    ctx.drawImage(jukebox, Math.round(jx), Math.round(jy));

    // Animated 1–2px pulsing equalizer bars across the jukebox speaker grille
    const eqColors = ['#FF7BC4', '#FFE169', '#64E5D2', '#7CE8FF'];
    const eqBaseY = Math.round(jy + 14);
    for (let b = 0; b < 4; b++) {
      const barH = 1 + Math.floor((Math.sin(time * (5.2 + b * 1.35) + b * 1.9) + 1) * 1.49);
      const bx = Math.round(jx + 4 + b * 2);
      drawPixelRect(ctx, bx, eqBaseY - barH + 1, 1, barH, eqColors[b]);
    }
  }

  // Wall-mounted Sonic Pest Repeller (permanent late-game pest defense)
  if (upgrades.sonicRepellerOwned) {
    const sx = Math.round(layout.roomRightX - 18);
    const sy = 20;
    const pulse = Math.floor(time * 3) % 3;
    // Compact brushed-steel wall unit
    drawPixelRect(ctx, sx, sy, 8, 9, WARM_OUTLINE);
    drawPixelRect(ctx, sx + 1, sy + 1, 6, 7, '#586778');
    drawPixelRect(ctx, sx + 2, sy + 2, 4, 3, '#2B3440');
    // Pulsing cyan emitter LED
    drawPixelRect(ctx, sx + 3, sy + 3, 2, 1, pulse === 0 ? '#C4F7FF' : '#5EE0F5');
    // Bottom vent dots
    drawPixelRect(ctx, sx + 2, sy + 6, 1, 1, '#93A6BA');
    drawPixelRect(ctx, sx + 5, sy + 6, 1, 1, '#93A6BA');
    // Subtle ultrasonic wave arc pixels
    ctx.save();
    ctx.globalAlpha = pulse === 0 ? 0.65 : pulse === 1 ? 0.4 : 0.2;
    drawPixelRect(ctx, sx - 2 - pulse, sy + 2, 1, 4, '#7CE8FF');
    ctx.restore();
  }
}

function drawWaiter(
  ctx: CanvasRenderingContext2D,
  waiter: Waiter,
  uniform: UniformId,
  time: number,
  crewWaiter?: { hat: StaffHatId; color: StaffColorPresetId }
): void {
  const isMoving =
    waiter.state === 'TO_COUNTER' ||
    waiter.state === 'DELIVERING' ||
    waiter.state === 'RETURNING';
  const carrying = Boolean(waiter.carryingDish);
  const frame = isMoving ? Math.floor(waiter.walkPhase * 8.5) % 2 : 0;
  const blinking = !isMoving && shouldBlink(time, waiter.id + 11);
  const walkBob = isMoving ? (frame === 1 ? -1 : 0) : idleBreathBob(time, waiter.id + 5);
  const hopY = computeHopOffset(waiter.hopTimer);
  const sprite = getWaiterSprite(
    frame,
    waiter.variant,
    uniform,
    crewWaiter?.color ?? 'classic',
    carrying,
    blinking,
    !isMoving
  );
  const wx = Math.round(waiter.x - 6);
  const wy = Math.round(waiter.y - 16 + walkBob + hopY);

  // Grounded oval contact shadow
  drawContactShadow(ctx, waiter.x, waiter.y + 1, 4.5, 1.6);

  // Subtle golden dash pixel behind feet when Rush-Wave clicked speed boost is active
  if ((waiter.boostTimer ?? 0) > 0 && isMoving) {
    const trailX = waiter.facing === 'right' ? wx - 3 : wx + 13;
    drawPixelRect(ctx, trailX, wy + 12, 2, 1, '#FFE873');
    drawPixelRect(ctx, trailX + (waiter.facing === 'right' ? -1 : 1), wy + 14, 2, 1, '#FFF6C4');
  }

  ctx.save();
  if (waiter.facing === 'left') {
    ctx.translate(Math.round(waiter.x), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, -6, wy);
  } else {
    ctx.drawImage(sprite, wx, wy);
  }
  ctx.restore();

  if (crewWaiter && crewWaiter.hat !== 'default') {
    drawStaffHat(ctx, waiter.x, wy + 1, crewWaiter.hat, crewWaiter.color);
  }

  // Raised silver serving tray + stacked miniature dish sprites when delivering (1..3 dishes with Express Tray)
  const carriedList =
    waiter.carryingDishes && waiter.carryingDishes.length > 0
      ? waiter.carryingDishes
      : waiter.carryingDish
        ? [waiter.carryingDish]
        : [];
  if (carriedList.length > 0) {
    const multiPlate = carriedList.length > 1;
    const trayW = multiPlate ? 12 : 10;
    const trayX =
      waiter.facing === 'right'
        ? Math.round(waiter.x + 2)
        : Math.round(waiter.x - trayW - 2);
    const trayY = Math.round(wy + 4);
    drawPixelRect(ctx, trayX, trayY, trayW, 2, WARM_OUTLINE);
    drawPixelRect(ctx, trayX, trayY, trayW, 1, multiPlate ? '#FFF2B2' : '#E6EEF2');
    drawPixelRect(ctx, trayX + 1, trayY + 1, trayW - 2, 1, multiPlate ? '#D4A13B' : '#9BA6AD');
    carriedList.forEach((dishItem, idx) => {
      const dishSprite = getDishSprite(dishItem.dish);
      const staggerX = multiPlate ? (idx % 2 === 0 ? 0 : 2) : 0;
      const plateY = Math.round(trayY - dishSprite.height + 1 - idx * 4);
      if (idx > 0) {
        drawPixelRect(ctx, trayX + staggerX, plateY + dishSprite.height - 2, 10, 1, '#FAF2E3');
      }
      ctx.drawImage(dishSprite, Math.round(trayX + staggerX), plateY);
    });
  }
}

function drawTakeoutCourier(
  ctx: CanvasRenderingContext2D,
  courier: TakeoutCourier,
  time: number
): void {
  const isMoving = courier.state === 'ENTERING' || courier.state === 'EXITING';
  const frame = isMoving ? Math.floor(courier.walkPhase * 8) % 2 : 0;
  const walkBob = isMoving ? (frame === 1 ? -1 : 0) : idleBreathBob(time, courier.id + 7);
  const hopY = computeHopOffset(courier.hopTimer);
  const sprite = getCourierSprite(frame);
  const cx = Math.round(courier.x - 6);
  const cy = Math.round(courier.y - 15 + walkBob + hopY);

  drawContactShadow(ctx, courier.x, courier.y + 1, 4.5, 1.5);

  ctx.save();
  if (courier.facing === 'left') {
    ctx.translate(Math.round(courier.x), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, -6, cy);
  } else {
    ctx.drawImage(sprite, cx, cy);
  }
  ctx.restore();

  // Held kraft takeout bag/box when carrying order out the door
  if (courier.carryingBox) {
    const bx = courier.facing === 'right' ? Math.round(courier.x + 2) : Math.round(courier.x - 8);
    const by = Math.round(cy + 6);
    drawPixelRect(ctx, bx, by, 6, 6, WARM_OUTLINE);
    drawPixelRect(ctx, bx + 1, by + 1, 4, 4, '#D8A26A');
    drawPixelRect(ctx, bx + 1, by + 1, 4, 1, '#F2CE9B');
    drawPixelRect(ctx, bx + 2, by - 1, 2, 1, WARM_OUTLINE);
  } else if (courier.state === 'WAITING_AT_WINDOW') {
    // Tiny packing progress bar above courier while order is boxed
    const barW = 12;
    const bx = Math.round(courier.x - barW / 2);
    const by = Math.round(cy - 4);
    const ratio = Math.max(0, Math.min(1, courier.waitElapsed / Math.max(0.1, courier.waitDuration)));
    drawPixelRect(ctx, bx, by, barW, 3, WARM_OUTLINE);
    drawPixelRect(ctx, bx + 1, by + 1, barW - 2, 1, '#3A2A22');
    const fill = Math.round((barW - 2) * ratio);
    if (fill > 0) {
      drawPixelRect(ctx, bx + 1, by + 1, fill, 1, '#7CE8FF');
    }
  }
}

function drawDinerCat(
  ctx: CanvasRenderingContext2D,
  cat: DinerCat,
  time: number
): void {
  const cushX = Math.round(cat.cushionX);
  const cushY = Math.round(cat.y);
  // Cozy tufted round cushion with warm #2C1D18 outline & grounded shadow
  drawContactShadow(ctx, cushX, cushY + 1, 6.2, 1.8, 'rgba(44, 29, 24, 0.28)');
  drawPixelRect(ctx, cushX - 6, cushY - 2, 12, 4, WARM_OUTLINE);
  drawPixelRect(ctx, cushX - 5, cushY - 1, 10, 2, '#C84B3B');
  drawPixelRect(ctx, cushX - 4, cushY - 1, 8, 1, '#E06B58');
  drawPixelRect(ctx, cushX - 1, cushY, 2, 1, '#F2C75C');

  const isSleeping = cat.state === 'SLEEPING';
  const hopY = computeHopOffset(cat.hopTimer);
  const pose = isSleeping
    ? Math.floor(time * 1.4) % 2 === 0
      ? 'sleepA'
      : 'sleepB'
    : Math.floor(cat.walkPhase * 5) % 2 === 0
      ? 'walkA'
      : 'walkB';
  const sprite = getCatSprite(pose);
  const drawX = Math.round(cat.x - sprite.width / 2);
  const drawY = Math.round(cat.y - sprite.height + (isSleeping ? 1 : 0) + hopY);

  if (!isSleeping) {
    drawContactShadow(ctx, cat.x, cat.y + 1, 4, 1.3, 'rgba(44, 29, 24, 0.26)');
  }

  ctx.save();
  if (cat.facing === 'left' && !isSleeping) {
    ctx.translate(Math.round(cat.x), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, Math.round(-sprite.width / 2), drawY);
  } else {
    ctx.drawImage(sprite, drawX, drawY);
  }
  ctx.restore();

  // Gentle floating tiny pixel 'z' while cat naps
  if (isSleeping) {
    const zPhase = Math.floor(time * 1.6) % 3;
    if (zPhase < 2) {
      const zx = Math.round(cat.x + 4 + zPhase);
      const zy = Math.round(drawY - 1 - zPhase * 2);
      ctx.save();
      ctx.globalAlpha = zPhase === 0 ? 0.85 : 0.45;
      drawPixelRect(ctx, zx, zy, 2, 1, '#FFF5D6');
      drawPixelRect(ctx, zx, zy + 1, 2, 1, '#FFE299');
      ctx.restore();
    }
  }
}

function drawCustomer(ctx: CanvasRenderingContext2D, c: Customer, time: number): void {
  const isSeated = c.state === 'WAITING_FOR_ORDER' || c.state === 'EATING';
  const isBlinking = isSeated && (c.blinkTimer > 0 || shouldBlink(time, c.id * 3));
  const isAngryStomp = c.state === 'EXITING' && c.exitMode === 'angry';
  const walkSpeedAnim = isAngryStomp ? 13 : 8;
  const walkFrame = Math.floor(c.walkPhase * walkSpeedAnim) % 2;

  const pose = isSeated
    ? isBlinking
      ? 'blink'
      : 'seated'
    : walkFrame === 1
      ? 'walkB'
      : 'walkA';

  const sprite = getCustomerSprite(c.variant, pose, c.vipRegular);
  const eatBob = c.state === 'EATING' ? (Math.floor(time * 6.5 + c.id) % 2 === 0 ? 0 : 1) : 0;
  const breathBob =
    c.state === 'WAITING_FOR_ORDER' && !c.isRude ? idleBreathBob(time, c.id + 2) : 0;
  const walkWaddle = !isSeated && walkFrame === 1 ? -1 : 0;
  const impatientTap =
    c.isRude && c.state === 'WAITING_FOR_ORDER' && c.patience < c.maxPatience * 0.45
      ? Math.floor(time * 10 + c.id) % 2 === 0
        ? 0
        : -1
      : 0;
  const hopY = computeHopOffset(c.hopTimer);
  const cx = Math.round(c.x - 6);
  const cy = Math.round(c.y - sprite.height + eatBob + breathBob + walkWaddle + impatientTap + hopY);

  // Grounded oval contact shadow beneath customer feet
  if (!isSeated) {
    drawContactShadow(ctx, c.x, c.y, 4.5, 1.6);
  } else {
    drawContactShadow(ctx, c.x, c.y + 1, 3.8, 1.3, 'rgba(44, 29, 24, 0.2)');
  }

  ctx.save();
  if (c.facing === 'left') {
    ctx.translate(Math.round(c.x), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, -6, cy);
  } else {
    ctx.drawImage(sprite, cx, cy);
  }
  ctx.restore();

  // Subtle visual tell for rude / impatient customers (stress-free, no harsh red face spam on regular patrons)
  if (c.isRude && c.state !== 'EATING' && c.exitMode !== 'happy') {
    const faceOffset = c.facing === 'left' ? -1 : 1;
    drawPixelRect(ctx, Math.round(c.x - 3 + faceOffset), cy + 3, 2, 1, '#7A1C16');
    drawPixelRect(ctx, Math.round(c.x + 1 + faceOffset), cy + 3, 2, 1, '#7A1C16');
    if (isAngryStomp) {
      const pulse = Math.floor(time * 10) % 2 === 0;
      const ax = Math.round(c.x + 3);
      const ay = cy - 4;
      drawPixelRect(ctx, ax, ay, 3, 3, pulse ? '#FF594A' : '#C8372D');
      drawPixelRect(ctx, ax + 1, ay + 1, 1, 1, '#FFF3EE');
    }
  }

  // Named Collectible VIP Regulars visual flair (instantly readable in peripheral vision)
  if (c.vipRegular === 'sleepy_dev') {
    // Dark hoodie rim + crisp cyan glasses glint + tiny glowing laptop silhouette
    const hx = Math.round(c.x - 4);
    drawPixelRect(ctx, hx, cy - 1, 8, 2, '#1A2233');
    drawPixelRect(ctx, hx + 1, cy - 1, 6, 1, '#3D567D');
    // Subtle cyan reflection on glasses
    drawPixelRect(ctx, Math.round(c.x - 2), cy + 3, 1, 1, '#9CF4FF');
    drawPixelRect(ctx, Math.round(c.x + 2), cy + 3, 1, 1, '#9CF4FF');
    // Tiny glowing laptop silhouette (open on table/lap when seated, tucked under arm when walking)
    const lapX = c.facing === 'right' ? Math.round(c.x + 4) : Math.round(c.x - 10);
    const lapY = isSeated ? cy + 5 : cy + 7;
    const screenGlow = Math.floor(time * 4 + c.id) % 2 === 0 ? '#7CEEFF' : '#B8F7FF';
    drawPixelRect(ctx, lapX, lapY, 6, 5, WARM_OUTLINE);
    drawPixelRect(ctx, lapX + 1, lapY + 1, 4, 3, '#253A52');
    drawPixelRect(ctx, lapX + 1, lapY + 1, 4, 2, screenGlow);
    drawPixelRect(ctx, lapX - 1, lapY + 4, 7, 1, '#7D8B99');
  } else if (c.vipRegular === 'food_critic') {
    // Crimson beret + gleaming golden monocle + tiny white pixel notepad in hand
    const bx = Math.round(c.x - 5);
    drawPixelRect(ctx, bx, cy - 2, 9, 2, WARM_OUTLINE);
    drawPixelRect(ctx, bx + 1, cy - 1, 7, 2, '#C43B45');
    drawPixelRect(ctx, Math.round(c.x - 1), cy - 3, 2, 1, WARM_OUTLINE);
    // Golden monocle + subtle chain pixel
    drawPixelRect(ctx, Math.round(c.x + 1), cy + 4, 2, 2, '#FFE27A');
    drawPixelRect(ctx, Math.round(c.x + 2), cy + 6, 1, 1, '#D8A432');
    // Tiny white pixel notepad with ink lines at hand
    const npX = c.facing === 'right' ? Math.round(c.x + 4) : Math.round(c.x - 8);
    const npY = cy + 6;
    drawPixelRect(ctx, npX, npY, 4, 5, WARM_OUTLINE);
    drawPixelRect(ctx, npX + 1, npY + 1, 2, 3, '#FFFDF5');
    drawPixelRect(ctx, npX + 1, npY + 2, 2, 1, '#9E8E78');
  } else if (c.vipRegular === 'cozy_regular') {
    // Warm sage knit cap + distinctive two-tone patterned scarf draping down front
    const kx = Math.round(c.x - 4);
    drawPixelRect(ctx, kx, cy - 2, 8, 2, WARM_OUTLINE);
    drawPixelRect(ctx, kx + 1, cy - 1, 6, 1, '#7CC48A');
    // Patterned knit scarf (rose + cream + warm gold stripes)
    const sx = Math.round(c.x - 4);
    drawPixelRect(ctx, sx, cy + 6, 8, 2, '#E86F7E');
    drawPixelRect(ctx, sx + 1, cy + 6, 2, 1, '#FFF3CC');
    drawPixelRect(ctx, sx + 5, cy + 6, 2, 1, '#F5C452');
    drawPixelRect(ctx, sx + 5, cy + 8, 2, 3, '#E86F7E');
    drawPixelRect(ctx, sx + 5, cy + 9, 2, 1, '#FFF3CC');
  }

  // Golden VIP crown shimmer for Lv.8+ VIP guests
  if (c.isVip) {
    const crownX = Math.round(c.x - 3);
    const crownY = cy - 3;
    const gleam = Math.floor(time * 5 + c.id) % 2 === 0;
    drawPixelRect(ctx, crownX, crownY + 1, 5, 2, '#D8961C');
    drawPixelRect(ctx, crownX, crownY, 1, 1, gleam ? '#FFF7B8' : '#FFE169');
    drawPixelRect(ctx, crownX + 2, crownY, 1, 1, gleam ? '#FFE169' : '#FFF7B8');
    drawPixelRect(ctx, crownX + 4, crownY, 1, 1, gleam ? '#FFF7B8' : '#FFE169');
    drawPixelRect(ctx, crownX + 1, crownY + 1, 3, 1, '#FFE169');
  }
}

function drawParticles(
  ctx: CanvasRenderingContext2D,
  particles: Particle[],
  clipLayout?: DinerLayout,
  clipHeight?: number
): void {
  if (particles.length === 0) return;
  ctx.save();
  if (clipLayout) {
    ctx.beginPath();
    ctx.rect(
      clipLayout.roomLeftX,
      0,
      clipLayout.roomWidth,
      clipHeight ?? LOGICAL_HEIGHT
    );
    ctx.clip();
  }

  for (const p of particles) {
    const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
    ctx.save();
    ctx.globalAlpha = alpha;
    const x = Math.round(p.x);
    const y = Math.round(p.y);

    if (
      p.kind === 'emote_note' ||
      p.kind === 'emote_dots' ||
      p.kind === 'emote_gold_heart' ||
      p.kind === 'emote_gold_star' ||
      p.kind === 'emote_happy' ||
      p.kind === 'emote_wipe'
    ) {
      const emote = getEmoteSprite(p.kind);
      ctx.drawImage(emote, Math.round(x - 4), Math.round(y - 4));
    } else if (p.kind === 'coin') {
      drawPixelRect(ctx, x, y, 3, 3, WARM_OUTLINE);
      drawPixelRect(ctx, x + 1, y, 1, 3, '#FFE169');
      drawPixelRect(ctx, x, y + 1, 3, 1, '#F2B632');
    } else if (p.kind === 'heart') {
      drawPixelRect(ctx, x, y, 1, 1, '#E85D68');
      drawPixelRect(ctx, x + 2, y, 1, 1, '#E85D68');
      drawPixelRect(ctx, x, y + 1, 3, 1, '#E85D68');
      drawPixelRect(ctx, x + 1, y + 2, 1, 1, '#E85D68');
    } else if (p.kind === 'anger') {
      drawPixelRect(ctx, x, y, 1, 1, p.color);
      drawPixelRect(ctx, x + 2, y, 1, 1, p.color);
      drawPixelRect(ctx, x + 1, y + 1, 1, 1, p.color);
      drawPixelRect(ctx, x, y + 2, 1, 1, p.color);
      drawPixelRect(ctx, x + 2, y + 2, 1, 1, p.color);
    } else if (p.kind === 'note') {
      drawPixelRect(ctx, x, y + 2, 2, 2, p.color);
      drawPixelRect(ctx, x + 1, y, 1, 3, p.color);
      drawPixelRect(ctx, x + 2, y, 2, 1, p.color);
    } else if (p.kind === 'bubble') {
      drawPixelRect(ctx, x, y, 2, 2, p.color);
      drawPixelRect(ctx, x, y, 1, 1, '#FFFFFF');
    } else if (p.kind === 'spray') {
      drawPixelRect(ctx, x, y, 2, 2, p.color);
      drawPixelRect(ctx, x + 1, y - 1, 1, 1, '#E2FFED');
    } else if (p.kind === 'sparkle') {
      drawPixelRect(ctx, x, y - 1, 1, 3, p.color);
      drawPixelRect(ctx, x - 1, y, 3, 1, p.color);
    } else {
      drawPixelRect(ctx, x, y, p.size, p.size, p.color);
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawFloatingTexts(
  ctx: CanvasRenderingContext2D,
  texts: FloatingText[],
  clipLayout?: DinerLayout,
  clipHeight?: number
): void {
  if (texts.length === 0) return;
  ctx.save();
  if (clipLayout) {
    ctx.beginPath();
    ctx.rect(
      clipLayout.roomLeftX,
      0,
      clipLayout.roomWidth,
      clipHeight ?? LOGICAL_HEIGHT
    );
    ctx.clip();
  }
  ctx.font = 'bold 7px "Silkscreen", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (const ft of texts) {
    const alpha = Math.max(0, Math.min(1, ft.life / Math.min(ft.maxLife, 0.45)));
    ctx.globalAlpha = alpha;
    const tx = Math.round(ft.x);
    const ty = Math.round(ft.y);
    // Crisp 1px warm espresso pixel outline
    ctx.fillStyle = WARM_OUTLINE;
    ctx.fillText(ft.text, tx - 1, ty);
    ctx.fillText(ft.text, tx + 1, ty);
    ctx.fillText(ft.text, tx, ty - 1);
    ctx.fillText(ft.text, tx, ty + 1);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, tx, ty);
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 2ND FLOOR BAR, COCKTAIL LOUNGE, SOUND SYSTEM & DANCE FLOOR RENDERING
// ---------------------------------------------------------------------------

function drawBarThoughtBubble(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  topY: number,
  dish: BarDishType,
  time: number,
  isRude: boolean,
  patienceRatio: number
): void {
  const urgent = isRude && patienceRatio < 0.35;
  const bob = urgent
    ? Math.round(Math.sin(time * 22 + centerX) * 0.8)
    : Math.round(Math.sin(time * 3.4 + centerX * 0.1) * 0.8);
  const bx = Math.round(centerX - 8);
  const by = Math.round(topY + bob);

  const outlineCol = urgent ? '#FF6B5E' : COOL_OUTLINE;
  const fillCol = urgent ? '#FFEAE8' : '#FFF8EE';

  drawPixelRect(ctx, bx + 1, by, 14, 1, outlineCol);
  drawPixelRect(ctx, bx + 1, by + 12, 14, 1, outlineCol);
  drawPixelRect(ctx, bx, by + 1, 1, 11, outlineCol);
  drawPixelRect(ctx, bx + 15, by + 1, 1, 11, outlineCol);
  drawPixelRect(ctx, bx + 1, by + 1, 14, 11, fillCol);
  drawPixelRect(ctx, bx + 6, by + 13, 3, 1, outlineCol);
  drawPixelRect(ctx, bx + 7, by + 12, 2, 2, fillCol);

  const sprite = getBarDishSprite(dish);
  ctx.drawImage(
    sprite,
    Math.round(bx + 8 - sprite.width / 2),
    Math.round(by + 6.5 - sprite.height / 2)
  );

  if (isRude) {
    const barW = 16;
    const barH = 4;
    const barX = bx;
    const barY = by - 5;
    const clamped = Math.max(0, Math.min(1, patienceRatio));
    drawPixelRect(ctx, barX, barY, barW, barH, COOL_OUTLINE);
    drawPixelRect(ctx, barX + 1, barY + 1, barW - 2, barH - 2, '#3A283F');
    const fillW = Math.round((barW - 2) * clamped);
    if (fillW > 0) {
      drawPixelRect(
        ctx,
        barX + 1,
        barY + 1,
        fillW,
        barH - 2,
        clamped > 0.55 ? '#7FD164' : clamped > 0.28 ? '#F6B442' : '#E84B3E'
      );
    }
  }
}

function drawBarCustomer(ctx: CanvasRenderingContext2D, bc: BarCustomer, time: number): void {
  const isSeated = bc.state === 'WAITING_FOR_DRINK' || bc.state === 'ENJOYING';
  const isDancing = bc.state === 'DANCING';
  const isBlinking = isSeated && shouldBlink(time, bc.id * 5 + 7);
  const walkFrame = Math.floor(bc.walkPhase * (isDancing ? 10 : 8)) % 2;
  const pose = isSeated ? (isBlinking ? 'blink' : 'seated') : walkFrame === 1 ? 'walkB' : 'walkA';
  const sprite = getCustomerSprite(bc.variant, pose);
  const grooveBob = isDancing
    ? Math.round(Math.abs(Math.sin(time * 9 + bc.id)) * -2)
    : bc.state === 'ENJOYING'
      ? Math.floor(time * 6 + bc.id) % 2 === 0
        ? 0
        : 1
      : isSeated
        ? idleBreathBob(time, bc.id + 3)
        : walkFrame === 1
          ? -1
          : 0;
  const hopY = computeHopOffset(bc.hopTimer);

  const cx = Math.round(bc.x - 6);
  const cy = Math.round(bc.y - sprite.height + grooveBob + hopY);

  if (!isSeated) {
    drawContactShadow(
      ctx,
      bc.x,
      bc.y,
      4.5,
      1.6,
      bc.floor === 2 ? 'rgba(36, 23, 43, 0.30)' : 'rgba(44, 29, 24, 0.25)'
    );
  }

  ctx.save();
  if (bc.facing === 'left') {
    ctx.translate(Math.round(bc.x), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, -6, cy);
  } else {
    ctx.drawImage(sprite, cx, cy);
  }
  ctx.restore();

  if (bc.isVip) {
    const crownX = Math.round(bc.x - 3);
    const crownY = cy - 3;
    const gleam = Math.floor(time * 5 + bc.id) % 2 === 0;
    drawPixelRect(ctx, crownX, crownY + 1, 5, 2, '#D8961C');
    drawPixelRect(ctx, crownX, crownY, 1, 1, gleam ? '#FFF7B8' : '#FFE169');
    drawPixelRect(ctx, crownX + 2, crownY, 1, 1, gleam ? '#FFE169' : '#FFF7B8');
    drawPixelRect(ctx, crownX + 4, crownY, 1, 1, gleam ? '#FFF7B8' : '#FFE169');
    drawPixelRect(ctx, crownX + 1, crownY + 1, 3, 1, '#FFE169');
  }

  // Rowdy/rude bar guest angry brow & pulsing anger vein cue
  if (bc.isRude && (bc.state === 'WAITING_FOR_DRINK' || bc.exitMode === 'angry')) {
    const ratio = bc.maxPatience > 0 ? bc.patience / bc.maxPatience : 1;
    drawPixelRect(ctx, Math.round(bc.x - 3), cy + 3, 2, 1, '#2D1418');
    drawPixelRect(ctx, Math.round(bc.x + 1), cy + 3, 2, 1, '#2D1418');
    if (bc.exitMode === 'angry' || ratio < 0.45) {
      const pulse = Math.floor(time * 8 + bc.id) % 2 === 0;
      const vx = Math.round(bc.x + 4);
      const vy = cy - 2;
      drawPixelRect(ctx, vx, vy, 3, 1, pulse ? '#FF594A' : '#FF9A8B');
      drawPixelRect(ctx, vx + 1, vy - 1, 1, 3, pulse ? '#FF594A' : '#FF9A8B');
    } else if (bc.calmedByBouncer) {
      drawPixelRect(ctx, Math.round(bc.x + 4), cy - 1, 2, 2, '#8FF2A6');
    }
  }
}

function drawBarTrash(
  ctx: CanvasRenderingContext2D,
  barTrash: BarTrashSpot[],
  time: number
): void {
  for (const t of barTrash) {
    const x = Math.round(t.x);
    const y = Math.round(t.y);
    if (t.kind === 'bottle') {
      // Tipped green glass bottle + dark puddle
      ctx.save();
      ctx.globalAlpha = 0.25;
      drawPixelRect(ctx, x - 4, y + 1, 9, 2, '#140B1A');
      ctx.restore();
      drawPixelRect(ctx, x - 4, y - 1, 6, 3, '#2E7D4F');
      drawPixelRect(ctx, x - 3, y - 1, 4, 1, '#6FD195');
      drawPixelRect(ctx, x + 2, y, 2, 1, '#1E5234');
      drawPixelRect(ctx, x + 4, y, 1, 1, '#D8B372');
    } else if (t.kind === 'broken_glass') {
      // Sparkling shattered glass shards
      const glint = Math.floor(time * 6 + t.id) % 2 === 0;
      drawPixelRect(ctx, x - 4, y, 3, 2, '#56A9C7');
      drawPixelRect(ctx, x - 1, y - 1, 3, 2, '#9FE8FF');
      drawPixelRect(ctx, x + 2, y, 3, 2, '#78CCE6');
      drawPixelRect(ctx, x, y + 1, 2, 1, '#E8FAFF');
      if (glint) {
        drawPixelRect(ctx, x - 2, y - 1, 1, 1, '#FFFFFF');
        drawPixelRect(ctx, x + 3, y, 1, 1, '#FFFFFF');
      }
    } else if (t.kind === 'spilled_drink') {
      // Spilled pink/amber cocktail puddle + fallen cup
      drawPixelRect(ctx, x - 5, y, 10, 3, '#D94B8B');
      drawPixelRect(ctx, x - 3, y + 1, 6, 1, '#FF9AD0');
      drawPixelRect(ctx, x + 3, y - 2, 3, 3, '#E8F2F8');
      drawPixelRect(ctx, x + 4, y - 1, 1, 1, '#FF80B8');
    } else {
      // Cartoon bubbling green vomit puddle + subtle fume pixels
      const bubble = Math.floor(time * 5 + t.id) % 2;
      drawPixelRect(ctx, x - 6, y, 12, 3, '#4A8B2C');
      drawPixelRect(ctx, x - 5, y - 1, 10, 3, '#6DBE45');
      drawPixelRect(ctx, x - 3, y, 6, 1, '#9DE65B');
      drawPixelRect(ctx, x - 2 + bubble * 3, y - 1, 2, 1, '#C5F77E');
      // Subtle animated green odor whiff pixels
      const whiffY = y - 4 - (Math.floor(time * 4 + t.id) % 3);
      ctx.save();
      ctx.globalAlpha = 0.65;
      drawPixelRect(ctx, x - 2, whiffY, 1, 2, '#9DE65B');
      drawPixelRect(ctx, x + 2, whiffY + 1, 1, 2, '#7CD14B');
      ctx.restore();
    }
  }
}

function drawBouncer(
  ctx: CanvasRenderingContext2D,
  b: Bouncer,
  time: number,
  crewBouncer?: { hat: StaffHatId; color: StaffColorPresetId }
): void {
  const intervening = b.state === 'INTERVENING';
  const moving =
    b.state === 'ENTERING_F1' ||
    b.state === 'EXITING_F1' ||
    b.state === 'CLIMBING_UP' ||
    b.state === 'CLIMBING_DOWN' ||
    b.state === 'WALKING_TO_EXIT' ||
    b.state === 'MOVING_TO_ROWDY';
  const frame = moving ? Math.floor(b.animTimer * 8) % 2 : 0;
  const sprite = getBouncerSprite(intervening, frame, crewBouncer?.color ?? 'classic', moving);
  const breathBob = !moving && !intervening ? idleBreathBob(time, 19) : moving && frame === 1 ? -1 : 0;
  const hopY = computeHopOffset(b.hopTimer);
  const bx = Math.round(b.x - 6);
  const by = Math.round(b.y - sprite.height + breathBob + hopY);

  // Grounded oval contact shadow
  drawContactShadow(
    ctx,
    b.x,
    b.y,
    5.2,
    1.8,
    b.floor === 2 ? 'rgba(36, 23, 43, 0.30)' : 'rgba(44, 29, 24, 0.25)'
  );

  ctx.save();
  if (b.facing === 'left') {
    ctx.translate(Math.round(b.x), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, -6, by);
  } else {
    ctx.drawImage(sprite, bx, by);
  }
  ctx.restore();

  if (crewBouncer && crewBouncer.hat !== 'default') {
    drawStaffHat(ctx, b.x, by + 1, crewBouncer.hat, crewBouncer.color, COOL_OUTLINE);
  }

  // Subtle gold security pin / VIP shield glint
  drawPixelRect(
    ctx,
    Math.round(b.x + (b.facing === 'right' ? 1 : -2)),
    by + 7,
    1,
    1,
    b.isPermanent ? '#FFE169' : '#7CE8FF'
  );

  // Intervention alert flash when calming or bouncing a rowdy guest
  if (intervening && Math.floor(time * 12) % 2 === 0) {
    drawPixelRect(ctx, Math.round(b.x - 1), by - 4, 2, 3, '#7CE8FF');
  }

  // Shift timer bar above temp bouncer
  if (
    !b.isPermanent &&
    b.state !== 'EXITING_F1' &&
    b.state !== 'CLIMBING_DOWN' &&
    b.state !== 'WALKING_TO_EXIT'
  ) {
    const ratio = Math.max(0, Math.min(1, b.shiftRemainingSec / Math.max(1, b.shiftDurationSec)));
    const barW = 14;
    const barX = Math.round(b.x - barW / 2);
    const barY = by - 4;
    drawPixelRect(ctx, barX, barY, barW, 3, COOL_OUTLINE);
    const fillW = Math.max(1, Math.round((barW - 2) * ratio));
    drawPixelRect(ctx, barX + 1, barY + 1, fillW, 1, '#7CE8FF');
  }
}

function drawSoundSystem(
  ctx: CanvasRenderingContext2D,
  layout: DinerLayout,
  level: number,
  time: number
): void {
  const sx = Math.round(layout.soundSystemX);
  const baseY = 44;

  if (level <= 0) {
    // Cozy small tabletop radio before upgrading Sound System
    drawPixelRect(ctx, sx - 5, baseY - 6, 10, 6, '#3B2520');
    drawPixelRect(ctx, sx - 4, baseY - 5, 8, 4, '#6E4632');
    drawPixelRect(ctx, sx - 3, baseY - 4, 3, 2, '#D9C29C');
    drawPixelRect(ctx, sx + 1, baseY - 4, 2, 2, WARM_OUTLINE);
    return;
  }

  // Speaker stack height scales cleanly with level (Lv.1..10)
  const stackH = Math.min(24, 11 + level * 1.4);
  const topY = Math.round(baseY - stackH);
  const beat = Math.sin(time * (6 + level * 0.6)) > 0.2 ? 1 : 0;

  // Dual speaker towers
  for (const offset of [-8, 3]) {
    const bx = sx + offset;
    drawPixelRect(ctx, bx, topY, 9, stackH, COOL_OUTLINE);
    drawPixelRect(ctx, bx + 1, topY + 1, 7, stackH - 2, '#2B253A');
    // Upper tweeter cone
    drawPixelRect(ctx, bx + 2, topY + 2, 5, 4, '#1D1426');
    drawPixelRect(ctx, bx + 3, topY + 3, 3, 2, beat ? '#7CE8D8' : '#437A8A');
    // Lower subwoofer cone (pulses on beat)
    if (stackH >= 14) {
      const subY = baseY - 8;
      drawPixelRect(ctx, bx + 2, subY, 5, 6, '#1D1426');
      drawPixelRect(
        ctx,
        bx + 3,
        subY + 1,
        3,
        4,
        beat ? (level >= 6 ? '#FF7BC4' : '#FFB84D') : '#38344E'
      );
      drawPixelRect(ctx, bx + 4, subY + 2, 1, 2, '#FFF3D6');
    }
  }

  // Center amp / DJ console & animated multi-band LED EQ bars at Lv.3+
  if (level >= 3) {
    drawPixelRect(ctx, sx - 2, baseY - 11, 8, 11, COOL_OUTLINE);
    drawPixelRect(ctx, sx - 1, baseY - 10, 6, 9, '#2B253E');
    // Live bouncing 3-band EQ spectrum bars
    const eqColors = ['#7CE8D8', '#FFE169', '#FF7BC4'];
    for (let b = 0; b < 3; b++) {
      const barH = 1 + Math.floor(((Math.sin(time * (9 + b * 2.7) + b * 2) + 1) * 0.5) * 6);
      drawPixelRect(ctx, sx - 1 + b * 2, baseY - 3 - barH, 1, barH, eqColors[b]);
    }
  }

  // Ambient circular neon sound glow halo at Lv.5+ (strictly clipped to room)
  if (level >= 5) {
    const glowAlpha = 0.18 + 0.08 * beat;
    ctx.save();
    ctx.beginPath();
    ctx.rect(layout.roomLeftX, 4, layout.roomWidth, SECOND_FLOOR_LOGICAL_HEIGHT - 4);
    ctx.clip();
    drawRadialLightHalo(
      ctx,
      sx + 2,
      topY + stackH * 0.5,
      Math.max(16, stackH * 0.8),
      level >= 8 ? `rgba(255, 123, 196, ${glowAlpha})` : `rgba(124, 232, 216, ${glowAlpha})`,
      level >= 8 ? `rgba(255, 123, 196, ${glowAlpha * 0.35})` : `rgba(124, 232, 216, ${glowAlpha * 0.35})`,
      'rgba(124, 232, 216, 0)'
    );
    ctx.restore();
  }
}

function drawDanceFloor(
  ctx: CanvasRenderingContext2D,
  layout: DinerLayout,
  level: number,
  time: number,
  showPastelCones = false
): void {
  const left = Math.round(layout.danceFloorLeftX);
  const w = Math.round(layout.danceFloorWidth);
  const top = 46;
  const h = SECOND_FLOOR_LOGICAL_HEIGHT - top - 2;

  // Frame border
  drawPixelRect(ctx, left - 1, top - 1, w + 2, h + 2, COOL_OUTLINE);

  if (level <= 0) {
    // Cozy velvet lounge rug before unlocking Dance Floor
    drawPixelRect(ctx, left, top, w, h, '#542A3E');
    drawPixelRect(ctx, left + 2, top + 2, w - 4, h - 4, '#6A364E');
    drawPixelRect(ctx, left + 4, top + 4, w - 8, h - 8, '#874864');
  } else if (level === 1) {
    // Warm polished parquet dance wood
    for (let y = top; y < top + h; y += 4) {
      for (let x = left; x < left + w; x += 8) {
        const even = ((Math.floor((x - left) / 8) + Math.floor((y - top) / 4)) % 2) === 0;
        drawPixelRect(
          ctx,
          x,
          y,
          Math.min(8, left + w - x),
          Math.min(4, top + h - y),
          even ? '#8C5835' : '#754629'
        );
      }
    }
  } else {
    // Animated illuminated LED dance tiles (Lv.2..10)!
    const tileW = 8;
    const tileH = 6;
    const palette =
      level >= 8
        ? ['#FF6EC7', '#7CE8FF', '#FFE169', '#B983FF', '#73F2A6']
        : level >= 5
          ? ['#FF75B5', '#68D8F5', '#FFD166', '#A678F0']
          : ['#E5789A', '#62B6CB', '#F2BE5C', '#8E74C4'];

    const beatPhase = Math.floor(time * (2.6 + level * 0.45));
    for (let row = 0; row * tileH < h; row++) {
      const ty = top + row * tileH;
      const th = Math.min(tileH - 1, top + h - ty);
      for (let tx = left; tx < left + w; tx += tileW) {
        const col = Math.floor((tx - left) / tileW);
        const tw = Math.min(tileW - 1, left + w - tx);
        const idx = (row + col + beatPhase) % palette.length;
        const lit = (row * 3 + col + beatPhase) % 2 === 0 || level >= 6;
        drawPixelRect(ctx, tx, ty, tw, th, lit ? palette[idx] : '#2A1E38');
        if (lit && tw > 2 && th > 2) {
          ctx.save();
          ctx.globalAlpha = 0.35;
          drawPixelRect(ctx, tx + 1, ty + 1, tw - 2, 1, '#FFFFFF');
          ctx.restore();
        }
      }
    }
  }

  // Overhead spinning pixel Disco Ball + slowly sweeping pastel light cones (Lv.5+, or during Happy Hour / 2+ dancers)
  if (level >= 5 || showPastelCones) {
    const cx = Math.round(left + w / 2);
    const dy = 5;
    ctx.save();
    ctx.beginPath();
    ctx.rect(
      Math.round(layout.roomLeftX + 2),
      2,
      Math.round(layout.roomWidth - 4),
      SECOND_FLOOR_LOGICAL_HEIGHT - 2
    );
    ctx.clip();

    // Hanging rod + faceted disco sphere
    drawPixelRect(ctx, cx, 2, 1, 4, '#C9D2DC');
    drawPixelRect(ctx, cx - 3, dy, 7, 7, '#6F7D91');
    drawPixelRect(ctx, cx - 2, dy + 1, 5, 5, '#D4E0EC');
    const shimmer = Math.floor(time * 7) % 3;
    drawPixelRect(ctx, cx - 2 + shimmer, dy + 2, 2, 1, '#FFFFFF');
    drawPixelRect(ctx, cx + 1 - shimmer, dy + 4, 2, 1, '#FFE885');

    // Faint, slowly sweeping pastel light cones across the dance floor edge
    const sweepA = Math.sin(time * 1.35) * (w * 0.24);
    const sweepB = Math.cos(time * 1.15) * (w * 0.2);
    const coneAlpha = showPastelCones ? 0.14 : 0.11;

    ctx.globalAlpha = coneAlpha;
    ctx.fillStyle = '#FFB3E6';
    ctx.beginPath();
    ctx.moveTo(cx, dy + 6);
    ctx.lineTo(left + 4 + sweepA, top + h);
    ctx.lineTo(left + 20 + sweepA, top + h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#A8F0FF';
    ctx.beginPath();
    ctx.moveTo(cx, dy + 6);
    ctx.lineTo(left + w - 20 - sweepA, top + h);
    ctx.lineTo(left + w - 4 - sweepA, top + h);
    ctx.closePath();
    ctx.fill();

    if (showPastelCones) {
      ctx.globalAlpha = 0.09;
      ctx.fillStyle = '#FFF0A8';
      ctx.beginPath();
      ctx.moveTo(cx, dy + 6);
      ctx.lineTo(cx - 8 + sweepB, top + h);
      ctx.lineTo(cx + 8 + sweepB, top + h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawBarCounterAndBartenders(ctx: CanvasRenderingContext2D, state: RenderState): void {
  const { layout, bartenders, barCustomers, time, condition, upgrades } = state;
  const x = layout.barCounterLeftX;
  const w = layout.barCounterRightX - layout.barCounterLeftX;
  const y = 34;

  // Illuminated Back-Bar Liquor Shelves (mounted behind bartenders)
  const counterStyle: BarCounterStyleId = upgrades.activeStyles?.barCounter ?? 'mahogany';
  const shelfBg =
    counterStyle === 'neon_glass'
      ? '#141E36'
      : counterStyle === 'brass_marble'
        ? '#2B1F1B'
        : counterStyle === 'velvet_noir'
          ? '#1E1426'
          : '#2A1930';
  const shelfLedA =
    counterStyle === 'neon_glass'
      ? '#6CE8FF'
      : counterStyle === 'brass_marble'
        ? '#F5D372'
        : '#F2B84B';
  const shelfLedB =
    counterStyle === 'neon_glass'
      ? '#FF6EC7'
      : counterStyle === 'velvet_noir'
        ? '#D985FF'
        : '#E87E9F';

  drawPixelRect(ctx, x + 2, 11, Math.max(24, w - 4), 19, COOL_OUTLINE);
  drawPixelRect(ctx, x + 3, 12, Math.max(22, w - 6), 17, shelfBg);
  // Warm amber / neon LED shelf backlights
  drawPixelRect(ctx, x + 4, 17, Math.max(20, w - 8), 1, shelfLedA);
  drawPixelRect(ctx, x + 4, 24, Math.max(20, w - 8), 1, shelfLedB);

  const bottleColors = ['#66D9C2', '#FF875B', '#FFE066', '#B388FF', '#FF668A', '#7CE8FF'];
  for (let bx = x + 6; bx < x + w - 8; bx += 5) {
    const c1 = bottleColors[Math.abs(bx) % bottleColors.length];
    const c2 = bottleColors[Math.abs(bx + 3) % bottleColors.length];
    // Top row bottle
    drawPixelRect(ctx, bx, 13, 2, 4, c1);
    drawPixelRect(ctx, bx, 12, 1, 1, '#FFF3D6');
    // Middle row bottle
    drawPixelRect(ctx, bx + 1, 20, 2, 4, c2);
    drawPixelRect(ctx, bx + 1, 19, 1, 1, '#FFF3D6');
  }

  // 2F Bar Decor Perk: Top-Shelf Bottle Display Tower glowing above the back-bar!
  if (upgrades.barDecor?.bottle_display) {
    const midX = Math.round(x + w / 2);
    const towerW = Math.min(Math.max(18, w - 16), 34);
    const tx = Math.round(midX - towerW / 2);
    drawPixelRect(ctx, tx, 6, towerW, 5, COOL_OUTLINE);
    drawPixelRect(ctx, tx + 1, 10, towerW - 2, 1, '#FFE169');
    const shimmer = Math.floor(time * 4) % 3;
    for (let bx = tx + 2; bx < tx + towerW - 3; bx += 4) {
      drawPixelRect(ctx, bx, 7, 2, 3, (bx + shimmer) % 2 === 0 ? '#FFE169' : '#7CE8FF');
      drawPixelRect(ctx, bx, 6, 1, 1, '#FFFFFF');
    }
  }

  // Bartenders standing behind the styled bar counter
  for (const bt of bartenders) {
    const isMixing = bt.state === 'MIXING';
    const frame = isMixing ? Math.floor(bt.animTimer * ((bt.boostTimer ?? 0) > 0 ? 14 : 10)) % 2 : 0;
    const isBlinking = !isMixing && shouldBlink(time, bt.id + 17);
    const isWiping = !isMixing && (bt.wipeTimer ?? 0) > 0;
    const sprite = getBartenderSprite(isMixing, frame, bt.variant, isBlinking, isWiping);
    const bob = isMixing ? (frame === 1 ? -1 : 0) : idleBreathBob(time, bt.id + 9);
    const hopY = computeHopOffset(bt.hopTimer);
    drawContactShadow(ctx, bt.x, 34, 4.5, 1.4, 'rgba(36, 23, 43, 0.28)');
    ctx.drawImage(sprite, Math.round(bt.x - 6), Math.round(21 + bob + hopY));

    // Mixing progress bar directly above bartender
    if (isMixing && bt.currentOrder) {
      const progress = Math.min(1, Math.max(0, bt.mixElapsed / Math.max(0.1, bt.mixDuration)));
      const barW = 20;
      const barH = 4;
      const bx = Math.round(bt.x - barW / 2);
      const by = 14;
      drawPixelRect(ctx, bx, by, barW, barH, COOL_OUTLINE);
      drawPixelRect(ctx, bx + 1, by + 1, barW - 2, barH - 2, '#342240');
      const fillW = Math.round((barW - 2) * progress);
      if (fillW > 0) {
        drawPixelRect(
          ctx,
          bx + 1,
          by + 1,
          fillW,
          barH - 2,
          condition.bar < 40 ? '#FF8A65' : progress > 0.8 ? '#7CE8D8' : '#FF8CD1'
        );
      }
    }
  }

  // Styled Bar Counter (Mahogany / Brass & Marble / Neon Glass / Velvet Noir)
  const barLv = upgrades.barSpeedLevel ?? 1;
  const counterPalette =
    counterStyle === 'brass_marble'
      ? {
          top: '#EFE8DB',
          topLip: '#C9BEA8',
          front: '#3E2820',
          rib: '#2C1B15',
          strip: '#F5CC5C',
          rail: '#FFE07D',
          stoolSeat: '#2E8B63',
          stoolLeg: '#E0B54C',
        }
      : counterStyle === 'neon_glass'
        ? {
            top: '#8CEEFF',
            topLip: '#3CA4C4',
            front: '#1C2338',
            rib: '#121829',
            strip: '#FF6EC7',
            rail: '#7CE8FF',
            stoolSeat: '#4FD6F5',
            stoolLeg: '#A8B8CC',
          }
        : counterStyle === 'velvet_noir'
          ? {
              top: '#443B54',
              topLip: '#272033',
              front: '#3D1E3B',
              rib: '#2A1229',
              strip: '#F2CF66',
              rail: '#E6B84C',
              stoolSeat: '#8B4589',
              stoolLeg: '#D4A544',
            }
          : {
              top: barLv >= 5 ? '#E6BE63' : '#B56E3E',
              topLip: '#6E3921',
              front: '#4B242E',
              rib: '#341620',
              strip: barLv >= 4 ? '#7CE8FF' : '#FF8CD1',
              rail: '#F2C75C',
              stoolSeat: '#C94E6D',
              stoolLeg: '#B8893A',
            };

  drawPixelRect(ctx, x - 1, y, w + 2, 1, COOL_OUTLINE);
  drawPixelRect(ctx, x - 1, y + 1, w + 2, 2, counterPalette.top);
  drawPixelRect(ctx, x - 1, y + 1, w + 2, 1, 'rgba(255, 244, 224, 0.22)');
  if (counterStyle === 'brass_marble') {
    for (let mx = x + 3; mx < x + w - 2; mx += 9) {
      drawPixelRect(ctx, mx, y + 1, 2, 1, '#D6CCBC');
    }
  }
  drawPixelRect(ctx, x - 1, y + 3, w + 2, 1, counterPalette.topLip);
  drawPixelRect(ctx, x, y + 4, w, 7, counterPalette.front);
  for (let sx = x + 4; sx < x + w - 2; sx += 7) {
    drawPixelRect(ctx, sx, y + 4, 1, 7, counterPalette.rib);
    drawPixelRect(ctx, sx + 1, y + 5, 1, 4, 'rgba(255, 215, 180, 0.08)');
  }
  // Glowing neon / gold under-bar strip
  drawPixelRect(ctx, x + 2, y + 4, w - 4, 1, counterPalette.strip);
  // Footrail & crisp 1px horizontal floor AO shadow line
  drawPixelRect(ctx, x + 2, y + 10, w - 4, 1, counterPalette.rail);
  drawPixelRect(ctx, x - 1, y + 11, w + 2, 1, 'rgba(36, 23, 43, 0.42)');

  // Cocktail shaker & lime bowl prop on left end of bar
  drawPixelRect(ctx, x + 4, y - 3, 2, 4, '#DCE5EB');
  drawPixelRect(ctx, x + 8, y - 2, 4, 2, '#79C968');

  // Wear indicator if 2F bar needs repair
  if (condition.bar < 40 && Math.floor(time * 5) % 2 === 0) {
    drawPixelRect(ctx, x + w - 6, y - 4, 3, 5, COOL_OUTLINE);
    drawPixelRect(ctx, x + w - 5, y - 3, 1, 2, '#FFB347');
    drawPixelRect(ctx, x + w - 5, y, 1, 1, '#FF614E');
  }

  // Finished drinks & fingerfoods resting on the 2F bar counter beside the bartender before handoff
  const readyBarDishes = state.readyBarDishes ?? [];
  if (readyBarDishes.length > 0) {
    const barPositions = computeReadyBarDishPositions(layout, readyBarDishes);
    ctx.save();
    ctx.beginPath();
    ctx.rect(
      Math.round(layout.roomLeftX + 2),
      0,
      Math.round(layout.roomWidth - 4),
      SECOND_FLOOR_LOGICAL_HEIGHT
    );
    ctx.clip();
    readyBarDishes.forEach((item) => {
      const sprite = getBarDishSprite(item.dish);
      const dx = Math.round(barPositions.get(item.orderId) ?? (x + Math.round(w / 2)));
      const dy = Math.round(y - sprite.height);
      drawContactShadow(ctx, dx + Math.round(sprite.width / 2), y + 1, 5, 1.2, 'rgba(44, 29, 24, 0.3)');
      drawPixelRect(ctx, dx - 1, y - 2, sprite.width + 2, 3, WARM_OUTLINE);
      drawPixelRect(ctx, dx, y - 2, sprite.width, 2, '#FAF2E3');
      drawPixelRect(ctx, dx + 1, y - 1, sprite.width - 2, 1, '#D9C8AE');
      ctx.drawImage(sprite, dx, dy);
      if (item.dish === 'fries' || item.dish === 'wings' || item.dish === 'sliders') {
        drawRisingSteam(ctx, dx + Math.round(sprite.width / 2), dy, time, item.orderId * 1.1);
      }
    });
    ctx.restore();
  }

  // Served Drinks/Fingerfoods resting on the bar counter directly in front of each seated guest
  // (Stools themselves are drawn in the Y-sorted Painter's Order pass in drawSecondFloorScene!)
  layout.barSeatPositions.forEach((seatX, seatIdx) => {
    const seatedGuest = barCustomers.find(
      (bc) =>
        bc.seatIndex === seatIdx &&
        bc.floor === 2 &&
        (bc.state === 'WAITING_FOR_DRINK' || bc.state === 'ENJOYING')
    );

    if (seatedGuest && seatedGuest.state === 'ENJOYING') {
      const sprite = getBarDishSprite(seatedGuest.dish);
      const dx = Math.round(seatX - sprite.width / 2);
      const dy = Math.round(y - sprite.height + 1);
      const isMastered =
        getDishMasteryStars(state.dishMastery?.[seatedGuest.dish] ?? 0, seatedGuest.dish) === 3;
      if (isMastered) {
        drawPixelRect(ctx, dx - 1, dy + sprite.height - 1, sprite.width + 2, 2, '#FFE27A');
        drawPixelRect(ctx, dx, dy + sprite.height, sprite.width, 1, '#D89E28');
      }
      ctx.drawImage(sprite, dx, dy);
      if (isMastered) {
        const phase = Math.floor(time * 5 + seatX) % 4;
        const sx1 = dx + (phase % 2 === 0 ? -1 : sprite.width);
        const sy1 = dy + (phase < 2 ? 0 : 2);
        const sx2 = dx + (phase % 2 === 0 ? sprite.width : -1);
        const sy2 = dy + 3 - (phase < 2 ? 0 : 2);
        drawPixelRect(ctx, sx1, sy1, 1, 1, '#FFF8C4');
        drawPixelRect(ctx, sx2, sy2, 1, 1, '#F6C945');
      }
    }
  });
}

function drawBarStool(
  ctx: CanvasRenderingContext2D,
  seatX: number,
  stoolTopY: number,
  counterStyle: BarCounterStyleId
): void {
  const stoolSeat =
    counterStyle === 'brass_marble'
      ? '#2E8B63'
      : counterStyle === 'neon_glass'
        ? '#4FD6F5'
        : counterStyle === 'velvet_noir'
          ? '#8B4589'
          : '#C94E6D';
  const stoolLeg =
    counterStyle === 'brass_marble'
      ? '#E0B54C'
      : counterStyle === 'neon_glass'
        ? '#A8B8CC'
        : counterStyle === 'velvet_noir'
          ? '#D4A544'
          : '#B8893A';
  const sy = Math.round(stoolTopY);
  const sx = Math.round(seatX);

  // Grounded oval contact shadow under each bar stool
  drawContactShadow(ctx, sx + 0.5, sy + 9, 4.5, 1.6, 'rgba(44, 29, 24, 0.34)');
  // Tall plush cocktail stool with warm #2C1D18 outlines
  drawPixelRect(ctx, sx - 4, sy, 9, 3, WARM_OUTLINE);
  drawPixelRect(ctx, sx - 3, sy + 1, 7, 1, stoolSeat);
  drawPixelRect(ctx, sx - 2, sy + 3, 5, 5, WARM_OUTLINE);
  drawPixelRect(ctx, sx - 1, sy + 3, 3, 5, stoolLeg);
  drawPixelRect(ctx, sx - 3, sy + 8, 7, 2, WARM_OUTLINE);
  drawPixelRect(ctx, sx - 2, sy + 8, 5, 1, '#5C3B24');
}

function drawFloorDivider(
  ctx: CanvasRenderingContext2D,
  layout: DinerLayout,
  dividerY = SECOND_FLOOR_LOGICAL_HEIGHT,
  stairOpeningX?: number
): void {
  const y = Math.round(dividerY);
  const { width, roomLeftX, roomRightX, roomWidth } = layout;
  const openingX = stairOpeningX ?? layout.stairsX;

  // Solid architectural timber floor joist separating floors (transparent outside eaves)
  const eaveLeft = Math.max(0, roomLeftX - 2);
  const eaveRight = Math.min(width, roomRightX + 2);
  drawPixelRect(ctx, eaveLeft, y, eaveRight - eaveLeft, FLOOR_DIVIDER_HEIGHT, '#382016');
  drawPixelRect(ctx, roomLeftX, y + 1, roomWidth, 2, '#6A3F26');
  drawPixelRect(ctx, roomLeftX, y + 3, roomWidth, 3, '#4B2B1B');
  drawPixelRect(ctx, roomLeftX, y + 6, roomWidth, 1, '#26140D');
  // Decorative brass rivet studs along beam
  for (let bx = roomLeftX + 10; bx < roomRightX - 8; bx += 18) {
    drawPixelRect(ctx, bx, y + 4, 1, 1, '#C4943A');
  }

  // Stairwell opening cutout connecting lower stairs cleanly into upper floor!
  const sx = Math.round(openingX);
  drawPixelRect(ctx, sx + 1, y, 16, FLOOR_DIVIDER_HEIGHT, '#241412');
  drawPixelRect(ctx, sx + 2, y + 2, 14, 2, '#D79A5A');
  drawPixelRect(ctx, sx + 2, y + 5, 14, 2, '#B6783E');
}

function drawArcadeVisitor(
  ctx: CanvasRenderingContext2D,
  v: ArcadeVisitor,
  time: number
): void {
  const isWalking = v.state !== 'PLAYING' && v.state !== 'GETTING_TOKENS';
  const isDancingDDR = v.state === 'PLAYING' && v.machineIndex === -2;
  const walkFrame = Math.floor((isDancingDDR ? time * 7 + v.id : v.walkPhase * 7)) % 2;
  const isBlinking = !isWalking && !isDancingDDR && shouldBlink(time, v.id * 7 + 3);
  const pose =
    isWalking || isDancingDDR
      ? walkFrame === 1
        ? 'walkB'
        : 'walkA'
      : isBlinking
        ? 'blink'
        : 'seated';
  const sprite = getCustomerSprite(v.variant, pose);
  const breathBob = !isWalking && !isDancingDDR ? idleBreathBob(time, v.id + 2) : 0;
  const playBounce =
    isDancingDDR
      ? walkFrame === 1
        ? -2
        : 0
      : v.state === 'PLAYING' && Math.floor(time * 6 + v.id) % 4 === 0
        ? -1
        : 0;
  const walkWaddle = isWalking && walkFrame === 1 ? -1 : 0;
  const hopY = computeHopOffset(v.hopTimer);
  const cx = Math.round(v.x - 6);
  const cy = Math.round(v.y - sprite.height + breathBob + playBounce + walkWaddle + hopY);

  drawContactShadow(ctx, v.x, v.y + 1, 4.2, 1.4, 'rgba(20, 12, 32, 0.38)');

  ctx.save();
  if (v.facing === 'left') {
    ctx.translate(Math.round(v.x), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, -6, cy);
  } else {
    ctx.drawImage(sprite, cx, cy);
  }
  ctx.restore();

  if (v.isVip) {
    drawPixelRect(ctx, Math.round(v.x - 3), cy - 3, 7, 2, '#F4C438');
    drawPixelRect(ctx, Math.round(v.x - 3), cy - 4, 1, 1, '#FFF3B0');
    drawPixelRect(ctx, Math.round(v.x), cy - 4, 1, 1, '#FFF3B0');
    drawPixelRect(ctx, Math.round(v.x + 3), cy - 4, 1, 1, '#FFF3B0');
  }
}

function drawArcadeFloorScene(ctx: CanvasRenderingContext2D, state: RenderState): void {
  const { layout, time, upgrades } = state;
  const { roomLeftX, roomRightX, roomWidth, stairsX, stairs3FLeftX } = layout;
  const h = ARCADE_FLOOR_LOGICAL_HEIGHT;
  const tod = state.timeOfDay ?? 'afternoon';
  const isWarmShift = tod === 'sunset' || tod === 'night';
  const carpetLv = Math.max(0, Math.min(3, upgrades.arcadeCarpetLevel ?? 0));

  // Soft side drop shadows directly outside 3F Arcade walls
  if (roomLeftX > 0 && !state.overlayMode) {
    ctx.save();
    ctx.globalAlpha = 0.16;
    drawPixelRect(ctx, Math.max(0, roomLeftX - 3), 4, 3, h - 4, '#140C1E');
    drawPixelRect(ctx, roomRightX, 4, 3, h - 4, '#140C1E');
    ctx.restore();
  }

  // Top trim beam of 3F Arcade
  drawPixelRect(ctx, roomLeftX, 0, roomWidth, 4, COOL_OUTLINE);
  drawPixelRect(ctx, roomLeftX + 1, 1, roomWidth - 2, 2, '#3D2A59');

  // Deep dark-indigo retro arcade back wall with subtle vertical paneling
  drawPixelRect(ctx, roomLeftX, 4, roomWidth, 34, '#19142B');
  for (let x = roomLeftX + 8; x < roomRightX; x += 16) {
    drawPixelRect(ctx, x, 4, 1, 34, '#221B3A');
  }
  // Breathing neon trim rail along back wall (cyan + magenta)
  const neonPulse = 0.65 + 0.35 * Math.sin(time * 2.4);
  drawPixelRect(ctx, roomLeftX + 2, 10, roomWidth - 4, 1, '#2D214D');
  ctx.save();
  ctx.globalAlpha = 0.72 * neonPulse;
  drawPixelRect(ctx, roomLeftX + 3, 9, roomWidth - 6, 1, '#FF6EC7');
  drawPixelRect(ctx, roomLeftX + 3, 11, roomWidth - 6, 1, '#4CE8FF');
  ctx.restore();

  // Upgradable 3F Arcade Carpet (Lv.0 plain indigo -> Lv.1 confetti specks -> Lv.2 neon diamonds -> Lv.3 pulsing synth grid)
  drawPixelRect(ctx, roomLeftX, 38, roomWidth, h - 38, '#1E1A36');
  drawPixelRect(ctx, roomLeftX, 38, roomWidth, 1, 'rgba(18, 10, 30, 0.48)');
  if (carpetLv >= 1) {
    const speckCols = ['#FF6EC7', '#4CE8FF', '#FFE169', '#8B6CE8'];
    ctx.save();
    ctx.globalAlpha = carpetLv >= 2 ? 0.36 : 0.3;
    for (let sy = 41; sy < h - 2; sy += 5) {
      for (let sx = roomLeftX + 6; sx < roomRightX - 6; sx += 11) {
        const hash = ((sx * 17 + sy * 31) & 15);
        if (hash < 5) {
          drawPixelRect(ctx, sx + (hash % 3), sy + (hash % 2), 1, 1, speckCols[hash % speckCols.length]);
        }
      }
    }
    ctx.restore();
  }
  if (carpetLv >= 2) {
    const gridPulse =
      carpetLv >= 3
        ? (isWarmShift ? 0.36 : 0.24) + 0.14 * Math.sin(time * 2.8)
        : isWarmShift
          ? 0.2
          : 0.13;
    ctx.save();
    ctx.beginPath();
    ctx.rect(roomLeftX + 2, 39, roomWidth - 4, h - 40);
    ctx.clip();
    for (let gy = 40; gy < h - 2; gy += 6) {
      for (let gx = roomLeftX + 6; gx < roomRightX - 6; gx += 12) {
        const isMagenta = ((Math.floor(gx / 12) + Math.floor(gy / 6)) % 2) === 0;
        ctx.globalAlpha = gridPulse;
        const col = isMagenta ? '#FF6EC7' : '#4CE8FF';
        drawPixelRect(ctx, gx + 2, gy, 2, 1, col);
        drawPixelRect(ctx, gx + 1, gy + 1, 1, 1, col);
        drawPixelRect(ctx, gx + 4, gy + 1, 1, 1, col);
        drawPixelRect(ctx, gx + 2, gy + 2, 2, 1, col);
      }
    }
    ctx.restore();
  }

  // 3F Arcade Decor Perk: Glowing Cyan/Magenta "ARCADE" Neon Sign with breathing pulse + 2px wall bounce
  if (upgrades.hasArcadeNeonSign) {
    const signW = 36;
    const signX = Math.round((roomLeftX + roomRightX) / 2 - signW / 2);
    const signY = 4;
    const glow = 0.72 + 0.28 * Math.sin(time * 2.3);
    ctx.save();
    ctx.beginPath();
    ctx.rect(roomLeftX + 2, 4, roomWidth - 4, h - 4);
    ctx.clip();
    drawRadialLightHalo(
      ctx,
      signX + signW / 2,
      signY + 4,
      24,
      `rgba(76, 232, 255, ${(0.3 * glow).toFixed(3)})`,
      `rgba(255, 110, 199, ${(0.14 * glow).toFixed(3)})`,
      'rgba(76, 232, 255, 0)'
    );
    // Faint 2px color bounce onto the back wall directly beneath the neon sign
    ctx.globalAlpha = 0.32 * glow;
    drawPixelRect(ctx, signX + 2, signY + 9, signW - 4, 1, '#FF6EC7');
    ctx.globalAlpha = 0.16 * glow;
    drawPixelRect(ctx, signX + 4, signY + 10, signW - 8, 1, '#4CE8FF');
    ctx.restore();
    drawPixelRect(ctx, signX, signY, signW, 9, COOL_OUTLINE);
    drawPixelRect(ctx, signX + 1, signY + 1, signW - 2, 1, '#4CE8FF');
    drawPixelRect(ctx, signX + 1, signY + 7, signW - 2, 1, '#FF6EC7');
    // Crisp 6-letter pixel "ARCADE" glyphs
    for (let i = 0; i < 6; i++) {
      const lx = signX + 3 + i * 5;
      drawPixelRect(ctx, lx, signY + 3, 3, 3, i % 2 === 0 ? '#FFE169' : '#FFFFFF');
      drawPixelRect(ctx, lx + 1, signY + 4, 1, 1, '#19142B');
    }
  } else {
    // Compact base pixel header badge
    const signW = 24;
    const signX = Math.round((roomLeftX + roomRightX) / 2 - signW / 2);
    const signY = 5;
    drawPixelRect(ctx, signX, signY, signW, 6, COOL_OUTLINE);
    drawPixelRect(ctx, signX + 1, signY + 1, signW - 2, 1, '#4CE8FF');
    drawPixelRect(ctx, signX + 1, signY + 4, signW - 2, 1, '#FF6EC7');
    for (let i = 0; i < 5; i++) {
      drawPixelRect(ctx, signX + 3 + i * 4, signY + 2, 2, 1, '#FFE169');
    }
  }

  // 3F Arcade Decor Perk: Framed High-Score Leaderboard with shifting green/amber LED score rows
  if (upgrades.hasHighScoreBoard) {
    const bx = Math.round(
      Math.min(roomRightX - 24, Math.max(stairsX + 36, (roomLeftX + roomRightX) / 2 + 28))
    );
    const by = 5;
    const shift = Math.floor(time * 2.2) % 3;
    drawPixelRect(ctx, bx, by, 18, 11, COOL_OUTLINE);
    drawPixelRect(ctx, bx + 1, by + 1, 16, 9, '#121824');
    drawPixelRect(ctx, bx + 1, by + 1, 16, 1, '#F2C75C');
    // Shifting green & amber score rows
    drawPixelRect(ctx, bx + 2, by + 3, 6 + (shift === 0 ? 2 : 0), 1, '#73F2A6');
    drawPixelRect(ctx, bx + 12, by + 3, 4, 1, '#FFE169');
    drawPixelRect(ctx, bx + 2, by + 5, 5 + (shift === 1 ? 2 : 0), 1, '#FFE169');
    drawPixelRect(ctx, bx + 11, by + 5, 5, 1, '#73F2A6');
    drawPixelRect(ctx, bx + 2, by + 7, 7 - (shift === 2 ? 2 : 0), 1, '#7CE8FF');
    drawPixelRect(ctx, bx + 12, by + 7, 4, 1, '#FF8CD1');
  }

  // 3F Arcade Decor Perk: Vintage Game Posters (3 framed pixel decals on open upper indigo back wall)
  if (upgrades.hasArcadePosters) {
    const midWallX = Math.round((roomLeftX + roomRightX) / 2);
    const posterSpecs: Array<{ x: number; kind: 'space' | 'racer' | 'mascot' }> = [
      { x: Math.round(Math.max(stairsX + 24, midWallX - 58)), kind: 'space' },
      { x: Math.round(Math.max(stairsX + 46, midWallX - 34)), kind: 'racer' },
      { x: Math.round(Math.min(roomRightX - 15, midWallX + 64)), kind: 'mascot' },
    ];
    for (const poster of posterSpecs) {
      const px = poster.x;
      const py = 5;
      if (px < roomLeftX + 4 || px + 9 > roomRightX - 4) continue;
      // #24172b cool pixel frame + subtle warm highlight
      drawPixelRect(ctx, px, py, 9, 10, COOL_OUTLINE);
      drawPixelRect(ctx, px + 1, py + 1, 7, 8, '#141B33');
      if (poster.kind === 'space') {
        // Retro space shooter poster: cyan starfighter + neon laser pip
        drawPixelRect(ctx, px + 2, py + 2, 1, 1, '#FFF3B0');
        drawPixelRect(ctx, px + 6, py + 3, 1, 1, '#7CE8FF');
        drawPixelRect(ctx, px + 4, py + 3, 1, 2, '#FF6EC7');
        drawPixelRect(ctx, px + 4, py + 5, 1, 2, '#4CE8FF');
        drawPixelRect(ctx, px + 3, py + 6, 3, 2, '#4CE8FF');
        drawPixelRect(ctx, px + 2, py + 7, 5, 1, '#FFE169');
      } else if (poster.kind === 'racer') {
        // Sunset Outrun racer poster: magenta/amber horizon + red pixel car
        drawPixelRect(ctx, px + 1, py + 1, 7, 3, '#61255C');
        drawPixelRect(ctx, px + 3, py + 2, 3, 2, '#FF9E5E');
        drawPixelRect(ctx, px + 1, py + 4, 7, 5, '#251D3D');
        drawPixelRect(ctx, px + 3, py + 5, 3, 2, '#FF4D5A');
        drawPixelRect(ctx, px + 2, py + 6, 5, 2, '#E03444');
        drawPixelRect(ctx, px + 2, py + 7, 1, 1, '#FFE169');
        drawPixelRect(ctx, px + 6, py + 7, 1, 1, '#FFE169');
      } else {
        // Pixel mascot arcade poster: golden round chomper + neon cherry/dots
        drawPixelRect(ctx, px + 1, py + 1, 7, 8, '#182447');
        drawPixelRect(ctx, px + 2, py + 3, 4, 4, '#FFE169');
        drawPixelRect(ctx, px + 5, py + 4, 1, 2, '#182447');
        drawPixelRect(ctx, px + 6, py + 5, 1, 1, '#FFF6D6');
        drawPixelRect(ctx, px + 6, py + 2, 1, 1, '#FF6EC7');
        drawPixelRect(ctx, px + 2, py + 8, 5, 1, '#4CE8FF');
      }
    }
  }

  // Unified Left-Side Stair Landing (2F -> 3F arrival) + Ascending Wooden/Metal Stairs up to 4F Patio
  const lsx = Math.round(stairsX);
  drawPixelRect(ctx, lsx, 38, 18, h - 38, '#291721');
  drawPixelRect(ctx, lsx + 1, 52, 16, 2, '#B6783E');
  drawPixelRect(ctx, lsx + 1, 56, 16, 2, '#D79A5A');
  drawPixelRect(ctx, lsx, 32, 1, 22, '#F2C75C');
  drawPixelRect(ctx, lsx + 17, 32, 1, 22, '#F2C75C');
  drawPixelRect(ctx, lsx, 32, 18, 1, '#F2C75C');

  if (layout.rooftopActive) {
    const sx = Math.round(stairs3FLeftX);
    const sw = 18;
    drawContactShadow(ctx, sx + 9, 39, 8.5, 1.6, 'rgba(20, 12, 32, 0.38)');
    // Recessed stairwell frame matching 1F->2F and 2F->3F staircases
    drawPixelRect(ctx, sx, 0, sw, 38, WARM_OUTLINE);
    drawPixelRect(ctx, sx + 1, 0, sw - 2, 37, '#342029');
    // Steel side stringers
    drawPixelRect(ctx, sx + 1, 1, 1, 36, '#6C7A89');
    drawPixelRect(ctx, sx + sw - 2, 1, 1, 36, '#525E6B');
    // Ascending diagonal oak treads from bottom-left up to 4F patio
    const steps = 7;
    for (let i = 0; i < steps; i++) {
      const stepY = 34 - i * 5;
      const stepX = sx + 2 + Math.floor(i * 0.65);
      const stepW = Math.max(8, 14 - Math.floor(i * 0.55));
      drawPixelRect(ctx, stepX, stepY, stepW, 2, '#D79A5A');
      drawPixelRect(ctx, stepX, stepY + 2, stepW, 1, '#8C5427');
      if (stepY + 3 < 37) {
        drawPixelRect(ctx, stepX, stepY + 3, stepW, 1, '#582F16');
      }
    }
    // Angled brass handrail & lower post
    for (let i = 0; i < 11; i++) {
      const rx = sx + 2 + i;
      const ry = 32 - Math.round(i * 2.8);
      if (ry >= 2) {
        drawPixelRect(ctx, rx, ry, 2, 1, '#F2C75C');
      }
    }
    drawPixelRect(ctx, sx, 28, 1, 10, '#F2C75C');
  }

  // Token Exchange Machine right beside the left-side stair landing
  const tmX = Math.round(layout.tokenMachineX - 6);
  const tmY = 22;
  const tmFrame = Math.floor(time * 2.2) % 2;
  drawContactShadow(ctx, layout.tokenMachineX, tmY + 20, 6.2, 1.6, 'rgba(18, 10, 30, 0.38)');
  ctx.drawImage(getTokenMachineSprite(tmFrame), tmX, tmY);

  // 3F Arcade Decor Perk: Coin-Op Gachapon Tower tucked neatly beside the Token Exchange Machine
  if (upgrades.hasGachaponTower) {
    const gx = Math.round(layout.gachaponX - 5);
    const gy = 23;
    const shimmer = Math.floor(time * 3.0) % 2;
    drawContactShadow(ctx, layout.gachaponX, gy + 19, 5.2, 1.5, 'rgba(18, 10, 30, 0.38)');
    // Outer pixel frame (#24172b)
    drawPixelRect(ctx, gx, gy, 10, 19, COOL_OUTLINE);
    // Top capsule dome (clear glass + colorful pixel capsules)
    drawPixelRect(ctx, gx + 1, gy + 1, 8, 6, '#C8F4FF');
    drawPixelRect(ctx, gx + 2, gy + 2, 2, 2, '#FF6EC7');
    drawPixelRect(ctx, gx + 5, gy + 2, 2, 2, '#FFE169');
    drawPixelRect(ctx, gx + 3, gy + 4, 2, 2, '#73F2A6');
    drawPixelRect(ctx, gx + 6, gy + 4, 2, 2, '#4CE8FF');
    if (shimmer === 0) {
      drawPixelRect(ctx, gx + 2, gy + 1, 2, 1, '#FFFFFF');
    }
    // Red/white mid dispenser collar + chrome turn knob
    drawPixelRect(ctx, gx + 1, gy + 7, 8, 3, '#E84D63');
    drawPixelRect(ctx, gx + 4, gy + 8, 2, 1, '#FFF3D6');
    // Lower capsule dome + capsules
    drawPixelRect(ctx, gx + 1, gy + 10, 8, 5, '#BCEEFF');
    drawPixelRect(ctx, gx + 2, gy + 11, 2, 2, '#FFE169');
    drawPixelRect(ctx, gx + 5, gy + 11, 2, 2, '#FF6EC7');
    drawPixelRect(ctx, gx + 3, gy + 13, 2, 2, '#4CE8FF');
    drawPixelRect(ctx, gx + 6, gy + 13, 2, 1, '#73F2A6');
    // Base pedestal & capsule chute
    drawPixelRect(ctx, gx + 1, gy + 15, 8, 3, '#E84D63');
    drawPixelRect(ctx, gx + 3, gy + 16, 4, 2, '#1A1226');
  }

  // 3F Arcade Decor Perk: Potted Neon Palm nestled beside the left-side stair waiting corner
  if (upgrades.hasNeonPalm) {
    const px = Math.round(layout.neonPalmX);
    const py = 43;
    const sway = Math.floor(time * 2.2) % 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(roomLeftX + 2, 4, roomWidth - 4, h - 4);
    ctx.clip();
    drawRadialLightHalo(
      ctx,
      px,
      py - 10,
      isWarmShift ? 14 : 10,
      `rgba(115, 242, 166, ${(isWarmShift ? 0.24 : 0.14).toFixed(3)})`,
      `rgba(255, 110, 199, ${(isWarmShift ? 0.11 : 0.06).toFixed(3)})`,
      'rgba(115, 242, 166, 0)'
    );
    drawContactShadow(ctx, px, py + 1, 4.5, 1.4, 'rgba(18, 10, 30, 0.38)');
    // Neon-trimmed planter pot
    drawPixelRect(ctx, px - 3, py - 6, 7, 7, COOL_OUTLINE);
    drawPixelRect(ctx, px - 2, py - 5, 5, 5, '#4A3163');
    drawPixelRect(ctx, px - 3, py - 6, 7, 1, '#FF6EC7');
    // Slender palm trunk
    drawPixelRect(ctx, px - 1, py - 13, 2, 7, '#8C5B3C');
    drawPixelRect(ctx, px, py - 13, 1, 7, '#B57B52');
    // Glowing pixel palm fronds with gentle 2-frame sway
    drawPixelRect(ctx, px - 5, py - 16 + sway, 5, 2, '#2EA87A');
    drawPixelRect(ctx, px - 4, py - 17 + sway, 3, 1, '#73F2A6');
    drawPixelRect(ctx, px + 1, py - 16 + (1 - sway), 5, 2, '#2EA87A');
    drawPixelRect(ctx, px + 2, py - 17 + (1 - sway), 3, 1, '#4CE8FF');
    drawPixelRect(ctx, px - 3, py - 19, 6, 2, '#4BD195');
    drawPixelRect(ctx, px - 2, py - 20, 4, 1, '#A6FFCC');
    ctx.restore();
  }

  // 2-Frame Glowing CRT Arcade Cabinets + Expanded Attractions (Pinball, DDR Dance Pad, Claw, Basketball Hoop)
  const bounceRgbByTheme: Record<string, { hex: string; rgba: string }> = {
    spaceship: { hex: '#4CE8FF', rgba: '76, 232, 255' },
    fighter: { hex: '#FFE169', rgba: '255, 225, 105' },
    racing: { hex: '#73F2A6', rgba: '115, 242, 166' },
    pinball: { hex: '#FF7BC4', rgba: '255, 123, 196' },
  };
  const bounceAlpha = isWarmShift ? 0.3 : 0.18;

  ctx.save();
  ctx.beginPath();
  ctx.rect(roomLeftX + 2, 4, roomWidth - 4, h - 4);
  ctx.clip();

  layout.arcadeCabinetPositions.forEach((cabCenterX, idx) => {
    const theme = ARCADE_CABINET_THEMES[idx % ARCADE_CABINET_THEMES.length];
    const frame = Math.floor(time * 2.6 + idx * 0.7) % 2;
    const cx = Math.round(cabCenterX - 7);
    const cy = 19;
    const bounce = bounceRgbByTheme[theme] ?? bounceRgbByTheme.spaceship;

    drawRadialLightHalo(
      ctx,
      cabCenterX,
      cy + 10,
      isWarmShift ? 15 : 11,
      `rgba(${bounce.rgba}, ${(isWarmShift ? 0.24 : 0.14).toFixed(3)})`,
      `rgba(${bounce.rgba}, ${(isWarmShift ? 0.08 : 0.05).toFixed(3)})`,
      `rgba(${bounce.rgba}, 0)`
    );
    drawContactShadow(ctx, cabCenterX, cy + 24, 7.2, 1.8, 'rgba(18, 10, 30, 0.42)');
    ctx.drawImage(getArcadeCabinetSprite(theme, frame), cx, cy);

    ctx.save();
    ctx.globalAlpha = bounceAlpha * (frame === 0 ? 1 : 0.75);
    drawPixelRect(ctx, cx + 2, cy + 24, 10, 2, bounce.hex);
    ctx.globalAlpha = bounceAlpha * 0.45;
    drawPixelRect(ctx, cx + 3, cy + 26, 8, 1, bounce.hex);
    ctx.restore();
  });

  // Pinball Machine (tilted glass deck with pulsing amber/magenta bumpers & silver ball)
  if (upgrades.hasPinballMachine) {
    const px = Math.round(layout.pinballX);
    const pFrame = Math.floor(time * 3.4) % 2;
    drawRadialLightHalo(
      ctx,
      px,
      30,
      isWarmShift ? 15 : 11,
      `rgba(255, 198, 96, ${(isWarmShift ? 0.24 : 0.14).toFixed(3)})`,
      `rgba(255, 110, 199, ${(isWarmShift ? 0.1 : 0.05).toFixed(3)})`,
      'rgba(255, 198, 96, 0)'
    );
    drawContactShadow(ctx, px, 43, 9.2, 1.8, 'rgba(18, 10, 30, 0.42)');
    ctx.drawImage(getPinballSprite(pFrame), Math.round(px - 10), 23);
    ctx.save();
    ctx.globalAlpha = bounceAlpha;
    drawPixelRect(ctx, Math.round(px - 7), 43, 14, 2, pFrame === 0 ? '#FFE169' : '#FF6EC7');
    ctx.restore();
  }

  // Dance Pad / Rhythm Machine (DDR dual-pad flashing 4-color arrow panels)
  if (upgrades.hasDancePad) {
    const dx = Math.round(layout.dancePadX);
    const dFrame = Math.floor(time * 4.2) % 2;
    drawRadialLightHalo(
      ctx,
      dx,
      32,
      isWarmShift ? 18 : 13,
      `rgba(255, 110, 199, ${(isWarmShift ? 0.26 : 0.16).toFixed(3)})`,
      `rgba(76, 232, 255, ${(isWarmShift ? 0.12 : 0.07).toFixed(3)})`,
      'rgba(255, 110, 199, 0)'
    );
    drawContactShadow(ctx, dx, 44, 9.8, 2.0, 'rgba(18, 10, 30, 0.44)');
    ctx.drawImage(getDancePadSprite(dFrame), Math.round(dx - 10), 21);
    ctx.save();
    ctx.globalAlpha = bounceAlpha * 1.15;
    drawPixelRect(ctx, Math.round(dx - 9), 44, 4, 2, dFrame === 0 ? '#FF6EC7' : '#4CE8FF');
    drawPixelRect(ctx, Math.round(dx - 4), 44, 4, 2, dFrame === 0 ? '#4CE8FF' : '#FFE169');
    drawPixelRect(ctx, Math.round(dx + 1), 44, 4, 2, dFrame === 0 ? '#FFE169' : '#73F2A6');
    drawPixelRect(ctx, Math.round(dx + 6), 44, 4, 2, dFrame === 0 ? '#73F2A6' : '#FF6EC7');
    ctx.restore();
  }

  // Optional Claw Machine Centerpiece
  if (upgrades.hasClawMachine) {
    const cmCenterX = Math.round(layout.clawMachineX);
    const cmX = cmCenterX - 9;
    const cmY = 17;
    const cmFrame = Math.floor(time * 1.8) % 2;
    drawRadialLightHalo(
      ctx,
      cmCenterX,
      cmY + 11,
      isWarmShift ? 18 : 13,
      `rgba(255, 140, 210, ${(isWarmShift ? 0.26 : 0.16).toFixed(3)})`,
      `rgba(124, 232, 255, ${(isWarmShift ? 0.1 : 0.06).toFixed(3)})`,
      'rgba(255, 140, 210, 0)'
    );
    drawContactShadow(ctx, cmCenterX, cmY + 26, 9, 2.0, 'rgba(18, 10, 30, 0.42)');
    ctx.drawImage(getClawMachineSprite(cmFrame), cmX, cmY);
    ctx.save();
    ctx.globalAlpha = bounceAlpha * 1.1;
    drawPixelRect(ctx, cmX + 2, cmY + 26, 14, 2, '#FF9AE0');
    ctx.globalAlpha = bounceAlpha * 0.5;
    drawPixelRect(ctx, cmX + 4, cmY + 28, 10, 1, '#7CE8FF');
    ctx.restore();
  }

  // Basketball Arcade Hoop (Pop-a-Shot with 2-frame bouncing basketball arc & flashing score counter)
  if (upgrades.hasBasketballHoop) {
    const bx = Math.round(layout.basketballX);
    const playingHoop = Boolean(
      state.arcadeVisitors?.some(
        (v) => v.floor === 'arcade' && v.state === 'PLAYING' && v.machineIndex === -4
      )
    );
    const bFrame = Math.floor(time * (playingHoop ? 5.0 : 1.8)) % 2;
    drawRadialLightHalo(
      ctx,
      bx,
      26,
      isWarmShift ? 15 : 11,
      `rgba(255, 154, 77, ${(isWarmShift ? 0.24 : 0.14).toFixed(3)})`,
      `rgba(255, 225, 105, ${(isWarmShift ? 0.1 : 0.05).toFixed(3)})`,
      'rgba(255, 154, 77, 0)'
    );
    drawContactShadow(ctx, bx, 43, 8.2, 1.8, 'rgba(18, 10, 30, 0.42)');
    ctx.drawImage(getBasketballHoopSprite(bFrame), Math.round(bx - 8), 16);
    ctx.save();
    ctx.globalAlpha = bounceAlpha;
    drawPixelRect(ctx, Math.round(bx - 6), 43, 12, 2, '#FF9A4D');
    ctx.restore();
  }
  ctx.restore();

  // Side wall pillars on 3F Arcade
  drawPixelRect(ctx, roomLeftX, 3, 2, h - 3, '#170E22');
  drawPixelRect(ctx, roomLeftX + 1, 4, 1, h - 4, '#473168');
  drawPixelRect(ctx, roomRightX - 2, 3, 2, h - 3, '#170E22');
  drawPixelRect(ctx, roomRightX - 2, 4, 1, h - 4, '#473168');

  // Painter's Order Y-sorted visitors on 3F Arcade floor
  const arcadeDrawables: Array<{ sortY: number; subOrder: number; draw: () => void }> = [];
  if (state.arcadeVisitors && state.arcadeVisitors.length > 0) {
    for (const av of state.arcadeVisitors) {
      if (av.floor !== 'arcade') continue;
      arcadeDrawables.push({
        sortY: av.y,
        subOrder: av.state === 'PLAYING' ? 1 : 2,
        draw: () => drawArcadeVisitor(ctx, av, time),
      });
    }
  }
  if (state.rooftopVisitors && state.rooftopVisitors.length > 0) {
    for (const rv of state.rooftopVisitors) {
      if (rv.floor !== 'arcade') continue;
      arcadeDrawables.push({
        sortY: rv.y,
        subOrder: rv.state === 'CLIMBING_UP' || rv.state === 'CLIMBING_DOWN' ? 0 : 2,
        draw: () => drawRooftopVisitor(ctx, rv, time),
      });
    }
  }
  arcadeDrawables.sort((a, b) => a.sortY - b.sortY || a.subOrder - b.subOrder);
  for (const item of arcadeDrawables) {
    item.draw();
  }

  // 3F Arcade Particles & Floating Texts (strictly clipped inside room walls)
  drawParticles(
    ctx,
    state.particles.filter((p) => p.floor === 'arcade'),
    layout,
    ARCADE_FLOOR_LOGICAL_HEIGHT
  );
  drawFloatingTexts(
    ctx,
    state.floatingTexts.filter((ft) => ft.floor === 'arcade'),
    layout,
    ARCADE_FLOOR_LOGICAL_HEIGHT
  );
}

function drawSecondFloorScene(ctx: CanvasRenderingContext2D, state: RenderState): void {
  const { layout, time, upgrades, barCustomers } = state;
  const { width, roomLeftX, roomRightX, roomWidth, stairsX } = layout;
  const h = SECOND_FLOOR_LOGICAL_HEIGHT;

  // Soft side drop shadows directly outside 2F walls (area beyond stays transparent)
  if (roomLeftX > 0) {
    ctx.save();
    ctx.globalAlpha = 0.16;
    drawPixelRect(ctx, roomLeftX - 4, 4, 4, h - 4, '#2B1D17');
    ctx.restore();
  }
  if (roomRightX < width) {
    ctx.save();
    ctx.globalAlpha = 0.16;
    drawPixelRect(ctx, roomRightX, 4, 4, h - 4, '#2B1D17');
    ctx.restore();
  }

  // Rooftop cornice beam framing the top of Floor 2
  const eaveLeft = Math.max(0, roomLeftX - 3);
  const eaveRight = Math.min(width, roomRightX + 3);
  drawPixelRect(ctx, eaveLeft, 0, eaveRight - eaveLeft, 3, '#2E1B28');
  drawPixelRect(ctx, eaveLeft, 3, eaveRight - eaveLeft, 1, '#1A0E16');
  drawPixelRect(ctx, eaveLeft + 1, 1, Math.max(0, eaveRight - eaveLeft - 2), 1, '#59344E');

  // Styled 2F Bar Wall Themes (Velvet / Brick Speakeasy / Cyber Neon / Rooftop Gold)
  const barWall: BarWallId = upgrades.activeStyles?.barWall ?? 'velvet';
  const barLighting: BarLightingId = upgrades.activeStyles?.barLighting ?? 'fairy';

  if (barWall === 'speakeasy') {
    drawPixelRect(ctx, roomLeftX, 4, roomWidth, 24, '#5A2C23');
    for (let y = 4; y < 28; y += 4) {
      drawPixelRect(ctx, roomLeftX, y, roomWidth, 1, '#3B1B15');
      const offset = ((y / 4) % 2) * 5;
      for (let x = roomLeftX + offset; x < roomRightX; x += 10) {
        drawPixelRect(ctx, x, y, 1, 4, '#3B1B15');
      }
    }
    drawPixelRect(ctx, roomLeftX, 27, roomWidth, 1, '#D6A148');
    drawPixelRect(ctx, roomLeftX, 28, roomWidth, 18, '#41281C');
    for (let x = roomLeftX; x < roomRightX; x += 6) {
      drawPixelRect(ctx, x, 28, 1, 18, '#301C13');
    }
    for (let y = 46; y < h; y += 4) {
      const row = Math.floor((y - 46) / 4);
      drawPixelRect(ctx, roomLeftX, y, roomWidth, 4, row % 2 === 0 ? '#543827' : '#472F20');
      drawPixelRect(ctx, roomLeftX, y + 3, roomWidth, 1, '#332015');
    }
  } else if (barWall === 'cyber_neon') {
    drawPixelRect(ctx, roomLeftX, 4, roomWidth, 24, '#10172B');
    for (let x = roomLeftX + 8; x < roomRightX; x += 14) {
      drawPixelRect(ctx, x, 4, 1, 24, '#1B2847');
    }
    for (let y = 10; y < 26; y += 8) {
      drawPixelRect(ctx, roomLeftX, y, roomWidth, 1, '#192644');
    }
    drawPixelRect(ctx, roomLeftX, 27, roomWidth, 1, '#3CE8FF');
    drawPixelRect(ctx, roomLeftX, 28, roomWidth, 18, '#17223B');
    for (let x = roomLeftX; x < roomRightX; x += 6) {
      drawPixelRect(ctx, x, 28, 1, 18, '#111A2E');
    }
    for (let y = 46; y < h; y += 4) {
      const row = Math.floor((y - 46) / 4);
      drawPixelRect(ctx, roomLeftX, y, roomWidth, 4, row % 2 === 0 ? '#1F2A45' : '#182138');
      drawPixelRect(ctx, roomLeftX, y + 3, roomWidth, 1, '#101728');
    }
  } else if (barWall === 'rooftop_gold') {
    drawPixelRect(ctx, roomLeftX, 4, roomWidth, 24, '#1B2D38');
    for (let x = roomLeftX + 6; x < roomRightX; x += 10) {
      drawPixelRect(ctx, x, 4, 1, 24, '#294352');
      if ((x - roomLeftX) % 20 === 6) {
        drawPixelRect(ctx, x + 1, 6, 1, 20, '#9E7D34');
      }
    }
    drawPixelRect(ctx, roomLeftX, 27, roomWidth, 1, '#F2CE68');
    drawPixelRect(ctx, roomLeftX, 28, roomWidth, 18, '#283A47');
    for (let x = roomLeftX; x < roomRightX; x += 5) {
      drawPixelRect(ctx, x, 28, 1, 18, '#1E2C36');
    }
    for (let y = 46; y < h; y += 4) {
      const row = Math.floor((y - 46) / 4);
      drawPixelRect(ctx, roomLeftX, y, roomWidth, 4, row % 2 === 0 ? '#4A3B32' : '#3E3129');
      drawPixelRect(ctx, roomLeftX, y + 3, roomWidth, 1, '#29201A');
    }
  } else {
    // Rich twilight velvet cocktail lounge back wall (default)
    drawPixelRect(ctx, roomLeftX, 4, roomWidth, 24, '#251C33');
    for (let x = roomLeftX + 6; x < roomRightX; x += 12) {
      drawPixelRect(ctx, x, 4, 1, 24, '#2F2440');
    }
    drawPixelRect(ctx, roomLeftX, 27, roomWidth, 1, '#C4943A');
    drawPixelRect(ctx, roomLeftX, 28, roomWidth, 18, '#3E2231');
    for (let x = roomLeftX; x < roomRightX; x += 5) {
      drawPixelRect(ctx, x, 28, 1, 18, '#321B28');
    }
    for (let y = 46; y < h; y += 4) {
      const row = Math.floor((y - 46) / 4);
      drawPixelRect(ctx, roomLeftX, y, roomWidth, 4, row % 2 === 0 ? '#4B323A' : '#402931');
      drawPixelRect(ctx, roomLeftX, y + 3, roomWidth, 1, '#2D1C22');
    }
  }

  // Crisp 1px horizontal AO shadow lines under 2F cornice, wainscoting chair rail & floor seam
  drawPixelRect(ctx, roomLeftX, 4, roomWidth, 1, 'rgba(36, 23, 43, 0.34)');
  drawPixelRect(ctx, roomLeftX, 28, roomWidth, 1, 'rgba(36, 23, 43, 0.3)');
  drawPixelRect(ctx, roomLeftX, 46, roomWidth, 1, 'rgba(36, 23, 43, 0.38)');

  // Styled 2F Lounge Ceiling Lighting (circular radial halos strictly clipped inside walls)
  ctx.save();
  ctx.beginPath();
  ctx.rect(roomLeftX, 4, roomWidth, h - 4);
  ctx.clip();
  if (barLighting === 'edison') {
    for (let ex = roomLeftX + 18; ex < roomRightX - 14; ex += 26) {
      const drop = (Math.floor(ex / 26) % 2 === 0 ? 5 : 8);
      const glow = 0.24 + 0.08 * Math.sin(time * 2.5 + ex);
      drawRadialLightHalo(
        ctx,
        ex + 0.5,
        4 + drop + 1,
        12,
        `rgba(255, 226, 148, ${glow.toFixed(3)})`,
        `rgba(255, 186, 78, ${(glow * 0.42).toFixed(3)})`,
        'rgba(255, 186, 78, 0)'
      );
      drawPixelRect(ctx, ex, 4, 1, drop, COOL_OUTLINE);
      drawPixelRect(ctx, ex - 1, 4 + drop, 3, 2, '#FFE294');
      drawPixelRect(ctx, ex, 4 + drop + 1, 1, 1, '#FFF9E0');
    }
  } else if (barLighting === 'neon_tubes') {
    const pulse = 0.72 + 0.28 * Math.sin(time * 3.5);
    let idx = 0;
    for (let nx = roomLeftX + 10; nx < roomRightX - 24; nx += 34) {
      const isCyan = idx % 2 === 0;
      const col = isCyan ? '#4CE8FF' : '#FF6EC7';
      const segW = Math.min(24, roomRightX - nx - 6);
      drawRadialLightHalo(
        ctx,
        nx + segW / 2,
        6,
        segW * 0.65,
        isCyan
          ? `rgba(76, 232, 255, ${(0.24 * pulse).toFixed(3)})`
          : `rgba(255, 110, 199, ${(0.24 * pulse).toFixed(3)})`,
        isCyan
          ? `rgba(76, 232, 255, ${(0.09 * pulse).toFixed(3)})`
          : `rgba(255, 110, 199, ${(0.09 * pulse).toFixed(3)})`,
        'rgba(76, 232, 255, 0)'
      );
      drawPixelRect(ctx, nx, 5, segW, 1, col);
      drawPixelRect(ctx, nx + 2, 6, Math.max(4, segW - 4), 1, '#FFFFFF');
      idx += 1;
    }
  } else if (barLighting === 'chandelier_lounge') {
    const count = Math.max(2, Math.floor(roomWidth / 90));
    for (let i = 0; i < count; i++) {
      const cx = Math.round(roomLeftX + ((i + 0.5) * roomWidth) / count);
      const gleam = Math.floor(time * 5 + i) % 2 === 0;
      drawRadialLightHalo(
        ctx,
        cx,
        8,
        17,
        'rgba(255, 234, 158, 0.28)',
        'rgba(255, 198, 96, 0.11)',
        'rgba(255, 198, 96, 0)'
      );
      drawPixelRect(ctx, cx, 4, 1, 3, '#E8C15A');
      drawPixelRect(ctx, cx - 6, 7, 13, 1, '#F2CE68');
      drawPixelRect(ctx, cx - 4, 8, 9, 2, '#D9A73E');
      drawPixelRect(ctx, cx - 6, 6, 1, 2, gleam ? '#FFFFFF' : '#FFE885');
      drawPixelRect(ctx, cx, 6, 1, 2, gleam ? '#FFE885' : '#FFFFFF');
      drawPixelRect(ctx, cx + 6, 6, 1, 2, gleam ? '#FFFFFF' : '#FFE885');
    }
  } else {
    // Classic draped lounge fairy lights with smooth circular halos
    const span = Math.min(40, Math.max(28, roomWidth / Math.max(3, Math.round(roomWidth / 40))));
    const bulbCols = ['#FF8CD1', '#7CE8FF', '#FFE169'];
    const bulbRgb = ['255, 140, 209', '124, 232, 255', '255, 225, 105'];
    for (let sx = roomLeftX; sx < roomRightX; sx += span) {
      const segLen = Math.min(span, roomRightX - sx);
      for (let dx = 0; dx < segLen; dx++) {
        const px = Math.round(sx + dx);
        if (px < roomLeftX + 2 || px >= roomRightX - 2) continue;
        const sag = Math.sin((dx / span) * Math.PI) * 3.5;
        const py = Math.round(4 + sag);
        drawPixelRect(ctx, px, py, 1, 1, COOL_OUTLINE);
        if (
          Math.abs(dx - Math.round(span * 0.3)) === 0 ||
          Math.abs(dx - Math.round(span * 0.7)) === 0
        ) {
          const bIdx = Math.abs(Math.floor((sx + dx) / 9));
          const glow = 0.65 + 0.35 * Math.sin(time * 3 + bIdx);
          const col = bulbCols[bIdx % bulbCols.length];
          const rgb = bulbRgb[bIdx % bulbRgb.length];
          drawRadialLightHalo(
            ctx,
            px + 0.5,
            py + 2,
            8.5,
            `rgba(${rgb}, ${(0.34 * glow).toFixed(3)})`,
            `rgba(${rgb}, ${(0.12 * glow).toFixed(3)})`,
            `rgba(${rgb}, 0)`
          );
          drawPixelRect(ctx, px, py + 1, 1, 2, col);
        }
      }
    }
  }
  ctx.restore();

  // Staircase landing guard-rail on left of 2F
  const stX = Math.round(stairsX);
  drawPixelRect(ctx, stX, 46, 20, 24, '#291721');
  drawPixelRect(ctx, stX + 1, 64, 18, 2, '#B6783E');
  drawPixelRect(ctx, stX + 1, 68, 18, 2, '#D79A5A');
  // Brass safety balustrade beside stairwell
  drawPixelRect(ctx, stX, 36, 1, 28, '#F2C75C');
  drawPixelRect(ctx, stX + 20, 36, 1, 28, '#F2C75C');
  drawPixelRect(ctx, stX, 36, 21, 1, '#F2C75C');

  // 2F Bar Decor Perk: Neon Cocktail Martini Sign (shifts cleanly right of left-side stairs when upper floors active)
  const barNeonX =
    layout.arcadeActive || layout.rooftopActive ? Math.round(stX + 20) : stX + 1;
  if (upgrades.barDecor?.neon_cocktail) {
    const nx = barNeonX;
    const ny = 12;
    const glow = 0.72 + 0.28 * Math.sin(time * 2.2);
    ctx.save();
    ctx.beginPath();
    ctx.rect(roomLeftX, 4, roomWidth, h - 4);
    ctx.clip();
    drawRadialLightHalo(
      ctx,
      nx + 9,
      ny + 6,
      17,
      `rgba(255, 110, 199, ${(0.3 * glow).toFixed(3)})`,
      `rgba(124, 232, 255, ${(0.11 * glow).toFixed(3)})`,
      'rgba(255, 110, 199, 0)'
    );
    // Faint 2px tinted color bounce onto the lounge wall directly beneath the cocktail neon
    ctx.globalAlpha = 0.28 * glow;
    drawPixelRect(ctx, nx + 2, ny + 12, 14, 1, '#FF7BC4');
    ctx.globalAlpha = 0.14 * glow;
    drawPixelRect(ctx, nx + 3, ny + 13, 12, 1, '#7CE8FF');
    ctx.restore();
    drawPixelRect(ctx, nx, ny, 18, 12, COOL_OUTLINE);
    // Pixel martini glass in glowing pink + cyan + olive
    drawPixelRect(ctx, nx + 5, ny + 2, 8, 1, '#FF7BC4');
    drawPixelRect(ctx, nx + 6, ny + 3, 6, 1, '#FF7BC4');
    drawPixelRect(ctx, nx + 7, ny + 4, 4, 1, '#7CE8FF');
    drawPixelRect(ctx, nx + 8, ny + 5, 2, 1, '#7CE8FF');
    drawPixelRect(ctx, nx + 8, ny + 6, 1, 3, '#FFE169');
    drawPixelRect(ctx, nx + 6, ny + 9, 5, 1, '#FFE169');
    drawPixelRect(ctx, nx + 10, ny + 2, 2, 2, '#8FF2A6');
  } else {
    // Default Neon "BAR & LOUNGE" sign above stairwell wall with gentle breathing pulse + 2px wall bounce
    const nx = barNeonX;
    const ny = 14;
    const glow = 0.72 + 0.28 * Math.sin(time * 2.2);
    ctx.save();
    ctx.beginPath();
    ctx.rect(roomLeftX, 4, roomWidth, h - 4);
    ctx.clip();
    drawRadialLightHalo(
      ctx,
      nx + 9,
      ny + 4,
      14,
      `rgba(255, 123, 196, ${(0.22 * glow).toFixed(3)})`,
      `rgba(124, 232, 255, ${(0.09 * glow).toFixed(3)})`,
      'rgba(124, 232, 255, 0)'
    );
    ctx.globalAlpha = 0.24 * glow;
    drawPixelRect(ctx, nx + 2, ny + 9, 14, 1, '#7CE8FF');
    ctx.globalAlpha = 0.12 * glow;
    drawPixelRect(ctx, nx + 4, ny + 10, 10, 1, '#FF7BC4');
    ctx.restore();
    drawPixelRect(ctx, nx, ny, 18, 9, COOL_OUTLINE);
    drawPixelRect(ctx, nx + 1, ny + 1, 16, 1, '#FF7BC4');
    drawPixelRect(ctx, nx + 1, ny + 7, 16, 1, '#7CE8FF');
    drawPixelRect(ctx, nx + 3, ny + 3, 3, 3, '#FFE169');
    drawPixelRect(ctx, nx + 8, ny + 3, 3, 3, '#FF8CD1');
    drawPixelRect(ctx, nx + 13, ny + 3, 2, 3, '#7CE8FF');
  }

  // Cozy 2F Lounge Window above the dance floor (right wall fully freed by left-aligned stairs!)
  const rightWallBound2F = Math.round(roomRightX - 6);
  const loungeWinMinX = Math.round(layout.danceFloorLeftX + 6);
  const loungeWinMaxX = upgrades.barDecor?.dartboard
    ? rightWallBound2F - 14
    : rightWallBound2F;
  if (loungeWinMaxX - loungeWinMinX >= 22) {
    const wx = Math.round(loungeWinMinX + (loungeWinMaxX - loungeWinMinX - 22) / 2);
    const wy = 12;
    const ww = 22;
    const wh = 13;
    const tod = state.timeOfDay ?? 'afternoon';
    const weather = state.resolvedWeather ?? 'sunny';
    const skyTop =
      weather === 'rainy'
        ? tod === 'night'
          ? '#162038'
          : '#5C6F82'
        : tod === 'morning'
          ? '#F6CFA2'
          : tod === 'sunset'
            ? '#CF6A68'
            : tod === 'night'
              ? '#151E3B'
              : '#7CC2E2';
    const skyBot =
      weather === 'rainy'
        ? tod === 'night'
          ? '#22314F'
          : '#7B8FA3'
        : tod === 'morning'
          ? '#FBE6C4'
          : tod === 'sunset'
            ? '#F3A96B'
            : tod === 'night'
              ? '#24345E'
              : '#BEE3F5';
    drawPixelRect(ctx, wx - 1, wy - 1, ww + 2, wh + 2, COOL_OUTLINE);
    drawPixelRect(ctx, wx, wy, ww, Math.floor(wh / 2), skyTop);
    drawPixelRect(ctx, wx, wy + Math.floor(wh / 2), ww, wh - Math.floor(wh / 2), skyBot);
    if (tod === 'night' && weather !== 'rainy') {
      drawPixelRect(ctx, wx + 4, wy + 2, 1, 1, '#FFF3B0');
      drawPixelRect(ctx, wx + 15, wy + 3, 1, 1, '#E0E8FF');
    }
    // Diagonal glass reflection
    drawPixelRect(ctx, wx + 3, wy + 2, 2, 1, 'rgba(255,255,255,0.28)');
    drawPixelRect(ctx, wx + 2, wy + 3, 2, 1, 'rgba(255,255,255,0.22)');
    // Subtle 3-frame diagonal pixel rain streaks sliding down the inside of the 2F window pane
    if (weather === 'rainy') {
      const rainFrame = Math.floor(time * 5.2) % 3;
      const streakCol = tod === 'night' ? '#8EB5E0' : '#D4E8F5';
      ctx.save();
      ctx.beginPath();
      ctx.rect(wx, wy, ww, wh);
      ctx.clip();
      for (let i = 0; i < 4; i++) {
        const sx = wx + 2 + ((i * 5 + rainFrame * 2) % (ww - 3));
        const sy = wy + ((i * 3 + rainFrame * 4) % (wh - 2));
        drawPixelRect(ctx, sx + 1, sy, 1, 1, streakCol);
        drawPixelRect(ctx, sx, sy + 1, 1, 1, streakCol);
        if (sy + 2 < wy + wh) {
          drawPixelRect(ctx, sx - 1, sy + 2, 1, 1, 'rgba(212, 232, 245, 0.55)');
        }
      }
      ctx.restore();
    }
    // Window mullion & sill
    drawPixelRect(ctx, wx + Math.floor(ww / 2), wy, 1, wh, COOL_OUTLINE);
    drawPixelRect(ctx, wx, wy + Math.floor(wh / 2), ww, 1, COOL_OUTLINE);
    drawPixelRect(ctx, wx - 2, wy + wh, ww + 4, 2, '#59344E');
  }

  // 2F Bar Decor Perk: Lounge Dartboard on right wall above dance floor
  if (upgrades.barDecor?.dartboard) {
    const dx = Math.round(rightWallBound2F - 12);
    const dy = 15;
    drawPixelRect(ctx, dx, dy, 11, 11, COOL_OUTLINE);
    drawPixelRect(ctx, dx + 1, dy + 1, 9, 9, '#D94B4B');
    drawPixelRect(ctx, dx + 2, dy + 2, 7, 7, '#F5EFE0');
    drawPixelRect(ctx, dx + 3, dy + 3, 5, 5, '#3E9E63');
    drawPixelRect(ctx, dx + 5, dy + 5, 1, 1, '#FF4A3D');
    // Tiny stuck dart feather
    drawPixelRect(ctx, dx + 7, dy + 4, 2, 1, '#FFE169');
  }

  // Unified Left-Side Staircase (2F -> 3F Arcade / 4F Rooftop), aligned directly above 1F -> 2F stairs!
  if (layout.arcadeActive || layout.rooftopActive) {
    const lsx = Math.round(stairsX);
    const lsw = 18;
    drawContactShadow(ctx, lsx + 9, 49, 8.5, 1.8, 'rgba(36, 23, 43, 0.36)');
    drawPixelRect(ctx, lsx, 0, lsw, 46, WARM_OUTLINE);
    drawPixelRect(ctx, lsx + 1, 0, lsw - 2, 45, '#342029');
    drawPixelRect(ctx, lsx + 1, 2, 1, 43, '#6C7A89');
    drawPixelRect(ctx, lsx + lsw - 2, 2, 1, 43, '#525E6B');
    const steps = 8;
    for (let i = 0; i < steps; i++) {
      const stepY = 42 - i * 5;
      const stepX = lsx + 2 + Math.floor(i * 0.6);
      const stepW = Math.max(8, 14 - Math.floor(i * 0.5));
      drawPixelRect(ctx, stepX, stepY, stepW, 2, '#D79A5A');
      drawPixelRect(ctx, stepX, stepY + 2, stepW, 1, '#8C5427');
    }
    for (let i = 0; i < 11; i++) {
      const rx = lsx + 2 + i;
      const ry = 40 - Math.round(i * 3.1);
      if (ry >= 4) {
        drawPixelRect(ctx, rx, ry, 2, 1, '#F2C75C');
      }
    }
    drawPixelRect(ctx, lsx, 36, 1, 10, '#F2C75C');
  }

  // Collectible Platinum Record Plaque mounted cleanly on 2F Lounge wall beside sound system
  if (upgrades.wallPlaques?.includes('platinum_record')) {
    const prX = Math.round(
      Math.max(
        roomLeftX + 24,
        Math.min(roomRightX - 16, layout.soundSystemX - 13)
      )
    );
    drawWallPlaque(ctx, prX, 11, 'platinum_record', time, true);
  }

  const f2Guests = barCustomers.filter((bc) => bc.floor === 2);
  const activeDancers = f2Guests.filter((bc) => bc.state === 'DANCING').length;
  const showPastelCones = Boolean(
    (state.rushActive && state.level >= HAPPY_HOUR_UNLOCK_LEVEL) || activeDancers >= 2
  );

  // Sound System & Upgradable Dance Floor
  drawSoundSystem(ctx, layout, upgrades.soundSystemLevel, time);
  drawDanceFloor(ctx, layout, upgrades.danceFloorLevel, time, showPastelCones);

  // Bar Counter, Liquor Shelves, Bartenders & Served Cocktails
  drawBarCounterAndBartenders(ctx, state);

  // 2F Bar Trash (bottles, broken glass, spilled drinks, vomit)
  if (state.barTrash.length > 0) {
    drawBarTrash(ctx, state.barTrash, time);
  }

  // Side wall pillars on Floor 2
  drawPixelRect(ctx, roomLeftX, 3, 2, h - 3, '#1E111B');
  drawPixelRect(ctx, roomLeftX + 1, 4, 1, h - 4, '#59344E');
  drawPixelRect(ctx, roomRightX - 2, 3, 2, h - 3, '#1E111B');
  drawPixelRect(ctx, roomRightX - 2, 4, 1, h - 4, '#59344E');

  // Unified Painter's Order (Y-sorted by grounded foot Y) across stools, velvet rope, guests, bouncer & bots
  const f2Drawables: Array<{ sortY: number; subOrder: number; draw: () => void }> = [];
  const counterStyle: BarCounterStyleId = upgrades.activeStyles?.barCounter ?? 'mahogany';
  const stoolFootY = layout.floor2StoolTopY + 9;

  if (upgrades.barDecor?.velvet_rope) {
    const rx = stX + 22;
    f2Drawables.push({
      sortY: 54,
      subOrder: 0,
      draw: () => {
        drawPixelRect(ctx, rx, 45, 2, 9, '#E8B84B');
        drawPixelRect(ctx, rx, 44, 2, 1, '#FFF2B2');
        drawPixelRect(ctx, rx + 10, 45, 2, 9, '#E8B84B');
        drawPixelRect(ctx, rx + 10, 44, 2, 1, '#FFF2B2');
        drawPixelRect(ctx, rx + 2, 48, 8, 2, '#B8294A');
        drawPixelRect(ctx, rx + 3, 49, 6, 1, '#E04368');
      },
    });
  }

  // Stools and their seated patrons share the stool row depth so front-aisle walkers render cleanly in front
  layout.barSeatPositions.forEach((seatX, seatIdx) => {
    const seatedGuest = f2Guests.find(
      (bc) =>
        bc.seatIndex === seatIdx &&
        (bc.state === 'WAITING_FOR_DRINK' || bc.state === 'ENJOYING')
    );
    f2Drawables.push({
      sortY: stoolFootY,
      subOrder: 0,
      draw: () => drawBarStool(ctx, seatX, layout.floor2StoolTopY, counterStyle),
    });
    if (seatedGuest) {
      f2Drawables.push({
        sortY: stoolFootY,
        subOrder: 1,
        draw: () => drawBarCustomer(ctx, seatedGuest, time),
      });
    }
  });

  for (const bc of f2Guests) {
    if (bc.state === 'WAITING_FOR_DRINK' || bc.state === 'ENJOYING') continue;
    f2Drawables.push({
      sortY: bc.y,
      subOrder: bc.state === 'DANCING' ? 2 : 3,
      draw: () => drawBarCustomer(ctx, bc, time),
    });
  }

  if (state.bouncer && state.bouncer.floor === 2) {
    const bouncerRef = state.bouncer;
    f2Drawables.push({
      sortY: bouncerRef.y,
      subOrder: 2,
      draw: () => drawBouncer(ctx, bouncerRef, time, state.crew?.bouncer),
    });
  }

  if (upgrades.robotHired && state.robots.length > 0) {
    for (const bot of state.robots) {
      if (bot.floor !== 2) continue;
      f2Drawables.push({
        sortY: bot.y,
        subOrder: 2,
        draw: () => drawRobot(ctx, bot, upgrades.robotLevel ?? 1, state.condition.robot < 40, time),
      });
    }
  }
  if (state.cleaner && state.cleaner.floor === 2) {
    const cleanerRef = state.cleaner;
    f2Drawables.push({
      sortY: cleanerRef.y,
      subOrder: 2,
      draw: () => drawCleaner(ctx, cleanerRef, time),
    });
  }
  if (state.repairman && state.repairman.floor === 2) {
    const repairmanRef = state.repairman;
    f2Drawables.push({
      sortY: repairmanRef.y,
      subOrder: 2,
      draw: () => drawRepairman(ctx, repairmanRef, time),
    });
  }
  if (state.rooftopVisitors && state.rooftopVisitors.length > 0) {
    for (const rv of state.rooftopVisitors) {
      if ((rv.floor ?? 3) !== 2) continue;
      f2Drawables.push({
        sortY: rv.y,
        subOrder: rv.state === 'CLIMBING_UP' || rv.state === 'CLIMBING_DOWN' ? 0 : 3,
        draw: () => drawRooftopVisitor(ctx, rv, time),
      });
    }
  }
  if (state.arcadeVisitors && state.arcadeVisitors.length > 0) {
    for (const av of state.arcadeVisitors) {
      if (av.floor !== 2) continue;
      f2Drawables.push({
        sortY: av.y,
        subOrder: 0,
        draw: () => drawArcadeVisitor(ctx, av, time),
      });
    }
  }

  f2Drawables.sort((a, b) => a.sortY - b.sortY || a.subOrder - b.subOrder);
  for (const item of f2Drawables) {
    item.draw();
  }

  // Cocktail & Fingerfood order thought bubbles on Floor 2
  for (const bc of f2Guests) {
    if (bc.state === 'WAITING_FOR_DRINK') {
      const ratio = bc.maxPatience > 0 ? bc.patience / bc.maxPatience : 1;
      drawBarThoughtBubble(ctx, bc.x, bc.y - 28, bc.dish, time, bc.isRude, ratio);
    }
  }

  // Floor 2 Sparkle Arcs, Particles & Floating Texts (strictly clipped inside diner walls for ?overlay=1)
  drawSparkleArcs(ctx, state.sparkleArcs, layout, 2, SECOND_FLOOR_LOGICAL_HEIGHT);
  drawParticles(
    ctx,
    state.particles.filter((p) => p.floor === 2),
    layout,
    SECOND_FLOOR_LOGICAL_HEIGHT
  );
  drawFloatingTexts(
    ctx,
    state.floatingTexts.filter((ft) => ft.floor === 2),
    layout,
    SECOND_FLOOR_LOGICAL_HEIGHT
  );
}

function drawRooftopVisitor(
  ctx: CanvasRenderingContext2D,
  v: RooftopVisitor,
  time: number
): void {
  const isWalking = v.state !== 'RELAXING';
  const walkFrame = Math.floor(v.walkPhase * 2) % 2;
  const isBlinking = !isWalking && shouldBlink(time, v.id * 5 + 7);
  const pose = isWalking
    ? walkFrame === 1
      ? 'walkB'
      : 'walkA'
    : isBlinking
      ? 'blink'
      : 'seated';

  const sprite = getCustomerSprite(v.variant, pose, v.vipRegular);
  const breathBob = !isWalking ? idleBreathBob(time, v.id + 4) : 0;
  const walkWaddle = isWalking && walkFrame === 1 ? -1 : 0;
  const hopY = computeHopOffset(v.hopTimer);
  const cx = Math.round(v.x - 6);
  const cy = Math.round(v.y - sprite.height + breathBob + walkWaddle + hopY);

  drawContactShadow(ctx, v.x, v.y, 4.2, 1.4, 'rgba(44, 29, 24, 0.28)');

  ctx.save();
  if (v.facing === -1) {
    ctx.translate(Math.round(v.x), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, -6, cy);
  } else {
    ctx.drawImage(sprite, cx, cy);
  }
  ctx.restore();

  // Subtle VIP golden crown glint
  if (v.isVip && !v.vipRegular) {
    drawPixelRect(ctx, Math.round(v.x - 2), cy - 2, 5, 2, '#FFE066');
    drawPixelRect(ctx, Math.round(v.x - 2), cy - 3, 1, 1, '#FFF6B8');
    drawPixelRect(ctx, Math.round(v.x), cy - 3, 1, 1, '#FFF6B8');
    drawPixelRect(ctx, Math.round(v.x + 2), cy - 3, 1, 1, '#FFF6B8');
  }
}

function drawRooftopScene(ctx: CanvasRenderingContext2D, state: RenderState): void {
  const { layout, time, upgrades } = state;
  const { roomLeftX, roomRightX, roomWidth, rooftopGuitaristX } = layout;
  const h = ROOFTOP_LOGICAL_HEIGHT;
  const tod = state.timeOfDay ?? 'afternoon';
  const weather = state.resolvedWeather ?? 'sunny';
  const deckY = h - 8;
  const rooftopStyle = upgrades.rooftopStyle ?? {
    lighting: 'fairy',
    floor: 'wood',
    greenery: 'herbs',
  };
  const isWarmShift = tod === 'sunset' || tod === 'night';

  // Open-air pergola side posts (area outside roomLeftX..roomRightX remains 100% transparent!)
  const postDark = rooftopStyle.floor === 'stone' ? '#4C4642' : '#5A341D';
  const postLight = rooftopStyle.floor === 'stone' ? '#78706A' : '#8A5432';
  drawPixelRect(ctx, roomLeftX + 2, 7, 3, deckY - 7, postDark);
  drawPixelRect(ctx, roomLeftX + 3, 7, 1, deckY - 7, postLight);
  drawPixelRect(ctx, roomRightX - 5, 7, 3, deckY - 7, postDark);
  drawPixelRect(ctx, roomRightX - 4, 7, 1, deckY - 7, postLight);

  // Subtle center pergola support if wide
  if (roomWidth >= 320) {
    const midX = Math.round((roomLeftX + roomRightX) / 2);
    drawPixelRect(ctx, midX - 1, 8, 2, deckY - 8, postDark);
  }

  // Draped overhead cable
  const wireStart = roomLeftX + 4;
  const wireEnd = roomRightX - 5;
  const wireSpan = Math.max(20, wireEnd - wireStart);
  for (let x = wireStart; x <= wireEnd; x += 2) {
    const t = (x - wireStart) / wireSpan;
    const sag = Math.round(Math.sin(t * Math.PI) * 5);
    drawPixelRect(ctx, x, 9 + sag, 2, 1, WARM_OUTLINE);
  }

  // Lighting Slot: Fairy Lights vs Paper Lanterns (warmest Sunset/Night halos in the building, strictly clipped!)
  ctx.save();
  ctx.beginPath();
  ctx.rect(roomLeftX, 2, roomWidth, deckY - 2);
  ctx.clip();

  if (rooftopStyle.lighting === 'lanterns') {
    const lanternSpacing = 28;
    const coreAlpha = tod === 'night' ? 0.58 : tod === 'sunset' ? 0.44 : 0.2;
    const midAlpha = tod === 'night' ? 0.26 : tod === 'sunset' ? 0.18 : 0.08;
    const haloRadius = isWarmShift ? 17 : 10;
    let lIdx = 0;
    for (let lx = wireStart + 14; lx < wireEnd - 10; lx += lanternSpacing) {
      const t = (lx - wireStart) / wireSpan;
      const sag = Math.round(Math.sin(t * Math.PI) * 5);
      const ly = 10 + sag;
      const swayX = Math.sin(time * 2.1 + lIdx * 1.4) > 0.5 ? 1 : 0;
      const isCrimson = lIdx % 2 === 0;
      const pulse = 0.88 + 0.12 * Math.sin(time * 3.2 + lIdx * 1.7);

      drawRadialLightHalo(
        ctx,
        lx + 1.5 + swayX,
        ly + 3.5,
        haloRadius,
        isCrimson
          ? `rgba(255, 198, 112, ${(coreAlpha * pulse).toFixed(3)})`
          : `rgba(255, 228, 146, ${(coreAlpha * pulse).toFixed(3)})`,
        isCrimson
          ? `rgba(255, 134, 72, ${(midAlpha * pulse).toFixed(3)})`
          : `rgba(255, 178, 84, ${(midAlpha * pulse).toFixed(3)})`,
        'rgba(255, 150, 72, 0)'
      );

      // Paper lantern body with warm espresso cap & dangling tassel
      drawPixelRect(ctx, lx + swayX, ly, 4, 1, WARM_OUTLINE);
      drawPixelRect(
        ctx,
        lx - 1 + swayX,
        ly + 1,
        6,
        4,
        isCrimson ? '#D94E3B' : '#F4B85A'
      );
      drawPixelRect(
        ctx,
        lx + swayX,
        ly + 1,
        4,
        4,
        isCrimson ? '#FF8B62' : '#FFE79E'
      );
      drawPixelRect(ctx, lx + 1 + swayX, ly + 2, 2, 2, '#FFF8D6');
      drawPixelRect(ctx, lx + swayX, ly + 5, 4, 1, WARM_OUTLINE);
      // Tiny golden tassel
      drawPixelRect(ctx, lx + 1 + swayX, ly + 6, 1, 2, '#E6B24C');
      lIdx += 1;
    }
  } else {
    // Classic warm draped Fairy Lights with richest golden-amber glow at Sunset/Night
    const bulbSpacing = 18;
    const coreAlpha = tod === 'night' ? 0.56 : tod === 'sunset' ? 0.42 : 0.18;
    const midAlpha = tod === 'night' ? 0.25 : tod === 'sunset' ? 0.17 : 0.08;
    const haloRadius = isWarmShift ? 15 : 9;
    for (let bx = wireStart + 10; bx < wireEnd - 8; bx += bulbSpacing) {
      const t = (bx - wireStart) / wireSpan;
      const sag = Math.round(Math.sin(t * Math.PI) * 5);
      const by = 10 + sag;
      const flicker = Math.floor(time * 3 + bx) % 2 === 0;
      const pulse = 0.9 + 0.1 * Math.sin(time * 3.5 + bx * 0.2);
      drawRadialLightHalo(
        ctx,
        bx + 1,
        by + 1,
        haloRadius,
        `rgba(255, 232, 138, ${(coreAlpha * pulse).toFixed(3)})`,
        `rgba(255, 178, 72, ${(midAlpha * pulse).toFixed(3)})`,
        'rgba(255, 178, 72, 0)'
      );
      drawPixelRect(ctx, bx, by, 2, 2, flicker ? '#FFF8CC' : '#FFD45C');
    }
  }
  ctx.restore();

  // Back guardrail slats across rooftop deck (matches deck material)
  if (rooftopStyle.floor === 'stone') {
    drawPixelRect(ctx, roomLeftX + 2, deckY - 9, roomWidth - 4, 2, '#59524D');
    drawPixelRect(ctx, roomLeftX + 2, deckY - 8, roomWidth - 4, 1, '#847C75');
    for (let rx = roomLeftX + 8; rx < roomRightX - 6; rx += 10) {
      drawPixelRect(ctx, rx, deckY - 7, 2, 7, '#6A625C');
      drawPixelRect(ctx, rx, deckY - 7, 1, 7, '#847C75');
    }
  } else {
    drawPixelRect(ctx, roomLeftX + 2, deckY - 9, roomWidth - 4, 2, '#6A3F24');
    drawPixelRect(ctx, roomLeftX + 2, deckY - 8, roomWidth - 4, 1, '#8D5836');
    for (let rx = roomLeftX + 8; rx < roomRightX - 6; rx += 10) {
      drawPixelRect(ctx, rx, deckY - 7, 1, 7, '#58331D');
    }
  }

  // Greenery Slot: Potted Herbs (default) vs Bonsai Corner (visually upgrades across Planter Lv.1–5)
  const herbAnchorStart = Math.max(roomLeftX + 12, Math.round(layout.stairs3FLeftX + 22));
  const herbAnchorEnd = Math.min(rooftopGuitaristX - 24, roomRightX - 26);
  const planterLv = Math.max(0, Math.min(5, upgrades.rooftopPlanterLevel ?? 0));
  const sway = Math.floor(time * 2.4) % 2 === 0 ? 0 : 1;
  let potIdx = 0;
  for (let px = herbAnchorStart; px < herbAnchorEnd; px += 28) {
    const potCenterX = px + 8;
    if (upgrades.hasTelescope && Math.abs(potCenterX - layout.telescopeX) < 15) {
      continue;
    }
    if (upgrades.hasFirePit && Math.abs(potCenterX - layout.firePitX) < 16) {
      continue;
    }
    if (rooftopStyle.greenery === 'bonsai') {
      // Sculpted Bonsai Corner in glazed ceramic trays
      const isMaple = potIdx % 2 === 1;
      const potFill = isMaple ? '#4D6A8A' : '#3C6E63';
      const potRim = planterLv >= 4 ? '#F2C75C' : isMaple ? '#7898BA' : '#65A192';
      drawPixelRect(ctx, px + 1, deckY - 5, 14, 5, WARM_OUTLINE);
      drawPixelRect(ctx, px + 2, deckY - 4, 12, 3, potFill);
      drawPixelRect(ctx, px + 1, deckY - 5, 14, 1, potRim);
      // Gnarled pixel bonsai trunk
      drawPixelRect(ctx, px + 7, deckY - 9, 2, 4, '#5A341D');
      drawPixelRect(ctx, px + 6, deckY - 10, 2, 2, '#78482B');
      drawPixelRect(ctx, px + 9, deckY - 8, 2, 1, '#5A341D');
      // Layered foliage pads (pine emerald or autumn maple; fuller at Lv.1+)
      const padDark = isMaple ? '#A83F32' : '#2D6B44';
      const padMid = isMaple ? '#D46248' : '#4C9B62';
      const padTop = isMaple ? '#F29A6D' : '#82D18E';
      drawPixelRect(ctx, px + 2 + sway, deckY - 13, 8, 3, padDark);
      drawPixelRect(ctx, px + 3 + sway, deckY - 14, 6, 2, padMid);
      drawPixelRect(ctx, px + 4 + sway, deckY - 14, 3, 1, padTop);
      drawPixelRect(ctx, px + 9, deckY - 11 + (1 - sway), 5, 2, padDark);
      drawPixelRect(ctx, px + 10, deckY - 12 + (1 - sway), 4, 2, padMid);
      if (planterLv >= 1) {
        // Fuller crown canopy at Lv.1+
        drawPixelRect(ctx, px + 4 + sway, deckY - 16, 5, 2, padMid);
        drawPixelRect(ctx, px + 5 + sway, deckY - 16, 3, 1, padTop);
      }
      if (planterLv >= 2) {
        // Tiny blossom buds at Lv.2–3+
        const budCol = isMaple ? '#FFE685' : '#FF9EBB';
        drawPixelRect(ctx, px + 3 + sway, deckY - 14, 1, 1, budCol);
        drawPixelRect(ctx, px + 11, deckY - 12 + (1 - sway), 1, 1, '#FFF2B2');
        if (planterLv >= 3) {
          drawPixelRect(ctx, px + 7 + sway, deckY - 16, 1, 1, '#C6A4FF');
        }
      }
    } else {
      // Terracotta / cedar herb planter boxes (rosemary, basil, mint; fuller foliage & trim at Lv.1–5)
      drawPixelRect(ctx, px, deckY - 6, 16, 6, WARM_OUTLINE);
      drawPixelRect(ctx, px + 1, deckY - 5, 14, 4, potIdx % 2 === 0 ? '#B55B3C' : '#8E5A35');
      drawPixelRect(
        ctx,
        px,
        deckY - 6,
        16,
        1,
        planterLv >= 4 ? '#F2C75C' : planterLv >= 1 ? '#DF9B62' : potIdx % 2 === 0 ? '#D47654' : '#B57B4C'
      );
      if (planterLv >= 1) {
        drawPixelRect(ctx, px + 2, deckY - 4, 12, 1, '#6A3B22');
      }
      const leafA = potIdx % 3 === 0 ? '#4B9654' : potIdx % 3 === 1 ? '#62B362' : '#3E8464';
      const leafB = potIdx % 3 === 0 ? '#84D47A' : potIdx % 3 === 1 ? '#A3E68A' : '#73C998';
      drawPixelRect(ctx, px + 2 + sway, deckY - 10, 4, 4, leafA);
      drawPixelRect(ctx, px + 3, deckY - 11, 2, 2, leafB);
      drawPixelRect(ctx, px + 7, deckY - 11 + (1 - sway), 4, 5, leafA);
      drawPixelRect(ctx, px + 8, deckY - 12 + (1 - sway), 2, 2, leafB);
      drawPixelRect(ctx, px + 12 - sway, deckY - 9, 3, 3, leafA);
      if (planterLv >= 1) {
        // Fuller leafy sprigs at Lv.1+
        drawPixelRect(ctx, px + 1 + sway, deckY - 11, 3, 3, leafA);
        drawPixelRect(ctx, px + 6, deckY - 13 + (1 - sway), 4, 2, leafB);
        drawPixelRect(ctx, px + 11 - sway, deckY - 11, 3, 3, leafB);
      }
      if (planterLv >= 2) {
        // Tiny colorful flower buds at Lv.2–3+
        drawPixelRect(ctx, px + 3 + sway, deckY - 12, 1, 1, '#FF9EBB');
        drawPixelRect(ctx, px + 9, deckY - 13 + (1 - sway), 1, 1, '#FFE685');
        if (planterLv >= 3) {
          drawPixelRect(ctx, px + 12 - sway, deckY - 11, 1, 1, '#C6A4FF');
          drawPixelRect(ctx, px + 6, deckY - 10, 1, 1, '#FFB5C8');
        }
      } else if (potIdx % 2 === 1) {
        drawPixelRect(ctx, px + 9, deckY - 11, 1, 1, '#FFE685');
      }
    }

    // Subtle glowing fairy-light vines & sparkle pixels at Planter Lv.4–5 (strictly clipped inside 3F terrace)
    if (planterLv >= 4) {
      const vineTwinkle = Math.floor(time * 4 + potIdx * 3) % 3;
      drawPixelRect(
        ctx,
        px + 2,
        deckY - 7,
        1,
        1,
        vineTwinkle === 0 ? '#FFF7C4' : '#FFE07A'
      );
      drawPixelRect(
        ctx,
        px + 7,
        deckY - 6,
        1,
        1,
        vineTwinkle === 1 ? '#FFF7C4' : '#F2C75C'
      );
      drawPixelRect(
        ctx,
        px + 13,
        deckY - 7,
        1,
        1,
        vineTwinkle === 2 ? '#FFF7C4' : '#FFE07A'
      );
      if (planterLv >= 5) {
        const floatY = deckY - 16 - (Math.floor(time * 3 + potIdx) % 3);
        const floatX = px + 4 + ((potIdx * 5 + Math.floor(time * 2)) % 8);
        if (floatX > roomLeftX + 2 && floatX < roomRightX - 2) {
          drawPixelRect(ctx, floatX, floatY, 1, 1, vineTwinkle === 0 ? '#FFFFFF' : '#FFE885');
        }
      }
    }

    // Gentle interactive harvest-ready pixel sparkle above herb/bonsai pots!
    if (state.herbSparkleReady && potIdx <= 2) {
      const spPhase = Math.floor(time * 4.5 + potIdx * 2) % 4;
      const sx = px + 5 + (potIdx % 2) * 4;
      const sy = deckY - 16 - (spPhase === 1 ? 1 : 0);
      if (spPhase === 0 || spPhase === 1) {
        drawPixelRect(ctx, sx, sy, 1, 3, '#FFF6B8');
        drawPixelRect(ctx, sx - 1, sy + 1, 3, 1, '#FFF6B8');
        drawPixelRect(ctx, sx, sy + 1, 1, 1, '#9EF5AE');
      } else if (spPhase === 2) {
        drawPixelRect(ctx, sx + 2, sy + 1, 1, 1, '#FFE875');
      }
    } else if (state.freshHarvestActive && potIdx <= 2) {
      // Subtle lush shimmer while Fresh Harvest +15% buff is active
      if (Math.floor(time * 5 + potIdx) % 2 === 0) {
        drawPixelRect(ctx, px + 8, deckY - 13, 1, 1, '#A6F7B4');
      }
    }

    potIdx += 1;
  }

  // 4F Auto-Harvester Brass & Teal Mini-Sprinkler perched cleanly clear of the patio stair balustrade
  if (upgrades.hasAutoHarvester) {
    const sx = Math.round(
      Math.max(layout.stairs3FLeftX + 21, Math.min(rooftopGuitaristX - 24, layout.stairs3FLeftX + 21))
    );
    const sy = deckY - 6;
    drawContactShadow(ctx, sx + 2, deckY, 3.2, 1.0);
    // Brass base & teal riser
    drawPixelRect(ctx, sx, sy + 3, 5, 3, WARM_OUTLINE);
    drawPixelRect(ctx, sx + 1, sy + 4, 3, 1, '#E0B44A');
    drawPixelRect(ctx, sx + 2, sy + 1, 1, 3, '#3B9E96');
    // Rotating brass T-nozzle
    const spinFrame = Math.floor(time * (state.freshHarvestActive ? 7 : 3.5)) % 2;
    drawPixelRect(ctx, sx + (spinFrame === 0 ? 1 : 2), sy, spinFrame === 0 ? 3 : 1, 1, '#FFE07D');

    // Occasional soft water-mist arc pixels (strictly clipped inside 3F terrace bounds)
    const mistActive = state.freshHarvestActive || Math.floor(time * 0.7) % 2 === 0;
    if (mistActive) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(roomLeftX + 2, 2, Math.max(4, roomWidth - 4), deckY - 2);
      ctx.clip();
      const dropPhase = Math.floor(time * 6) % 3;
      const drops = [
        { dx: -3 - dropPhase * 2, dy: -2 + dropPhase },
        { dx: 5 + dropPhase * 2, dy: -2 + dropPhase },
        { dx: -1 - dropPhase, dy: -4 + dropPhase },
        { dx: 3 + dropPhase, dy: -4 + dropPhase },
      ];
      ctx.globalAlpha = state.freshHarvestActive ? 0.8 : 0.52;
      for (const d of drops) {
        drawPixelRect(
          ctx,
          Math.round(sx + 2 + d.dx),
          Math.round(sy + d.dy),
          1,
          1,
          dropPhase === 0 ? '#E8FCFF' : '#9CF0FF'
        );
      }
      ctx.restore();
    }
  }

  // Sleepy Pixel Diner Cat lounging on 3F terrace when both Cat & Rooftop are unlocked
  if (state.dinerCat && state.dinerCat.floor === 3) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(roomLeftX + 2, 2, Math.max(4, roomWidth - 4), deckY + 2);
    ctx.clip();
    drawDinerCat(ctx, state.dinerCat, time);
    ctx.restore();
  }

  // Cozy Fire Pit (replaces/enhances table nook when owned) vs classic rooftop café table & lantern
  if (upgrades.hasFirePit) {
    const fpx = Math.round(layout.firePitX);
    const flameFrame = Math.floor(time * 7.5) % 2;
    const isCozyShift = isWarmShift || weather === 'rainy';
    if (isCozyShift) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(roomLeftX + 2, 2, Math.max(4, roomWidth - 4), deckY - 2);
      ctx.clip();
      drawRadialLightHalo(
        ctx,
        fpx,
        deckY - 6,
        18,
        flameFrame === 0 ? 'rgba(255, 210, 125, 0.48)' : 'rgba(255, 198, 96, 0.38)',
        'rgba(255, 148, 66, 0.18)',
        'rgba(255, 148, 66, 0)'
      );
      ctx.restore();
    }
    // Two tiny terracotta cushions flanking the brazier
    drawPixelRect(ctx, fpx - 10, deckY - 3, 5, 3, WARM_OUTLINE);
    drawPixelRect(ctx, fpx - 9, deckY - 2, 3, 1, '#C8533B');
    drawPixelRect(ctx, fpx + 6, deckY - 3, 5, 3, WARM_OUTLINE);
    drawPixelRect(ctx, fpx + 7, deckY - 2, 3, 1, '#C8533B');
    // Stone & wrought-iron fire brazier
    drawContactShadow(ctx, fpx, deckY, 6, 1.5);
    drawPixelRect(ctx, fpx - 5, deckY - 5, 10, 5, WARM_OUTLINE);
    drawPixelRect(ctx, fpx - 4, deckY - 4, 8, 3, '#5C544E');
    drawPixelRect(ctx, fpx - 3, deckY - 4, 6, 1, '#827870');
    drawPixelRect(ctx, fpx - 3, deckY - 5, 6, 1, '#362C29');
    // Flickering 2-frame warm pixel flames (#ffd27d / #fff2b2)
    if (flameFrame === 0) {
      drawPixelRect(ctx, fpx - 2, deckY - 8, 5, 3, '#FFD27D');
      drawPixelRect(ctx, fpx - 1, deckY - 10, 3, 3, '#FFF2B2');
      drawPixelRect(ctx, fpx, deckY - 11, 1, 1, '#FFFFFF');
    } else {
      drawPixelRect(ctx, fpx - 2, deckY - 7, 5, 2, '#FFAD42');
      drawPixelRect(ctx, fpx - 1, deckY - 9, 4, 3, '#FFD27D');
      drawPixelRect(ctx, fpx + 1, deckY - 10, 1, 2, '#FFF2B2');
    }
  } else {
    const tableX = Math.max(roomLeftX + 18, Math.round(rooftopGuitaristX - 30));
    if (tableX > herbAnchorStart + 16) {
      drawContactShadow(ctx, tableX + 5, deckY, 4.5, 1.3);
      drawPixelRect(ctx, tableX, deckY - 7, 10, 2, '#5A341D');
      drawPixelRect(ctx, tableX + 4, deckY - 5, 2, 5, '#3E2212');
      if (isWarmShift) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(roomLeftX, 4, roomWidth, deckY - 4);
        ctx.clip();
        drawRadialLightHalo(
          ctx,
          tableX + 5,
          deckY - 9,
          13,
          'rgba(255, 224, 122, 0.44)',
          'rgba(255, 178, 72, 0.18)',
          'rgba(255, 178, 72, 0)'
        );
        ctx.restore();
      }
      drawPixelRect(ctx, tableX + 3, deckY - 11, 4, 4, WARM_OUTLINE);
      drawPixelRect(ctx, tableX + 4, deckY - 10, 2, 2, '#FFE07A');
    }
  }

  // Brass Tripod Telescope opposite the Acoustic Guitarist
  if (upgrades.hasTelescope) {
    const tx = Math.round(layout.telescopeX);
    drawContactShadow(ctx, tx, deckY, 4.5, 1.2);
    // Tripod legs
    drawPixelRect(ctx, tx - 3, deckY - 5, 1, 5, WARM_OUTLINE);
    drawPixelRect(ctx, tx + 2, deckY - 5, 1, 5, WARM_OUTLINE);
    drawPixelRect(ctx, tx, deckY - 8, 1, 8, '#6B492A');
    // Brass telescope barrel angled skyward
    drawPixelRect(ctx, tx - 3, deckY - 10, 4, 3, WARM_OUTLINE);
    drawPixelRect(ctx, tx, deckY - 12, 5, 3, WARM_OUTLINE);
    drawPixelRect(ctx, tx - 2, deckY - 9, 3, 1, '#D9A036');
    drawPixelRect(ctx, tx + 1, deckY - 11, 3, 1, '#FFE169');
    drawPixelRect(ctx, tx + 4, deckY - 12, 1, 1, '#89E7FF');
  }

  // Wooden Apiary Beehive Box in the far-right corner + 2 orbiting pixel bees (Sunny weather only)
  if (upgrades.hasBeehiveBox) {
    const bx = Math.round(layout.beehiveX - 5);
    drawContactShadow(ctx, layout.beehiveX, deckY, 5.5, 1.3);
    drawPixelRect(ctx, bx, deckY - 10, 10, 10, WARM_OUTLINE);
    drawPixelRect(ctx, bx + 1, deckY - 9, 8, 2, '#E5AC52');
    drawPixelRect(ctx, bx + 1, deckY - 7, 8, 2, '#C88635');
    drawPixelRect(ctx, bx + 1, deckY - 5, 8, 2, '#E5AC52');
    drawPixelRect(ctx, bx + 1, deckY - 3, 8, 2, '#C88635');
    // Tiny dark entrance slit + roof overhang
    drawPixelRect(ctx, bx + 3, deckY - 3, 4, 1, WARM_OUTLINE);
    drawPixelRect(ctx, bx - 1, deckY - 11, 12, 2, WARM_OUTLINE);
    drawPixelRect(ctx, bx, deckY - 10, 10, 1, '#F2C75C');

    if (weather === 'sunny') {
      ctx.save();
      ctx.beginPath();
      ctx.rect(roomLeftX + 2, 2, Math.max(4, roomWidth - 4), deckY - 2);
      ctx.clip();
      for (let b = 0; b < 2; b++) {
        const ang = time * (2.6 + b * 0.9) + b * Math.PI;
        const beeX = Math.round(layout.beehiveX + Math.cos(ang) * (5 + b * 2));
        const beeY = Math.round(deckY - 13 + Math.sin(ang * 1.4) * 3);
        drawPixelRect(ctx, beeX, beeY, 2, 1, '#FFE169');
        drawPixelRect(ctx, beeX + 1, beeY, 1, 1, WARM_OUTLINE);
      }
      ctx.restore();
    }
  }

  // Rare Night Shooting Star pixel streaks (strictly clipped inside roomLeftX..roomRightX)
  if (state.shootingStars && state.shootingStars.length > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(roomLeftX + 2, 2, Math.max(4, roomWidth - 4), Math.max(4, deckY - 10));
    ctx.clip();
    for (const s of state.shootingStars) {
      const alpha = Math.max(0, Math.min(1, s.life / Math.max(0.01, s.maxLife)));
      ctx.globalAlpha = alpha;
      const sx = Math.round(s.x);
      const sy = Math.round(s.y);
      drawPixelRect(ctx, sx, sy, 2, 1, '#FFFFFF');
      drawPixelRect(ctx, sx - 3, sy - 1, 3, 1, '#FFF2A8');
      ctx.globalAlpha = alpha * 0.55;
      drawPixelRect(ctx, sx - 6, sy - 2, 3, 1, '#89E7FF');
    }
    ctx.restore();
  }

  // Left-aligned 4F Patio stairwell landing & brass balustrade aligned directly above 1F->2F->3F stairs
  const roofStairX = Math.round(layout.stairs3FLeftX);
  const roofStairW = 18;
  drawPixelRect(ctx, roofStairX, deckY - 7, roofStairW, 8, WARM_OUTLINE);
  drawPixelRect(ctx, roofStairX + 1, deckY - 6, roofStairW - 2, 6, '#342029');
  // Descending oak stair treads visible inside the top of the patio stairwell
  drawPixelRect(ctx, roofStairX + 2, deckY - 6, roofStairW - 4, 2, '#D79A5A');
  drawPixelRect(ctx, roofStairX + 2, deckY - 4, roofStairW - 4, 1, '#8C5427');
  drawPixelRect(ctx, roofStairX + 3, deckY - 3, roofStairW - 6, 2, '#B6783E');
  drawPixelRect(ctx, roofStairX + 4, deckY - 1, roofStairW - 8, 1, '#7A4822');
  // Brass safety balustrade framing the patio stairs
  drawPixelRect(ctx, roofStairX, deckY - 11, 1, 11, '#F2C75C');
  drawPixelRect(ctx, roofStairX + roofStairW - 1, deckY - 11, 1, 11, '#F2C75C');
  drawPixelRect(ctx, roofStairX, deckY - 11, roofStairW, 1, '#F2C75C');
  drawPixelRect(ctx, roofStairX + 6, deckY - 10, 1, 3, '#D9A73E');
  drawPixelRect(ctx, roofStairX + 11, deckY - 10, 1, 3, '#D9A73E');

  // Visiting Patrons relaxing under the rooftop lights (clipped strictly inside diner bounds)
  if (state.rooftopVisitors && state.rooftopVisitors.length > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(roomLeftX, 2, roomWidth, deckY);
    ctx.clip();
    for (const visitor of state.rooftopVisitors) {
      if ((visitor.floor ?? 3) !== 3) continue;
      drawRooftopVisitor(ctx, visitor, time);
    }
    ctx.restore();
  }

  // Toggleable Acoustic Guitarist Silhouette for cozy rooftop vibes
  if (upgrades.rooftopGuitarist) {
    const gx = Math.min(roomRightX - 18, Math.max(roomLeftX + 20, rooftopGuitaristX));
    const strum = Math.floor(time * 5) % 2 === 0;
    const headBob = Math.floor(time * 2.5) % 2 === 0 ? 0 : 1;

    // Optional miniature patio umbrella when raining
    if (weather === 'rainy') {
      drawPixelRect(ctx, gx + 7, deckY - 22, 1, 22, '#6A3F24');
      drawPixelRect(ctx, gx - 4, deckY - 24, 18, 3, '#3B5C7A');
      drawPixelRect(ctx, gx - 2, deckY - 25, 14, 1, '#5882A8');
    }

    drawContactShadow(ctx, gx, deckY, 5, 1.4);
    // Wooden stool
    drawPixelRect(ctx, gx - 3, deckY - 5, 7, 2, '#5A341D');
    drawPixelRect(ctx, gx - 2, deckY - 3, 1, 3, '#3E2212');
    drawPixelRect(ctx, gx + 2, deckY - 3, 1, 3, '#3E2212');

    // Cozy warm-espresso guitarist silhouette
    const sil = WARM_OUTLINE;
    const rim = tod === 'night' ? '#8B6852' : '#4C363B';
    // Head + cozy cap
    drawPixelRect(ctx, gx - 2, deckY - 17 + headBob, 5, 5, sil);
    drawPixelRect(ctx, gx - 3, deckY - 18 + headBob, 7, 2, rim);
    // Torso & legs
    drawPixelRect(ctx, gx - 3, deckY - 12, 6, 7, sil);
    drawPixelRect(ctx, gx - 3, deckY - 5, 2, 5, sil);
    drawPixelRect(ctx, gx + 1, deckY - 5, 2, 5, sil);
    // Acoustic guitar body & neck
    drawPixelRect(ctx, gx - 1, deckY - 10, 6, 4, '#A86234');
    drawPixelRect(ctx, gx + 1, deckY - 9, 2, 2, '#4A2614');
    drawPixelRect(ctx, gx + 5, deckY - 11, 5, 1, '#D69A5C');
    // Strumming arm animation
    drawPixelRect(ctx, gx + 1, deckY - 9 + (strum ? 0 : 1), 2, 1, rim);
  }

  // Subtle raindrops + 1px pixel splash droplets on the 3F deck floor (strictly bounded inside room)
  if (weather === 'rainy') {
    const dropCol = tod === 'night' ? '#89BDF0' : '#CFE6F7';
    const splashCol = tod === 'night' ? '#A8D4FA' : '#E6F4FF';
    for (let i = 0; i < 14; i++) {
      const rx =
        roomLeftX +
        5 +
        ((i * 29 + Math.floor(time * 16 + i * 7)) % Math.max(8, roomWidth - 10));
      const ry = 8 + ((i * 11 + Math.floor(time * 36 + i * 5)) % Math.max(8, deckY - 10));
      drawPixelRect(ctx, rx, ry, 1, 2, dropCol);
    }
    // 1px bouncing splash droplets along the 3F deck surface
    const splashCount = Math.max(6, Math.min(14, Math.floor(roomWidth / 34)));
    for (let s = 0; s < splashCount; s++) {
      const phase = Math.floor(time * 8 + s * 3.7) % 6;
      if (phase > 2) continue;
      const seed = Math.floor(time * 1.4 + s * 13);
      const sx =
        roomLeftX + 6 + (((s * 43 + seed * 19) % Math.max(10, roomWidth - 12)) + Math.max(10, roomWidth - 12)) % Math.max(10, roomWidth - 12);
      if (phase === 0) {
        drawPixelRect(ctx, sx, deckY - 1, 1, 1, splashCol);
      } else if (phase === 1) {
        drawPixelRect(ctx, sx - 1, deckY - 2, 1, 1, splashCol);
        drawPixelRect(ctx, sx + 1, deckY - 2, 1, 1, splashCol);
      } else {
        drawPixelRect(ctx, sx - 1, deckY - 1, 1, 1, dropCol);
        drawPixelRect(ctx, sx + 1, deckY - 1, 1, 1, dropCol);
      }
    }
  }

  // Rooftop Deck Base Beam: Wooden Deck (default) vs Stone Terrace
  if (rooftopStyle.floor === 'stone') {
    drawPixelRect(ctx, roomLeftX - 1, deckY, roomWidth + 2, 8, WARM_OUTLINE);
    drawPixelRect(ctx, roomLeftX, deckY + 1, roomWidth, 5, '#766E67');
    drawPixelRect(ctx, roomLeftX, deckY + 6, roomWidth, 1, '#524B46');
    let tileIdx = 0;
    for (let px = roomLeftX; px < roomRightX; px += 10) {
      const tw = Math.min(9, roomRightX - px);
      if (tw <= 0) break;
      drawPixelRect(ctx, px, deckY + 1, tw, 2, tileIdx % 2 === 0 ? '#9C948C' : '#8A817A');
      drawPixelRect(ctx, px, deckY + 1, tw, 1, tileIdx % 2 === 0 ? '#B5ADA5' : '#9E968E');
      drawPixelRect(ctx, px, deckY + 4, tw, 2, tileIdx % 2 === 0 ? '#7D746D' : '#6B635C');
      if (px + tw < roomRightX) {
        drawPixelRect(ctx, px + tw, deckY + 1, 1, 5, '#4A433E');
      }
      tileIdx += 1;
    }
    drawPixelRect(ctx, roomLeftX, deckY + 3, roomWidth, 1, '#59524D');
  } else {
    drawPixelRect(ctx, roomLeftX - 1, deckY, roomWidth + 2, 8, '#3B2216');
    drawPixelRect(ctx, roomLeftX, deckY + 1, roomWidth, 3, '#754629');
    drawPixelRect(ctx, roomLeftX, deckY + 1, roomWidth, 1, '#8C5836');
    drawPixelRect(ctx, roomLeftX, deckY + 4, roomWidth, 2, '#532F1B');
    for (let px = roomLeftX + 8; px < roomRightX - 6; px += 12) {
      drawPixelRect(ctx, px, deckY + 1, 1, 3, '#5A331C');
    }
  }

  // Ultra-slow warm floating sunbeam dust/pollen motes on 3F during sunny Morning/Afternoon shifts
  if ((tod === 'morning' || tod === 'afternoon') && weather === 'sunny') {
    ctx.save();
    ctx.beginPath();
    ctx.rect(roomLeftX + 2, 2, Math.max(4, roomWidth - 4), deckY - 2);
    ctx.clip();
    const moteSpan = Math.max(24, roomWidth - 16);
    for (let m = 0; m < 4; m++) {
      const mx = Math.round(
        roomLeftX + 8 + ((m * 47 + time * (1.8 + (m % 2) * 0.7)) % moteSpan)
      );
      const my = Math.round(12 + ((m * 7) % 18) + Math.sin(time * 0.75 + m * 2.1) * 2.5);
      const alpha = 0.34 + 0.24 * Math.sin(time * 1.3 + m * 1.7);
      ctx.globalAlpha = alpha;
      drawPixelRect(ctx, mx, my, 1, 1, m % 2 === 0 ? '#FFF6D6' : '#FFE59E');
    }
    ctx.restore();
  }

  // Floor 3 Particles & Floating Texts (strictly clipped inside diner walls for ?overlay=1)
  drawParticles(
    ctx,
    state.particles.filter((p) => p.floor === 3),
    layout,
    ROOFTOP_LOGICAL_HEIGHT
  );
  drawFloatingTexts(
    ctx,
    state.floatingTexts.filter((ft) => ft.floor === 3),
    layout,
    ROOFTOP_LOGICAL_HEIGHT
  );
}

function drawSparkleArcs(
  ctx: CanvasRenderingContext2D,
  arcs: SparkleArc[] | undefined,
  layout: DinerLayout,
  floor: 1 | 2,
  floorHeight: number
): void {
  if (!arcs || arcs.length === 0) return;
  const active = arcs.filter((a) => a.floor === floor);
  if (active.length === 0) return;

  ctx.save();
  ctx.beginPath();
  ctx.rect(
    Math.round(layout.roomLeftX + 2),
    2,
    Math.round(layout.roomWidth - 4),
    Math.round(floorHeight - 2)
  );
  ctx.clip();

  for (const arc of active) {
    const progress = 1 - Math.max(0, Math.min(1, arc.life / Math.max(0.01, arc.maxLife)));
    const fade = progress < 0.7 ? 1 : Math.max(0, (1 - progress) / 0.3);
    ctx.globalAlpha = fade;
    for (let i = 0; i < 5; i++) {
      const t = (i / 4) * 2 - 1; // -1 .. +1 across arc
      const spread = 5 + progress * 9;
      const sx = Math.round(arc.x + t * spread);
      const archLift = (1 - t * t) * 7 + progress * 6;
      const sy = Math.round(arc.y - archLift);
      const bright = (i + Math.floor(progress * 8)) % 2 === 0;
      drawPixelRect(ctx, sx, sy, 1, 1, bright ? '#FFF7C4' : '#FFD24C');
      if (i === 2 && progress < 0.65) {
        drawPixelRect(ctx, sx - 1, sy, 1, 1, '#FFE680');
        drawPixelRect(ctx, sx + 1, sy, 1, 1, '#FFE680');
        drawPixelRect(ctx, sx, sy - 1, 1, 1, '#FFF7C4');
      }
    }
  }
  ctx.restore();
}

function drawTimeOfDayLighting(
  ctx: CanvasRenderingContext2D,
  state: RenderState,
  timeOfDay: TimeOfDay,
  floorHeight: number,
  isFirstFloor: boolean
): void {
  const { layout, chefs, upgrades, time } = state;
  const { roomLeftX, roomWidth, counterLeftX, doorLeftX } = layout;
  const weather = state.resolvedWeather ?? 'sunny';
  ctx.save();
  // Strictly clip ambient lighting inside the diner walls so exterior stays 100% transparent!
  ctx.beginPath();
  ctx.rect(roomLeftX, 4, roomWidth, floorHeight - 4);
  ctx.clip();

  if (timeOfDay === 'morning' || (timeOfDay === 'afternoon' && weather === 'sunny')) {
    // Soft warm sunbeams slanting across interior (stronger in Morning, subtle in sunny Afternoon)
    const isMorning = timeOfDay === 'morning';
    ctx.globalAlpha = isMorning ? 0.1 : 0.055;
    ctx.fillStyle = isMorning ? '#FFE4A3' : '#FFF1C2';
    const beamStep = 64;
    for (let x = roomLeftX + 12; x < roomLeftX + roomWidth; x += beamStep) {
      ctx.beginPath();
      ctx.moveTo(x, 4);
      ctx.lineTo(x + 22, 4);
      ctx.lineTo(x + 4, floorHeight);
      ctx.lineTo(x - 18, floorHeight);
      ctx.closePath();
      ctx.fill();
    }

    // 4–5 ultra-slow floating warm dust motes drifting inside the diner window sunbeams
    if (weather === 'sunny') {
      const moteCount = Math.min(5, Math.max(3, Math.floor(roomWidth / 75) + 2));
      for (let m = 0; m < moteCount; m++) {
        const beamIndex = m % Math.max(1, Math.ceil(roomWidth / beamStep));
        const beamBaseX = roomLeftX + 14 + beamIndex * beamStep;
        const driftPhase = (time * (0.24 + (m % 3) * 0.06) + m * 0.37) % 1;
        const my = Math.round(12 + driftPhase * (floorHeight - 24));
        const slantX = (my - 4) * (-18 / Math.max(1, floorHeight - 4));
        const mx = Math.round(
          beamBaseX +
            4 +
            ((m * 5) % 13) +
            slantX +
            Math.sin(time * 0.65 + m * 1.9) * 2.2
        );
        if (mx > roomLeftX + 2 && mx < roomLeftX + roomWidth - 3) {
          ctx.globalAlpha = 0.32 + 0.25 * Math.sin(time * 1.1 + m * 2.3);
          drawPixelRect(ctx, mx, my, 1, 1, m % 2 === 0 ? '#FFF6D4' : '#FFE59E');
        }
      }
      ctx.globalAlpha = 1;
    }
  } else if (timeOfDay === 'sunset') {
    // Warm orange-amber golden hour tint
    ctx.globalAlpha = 0.13;
    ctx.fillStyle = '#FF934F';
    ctx.fillRect(roomLeftX, 4, roomWidth, floorHeight - 4);
  } else if (timeOfDay === 'night') {
    // Cozy dim twilight blue overlay + smooth circular warm interior lamp halos
    ctx.globalAlpha = isFirstFloor ? 0.25 : 0.18;
    ctx.fillStyle = '#132044';
    ctx.fillRect(roomLeftX, 4, roomWidth, floorHeight - 4);

    ctx.globalAlpha = 1;
    const step = Math.max(46, Math.round(roomWidth / 5));
    for (let lx = roomLeftX + 26; lx < roomLeftX + roomWidth - 16; lx += step) {
      drawRadialLightHalo(
        ctx,
        lx,
        14,
        24,
        'rgba(255, 224, 134, 0.24)',
        'rgba(255, 194, 88, 0.10)',
        'rgba(255, 184, 72, 0)'
      );
    }
  }

  // During Sunset & Night shifts on Floor 1, cast subtle warm glows around stoves, neon sign, and left window
  if (isFirstFloor && (timeOfDay === 'sunset' || timeOfDay === 'night')) {
    const isNight = timeOfDay === 'night';
    const pulse = 0.88 + 0.12 * Math.sin(time * 5);
    ctx.globalAlpha = 1;

    // 1. Warm stove station glow (stronger when actively cooking)
    for (const chef of chefs) {
      const sx = layout.stovePositions[chef.stationIndex] ?? chef.x;
      const active = chef.state === 'COOKING';
      const stoveAlpha = (active ? (isNight ? 0.26 : 0.18) : (isNight ? 0.11 : 0.07)) * pulse;
      drawRadialLightHalo(
        ctx,
        sx,
        33,
        active ? 22 : 14,
        `rgba(255, 178, 76, ${stoveAlpha.toFixed(3)})`,
        `rgba(255, 136, 48, ${(stoveAlpha * 0.42).toFixed(3)})`,
        'rgba(255, 136, 48, 0)'
      );
    }

    // 2. Warm coral-amber accent glow around Neon Sign when owned
    if (upgrades.decor.neon) {
      const neonAlpha = (isNight ? 0.24 : 0.14) * pulse;
      drawRadialLightHalo(
        ctx,
        layout.neonX + 14,
        19,
        24,
        `rgba(255, 140, 92, ${neonAlpha.toFixed(3)})`,
        `rgba(114, 240, 222, ${(neonAlpha * 0.36).toFixed(3)})`,
        'rgba(255, 140, 92, 0)'
      );
    }

    // 3. Soft warm glow around the left storefront window (golden hour stream / cozy night bounce)
    const leftWinSpace = counterLeftX - (doorLeftX + 18);
    if (leftWinSpace >= 30) {
      const leftWinCenterX = Math.round(doorLeftX + 18 + leftWinSpace / 2);
      const winAlpha = isNight ? 0.17 : 0.2;
      drawRadialLightHalo(
        ctx,
        leftWinCenterX,
        23,
        22,
        isNight
          ? `rgba(255, 214, 132, ${winAlpha})`
          : `rgba(255, 186, 102, ${winAlpha})`,
        isNight
          ? `rgba(255, 184, 96, ${(winAlpha * 0.4).toFixed(3)})`
          : `rgba(255, 148, 72, ${(winAlpha * 0.45).toFixed(3)})`,
        'rgba(255, 184, 96, 0)'
      );
    }
  }

  ctx.restore();
}

export function renderDinerScene(ctx: CanvasRenderingContext2D, state: RenderState): void {
  const {
    layout,
    customers,
    waiters,
    time,
    upgrades,
    messSpots,
    robots,
    cleaner,
    repairman,
    pests,
    pestTraps,
    exterminators,
    barCustomers,
    condition,
  } = state;
  const activeFloor = upgrades.activeStyles?.floor ?? 'checker';
  const activeTableDesign = upgrades.activeStyles?.tableDesign ?? 'classic';
  const activeUniform = upgrades.activeStyles?.uniform ?? 'bistro';
  const timeOfDay = state.timeOfDay ?? 'afternoon';

  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, layout.width, layout.totalLogicalHeight);

  // Strict ?overlay=1 alpha-0 clipping: nothing draws a single pixel outside roomLeftX..roomRightX
  if (state.overlayMode) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(
      Math.round(layout.roomLeftX),
      0,
      Math.round(layout.roomWidth),
      Math.round(layout.totalLogicalHeight)
    );
    ctx.clip();
  }

  // Render 4th Floor Rooftop Garden when unlocked
  if (layout.rooftopActive) {
    drawRooftopScene(ctx, state);
  }

  // Render 3rd Floor Retro Arcade + Structural Joist Beam when unlocked (left-aligned stair cutout!)
  if (layout.arcadeActive) {
    ctx.save();
    ctx.translate(0, layout.arcadeOffsetY);
    drawArcadeFloorScene(ctx, state);
    drawTimeOfDayLighting(ctx, state, timeOfDay, ARCADE_FLOOR_LOGICAL_HEIGHT, false);
    drawFloorDivider(ctx, layout, ARCADE_FLOOR_LOGICAL_HEIGHT, layout.stairsX);
    ctx.restore();
  }

  // Render 2nd Floor Bar & Lounge + Structural Joist Beam when unlocked
  if (layout.secondFloorActive) {
    ctx.save();
    ctx.translate(0, layout.floor2OffsetY);
    drawSecondFloorScene(ctx, state);
    drawTimeOfDayLighting(ctx, state, timeOfDay, SECOND_FLOOR_LOGICAL_HEIGHT, false);
    drawFloorDivider(ctx, layout, SECOND_FLOOR_LOGICAL_HEIGHT, layout.stairsX);
    ctx.restore();
  }

  // Render Floor 1 Cozy Diner (translated below Floor 2 / Rooftop when active)
  ctx.save();
  ctx.translate(0, layout.floor1OffsetY);

  // 0. Neutral exterior sidewalk backdrop outside the expanding diner shopfront (omitted in ?overlay=1 mode)
  if (!state.overlayMode) {
    drawExteriorBackdrop(ctx, layout);
  }

  // 1. Back wall, windows, doors, menu chalkboard, neon sign, fireplace, bookshelf, stairs
  drawBackWall(ctx, state);

  // 2. Floor (themed by selected Floor style)
  drawFloor(ctx, layout, activeFloor);

  // 3. Floor messes / spills waiting to be swept
  drawMessSpots(ctx, messSpots, time);

  // 3b. Lower floor layer: placed bug/rat traps & scurrying pests (strictly beneath all furniture, characters & bubbles)
  drawPestTraps(ctx, pestTraps, time);
  drawPests(ctx, pests, time);

  // 4. Stoves, range hood, chefs, and stove progress bars
  drawStovesAndChefs(ctx, state);

  // 5. Wooden counter, condiments, espresso bar, service bell, and pickup pass dishes
  drawWoodenCounter(ctx, state);

  // 6. Floor decor items (potted plant, aquarium, jukebox)
  drawDecorFloorItems(ctx, state);

  // 7. Side wall pillars, ceiling beam, chandelier & warm hanging string lights
  drawRoomSideWalls(ctx, layout);
  drawCeilingAndStringLights(ctx, layout, time, upgrades.decor.chandelier);

  // 8–14. Unified Painter's Order (Y-sorted by grounded foot Y) across waiters, tables, seated guests, bots & front-aisle walkers
  const f1Drawables: Array<{ sortY: number; subOrder: number; draw: () => void }> = [];
  const f1BarGuests = barCustomers.filter((bc) => bc.floor === 1);
  const tableFootY = layout.floor1TableY + 11;

  for (const waiter of waiters) {
    f1Drawables.push({
      sortY: waiter.y,
      subOrder: 1,
      draw: () => drawWaiter(ctx, waiter, activeUniform, time, state.crew?.waiter),
    });
  }

  layout.seatPositions.forEach((seatX, seatIdx) => {
    const seatedCustomer = customers.find(
      (c) =>
        c.seatIndex === seatIdx &&
        (c.state === 'WAITING_FOR_ORDER' || c.state === 'EATING')
    );
    const servedDish =
      seatedCustomer && seatedCustomer.state === 'EATING' ? seatedCustomer.dish : null;
    const isMastered =
      servedDish !== null &&
      getDishMasteryStars(state.dishMastery?.[servedDish] ?? 0, servedDish) === 3;
    const hasEmptyPlate =
      servedDish === null &&
      Boolean(state.emptyPlates?.some((p) => p.seatIndex === seatIdx));

    f1Drawables.push({
      sortY: tableFootY,
      subOrder: 0,
      draw: () =>
        drawTableAndChair(
          ctx,
          seatX,
          servedDish,
          upgrades.tableLevel ?? 1,
          activeTableDesign,
          condition.tables < 40,
          time,
          isMastered,
          layout.floor1TableY,
          timeOfDay,
          hasEmptyPlate
        ),
    });
    if (seatedCustomer) {
      f1Drawables.push({
        sortY: tableFootY,
        subOrder: 1,
        draw: () => drawCustomer(ctx, seatedCustomer, time),
      });
    }
  });

  if (upgrades.robotHired && robots.length > 0) {
    for (const bot of robots) {
      if (bot.floor !== 1) continue;
      f1Drawables.push({
        sortY: bot.y,
        subOrder: 2,
        draw: () => drawRobot(ctx, bot, upgrades.robotLevel ?? 1, condition.robot < 40, time),
      });
    }
  }
  if (cleaner && cleaner.floor === 1) {
    const cleanerRef = cleaner;
    f1Drawables.push({
      sortY: cleanerRef.y,
      subOrder: 2,
      draw: () => drawCleaner(ctx, cleanerRef, time),
    });
  }
  if (repairman && repairman.floor === 1) {
    const repairmanRef = repairman;
    f1Drawables.push({
      sortY: repairmanRef.y,
      subOrder: 2,
      draw: () => drawRepairman(ctx, repairmanRef, time),
    });
  }
  if (state.bouncer && state.bouncer.floor === 1) {
    const bouncerRef = state.bouncer;
    f1Drawables.push({
      sortY: bouncerRef.y,
      subOrder: 2,
      draw: () => drawBouncer(ctx, bouncerRef, time, state.crew?.bouncer),
    });
  }
  for (const ext of exterminators) {
    f1Drawables.push({
      sortY: ext.y,
      subOrder: 2,
      draw: () => drawExterminators(ctx, [ext], false, time),
    });
  }
  if (state.dinerCat && state.dinerCat.floor === 1) {
    const catRef = state.dinerCat;
    f1Drawables.push({
      sortY: catRef.y,
      subOrder: 1,
      draw: () => drawDinerCat(ctx, catRef, time),
    });
  }
  if (state.takeoutCourier) {
    const courierRef = state.takeoutCourier;
    f1Drawables.push({
      sortY: courierRef.y,
      subOrder: 3,
      draw: () => drawTakeoutCourier(ctx, courierRef, time),
    });
  }

  for (const c of customers) {
    if (c.state === 'ENTERING' || c.state === 'EXITING') {
      f1Drawables.push({
        sortY: c.y,
        subOrder: 3,
        draw: () => drawCustomer(ctx, c, time),
      });
    }
  }
  for (const bc of f1BarGuests) {
    f1Drawables.push({
      sortY: bc.y,
      subOrder: bc.state === 'CLIMBING_UP' || bc.state === 'CLIMBING_DOWN' ? 0 : 3,
      draw: () => drawBarCustomer(ctx, bc, time),
    });
  }

  f1Drawables.sort((a, b) => a.sortY - b.sortY || a.subOrder - b.subOrder);
  for (const item of f1Drawables) {
    item.draw();
  }

  // 15. Order thought bubbles + patience bars for rude customers
  for (const c of customers) {
    if (c.state === 'WAITING_FOR_ORDER') {
      const ratio = c.maxPatience > 0 ? c.patience / c.maxPatience : 1;
      drawThoughtBubble(ctx, c.x, c.y - 28, c.dish, time, c.isRude, ratio);
    }
  }

  // 16. Ambient real-world time-of-day interior lighting (strictly clipped inside diner walls)
  drawTimeOfDayLighting(ctx, state, timeOfDay, LOGICAL_HEIGHT, true);

  // 17. Floor 1 Golden Sparkle Arcs & Particles (steam, coins, hearts, sparkles, musical notes, 8x8 emotes)
  drawSparkleArcs(ctx, state.sparkleArcs, layout, 1, LOGICAL_HEIGHT);
  drawParticles(
    ctx,
    state.particles.filter((p) => (p.floor ?? 1) === 1),
    layout,
    LOGICAL_HEIGHT
  );

  // 18. Floor 1 Floating +$ popups, Crew name greetings & Level-Up callouts
  drawFloatingTexts(
    ctx,
    state.floatingTexts.filter((ft) => (ft.floor ?? 1) === 1),
    layout,
    LOGICAL_HEIGHT
  );

  // 19. Cozy hanging "CLOSED" placard centered in diner when paused
  if (state.paused) {
    const cx = Math.round((layout.roomLeftX + layout.roomRightX) / 2);
    const signW = 54;
    const signH = 14;
    const sx = cx - Math.floor(signW / 2);
    const sy = 14;
    ctx.save();
    ctx.globalAlpha = 0.25;
    drawPixelRect(ctx, layout.roomLeftX, 4, layout.roomWidth, LOGICAL_HEIGHT - 4, '#140C09');
    ctx.restore();
    // Hanging brass chain
    drawPixelRect(ctx, cx - 10, 4, 1, 10, '#C4943A');
    drawPixelRect(ctx, cx + 10, 4, 1, 10, '#C4943A');
    // Sign frame
    drawPixelRect(ctx, sx, sy, signW, signH, '#26140D');
    drawPixelRect(ctx, sx + 1, sy + 1, signW - 2, signH - 2, '#A83A32');
    drawPixelRect(ctx, sx + 2, sy + 2, signW - 4, signH - 4, '#C84B3B');
    ctx.font = 'bold 7px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#26140D';
    ctx.fillText('CLOSED', cx + 0.5, sy + 7.5);
    ctx.fillStyle = '#FFF5E1';
    ctx.fillText('CLOSED', cx, sy + 7);
  }

  ctx.restore();

  if (state.overlayMode) {
    ctx.restore();
  }
}
