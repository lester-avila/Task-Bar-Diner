import { getStorefrontTheme, PIXEL_SCALE } from './config';
import type { DinerLayout, HudSnapshot } from './types';

/**
 * Renders the current live diner canvas (cropped tightly around the diner footprint)
 * onto an offscreen canvas with a crisp pixel-styled Diner Card footer and triggers
 * an instant PNG download (`my-taskbar-diner.png`) with zero backend dependencies.
 */
export function downloadDinerCardSnapshot(
  sourceCanvas: HTMLCanvasElement,
  layout: DinerLayout,
  hud: HudSnapshot
): boolean {
  try {
    const padLogical = 18;
    const cropLogicalX = Math.max(0, layout.roomLeftX - padLogical);
    const cropLogicalRight = Math.min(layout.width, layout.roomRightX + padLogical);
    const cropLogicalW = Math.max(220, cropLogicalRight - cropLogicalX);
    const cropLogicalH = layout.totalLogicalHeight; // 80 (1F), 160 (2F), 204 (3F = 408px CSS)

    const srcX = Math.round(cropLogicalX * PIXEL_SCALE);
    const srcW = Math.max(1, Math.min(sourceCanvas.width - srcX, Math.round(cropLogicalW * PIXEL_SCALE)));
    const expectedSrcH = Math.round(cropLogicalH * PIXEL_SCALE);
    const srcH = Math.max(1, Math.min(sourceCanvas.height, expectedSrcH));

    const cardPadding = 24;
    const footerHeight = 92;
    const topSkyPad = layout.rooftopActive ? 28 : 14;
    const frameScale = 1; // sourceCanvas is already 2x crisp pixel scale
    const sceneW = Math.max(600, srcW * frameScale);
    const sceneH = expectedSrcH * frameScale + topSkyPad;

    const outW = sceneW + cardPadding * 2;
    const outH = sceneH + footerHeight + cardPadding * 2;

    const out = document.createElement('canvas');
    out.width = outW;
    out.height = outH;
    const ctx = out.getContext('2d');
    if (!ctx) return false;

    const theme = getStorefrontTheme(hud.storefrontTheme);
    const isNight = hud.timeOfDay === 'night';
    const isSunset = hud.timeOfDay === 'sunset';

    // Outer warm card backdrop
    ctx.fillStyle = '#2B1D17';
    ctx.fillRect(0, 0, outW, outH);
    ctx.fillStyle = '#FAF4E8';
    ctx.fillRect(4, 4, outW - 8, outH - 8);

    // Scene sky backdrop behind the transparent diner canvas
    const skyX = cardPadding;
    const skyY = cardPadding;
    const skyGrad = ctx.createLinearGradient(0, skyY, 0, skyY + sceneH);
    if (isNight) {
      skyGrad.addColorStop(0, '#1B2542');
      skyGrad.addColorStop(1, '#2D3A59');
    } else if (isSunset) {
      skyGrad.addColorStop(0, '#D9825B');
      skyGrad.addColorStop(1, '#F2C693');
    } else if (hud.timeOfDay === 'morning') {
      skyGrad.addColorStop(0, '#CBE2EB');
      skyGrad.addColorStop(1, '#F7E7C8');
    } else {
      skyGrad.addColorStop(0, '#D8EBF2');
      skyGrad.addColorStop(1, '#F3EDE2');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(skyX, skyY, sceneW, sceneH);

    // Subtle stars in night sky card
    if (isNight) {
      ctx.fillStyle = '#FFF5CC';
      for (let i = 0; i < 28; i++) {
        const sx = skyX + ((i * 73 + 19) % Math.max(10, sceneW - 8));
        const sy = skyY + ((i * 37 + 11) % Math.max(10, Math.floor(sceneH * 0.45)));
        ctx.fillRect(sx, sy, 2, 2);
      }
    }

    // Center the crisp diner canvas inside the framed sky, aligned to the ground with top sky headroom
    ctx.imageSmoothingEnabled = false;
    const drawX = skyX + Math.round((sceneW - srcW) / 2);
    const drawY = skyY + (sceneH - srcH);
    ctx.drawImage(sourceCanvas, srcX, 0, srcW, srcH, drawX, drawY, srcW, srcH);

    // Scene inner border
    ctx.strokeStyle = '#4E3529';
    ctx.lineWidth = 2;
    ctx.strokeRect(skyX - 1, skyY - 1, sceneW + 2, sceneH + 2);

    // Footer Diner Card strip
    const footY = skyY + sceneH + 14;
    ctx.fillStyle = '#2B1D17';
    ctx.fillRect(skyX, footY, sceneW, footerHeight - 14);
    ctx.fillStyle = theme.awningA;
    ctx.fillRect(skyX, footY, sceneW, 4);

    // Right: Stats columns (Level, Served, Mastery, and Meals Donated)
    const starsText =
      hud.highestMasteryStars > 0
        ? `${'★'.repeat(hud.highestMasteryStars)}${'☆'.repeat(3 - hud.highestMasteryStars)}`
        : '☆☆☆';
    const hasDonations = (hud.mealsDonated ?? 0) > 0;
    const stats = [
      { label: 'LEVEL', value: `Lv.${hud.level}`, color: '#FAF1E4' },
      { label: 'SERVED', value: hud.lifetimeCustomersServed.toLocaleString(), color: '#FAF1E4' },
      { label: 'MASTERY', value: starsText, color: '#FFE27A' },
      ...(hasDonations
        ? [{ label: 'DONATED', value: `♥ ${hud.mealsDonated.toLocaleString()}`, color: '#FF94A6' }]
        : []),
    ];

    // Left: Diner Name + Branch/Theme/Plaque badge (clamped so it never overlaps right-hand stats)
    const statColGap = hasDonations ? 82 : 88;
    const maxTitleWidth = Math.max(165, sceneW - statColGap * stats.length - 44);
    const displayName = (hud.dinerName || 'Cozy Strip Diner').trim();
    ctx.fillStyle = '#FFF7E8';
    ctx.font = 'bold 20px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(displayName, skyX + 16, footY + 14, maxTitleWidth);

    const plaqueSuffix =
      hud.wallPlaques && hud.wallPlaques.length > 0
        ? ` · ${hud.wallPlaques.length}/3 Plaques`
        : '';
    const charitySuffix = hud.charityMilestoneTitle
      ? ` · ♥ ${hud.charityMilestoneTitle}`
      : '';
    const branchLabel =
      hud.prestigeLevel > 0
        ? `Branch #${hud.prestigeLevel + 1} · ${theme.label} (+${hud.prestigeTipBonusPct}% Tips)${plaqueSuffix}${charitySuffix}`
        : `Original Branch · ${theme.label}${plaqueSuffix}${charitySuffix}`;
    ctx.fillStyle = theme.accent;
    ctx.font = '600 12px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(branchLabel, skyX + 16, footY + 42, maxTitleWidth);

    let rightCursor = skyX + sceneW - 16;
    ctx.textAlign = 'right';
    for (let i = stats.length - 1; i >= 0; i--) {
      const st = stats[i];
      ctx.fillStyle = '#A8917D';
      ctx.font = '600 10px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillText(st.label, rightCursor, footY + 16);

      ctx.fillStyle = st.color;
      ctx.font = 'bold 16px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillText(st.value, rightCursor, footY + 32);

      rightCursor -= statColGap;
    }

    const dataUrl = out.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'my-taskbar-diner.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}
