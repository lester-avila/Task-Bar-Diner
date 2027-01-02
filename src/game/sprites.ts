import { getStaffColorPreset } from './config';
import type {
  ArcadeCabinetTheme,
  BarDishType,
  DishType,
  StaffColorPresetId,
  UniformId,
  VipRegularType,
} from './types';

type PixelGrid = string[];
type Palette = Record<string, string>;

const WARM_OUTLINE = '#2C1D18';
const COOL_OUTLINE = '#24172B';

const spriteCache = new Map<string, HTMLCanvasElement>();

function buildSpriteCanvas(
  key: string,
  grid: PixelGrid,
  palette: Palette
): HTMLCanvasElement {
  const existing = spriteCache.get(key);
  if (existing) return existing;

  const height = grid.length;
  const width = grid[0]?.length ?? 1;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < height; y++) {
      const row = grid[y];
      for (let x = 0; x < row.length; x++) {
        const ch = row[x];
        if (ch === '.' || ch === ' ') continue;
        const color = palette[ch];
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  spriteCache.set(key, canvas);
  return canvas;
}

// ---------------------------------------------------------------------------
// DISH SPRITES (10x9 logical pixels)
// ---------------------------------------------------------------------------

const BURGER_GRID: PixelGrid = [
  '..oooooo..',
  '.obbsbsbo.',
  'obbbbbbbbo',
  'oggggggggo',
  'oyyyyyyyyo',
  'oppppppppo',
  '.obbbbbbo.',
  '..oooooo..',
];

const BURGER_PALETTE: Palette = {
  o: WARM_OUTLINE,
  b: '#E59B43',
  s: '#FFF1C9',
  g: '#59A94F',
  y: '#F7C948',
  p: '#7A3A24',
};

const RAMEN_GRID: PixelGrid = [
  '.....cc...',
  '..oo.c.o..',
  '.onnnweno.',
  'oonnrnnnoo',
  'ooorrrrooo',
  '.orrrrrro.',
  '.owwwwwwo.',
  '..orrrro..',
  '...oooo...',
];

const RAMEN_PALETTE: Palette = {
  o: WARM_OUTLINE,
  c: '#C88D55',
  n: '#F2CA66',
  w: '#FFF7E8',
  e: '#F28E36',
  r: '#C84737',
};

const COFFEE_GRID: PixelGrid = [
  '...s..s...',
  '....s.....',
  '.oooooo...',
  'owkkkkwoo.',
  'owkhhkwo.o',
  'owwwwwwoo.',
  '.owwwwwo..',
  'ooooooooo.',
  '.ooooooo..',
];

const COFFEE_PALETTE: Palette = {
  o: WARM_OUTLINE,
  s: '#FFF8EB',
  w: '#FAF1E1',
  k: '#5A3320',
  h: '#D8A273',
};

export function getDishSprite(dish: DishType): HTMLCanvasElement {
  if (dish === 'burger') {
    return buildSpriteCanvas('dish_burger', BURGER_GRID, BURGER_PALETTE);
  }
  if (dish === 'ramen') {
    return buildSpriteCanvas('dish_ramen', RAMEN_GRID, RAMEN_PALETTE);
  }
  return buildSpriteCanvas('dish_coffee', COFFEE_GRID, COFFEE_PALETTE);
}

// ---------------------------------------------------------------------------
// DISH DATA URLS (for crisp pixel icons inside the React Upgrades drawer)
// ---------------------------------------------------------------------------

export function getDishDataUrl(dish: DishType): string {
  const sprite = getDishSprite(dish);
  return sprite.toDataURL();
}

// ---------------------------------------------------------------------------
// CHEF SPRITES (12x18 logical pixels, tall puffy toque + wooden spoon/spatula)
// ---------------------------------------------------------------------------

const CHEF_IDLE_GRID: PixelGrid = [
  '...oooooo...',
  '..oWWWWWWo..',
  '.owwwWWwwwo.',
  '.owWwwwwWwo.',
  '.owwwwwwwwo.',
  '..oooooooo..',
  '..osssssso..',
  '..osekkeso..',
  '..ossppsso..',
  '...orrrro..U',
  '..owwrrwwouo',
  '.owwwbbwwwuo',
  '.owwwwwwWsu.',
  '.oswwwwwwso.',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..oooooooo..',
];

const CHEF_IDLE_BLINK_GRID: PixelGrid = [
  '...oooooo...',
  '..oWWWWWWo..',
  '.owwwWWwwwo.',
  '.owWwwwwWwo.',
  '.owwwwwwwwo.',
  '..oooooooo..',
  '..osssssso..',
  '..osssssso..',
  '..ossppsso..',
  '...orrrro..U',
  '..owwrrwwouo',
  '.owwwbbwwwuo',
  '.owwwwwwWsu.',
  '.oswwwwwwso.',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..oooooooo..',
];

const CHEF_WIPE_GRID: PixelGrid = [
  '...oooooo...',
  '..oWWWWWWo..',
  '.owwwWWwwwo.',
  '.owWwwwwWwo.',
  '.owwwwwwwwo.',
  '..oooooooo..',
  '.oosssssso..',
  '.ossekkeso..',
  '..ossppsso..',
  '..owrrrro...',
  '..owwrrwwo..',
  '..owwbbwwwo.',
  '..owwwwwWwo.',
  '..owwwwwwso.',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..oooooooo..',
];

const CHEF_COOK_A_GRID: PixelGrid = [
  '...oooooo...',
  '..oWWWWWWo..',
  '.owwwWWwwwo.',
  '.owWwwwwWwo.',
  '.owwwwwwwwo.',
  '..oooooooo..',
  '..osssssso..',
  '..osekkeso..',
  '..ossppsso..',
  '.U.orrrro...',
  '.uowwrrwwoo.',
  'oswwwbbwwwso',
  '.uowwwwwWwo.',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..oooooooo..',
];

const CHEF_COOK_B_GRID: PixelGrid = [
  '..oooooooo..',
  '.owwwWWwwwo.',
  '.owWwwwwWwo.',
  '.owwwwwwwwo.',
  '..owwwwwwo..',
  '..oooooooo..',
  '..osssssso..',
  '..osekkeso..',
  '..ossppsso.U',
  '...orrrro.Uo',
  '.oowwrrwwuuo',
  'oswwwbbwwwso',
  '.owwwwwwWwo.',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..oooooooo..',
];

const CHEF_PALETTE: Palette = {
  o: WARM_OUTLINE,
  w: '#FFFBF2',
  W: '#E5DCCB',
  s: '#F5C49E',
  e: WARM_OUTLINE,
  k: '#F5C49E',
  p: '#E89286',
  r: '#D44D3D',
  b: '#5C4438',
  u: '#A66A36',
  U: '#DF9D58',
};

const CHEF_SCARF_COLORS = ['#D44D3D', '#3D78A6', '#D99B29'];

const CHEF_UNIFORM_STYLES: Record<
  UniformId,
  { coat: string; shade: string; scarfOverride?: string }
> = {
  bistro: { coat: '#FFFBF2', shade: '#E5DCCB' },
  diner_red: { coat: '#FAF2E6', shade: '#E3CFC4', scarfOverride: '#C83E3B' },
  matcha: { coat: '#F1F7EE', shade: '#CBDCC4', scarfOverride: '#4E7C44' },
  gold: { coat: '#2D3F63', shade: '#22314F', scarfOverride: '#F2C75C' },
};

export function getChefSprite(
  cooking: boolean,
  frame: number,
  variant = 0,
  uniform: UniformId = 'bistro',
  customColor: StaffColorPresetId = 'classic',
  blinking = false,
  wiping = false
): HTMLCanvasElement {
  const poseKey = cooking
    ? frame % 2 === 1
      ? 'cook_b'
      : 'cook_a'
    : wiping
      ? 'wipe'
      : blinking
        ? 'blink'
        : 'idle';
  const grid =
    poseKey === 'cook_b'
      ? CHEF_COOK_B_GRID
      : poseKey === 'cook_a'
        ? CHEF_COOK_A_GRID
        : poseKey === 'wipe'
          ? CHEF_WIPE_GRID
          : poseKey === 'blink'
            ? CHEF_IDLE_BLINK_GRID
            : CHEF_IDLE_GRID;
  const vIdx = variant % CHEF_SCARF_COLORS.length;
  const style = CHEF_UNIFORM_STYLES[uniform] ?? CHEF_UNIFORM_STYLES.bistro;
  const preset = customColor !== 'classic' ? getStaffColorPreset(customColor) : null;
  const palette: Palette = {
    ...CHEF_PALETTE,
    w: style.coat,
    W: style.shade,
    r: preset ? preset.primary : (style.scarfOverride ?? CHEF_SCARF_COLORS[vIdx]),
    b: preset ? preset.primary : CHEF_PALETTE.b,
  };
  return buildSpriteCanvas(
    `chef_${poseKey}_${uniform}_${customColor}_v${vIdx}`,
    grid,
    palette
  );
}

// ---------------------------------------------------------------------------
// WAITER SPRITES (12x17 logical pixels, crisp vest, bow tie, notepad / raised tray)
// ---------------------------------------------------------------------------

const WAITER_IDLE_GRID: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '..ohhhhhho..',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '..owrwwrwo..',
  '..ovvrrvvo..',
  '.owvvwwvvwn.',
  '.osvwwwwvsn.',
  '..owwwwwwoN.',
  '..owwwwwwo..',
  '..oppppppo..',
  '..opp..ppo..',
  '..opp..ppo..',
  '..odd..ddo..',
  '..ooo..ooo..',
];

const WAITER_IDLE_BLINK_GRID: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '..ohhhhhho..',
  '..osssssso..',
  '..osssssso..',
  '..osssssso..',
  '..owrwwrwo..',
  '..ovvrrvvo..',
  '.owvvwwvvwn.',
  '.osvwwwwvsn.',
  '..owwwwwwoN.',
  '..owwwwwwo..',
  '..oppppppo..',
  '..opp..ppo..',
  '..opp..ppo..',
  '..odd..ddo..',
  '..ooo..ooo..',
];

const WAITER_WALK_A: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '..ohhhhhho..',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '..owrwwrwo..',
  '..ovvrrvvo..',
  '.owvvwwvvwn.',
  '.osvwwwwvsn.',
  '..owwwwwwoN.',
  '..owwwwwwo..',
  '..oppppppo..',
  '..opp..ppo..',
  '.opp....ppo.',
  '.odd....ddo.',
  '.ooo....ooo.',
];

const WAITER_WALK_B: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '..ohhhhhho..',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '..owrwwrwo..',
  '..ovvrrvvo..',
  '.owvvwwvvwn.',
  '.osvwwwwvsn.',
  '..owwwwwwoN.',
  '..owwwwwwo..',
  '..oppppppo..',
  '...oppppo...',
  '..opp..ppo..',
  '..odd..ddo..',
  '..ooo..ooo..',
];

const WAITER_CARRY_A: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '..ohhhhhho..',
  '..osssssso..',
  '..osesseso..',
  '..osssssso.s',
  '..owrwwrwows',
  '..ovvrrvvow.',
  '.owvvwwvvw..',
  '.osvwwwwvo..',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..oppppppo..',
  '..opp..ppo..',
  '.opp....ppo.',
  '.odd....ddo.',
  '.ooo....ooo.',
];

const WAITER_CARRY_B: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '..ohhhhhho..',
  '..osssssso..',
  '..osesseso..',
  '..osssssso.s',
  '..owrwwrwows',
  '..ovvrrvvow.',
  '.owvvwwvvw..',
  '.osvwwwwvo..',
  '..owwwwwwo..',
  '..owwwwwwo..',
  '..oppppppo..',
  '...oppppo...',
  '..opp..ppo..',
  '..odd..ddo..',
  '..ooo..ooo..',
];

const WAITER_PALETTE: Palette = {
  o: WARM_OUTLINE,
  h: '#4B2E22',
  s: '#F2C099',
  e: WARM_OUTLINE,
  w: '#FFF9F0',
  r: '#C84438',
  v: '#375A52',
  p: '#2F3640',
  d: WARM_OUTLINE,
  n: '#FFFDF5',
  N: '#C4B399',
};

const WAITER_VEST_VARIANTS = [
  { vest: '#375A52', tie: '#C84438', hair: '#4B2E22' },
  { vest: '#7D3542', tie: '#E5B852', hair: '#2B2220' },
  { vest: '#374C75', tie: '#D96B4B', hair: '#7A4C2C' },
];

const WAITER_UNIFORM_STYLES: Record<
  UniformId,
  { vest?: string; tie?: string; shirt: string; pants: string }
> = {
  bistro: { shirt: '#FFF9F0', pants: '#2F3640' },
  diner_red: { vest: '#9E3439', tie: '#F2C75C', shirt: '#FFF6E8', pants: '#3B2828' },
  matcha: { vest: '#5E8550', tie: '#FAF0DF', shirt: '#F7FAF2', pants: '#3A3A32' },
  gold: { vest: '#2D3F63', tie: '#F4C95D', shirt: '#EEF3FA', pants: '#1F2A3F' },
};

export function getWaiterSprite(
  frame: number,
  variant = 0,
  uniform: UniformId = 'bistro',
  customColor: StaffColorPresetId = 'classic',
  carrying = false,
  blinking = false,
  idle = false
): HTMLCanvasElement {
  const isB = frame % 2 === 1;
  const poseKey = carrying
    ? isB
      ? 'carry_b'
      : 'carry_a'
    : idle
      ? blinking
        ? 'idle_blink'
        : 'idle'
      : isB
        ? 'walk_b'
        : 'walk_a';
  const grid =
    poseKey === 'carry_b'
      ? WAITER_CARRY_B
      : poseKey === 'carry_a'
        ? WAITER_CARRY_A
        : poseKey === 'idle_blink'
          ? WAITER_IDLE_BLINK_GRID
          : poseKey === 'idle'
            ? WAITER_IDLE_GRID
            : poseKey === 'walk_b'
              ? WAITER_WALK_B
              : WAITER_WALK_A;
  const vIdx = variant % WAITER_VEST_VARIANTS.length;
  const style = WAITER_VEST_VARIANTS[vIdx];
  const theme = WAITER_UNIFORM_STYLES[uniform] ?? WAITER_UNIFORM_STYLES.bistro;
  const preset = customColor !== 'classic' ? getStaffColorPreset(customColor) : null;
  const palette: Palette = {
    ...WAITER_PALETTE,
    v: preset ? preset.primary : (theme.vest ?? style.vest),
    r: preset ? preset.accent : (theme.tie ?? style.tie),
    w: theme.shirt,
    p: theme.pants,
    h: style.hair,
  };
  return buildSpriteCanvas(
    `waiter_${poseKey}_${uniform}_${customColor}_v${vIdx}`,
    grid,
    palette
  );
}

// ---------------------------------------------------------------------------
// CUSTOMER SPRITES (6 distinct retro silhouettes: hoodie, ponytail, beanie,
// glasses+bob, beret+scarf, chunky scarf + sweater)
// ---------------------------------------------------------------------------

type CustomerSilhouetteId = 'hoodie' | 'ponytail' | 'beanie' | 'glasses' | 'beret' | 'scarf';

interface CustomerAppearance {
  silhouette: CustomerSilhouetteId;
  hair: string;
  skin: string;
  shirt: string;
  shirtShade: string;
  pants: string;
  accent: string;
  accentShade: string;
}

const CUSTOMER_VARIANTS: CustomerAppearance[] = [
  {
    silhouette: 'hoodie',
    hair: '#5A3624',
    skin: '#F5C49E',
    shirt: '#D96B4B',
    shirtShade: '#B64F34',
    pants: '#3E556B',
    accent: '#F5D5A8',
    accentShade: '#C49A64',
  },
  {
    silhouette: 'ponytail',
    hair: '#2B2220',
    skin: '#D69A72',
    shirt: '#4A8C7D',
    shirtShade: '#356B5E',
    pants: '#443934',
    accent: '#F4C864',
    accentShade: '#D19D3A',
  },
  {
    silhouette: 'beanie',
    hair: '#D49A48',
    skin: '#F8CEAA',
    shirt: '#5A78A8',
    shirtShade: '#425B84',
    pants: '#4C3D34',
    accent: '#C84A3E',
    accentShade: '#963028',
  },
  {
    silhouette: 'glasses',
    hair: '#7A3E30',
    skin: '#F1BC96',
    shirt: '#E2A83E',
    shirtShade: '#BE8628',
    pants: '#3A4654',
    accent: '#A8E4F0',
    accentShade: '#3D2A24',
  },
  {
    silhouette: 'beret',
    hair: '#3A2E3A',
    skin: '#B97C56',
    shirt: '#9D6288',
    shirtShade: '#7B4869',
    pants: '#3B3635',
    accent: '#E5C687',
    accentShade: '#C29C54',
  },
  {
    silhouette: 'scarf',
    hair: '#8D8680',
    skin: '#F4C5A2',
    shirt: '#6B8E55',
    shirtShade: '#506F3D',
    pants: '#4D3C30',
    accent: '#E2695A',
    accentShade: '#F7DFB2',
  },
];

// Top 11 rows (head + torso) per distinct silhouette, paired cleanly with walking/seated legs
const CUST_TOP_SILHOUETTES: Record<CustomerSilhouetteId, { normal: PixelGrid; blink: PixelGrid }> = {
  // 0: Tousled hair + cozy hoodie collar & drawstring
  hoodie: {
    normal: [
      '..oo.oooo...',
      '.ohhhhhhho..',
      '.ohhhhhhhho.',
      '..osssssso..',
      '..osesseso..',
      '..osssssso..',
      '.oTTttttTTo.',
      '.otTaTTaTto.',
      '.osttTTttso.',
      '..otTTTTto..',
    ],
    blink: [
      '..oo.oooo...',
      '.ohhhhhhho..',
      '.ohhhhhhhho.',
      '..osssssso..',
      '..osssssso..',
      '..osssssso..',
      '.oTTttttTTo.',
      '.otTaTTaTto.',
      '.osttTTttso.',
      '..otTTTTto..',
    ],
  },
  // 1: Side ponytail sticking out + cardigan over cream tee
  ponytail: {
    normal: [
      '...oooooo...',
      '.oohhhhhho..',
      'ohahhhhhhho.',
      'ohosssssso..',
      '.oosesseso..',
      '..osssssso..',
      '..ottAAtto..',
      '.otttAAttto.',
      '.osttAAttso.',
      '..otttttto..',
    ],
    blink: [
      '...oooooo...',
      '.oohhhhhho..',
      'ohahhhhhhho.',
      'ohosssssso..',
      '.oosssssso..',
      '..osssssso..',
      '..ottAAtto..',
      '.otttAAttto.',
      '.osttAAttso.',
      '..otttttto..',
    ],
  },
  // 2: Tall cuffed knit beanie with top pom-pom
  beanie: {
    normal: [
      '....oaa.....',
      '..oaaaaaao..',
      '.oaAaaaaAao.',
      '..osssssso..',
      '..osesseso..',
      '..osssssso..',
      '..otttttto..',
      '.otTTTTTTto.',
      '.ostttttso..',
      '..otttttto..',
    ],
    blink: [
      '....oaa.....',
      '..oaaaaaao..',
      '.oaAaaaaAao.',
      '..osssssso..',
      '..osssssso..',
      '..osssssso..',
      '..otttttto..',
      '.otTTTTTTto.',
      '.ostttttso..',
      '..otttttto..',
    ],
  },
  // 3: Curly bob + crisp eyeglasses frames across eyes
  glasses: {
    normal: [
      '..oooooooo..',
      '.ohhhhhhhho.',
      '.ohssssssho.',
      '.ohAeaAeAho.',
      '.ohssssssho.',
      '..osssssso..',
      '..otttttto..',
      '.otttTTttto.',
      '.osttTTttso.',
      '..otttttto..',
    ],
    blink: [
      '..oooooooo..',
      '.ohhhhhhhho.',
      '.ohssssssho.',
      '.ohAsAAAsHo.'.replace('H', 'h'),
      '.ohssssssho.',
      '..osssssso..',
      '..otttttto..',
      '.otttTTttto.',
      '.osttTTttso.',
      '..otttttto..',
    ],
  },
  // 4: Angled cozy beret + trim collar
  beret: {
    normal: [
      '.oooooooo...',
      'oaaAaaaaao..',
      '.ohhhhhhhho.',
      '..osssssso..',
      '..osesseso..',
      '..osssssso..',
      '..oaAaaAao..',
      '.otttTTttto.',
      '.osttTTttso.',
      '..otttttto..',
    ],
    blink: [
      '.oooooooo...',
      'oaaAaaaaao..',
      '.ohhhhhhhho.',
      '..osssssso..',
      '..osssssso..',
      '..osssssso..',
      '..oaAaaAao..',
      '.otttTTttto.',
      '.osttTTttso.',
      '..otttttto..',
    ],
  },
  // 5: Chunky draped knit scarf with dangling tail
  scarf: {
    normal: [
      '...oooooo...',
      '..ohhhhhho..',
      '.ohhhhhhhho.',
      '..osssssso..',
      '..osesseso..',
      '..osssssso..',
      '.oaaAaaAaao.',
      '.otttaAttto.',
      '.osttAaTtso.',
      '..otttaTto..',
    ],
    blink: [
      '...oooooo...',
      '..ohhhhhho..',
      '.ohhhhhhhho.',
      '..osssssso..',
      '..osssssso..',
      '..osssssso..',
      '.oaaAaaAaao.',
      '.otttaAttto.',
      '.osttAaTtso.',
      '..otttaTto..',
    ],
  },
};

const CUST_LEGS_WALK_A: PixelGrid = [
  '..oppppppo..',
  '..opp..ppo..',
  '.opp....ppo.',
  '.odd....ddo.',
  '.ooo....ooo.',
];

const CUST_LEGS_WALK_B: PixelGrid = [
  '..oppppppo..',
  '...oppppo...',
  '..opp..ppo..',
  '..odd..ddo..',
  '..ooo..ooo..',
];

const CUST_LEGS_SEATED: PixelGrid = [
  '..oppppppo..',
  '..oppppppo..',
];

export const CUSTOMER_VARIANT_COUNT = CUSTOMER_VARIANTS.length;

export function getCustomerSprite(
  variant: number,
  pose: 'walkA' | 'walkB' | 'seated' | 'blink',
  vipRegular?: VipRegularType
): HTMLCanvasElement {
  const v = CUSTOMER_VARIANTS[variant % CUSTOMER_VARIANTS.length];
  // Named VIP Regulars get bespoke readable base silhouettes (dark hoodie + glasses for Sleepy Dev, beret for Critic, chunky scarf for Cozy Regular)
  const silhouette: CustomerSilhouetteId =
    vipRegular === 'sleepy_dev'
      ? 'glasses'
      : vipRegular === 'food_critic'
        ? 'beret'
        : vipRegular === 'cozy_regular'
          ? 'scarf'
          : v.silhouette;

  const top =
    pose === 'blink'
      ? CUST_TOP_SILHOUETTES[silhouette].blink
      : CUST_TOP_SILHOUETTES[silhouette].normal;
  const legs =
    pose === 'walkA'
      ? CUST_LEGS_WALK_A
      : pose === 'walkB'
        ? CUST_LEGS_WALK_B
        : CUST_LEGS_SEATED;
  const grid = [...top, ...legs];

  const palette: Palette =
    vipRegular === 'sleepy_dev'
      ? {
          o: WARM_OUTLINE,
          h: '#232B3A',
          s: '#F2C6A2',
          e: WARM_OUTLINE,
          t: '#263042',
          T: '#1A2130',
          p: '#202634',
          d: '#1B1618',
          a: '#8EEBFF',
          A: '#232B3A',
        }
      : vipRegular === 'food_critic'
        ? {
            o: WARM_OUTLINE,
            h: '#453538',
            s: '#F5C9A6',
            e: WARM_OUTLINE,
            t: '#5B3846',
            T: '#412531',
            p: '#2F2830',
            d: '#281C1B',
            a: '#C43B45',
            A: '#F5D376',
          }
        : vipRegular === 'cozy_regular'
          ? {
              o: WARM_OUTLINE,
              h: '#6E4730',
              s: '#F5C49E',
              e: WARM_OUTLINE,
              t: '#5C8256',
              T: '#43633F',
              p: '#493B32',
              d: '#3A2821',
              a: '#E8737E',
              A: '#FFF1C9',
            }
          : {
              o: WARM_OUTLINE,
              h: v.hair,
              s: v.skin,
              e: WARM_OUTLINE,
              t: v.shirt,
              T: v.shirtShade,
              p: v.pants,
              d: '#3A2821',
              a: v.accent,
              A: v.accentShade,
            };

  const cacheKey = vipRegular
    ? `cust_vip_${vipRegular}_${pose}`
    : `cust_${variant % CUSTOMER_VARIANTS.length}_${pose}`;
  return buildSpriteCanvas(cacheKey, grid, palette);
}

// ---------------------------------------------------------------------------
// DECOR SPRITES
// ---------------------------------------------------------------------------

const PLANT_GRID: PixelGrid = [
  '....oo..oo....',
  '...oLLooLLo...',
  '..oLggLLggLo..',
  '.oLggGGGGggLo.',
  '.oGggGggGggGo.',
  '..oGGggggGGo..',
  '...ooGGGGoo...',
  '..oooooooooo..',
  '..oPPPPPPPPo..',
  '...oPPppPPo...',
  '...oPPppPPo...',
  '...oPPppPPo...',
  '....oooooo....',
];

const PLANT_PALETTE: Palette = {
  o: WARM_OUTLINE,
  L: '#78BF5A',
  g: '#4F9A44',
  G: '#377336',
  P: '#C96A44',
  p: '#9F4D2D',
};

export function getPlantSprite(): HTMLCanvasElement {
  return buildSpriteCanvas('decor_plant', PLANT_GRID, PLANT_PALETTE);
}

const JUKEBOX_GRID: PixelGrid = [
  '....oooooooo....',
  '..ooYYYYYYYYoo..',
  '.oYYooooooooYYo.',
  '.oYoCCCCCCCCoYo.',
  'oYYoCccCCccCoYYo',
  'oRoCccccccccCoRo',
  'oRoCccWWWWccCoRo',
  'oRoCccWddWccCoRo',
  'oBoCccccccccCoBo',
  'oBoCooooooooCoBo',
  'oBooGGGGGGGGooBo',
  'oWwoGggggggGoWwo',
  'oWwoGggggggGoWwo',
  'oWwoGggggggGoWwo',
  'oWwoGGGGGGGGowWo',
  'oWWooooooooooWWo',
  '.ooWWWWWWWWWWoo.',
  '..oooooooooooo..',
];

const JUKEBOX_PALETTE_A: Palette = {
  o: WARM_OUTLINE,
  Y: '#FFDC6B',
  R: '#FF7557',
  B: '#62D6C8',
  C: '#493129',
  c: '#744D3D',
  W: '#C98A4B',
  w: '#9A6030',
  d: WARM_OUTLINE,
  G: '#E2C383',
  g: '#9E7740',
};

const JUKEBOX_PALETTE_B: Palette = {
  o: WARM_OUTLINE,
  Y: '#FF9159',
  R: '#62D6C8',
  B: '#FFDC6B',
  C: '#493129',
  c: '#744D3D',
  W: '#C98A4B',
  w: '#9A6030',
  d: WARM_OUTLINE,
  G: '#E2C383',
  g: '#9E7740',
};

export function getJukeboxSprite(frame: number): HTMLCanvasElement {
  const isB = frame % 2 === 1;
  return buildSpriteCanvas(
    isB ? 'decor_jukebox_b' : 'decor_jukebox_a',
    JUKEBOX_GRID,
    isB ? JUKEBOX_PALETTE_B : JUKEBOX_PALETTE_A
  );
}

// ---------------------------------------------------------------------------
// CLEANING ROBOT SPRITE (12x10 cute rounded dome bot + blinking antenna LED)
// ---------------------------------------------------------------------------

const ROBOT_GRID_A: PixelGrid = [
  '.....oo.....',
  '....oLLo....',
  '.....oo.....',
  '..oooooooo..',
  '.owwwwwwwwo.',
  'owwDDggDDwwo',
  'owwwWWWWwwwo',
  'obbbbbbbbbbo',
  '.oBooooooBo.',
  '..oo.oo.oo..',
];

const ROBOT_GRID_B: PixelGrid = [
  '.....oo.....',
  '....oLLo....',
  '.....oo.....',
  '..oooooooo..',
  '.owwwwwwwwo.',
  'owwDDggDDwwo',
  'owwwWWWWwwwo',
  'obbbbbbbbbbo',
  '..oBooooBo..',
  '...oo..oo...',
];

export function getRobotSprite(
  frame: number,
  cleaning: boolean,
  needsRepair: boolean,
  level = 1,
  ledBlink = false,
  variant: 0 | 1 = 0
): HTMLCanvasElement {
  const isB = frame % 2 === 1;
  const body =
    variant === 1
      ? level >= 5
        ? '#F0A458'
        : level >= 4
          ? '#9EE6B8'
          : level >= 3
            ? '#C9C0F0'
            : '#F5E4D0'
      : level >= 5
        ? '#E6B85C'
        : level >= 4
          ? '#8FE3D8'
          : level >= 3
            ? '#B4DDF0'
            : '#FAF3E6';
  const bodyShade =
    variant === 1
      ? level >= 5
        ? '#CF8036'
        : level >= 4
          ? '#72C290'
          : level >= 3
            ? '#A298D4'
            : '#DEC4A6'
      : level >= 5
        ? '#C9963A'
        : level >= 4
          ? '#6BC4BA'
          : level >= 3
            ? '#8FBDD6'
            : '#E3D7C3';
  const band =
    variant === 1
      ? level >= 5
        ? '#2E6E64'
        : level >= 3
          ? '#684A96'
          : '#B84A39'
      : level >= 5
        ? '#35486B'
        : level >= 3
          ? '#3A6B7A'
          : '#4B6B64';
  // Green blinking LED when actively cleaning, soft amber/cyan when idle, red/orange when needs repair
  const light = needsRepair
    ? ledBlink
      ? '#FF614E'
      : '#FFB347'
    : cleaning
      ? ledBlink
        ? '#B4FFA0'
        : '#6AD158'
      : variant === 1
        ? ledBlink
          ? '#9CF5E6'
          : '#58C4B8'
        : ledBlink
          ? '#FFE494'
          : '#E8AC4A';

  const palette: Palette = {
    o: WARM_OUTLINE,
    L: light,
    w: body,
    W: bodyShade,
    D: '#243038',
    g: needsRepair
      ? '#FF7557'
      : cleaning
        ? '#88F5A6'
        : variant === 1
          ? '#FFD166'
          : '#74D8D0',
    b: band,
    B: cleaning ? '#88F5A6' : variant === 1 ? '#E8B872' : '#8E99A0',
  };

  return buildSpriteCanvas(
    `robot_v${variant}_${isB ? 'b' : 'a'}_${cleaning ? 'c' : 'i'}_${needsRepair ? 'w' : 'ok'}_${ledBlink ? '1' : '0'}_l${level}`,
    isB ? ROBOT_GRID_B : ROBOT_GRID_A,
    palette
  );
}

const RAT_GRID_A: PixelGrid = [
  '.....o.o..',
  '....oepo..',
  '...oggggo.',
  'ttoggggggo',
  '.ooggGGggo',
  '..o..oo..o',
];

const RAT_GRID_B: PixelGrid = [
  '.....o.o..',
  '....oepo..',
  '...oggggo.',
  '.toggggggo',
  't.oggGGggo',
  '...o.oo.o.',
];

const RAT_PALETTE: Palette = {
  o: WARM_OUTLINE,
  g: '#8C847E',
  G: '#6D6560',
  e: WARM_OUTLINE,
  p: '#E69EA0',
  t: '#D68B8E',
};

export function getRatSprite(frame: number): HTMLCanvasElement {
  const isB = frame % 2 === 1;
  return buildSpriteCanvas(
    isB ? 'pest_rat_b' : 'pest_rat_a',
    isB ? RAT_GRID_B : RAT_GRID_A,
    RAT_PALETTE
  );
}

const INSECT_GRID_A: PixelGrid = [
  'a...a.',
  '.ooo..',
  'obBbo.',
  '.obbo.',
  'o.o.o.',
];

const INSECT_GRID_B: PixelGrid = [
  '.a.a..',
  '.ooo..',
  'obBbo.',
  'o.b.o.',
  '..o..o',
];

const INSECT_PALETTE: Palette = {
  o: WARM_OUTLINE,
  b: '#5C3422',
  B: '#8C4F2F',
  a: '#7A4B31',
};

export function getInsectSprite(frame: number): HTMLCanvasElement {
  const isB = frame % 2 === 1;
  return buildSpriteCanvas(
    isB ? 'pest_insect_b' : 'pest_insect_a',
    isB ? INSECT_GRID_B : INSECT_GRID_A,
    INSECT_PALETTE
  );
}

const EXT_WALK_A: PixelGrid = [
  '...oooooo...',
  '..oyyyyyyo..',
  '.oyyYYYYyyo.',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '.ooyYYYYyoo.',
  'otoyYYYYyogo',
  'otoyyggyyooo',
  'otoyYYYYyo..',
  '..oppppppo..',
  '..opp..ppo..',
  '..opp..ppo..',
  '..odd..ddo..',
  '..ooo..ooo..',
];

const EXT_WALK_B: PixelGrid = [
  '...oooooo...',
  '..oyyyyyyo..',
  '.oyyYYYYyyo.',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '.ooyYYYYyoo.',
  'otoyYYYYyogo',
  'otoyyggyyooo',
  'otoyYYYYyo..',
  '..oppppppo..',
  '...oppppo...',
  '..opp..ppo..',
  '.odd....ddo.',
  '.ooo....ooo.',
];

const EXT_SPRAY: PixelGrid = [
  '...oooooo...',
  '..oyyyyyyo..',
  '.oyyYYYYyyo.',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '.ooyYYYYyoo.',
  'otoyYYYYyggm',
  'otoyyggyyooo',
  'otoyYYYYyo..',
  '..oppppppo..',
  '..opp..ppo..',
  '..opp..ppo..',
  '..odd..ddo..',
  '..ooo..ooo..',
];

export function getExterminatorSprite(
  frame: number,
  spraying: boolean,
  needsRepair: boolean,
  variant = 0
): HTMLCanvasElement {
  const isB = frame % 2 === 1;
  const suit = variant % 2 === 0 ? '#E6B84B' : '#85AD5E';
  const suitShade = variant % 2 === 0 ? '#C99632' : '#61873E';
  const palette: Palette = {
    o: WARM_OUTLINE,
    y: suit,
    Y: suitShade,
    s: '#F5C49E',
    e: WARM_OUTLINE,
    t: needsRepair ? '#D95D48' : '#3C8A7A',
    g: needsRepair ? '#FF7557' : '#73D9B5',
    m: '#C4FFE2',
    p: '#3D3C38',
    d: WARM_OUTLINE,
  };
  const grid = spraying ? EXT_SPRAY : isB ? EXT_WALK_B : EXT_WALK_A;
  return buildSpriteCanvas(
    `ext_${spraying ? 's' : isB ? 'b' : 'a'}_${needsRepair ? 'w' : 'ok'}_v${variant % 2}`,
    grid,
    palette
  );
}

// ---------------------------------------------------------------------------
// TEMP CLEANER SPRITE (12x15 cute janitor wearing teal cap & sweeping mop)
// ---------------------------------------------------------------------------

const CLEANER_WALK_A: PixelGrid = [
  '...oooooo...',
  '..occcccco..',
  '.occCCCCcco.',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '..oaawwaao..',
  '.osawwwwasb.',
  '..oawwwwab..',
  '..oaaaaaao..',
  '..opp..ppmm.',
  '..opp..pp...',
  '..odd..dd...',
  '..ooo..oo...',
];

const CLEANER_WALK_B: PixelGrid = [
  '...oooooo...',
  '..occcccco..',
  '.occCCCCcco.',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '..oaawwaao..',
  '.osawwwwasb.',
  '..oawwwwab..',
  '..oaaaaaao..',
  '...oppppo...',
  '..opp..ppmm.',
  '.odd....dd..',
  '.ooo....oo..',
];

const CLEANER_SWEEP: PixelGrid = [
  '...oooooo...',
  '..occcccco..',
  '.occCCCCcco.',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '..oaawwaao..',
  '..sawwwwasb.',
  '..oawwwwabb.',
  '..oaaaaaao..',
  '..opp..ppbm.',
  '..opp..ppmm.',
  '..odd..ddmm.',
  '..ooo..oooo.',
];

const CLEANER_PALETTE: Palette = {
  o: WARM_OUTLINE,
  c: '#3C8A9E',
  C: '#296575',
  s: '#F5C49E',
  e: WARM_OUTLINE,
  a: '#53A8BD',
  w: '#FAF4E8',
  p: '#3F4A52',
  d: WARM_OUTLINE,
  b: '#A67241',
  m: '#E9C46A',
};

export function getCleanerSprite(
  frame: number,
  cleaning: boolean
): HTMLCanvasElement {
  const isB = frame % 2 === 1;
  const grid = cleaning
    ? isB
      ? CLEANER_SWEEP
      : CLEANER_WALK_A
    : isB
      ? CLEANER_WALK_B
      : CLEANER_WALK_A;
  return buildSpriteCanvas(
    `cleaner_${cleaning ? 'c' : 'w'}_${isB ? 'b' : 'a'}`,
    grid,
    CLEANER_PALETTE
  );
}

// ---------------------------------------------------------------------------
// 2ND FLOOR BAR DRINKS, COCKTAILS & FINGERFOODS (10x9 logical pixels)
// ---------------------------------------------------------------------------

const CRAFT_BEER_GRID: PixelGrid = [
  '..oooooo..',
  '.owwwwwwo.',
  '.oWWWWWWo.',
  '.oayyyyaoo',
  '.oayyyya.o',
  '.oayyyyaoo',
  '.oaaaaaao.',
  '..oooooo..',
  '..........',
];

const CRAFT_BEER_PALETTE: Palette = {
  o: WARM_OUTLINE,
  w: '#FFFDF7',
  W: '#F2E5C9',
  a: '#C97B22',
  y: '#F4BC3F',
};

const MOJITO_GRID: PixelGrid = [
  '.....g.o..',
  '...ogg.o..',
  '..oooooo..',
  '.ocgllgco.',
  '.ocllllco.',
  '.oclgglco.',
  '..ocllco..',
  '..oooooo..',
  '..........',
];

const MOJITO_PALETTE: Palette = {
  o: WARM_OUTLINE,
  g: '#4AA864',
  l: '#9CF5C4',
  c: '#DCF7EE',
};

const FRIES_GRID: PixelGrid = [
  '..y.y.y...',
  '.oyoyoyoo.',
  '.oyyyyyyo.',
  '.oorrrroo.',
  '.orRRRRro.',
  '.orrrrrro.',
  '..orrrro..',
  '...oooo...',
  '..........',
];

const FRIES_PALETTE: Palette = {
  o: WARM_OUTLINE,
  y: '#FAD04E',
  r: '#C84438',
  R: '#F2B84B',
};

const NEGRONI_GRID: PixelGrid = [
  '......o...',
  '.oooooooo.',
  '.ocrrrrCo.',
  '..ocrrCo..',
  '...occo...',
  '....oo....',
  '....oo....',
  '..oooooo..',
  '..........',
];

const NEGRONI_PALETTE: Palette = {
  o: WARM_OUTLINE,
  c: '#F5E7E9',
  r: '#E34B61',
  C: '#F79A52',
};

const WINGS_GRID: PixelGrid = [
  '..........',
  '..oooooo..',
  '.obBBBbbo.',
  'obBbbbbBbo',
  'owbbbbbbwo',
  '.owwwwwwo.',
  '..oooooo..',
  '..........',
  '..........',
];

const WINGS_PALETTE: Palette = {
  o: WARM_OUTLINE,
  b: '#C95E2C',
  B: '#EB8F44',
  w: '#FAF1E1',
};

const SLIDERS_GRID: PixelGrid = [
  '...o..o...',
  '.ooyyoo...',
  'obbbbbbo..',
  'ogppppgo..',
  '.obbbbooo.',
  '.ooooobbo.',
  '....ogpgo.',
  '....ooooo.',
  '..........',
];

const SLIDERS_PALETTE: Palette = {
  o: WARM_OUTLINE,
  y: '#F7C948',
  b: '#E59B43',
  g: '#59A94F',
  p: '#8A3E28',
};

export function getBarDishSprite(dish: BarDishType): HTMLCanvasElement {
  if (dish === 'craft_beer') {
    return buildSpriteCanvas('bar_craft_beer', CRAFT_BEER_GRID, CRAFT_BEER_PALETTE);
  }
  if (dish === 'mojito') {
    return buildSpriteCanvas('bar_mojito', MOJITO_GRID, MOJITO_PALETTE);
  }
  if (dish === 'fries') {
    return buildSpriteCanvas('bar_fries', FRIES_GRID, FRIES_PALETTE);
  }
  if (dish === 'negroni') {
    return buildSpriteCanvas('bar_negroni', NEGRONI_GRID, NEGRONI_PALETTE);
  }
  if (dish === 'wings') {
    return buildSpriteCanvas('bar_wings', WINGS_GRID, WINGS_PALETTE);
  }
  return buildSpriteCanvas('bar_sliders', SLIDERS_GRID, SLIDERS_PALETTE);
}

export function getBarDishDataUrl(dish: BarDishType): string {
  return getBarDishSprite(dish).toDataURL();
}

// ---------------------------------------------------------------------------
// TEMP REPAIRMAN SPRITE (12x15 friendly handyman in overalls with wrench)
// ---------------------------------------------------------------------------

const REPAIRMAN_WALK_A: PixelGrid = [
  '...oooooo...',
  '..orrrrrro..',
  '.orrRRRRrro.',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '..obboobbo..',
  '.osbbyybbso.',
  '..obbbbbbw..',
  '..obbbbbbw..',
  '..obb..bbo..',
  '..obb..bbo..',
  '..odd..ddo..',
  '..ooo..ooo..',
];

const REPAIRMAN_WALK_B: PixelGrid = [
  '...oooooo...',
  '..orrrrrro..',
  '.orrRRRRrro.',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '..obboobbo..',
  '.osbbyybbso.',
  '..obbbbbbw..',
  '..obbbbbbo..',
  '...obbbbo...',
  '..obb..bbo..',
  '.odd....ddo.',
  '.ooo....ooo.',
];

const REPAIRMAN_WORK: PixelGrid = [
  '...oooooo...',
  '..orrrrrro..',
  '.orrRRRRrro.',
  '..osssssso..',
  '..osesseso..',
  '..osssssso..',
  '..obboobbo..',
  '.osbbyybbsw.',
  '..obbbbbbbww',
  '..obbbbbbo..',
  '..obb..bbo..',
  '..obb..bbo..',
  '..odd..ddo..',
  '..ooo..ooo..',
];

const REPAIRMAN_PALETTE: Palette = {
  o: WARM_OUTLINE,
  r: '#D97B29',
  R: '#A65416',
  s: '#F5C49E',
  e: WARM_OUTLINE,
  b: '#3B6496',
  y: '#F4C95D',
  w: '#CBD5DE',
  d: '#3B281E',
};

export function getRepairmanSprite(
  frame: number,
  repairing: boolean
): HTMLCanvasElement {
  const isB = frame % 2 === 1;
  const grid = repairing
    ? isB
      ? REPAIRMAN_WORK
      : REPAIRMAN_WALK_A
    : isB
      ? REPAIRMAN_WALK_B
      : REPAIRMAN_WALK_A;
  return buildSpriteCanvas(
    `repairman_${repairing ? 'r' : 'w'}_${isB ? 'b' : 'a'}`,
    grid,
    REPAIRMAN_PALETTE
  );
}

// ---------------------------------------------------------------------------
// 2ND FLOOR BARTENDER SPRITE (12x15 sharp bar vest + shaker)
// ---------------------------------------------------------------------------

const BARTENDER_IDLE_GRID: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '..ohhhhhho..',
  '..osssssso..',
  '..osesseso..',
  '..ossppsso..',
  '...owrrwo...',
  '..ovvvvvvo..',
  '.owvvwwvvwo.',
  '.osvwwwwvso.',
  '..ovvvvvvo..',
  '..ovvvvvvo..',
  '..ovvvvvvo..',
];

const BARTENDER_BLINK_GRID: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '..ohhhhhho..',
  '..osssssso..',
  '..osssssso..',
  '..ossppsso..',
  '...owrrwo...',
  '..ovvvvvvo..',
  '.owvvwwvvwo.',
  '.osvwwwwvso.',
  '..ovvvvvvo..',
  '..ovvvvvvo..',
  '..ovvvvvvo..',
];

const BARTENDER_WIPE_GRID: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '..ohhhhhho..',
  '.oosssssso..',
  '.ossesseso..',
  '..ossppsso..',
  '..owwrrwo...',
  '..ovvvvvvo..',
  '..ovvwwvvwo.',
  '..ovwwwwvso.',
  '..ovvvvvvo..',
  '..ovvvvvvo..',
  '..ovvvvvvo..',
];

const BARTENDER_SHAKE_GRID: PixelGrid = [
  '...oooooo..c',
  '..ohhhhhhocc',
  '..ohhhhhhocc',
  '..ossssssosc',
  '..osessesoo.',
  '..ossppsso..',
  '...owrrwo...',
  '..ovvvvvvo..',
  '.owvvwwvvwo.',
  '.osvwwwwvwo.',
  '..ovvvvvvo..',
  '..ovvvvvvo..',
  '..ovvvvvvo..',
];

const BARTENDER_VARIANTS = [
  { hair: '#2D2024', vest: '#4A2B4F', tie: '#F2C75C' },
  { hair: '#6E3F24', vest: '#274E59', tie: '#FF8566' },
];

export function getBartenderSprite(
  mixing: boolean,
  frame: number,
  variant = 0,
  blinking = false,
  wiping = false
): HTMLCanvasElement {
  const isShake = mixing && frame % 2 === 1;
  const poseKey = isShake ? 'mix' : !mixing && wiping ? 'wipe' : !mixing && blinking ? 'blink' : 'idle';
  const grid =
    poseKey === 'mix'
      ? BARTENDER_SHAKE_GRID
      : poseKey === 'wipe'
        ? BARTENDER_WIPE_GRID
        : poseKey === 'blink'
          ? BARTENDER_BLINK_GRID
          : BARTENDER_IDLE_GRID;
  const v = BARTENDER_VARIANTS[variant % BARTENDER_VARIANTS.length];
  const palette: Palette = {
    o: COOL_OUTLINE,
    h: v.hair,
    s: '#F2C099',
    e: COOL_OUTLINE,
    p: '#E89286',
    w: '#FAF4EC',
    r: v.tie,
    v: v.vest,
    c: '#D8E5EE',
  };
  return buildSpriteCanvas(
    `bartender_${poseKey}_v${variant % BARTENDER_VARIANTS.length}`,
    grid,
    palette
  );
}

// ---------------------------------------------------------------------------
// NEW FLOOR 1 DECOR SPRITES
// ---------------------------------------------------------------------------

const AQUARIUM_GRID_A: PixelGrid = [
  'oooooooooooo',
  'owbbbbbbbbwo',
  'obBbbffbbbBo',
  'obbbbfbbgbbo',
  'obgbbbbbggbo',
  'osssssssssso',
  'oooooooooooo',
];

const AQUARIUM_GRID_B: PixelGrid = [
  'oooooooooooo',
  'owbbbbbbbbwo',
  'obbbBbbffBbo',
  'obgbbbbbfggo',
  'obggbbbbbgbo',
  'osssssssssso',
  'oooooooooooo',
];

const AQUARIUM_PALETTE: Palette = {
  o: '#3D2618',
  w: '#D9FAFF',
  b: '#2E7FA3',
  B: '#66C9E8',
  f: '#FF8D4F',
  g: '#4CA86B',
  s: '#D6B982',
};

export function getAquariumSprite(frame: number): HTMLCanvasElement {
  const isB = frame % 2 === 1;
  return buildSpriteCanvas(
    isB ? 'decor_aquarium_b' : 'decor_aquarium_a',
    isB ? AQUARIUM_GRID_B : AQUARIUM_GRID_A,
    AQUARIUM_PALETTE
  );
}

const BOOKSHELF_GRID: PixelGrid = [
  'oooooooooooo',
  'owrrygbbppwo',
  'owrrygbbppwo',
  'oooooooooooo',
  'owbbrrggyywo',
  'owbbrrggyywo',
  'oooooooooooo',
  'owppyybbrrwo',
  'owppyybbrrwo',
  'oooooooooooo',
];

const BOOKSHELF_PALETTE: Palette = {
  o: '#4A2B18',
  w: '#7D4B2A',
  r: '#C84B3B',
  y: '#E6B84C',
  g: '#4E8C62',
  b: '#4C76A8',
  p: '#8E5A82',
};

export function getBookshelfSprite(): HTMLCanvasElement {
  return buildSpriteCanvas('decor_bookshelf', BOOKSHELF_GRID, BOOKSHELF_PALETTE);
}

const ESPRESSO_GRID_A: PixelGrid = [
  '..oo..oo..',
  '.oyyyyyyo.',
  'oyYyyyyYyo',
  'ooyykkkyoo',
  'ooykwwkyoo',
  'oooooooooo',
];

const ESPRESSO_GRID_B: PixelGrid = [
  '.so..so...',
  '.oyyyyyyo.',
  'oyYyyyyYyo',
  'ooyykkkyoo',
  'ooykwwkyoo',
  'oooooooooo',
];

const ESPRESSO_PALETTE: Palette = {
  o: WARM_OUTLINE,
  s: '#FFF9ED',
  y: '#D8A24A',
  Y: '#F5D27A',
  k: '#3E2720',
  w: '#FAF1E1',
};

export function getEspressoSprite(frame: number): HTMLCanvasElement {
  const isB = frame % 2 === 1;
  return buildSpriteCanvas(
    isB ? 'decor_espresso_b' : 'decor_espresso_a',
    isB ? ESPRESSO_GRID_B : ESPRESSO_GRID_A,
    ESPRESSO_PALETTE
  );
}

const FIREPLACE_GRID_A: PixelGrid = [
  'oooooooooooooo',
  'oBBBBBBBBBBBBo',
  'obbbboooobbbbo',
  'obbo..ff..obbo',
  'obbo.fyyf.obbo',
  'obbo.fyyf.obbo',
  'obboooooooobbo',
  'oooooooooooooo',
];

const FIREPLACE_GRID_B: PixelGrid = [
  'oooooooooooooo',
  'oBBBBBBBBBBBBo',
  'obbbboooobbbbo',
  'obbo.f..f.obbo',
  'obbo.fyff.obbo',
  'obbo.yyfy.obbo',
  'obboooooooobbo',
  'oooooooooooooo',
];

const FIREPLACE_PALETTE: Palette = {
  o: '#3A1F14',
  B: '#8E4B32',
  b: '#B36243',
  f: '#FF6B2B',
  y: '#FFE066',
};

export function getFireplaceSprite(frame: number): HTMLCanvasElement {
  const isB = frame % 2 === 1;
  return buildSpriteCanvas(
    isB ? 'decor_fireplace_b' : 'decor_fireplace_a',
    isB ? FIREPLACE_GRID_B : FIREPLACE_GRID_A,
    FIREPLACE_PALETTE
  );
}

// ---------------------------------------------------------------------------
// VIP BOUNCER SPRITE (dark wraparound sunglasses + crossed-arms silhouette)
// ---------------------------------------------------------------------------

const BOUNCER_IDLE_CROSSED: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '.oossssssoo.',
  '.ogGggggGgo.',
  '..osssssso..',
  '.ooodwwdooo.',
  'oddddwtwdddo',
  'odsoooooosdo',
  'odddsoosdddo',
  '.ooddddddoo.',
  '..oddddddo..',
  '..oddo.ddo..',
  '..oddo.ddo..',
  '..okko.kko..',
  '............',
];

const BOUNCER_WALK_A: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '.oossssssoo.',
  '.ogGggggGgo.',
  '..osssssso..',
  '.ooodwwdooo.',
  'oddddwtwdddo',
  'odsoooooosdo',
  'odddsoosdddo',
  '.ooddddddoo.',
  '..oddddddo..',
  '..oddo.ddo..',
  '.oddo...ddo.',
  '.okko...kko.',
  '............',
];

const BOUNCER_WALK_B: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '.oossssssoo.',
  '.ogGggggGgo.',
  '..osssssso..',
  '.ooodwwdooo.',
  'oddddwtwdddo',
  'odsoooooosdo',
  'odddsoosdddo',
  '.ooddddddoo.',
  '..oddddddo..',
  '...ddo.oddo.',
  '..oddo..ddo.',
  '..okko..kko.',
  '............',
];

const BOUNCER_INTERVENE: PixelGrid = [
  '...oooooo...',
  '..ohhhhhho..',
  '.oossssssoo.',
  '.ogGggggGgo.',
  '..osssssso..',
  '.ooodwwdoooo',
  'oddddwtwddso',
  'odddddtddddo',
  'odddddddddo.',
  'osoddddddo..',
  '..oddddddo..',
  '..oddo.ddo..',
  '..oddo.ddo..',
  '..okko.kko..',
  '............',
];

const BOUNCER_PALETTE: Palette = {
  o: COOL_OUTLINE,
  h: '#2A2330',
  s: '#E5B28C',
  g: '#1A1024',
  G: '#8AE8FF',
  d: '#282538',
  w: '#F7F5FA',
  t: '#C83E4D',
  k: COOL_OUTLINE,
};

export function getBouncerSprite(
  intervening: boolean,
  frame: number,
  customColor: StaffColorPresetId = 'classic',
  moving = true
): HTMLCanvasElement {
  const preset = customColor !== 'classic' ? getStaffColorPreset(customColor) : null;
  const palette: Palette = preset
    ? {
        ...BOUNCER_PALETTE,
        t: preset.primary,
        w: preset.accent,
      }
    : BOUNCER_PALETTE;
  if (intervening) {
    return buildSpriteCanvas(
      `bouncer_intervene_${customColor}`,
      BOUNCER_INTERVENE,
      palette
    );
  }
  if (!moving) {
    return buildSpriteCanvas(
      `bouncer_idle_${customColor}`,
      BOUNCER_IDLE_CROSSED,
      palette
    );
  }
  const isB = frame % 2 === 1;
  return buildSpriteCanvas(
    `${isB ? 'bouncer_walk_b' : 'bouncer_walk_a'}_${customColor}`,
    isB ? BOUNCER_WALK_B : BOUNCER_WALK_A,
    palette
  );
}

// ---------------------------------------------------------------------------
// CRISP 8x8 PIXEL EMOTES (warm espresso outlines, zero clutter)
// ---------------------------------------------------------------------------

export type PixelEmoteKind =
  | 'emote_note'
  | 'emote_dots'
  | 'emote_gold_heart'
  | 'emote_gold_star'
  | 'emote_happy'
  | 'emote_wipe';

const EMOTE_NOTE_GRID: PixelGrid = [
  '...ooooo',
  '..oYYYYo',
  '..oYoYYo',
  '..oYoooo',
  '.ooYo...',
  'oYYYo...',
  'oYYYo...',
  '.ooo....',
];

const EMOTE_DOTS_GRID: PixelGrid = [
  '.oooooo.',
  'owwwwwwo',
  'owdwdwdo',
  'owwwwwwo',
  '.oooooo.',
  '..oow...',
  '...o....',
  '........',
];

const EMOTE_HEART_GRID: PixelGrid = [
  '.oo..oo.',
  'oHHooHHo',
  'oHhhHHHo',
  'oHHHHHHo',
  '.oHHHHo.',
  '..oHHo..',
  '...oo...',
  '........',
];

const EMOTE_STAR_GRID: PixelGrid = [
  '...oo...',
  '..oYYo..',
  '.oYhhYo.',
  'oYhhhhYo',
  '.oYYYYo.',
  '..oYYo..',
  '...oo...',
  '........',
];

const EMOTE_WIPE_GRID: PixelGrid = [
  '...oo...',
  '..oCCo..',
  '.oCccCo.',
  '.oCCCCo.',
  '.oCCCCo.',
  '..oCCo..',
  '...oo...',
  '........',
];

export function getEmoteSprite(kind: PixelEmoteKind): HTMLCanvasElement {
  if (kind === 'emote_note') {
    return buildSpriteCanvas('emote_note', EMOTE_NOTE_GRID, {
      o: WARM_OUTLINE,
      Y: '#FFE27A',
    });
  }
  if (kind === 'emote_dots') {
    return buildSpriteCanvas('emote_dots', EMOTE_DOTS_GRID, {
      o: WARM_OUTLINE,
      w: '#FFFBF2',
      d: '#6B4E3F',
    });
  }
  if (kind === 'emote_gold_heart') {
    return buildSpriteCanvas('emote_gold_heart', EMOTE_HEART_GRID, {
      o: WARM_OUTLINE,
      H: '#F6C244',
      h: '#FFF6BA',
    });
  }
  if (kind === 'emote_gold_star') {
    return buildSpriteCanvas('emote_gold_star', EMOTE_STAR_GRID, {
      o: WARM_OUTLINE,
      Y: '#F5BD38',
      h: '#FFF8C7',
    });
  }
  if (kind === 'emote_wipe') {
    return buildSpriteCanvas('emote_wipe', EMOTE_WIPE_GRID, {
      o: WARM_OUTLINE,
      C: '#7FE6FF',
      c: '#E8FCFF',
    });
  }
  return buildSpriteCanvas('emote_happy', EMOTE_HEART_GRID, {
    o: WARM_OUTLINE,
    H: '#FF7385',
    h: '#FFD4DA',
  });
}

// ---------------------------------------------------------------------------
// TAKEOUT COURIER SPRITES (12x16 logical pixels, teal delivery cap & vest)
// ---------------------------------------------------------------------------

const COURIER_WALK_A_GRID: PixelGrid = [
  '...oooooo...',
  '..oTTTTTTo..',
  '.oTTttTTTToo',
  '..osssssso..',
  '..osekkeso..',
  '..ossppsso..',
  '..oTTYYTTo..',
  '.oTTTYYTTTo.',
  '.osTTTTTTso.',
  '..oTTTTTTo..',
  '..oddddddo..',
  '..oddo.ddo..',
  '..odo..odo..',
  '..odo..odo..',
  '..ooo..ooo..',
  '............',
];

const COURIER_WALK_B_GRID: PixelGrid = [
  '...oooooo...',
  '..oTTTTTTo..',
  '.oTTttTTTToo',
  '..osssssso..',
  '..osekkeso..',
  '..ossppsso..',
  '..oTTYYTTo..',
  '.oTTTYYTTTo.',
  '.osTTTTTTso.',
  '..oTTTTTTo..',
  '..oddddddo..',
  '...oddddo...',
  '...odoodo...',
  '..oddo.odo..',
  '..ooo...oo..',
  '............',
];

const COURIER_PALETTE: Palette = {
  o: WARM_OUTLINE,
  T: '#2D8B8B',
  t: '#5FD1C8',
  Y: '#F2C14E',
  s: '#F5C49E',
  e: WARM_OUTLINE,
  k: '#F5C49E',
  p: '#E89286',
  d: '#3B4252',
};

export function getCourierSprite(frame: number): HTMLCanvasElement {
  const f = frame % 2;
  return buildSpriteCanvas(
    `courier_${f}`,
    f === 0 ? COURIER_WALK_A_GRID : COURIER_WALK_B_GRID,
    COURIER_PALETTE
  );
}

// ---------------------------------------------------------------------------
// SLEEPY DINER CAT SPRITES (10x8 sleeping / 10x9 strolling, #2C1D18 outline)
// ---------------------------------------------------------------------------

const CAT_SLEEP_A_GRID: PixelGrid = [
  '..........',
  '..........',
  '..oo..oo..',
  '.oGooooGo.',
  '.oGggggGo.',
  'oGgGggGggo',
  'oGggggggco',
  '.oooooooo.',
];

const CAT_SLEEP_B_GRID: PixelGrid = [
  '..........',
  '..oo..oo..',
  '.oGooooGo.',
  '.oGggggGo.',
  'oGgGggGggo',
  'oGggggggco',
  'oGggccggco',
  '.oooooooo.',
];

const CAT_WALK_A_GRID: PixelGrid = [
  '.......oo.',
  '.oo..o.oGo',
  '.oGooGooGo',
  '.oGegGggo.',
  '.oGggggGo.',
  '..oGgGggo.',
  '..oGggGgo.',
  '..oo..oo..',
  '..........',
];

const CAT_WALK_B_GRID: PixelGrid = [
  '......oo..',
  '.oo..ooGo.',
  '.oGooGoo..',
  '.oGegGggo.',
  '.oGggggGo.',
  '..oGgGggo.',
  '...oGgGo..',
  '...oo.oo..',
  '..........',
];

const CAT_PALETTE: Palette = {
  o: WARM_OUTLINE,
  G: '#D9803B',
  g: '#F2AE63',
  c: '#FFF2DC',
  e: WARM_OUTLINE,
};

export function getCatSprite(
  pose: 'sleepA' | 'sleepB' | 'walkA' | 'walkB'
): HTMLCanvasElement {
  const grid =
    pose === 'sleepA'
      ? CAT_SLEEP_A_GRID
      : pose === 'sleepB'
        ? CAT_SLEEP_B_GRID
        : pose === 'walkA'
          ? CAT_WALK_A_GRID
          : CAT_WALK_B_GRID;
  return buildSpriteCanvas(`diner_cat_${pose}`, grid, CAT_PALETTE);
}

// ---------------------------------------------------------------------------
// 3F RETRO ARCADE SPRITES: 2-FRAME GLOWING CRT CABINETS, CLAW & TOKEN MACHINE
// ---------------------------------------------------------------------------

const ARCADE_CAB_BASE_A: PixelGrid = [
  '.oooooooooooo.',
  'oMMMMMMMMMMMMo',
  'oMmmmmmmmmmmMo',
  'oooooooooooooo',
  'oBddddddddddBo',
  'oBdSSSSSSSSdBo',
  'oBdSss11ssSdBo',
  'oBdS22ss33SdBo',
  'oBdSss11ssSdBo',
  'oBdSSSSSSSSdBo',
  'oBddddddddddBo',
  'oooooooooooooo',
  'oBBjBBBBbBbBBo',
  'oBBBBBBBBBBBBo',
  '.oooooooooooo.',
  '.oBBddddddBBo.',
  '.oBBdCddCdBBo.',
  '.oBBdCddCdBBo.',
  '.oBBddddddBBo.',
  '.oBBBBBBBBBB.',
  '.oBBMMMMMMBBo.',
  '.oBBBBBBBBBB.',
  '.oBBBBBBBBBB.',
  '.oooooooooooo.',
];

const ARCADE_CAB_BASE_B: PixelGrid = [
  '.oooooooooooo.',
  'oMmmmmmmmmmmMo',
  'oMMMMMMMMMMMMo',
  'oooooooooooooo',
  'oBddddddddddBo',
  'oBdSSSSSSSSdBo',
  'oBdS2211ssSdBo',
  'oBdSss3322SdBo',
  'oBdS33ss11SdBo',
  'oBdSSSSSSSSdBo',
  'oBddddddddddBo',
  'oooooooooooooo',
  'oBBBjBBBbBbBBo',
  'oBBBBBBBBBBBBo',
  '.oooooooooooo.',
  '.oBBddddddBBo.',
  '.oBBdCddCdBBo.',
  '.oBBdCddCdBBo.',
  '.oBBddddddBBo.',
  '.oBBBBBBBBBB.',
  '.oBBmmmmmmBBo.',
  '.oBBBBBBBBBB.',
  '.oBBBBBBBBBB.',
  '.oooooooooooo.',
];

const ARCADE_THEME_PALETTES: Record<ArcadeCabinetTheme, Palette> = {
  spaceship: {
    o: COOL_OUTLINE,
    M: '#4CE8FF',
    m: '#C4FAFF',
    B: '#2E3B6E',
    d: '#18142B',
    S: '#102242',
    s: '#1A3463',
    '1': '#7CE8FF',
    '2': '#FF6EC7',
    '3': '#FFE169',
    j: '#FF5C77',
    b: '#FFE169',
    C: '#FF8C42',
  },
  fighter: {
    o: COOL_OUTLINE,
    M: '#FF5C5C',
    m: '#FFE169',
    B: '#6E2634',
    d: '#1C1221',
    S: '#241838',
    s: '#34224F',
    '1': '#FFE169',
    '2': '#FF6E6E',
    '3': '#7CE8FF',
    j: '#FFE169',
    b: '#64E5D2',
    C: '#FF8C42',
  },
  racing: {
    o: COOL_OUTLINE,
    M: '#73F2A6',
    m: '#E4FFF0',
    B: '#265E4F',
    d: '#151A28',
    S: '#1B2D36',
    s: '#2B424E',
    '1': '#FFE169',
    '2': '#FF5C5C',
    '3': '#73F2A6',
    j: '#FF5C5C',
    b: '#FFE169',
    C: '#FF8C42',
  },
  pinball: {
    o: COOL_OUTLINE,
    M: '#FF7BC4',
    m: '#FFD6EE',
    B: '#5B2D6E',
    d: '#1A132B',
    S: '#241645',
    s: '#382266',
    '1': '#FFE875',
    '2': '#7CE8FF',
    '3': '#FF8CD1',
    j: '#7CE8FF',
    b: '#FFE169',
    C: '#FF8C42',
  },
};

export function getArcadeCabinetSprite(
  theme: ArcadeCabinetTheme,
  frame: number
): HTMLCanvasElement {
  const f = frame % 2;
  return buildSpriteCanvas(
    `arcade_cab_${theme}_${f}`,
    f === 0 ? ARCADE_CAB_BASE_A : ARCADE_CAB_BASE_B,
    ARCADE_THEME_PALETTES[theme]
  );
}

const CLAW_MACHINE_A: PixelGrid = [
  '.oooooooooooooooo.',
  'oPPPPPPPPPPPPPPPPo',
  'oPppppppCCppppppPo',
  'oooooooooooooooooo',
  'oPggggggMMggggggPo',
  'oPggggggMMggggggPo',
  'oPgggggMggMgggggPo',
  'oPggggggggggggggPo',
  'oPggggggggggggggPo',
  'oPggggggggggggggPo',
  'oPggYYggggCCggggPo',
  'oPgYYYYggCCCCgGGPo',
  'oPYYyYYgCCcCCGGGPo',
  'oPppPPppYYyYYGGgPo',
  'oooooooooooooooooo',
  'oPPPjPPbPddddPPPPo',
  'oPPPPPPPPddddPPPPo',
  'oPPPPPPPPddddPPPPo',
  'oPPddddPPddddPPPPo',
  'oPPdYYdPPddddPPPPo',
  'oPPddddPPPPPPPPPPo',
  'oPPPPPPPPPPPPPPPPo',
  'oPPCCPPPPPPPPCCPPo',
  'oPPPPPPPPPPPPPPPPo',
  'oPPPPPPPPPPPPPPPPo',
  '.oooooooooooooooo.',
];

const CLAW_MACHINE_B: PixelGrid = [
  '.oooooooooooooooo.',
  'oPppppppCCppppppPo',
  'oPPPPPPPPPPPPPPPPo',
  'oooooooooooooooooo',
  'oPggggggggggMMggPo',
  'oPggggggggggMMggPo',
  'oPgggggggggMggMgPo',
  'oPggggggggggggggPo',
  'oPggggggggggggggPo',
  'oPggggggggggggggPo',
  'oPggYYggggCCggggPo',
  'oPgYYYYggCCCCgGGPo',
  'oPYYyYYgCCcCCGGGPo',
  'oPppPPppYYyYYGGgPo',
  'oooooooooooooooooo',
  'oPPjPPPbPddddPPPPo',
  'oPPPPPPPPddddPPPPo',
  'oPPPPPPPPddddPPPPo',
  'oPPddddPPddddPPPPo',
  'oPPdYYdPPddddPPPPo',
  'oPPddddPPPPPPPPPPo',
  'oPPPPPPPPPPPPPPPPo',
  'oPPCCPPPPPPPPCCPPo',
  'oPPPPPPPPPPPPPPPPo',
  'oPPPPPPPPPPPPPPPPo',
  '.oooooooooooooooo.',
];

const CLAW_PALETTE: Palette = {
  o: COOL_OUTLINE,
  P: '#D9538F',
  p: '#FF9AE0',
  C: '#7CE8FF',
  c: '#E4FCFF',
  g: '#263052',
  M: '#D8E3EC',
  Y: '#FFE169',
  y: '#FFF6BA',
  G: '#73F2A6',
  d: '#1B142B',
  j: '#FFE169',
  b: '#7CE8FF',
};

export function getClawMachineSprite(frame: number): HTMLCanvasElement {
  const f = frame % 2;
  return buildSpriteCanvas(
    `claw_machine_${f}`,
    f === 0 ? CLAW_MACHINE_A : CLAW_MACHINE_B,
    CLAW_PALETTE
  );
}

const TOKEN_MACHINE_A: PixelGrid = [
  '.oooooooooo.',
  'oTTTTTTTTTTo',
  'oTYYyyyyYYTo',
  'oooooooooooo',
  'oTddddddddTo',
  'oTdCCddYYdTo',
  'oTddddddddTo',
  'oTTTTTTTTTTo',
  'oTTddTTddTTo',
  'oTTddTTddTTo',
  'oTTTTTTTTTTo',
  'oTTddddddTTo',
  'oTTdYYYYdTTo',
  'oTTddddddTTo',
  'oTTTTTTTTTTo',
  'oTttttttttTo',
  'oTTTTTTTTTTo',
  'oTTTTTTTTTTo',
  'oTTTTTTTTTTo',
  '.oooooooooo.',
];

const TOKEN_MACHINE_B: PixelGrid = [
  '.oooooooooo.',
  'oTTTTTTTTTTo',
  'oTyyYYYYyyTo',
  'oooooooooooo',
  'oTddddddddTo',
  'oTdYYddCCdTo',
  'oTddddddddTo',
  'oTTTTTTTTTTo',
  'oTTddTTddTTo',
  'oTTddTTddTTo',
  'oTTTTTTTTTTo',
  'oTTddddddTTo',
  'oTTdYYYYdTTo',
  'oTTddddddTTo',
  'oTTTTTTTTTTo',
  'oTttttttttTo',
  'oTTTTTTTTTTo',
  'oTTTTTTTTTTo',
  'oTTTTTTTTTTo',
  '.oooooooooo.',
];

const TOKEN_PALETTE: Palette = {
  o: WARM_OUTLINE,
  T: '#2B7D7D',
  t: '#49B5AF',
  Y: '#F2C14E',
  y: '#FFF3B0',
  C: '#7CE8FF',
  d: '#1B1A2B',
};

export function getTokenMachineSprite(frame: number): HTMLCanvasElement {
  const f = frame % 2;
  return buildSpriteCanvas(
    `token_machine_${f}`,
    f === 0 ? TOKEN_MACHINE_A : TOKEN_MACHINE_B,
    TOKEN_PALETTE
  );
}

// ---------------------------------------------------------------------------
// v1.5.1 EXPANDED 3F ARCADE SPRITES: DDR DANCE PAD, PINBALL & BASKETBALL HOOP
// ---------------------------------------------------------------------------

const DANCE_PAD_A: PixelGrid = [
  '..oooooooooooooooo..',
  '.oPPPPCCCCCCCCPPPPo.',
  '.oPppPCCCCCCCCPppPo.',
  '.oooooooooooooooooo.',
  '.oBdddddddddddddBBo.',
  '.oBdSSPpSSCcSSYySBo.',
  '.oBdSSGGSSPpSSCcSBo.',
  '.oBdSSSSSSSSSSSSSBo.',
  '.oBdddddddddddddBBo.',
  '.oooooooooooooooooo.',
  '.oBBdBBdBBBBdBBdBBo.',
  '.oBBBBBBBBBBBBBBBBo.',
  '..oooooooooooooooo..',
  '..oBdddBooooBdddBo..',
  '..oBdddBooooBdddBo..',
  '..oooooooooooooooo..',
  'oooooooooooooooooooo',
  'odPPddCCdoodYYddGGdo',
  'oPPPddCCdoodYYddGGGo',
  'odddPPdddoodddGGdddo',
  'odCCddYYdoodPPddCCdo',
  'oooooooooooooooooooo',
  '....................',
  '....................',
];

const DANCE_PAD_B: PixelGrid = [
  '..oooooooooooooooo..',
  '.oCCCCPPPPPPPPCCCCo.',
  '.oCccCPPPPPPPPCccCo.',
  '.oooooooooooooooooo.',
  '.oBdddddddddddddBBo.',
  '.oBdSSCcSSYySSGGSBo.',
  '.oBdSSPpSSCcSSYySBo.',
  '.oBdSSSSSSSSSSSSSBo.',
  '.oBdddddddddddddBBo.',
  '.oooooooooooooooooo.',
  '.oBBdBBdBBBBdBBdBBo.',
  '.oBBBBBBBBBBBBBBBBo.',
  '..oooooooooooooooo..',
  '..oBdddBooooBdddBo..',
  '..oBdddBooooBdddBo..',
  '..oooooooooooooooo..',
  'oooooooooooooooooooo',
  'odCCddPPdoodGGddYYdo',
  'oCCCddPPdoodGGddYYYo',
  'odddCCdddoodddYYdddo',
  'odGGddPPdoodCCddPPdo',
  'oooooooooooooooooooo',
  '....................',
  '....................',
];

const DANCE_PAD_PALETTE: Palette = {
  o: COOL_OUTLINE,
  P: '#FF6EC7',
  p: '#FFD1EE',
  C: '#4CE8FF',
  c: '#C8FAFF',
  Y: '#FFE169',
  G: '#73F2A6',
  B: '#2A254B',
  d: '#18142B',
  S: '#141B38',
};

export function getDancePadSprite(frame: number): HTMLCanvasElement {
  const f = frame % 2;
  return buildSpriteCanvas(
    `arcade_ddr_${f}`,
    f === 0 ? DANCE_PAD_A : DANCE_PAD_B,
    DANCE_PAD_PALETTE
  );
}

const PINBALL_A: PixelGrid = [
  '.oooooooooo.........',
  'oMMMMMMMMMMo........',
  'oMYyYMMCcYMo........',
  'oMddddddddMo........',
  'oMdYYddPPdMo........',
  'oooooooooooo........',
  'oBBBBBBBBBBoooo.....',
  'oBdSSPPSSddBBBBoooo.',
  'oBdSSYYSSWWSSPPddBBo',
  'oBdSSCCSSddSSYYSSBBo',
  'oBddSSSSSSPPSSSSSBBo',
  'oBBBBddYYSSSSddBBBBo',
  '.ooooooooooooooooooo',
  '..oBBBBBBBBBBBBBBBo.',
  '..ooooooooooooooooo.',
  '..oMo...........oMo.',
  '..oMo...........oMo.',
  '..oMo...........oMo.',
  '..ooo...........ooo.',
  '....................',
];

const PINBALL_B: PixelGrid = [
  '.oooooooooo.........',
  'oMMMMMMMMMMo........',
  'oMCcCMMYyCMo........',
  'oMddddddddMo........',
  'oMdPPddYYdMo........',
  'oooooooooooo........',
  'oBBBBBBBBBBoooo.....',
  'oBdSSYYSSddBBBBoooo.',
  'oBdSSPPSSSSSSCCddBBo',
  'oBdSSYYSSddWWPPSSBBo',
  'oBddSSSSSSYYSSSSSBBo',
  'oBBBBddCCSSSSddBBBBo',
  '.ooooooooooooooooooo',
  '..oBBBBBBBBBBBBBBBo.',
  '..ooooooooooooooooo.',
  '..oMo...........oMo.',
  '..oMo...........oMo.',
  '..oMo...........oMo.',
  '..ooo...........ooo.',
  '....................',
];

const PINBALL_PALETTE: Palette = {
  o: COOL_OUTLINE,
  M: '#68307A',
  B: '#3A2D63',
  S: '#1B1938',
  d: '#141024',
  Y: '#FFE169',
  y: '#FFF7C4',
  P: '#FF6EC7',
  C: '#4CE8FF',
  c: '#C8FAFF',
  W: '#FFFFFF',
};

export function getPinballSprite(frame: number): HTMLCanvasElement {
  const f = frame % 2;
  return buildSpriteCanvas(
    `arcade_pinball_${f}`,
    f === 0 ? PINBALL_A : PINBALL_B,
    PINBALL_PALETTE
  );
}

const BASKETBALL_A: PixelGrid = [
  '.oooooooooooooo.',
  'oRRddddddddddRRo',
  'oRRdYYddYYddRRRo',
  'oooooooooooooooo',
  'oWwwwwwwwwwwwwWo',
  'oWwwoooooooowwWo',
  'oWwwowwwwwwowwWo',
  'oWwwOooooooOwwWo',
  'oWwwOOOOOOOOwwWo',
  'oWwwwNwwNwwNwwWo',
  'oMwwwwNwwwNwwwMo',
  'oM.....oo.....Mo',
  'oM....oBBb....Mo',
  'oM....oBBo....Mo',
  'oM.....oo.....Mo',
  'oM............Mo',
  'oMddddddddddddMo',
  'oMRRRRRRRRRRRRMo',
  'oMRRYYYYYYYYRRMo',
  'oMRRRRRRRRRRRRMo',
  'oMRRddddddddRRMo',
  'oMRRdBBddBBdRRMo',
  'oMRRddddddddRRMo',
  'oMRRRRRRRRRRRRMo',
  'oMRRRRRRRRRRRRMo',
  'oMRRRRRRRRRRRRMo',
  '.oooooooooooooo.',
  '................',
];

const BASKETBALL_B: PixelGrid = [
  '.oooooooooooooo.',
  'oRRddddddddddRRo',
  'oRRdGGddYYddRRRo',
  'oooooooooooooooo',
  'oWwwwwwwwwwwwwWo',
  'oWwwoooooooowwWo',
  'oWwwoBBowwwowwWo',
  'oWwwObbOoooOwwWo',
  'oWwwOOOOOOOOwwWo',
  'oWwwwNwwNwwNwwWo',
  'oMwwwwNwwwNwwwMo',
  'oM............Mo',
  'oM............Mo',
  'oM............Mo',
  'oM............Mo',
  'oM............Mo',
  'oMddddddddddddMo',
  'oMRRRRRRRRRRRRMo',
  'oMRRYYYYYYYYRRMo',
  'oMRRRRRRRRRRRRMo',
  'oMRRddddddddRRMo',
  'oMRRdBBddBBdRRMo',
  'oMRRddddddddRRMo',
  'oMRRRRRRRRRRRRMo',
  'oMRRRRRRRRRRRRMo',
  'oMRRRRRRRRRRRRMo',
  '.oooooooooooooo.',
  '................',
];

const BASKETBALL_PALETTE: Palette = {
  o: WARM_OUTLINE,
  R: '#C9443A',
  d: '#1B1424',
  Y: '#FFE169',
  G: '#73F2A6',
  W: '#DCE4EC',
  w: '#FAF6F0',
  O: '#FF6B2B',
  N: '#D4DCE3',
  M: '#6C7A89',
  B: '#FF8A3D',
  b: '#FFD185',
};

export function getBasketballHoopSprite(frame: number): HTMLCanvasElement {
  const f = frame % 2;
  return buildSpriteCanvas(
    `arcade_hoop_${f}`,
    f === 0 ? BASKETBALL_A : BASKETBALL_B,
    BASKETBALL_PALETTE
  );
}






