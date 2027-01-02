import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  getDinerCssHeight,
  getDinerLogicalHeight,
  PIXEL_SCALE,
  STRIP_CSS_HEIGHT,
} from '../game/config';
import type { DinerEngine } from '../game/engine';
import type { ViewMode } from '../game/types';

interface DinerCanvasProps {
  engine: DinerEngine;
  secondFloorUnlocked: boolean;
  hasArcadeFloor: boolean;
  rooftopUnlocked: boolean;
  overlayMode?: boolean;
  viewMode?: ViewMode;
  canvasRef?: RefObject<HTMLCanvasElement | null>;
}

export function DinerCanvas({
  engine,
  secondFloorUnlocked,
  hasArcadeFloor,
  rooftopUnlocked,
  overlayMode = false,
  viewMode = 'full',
  canvasRef: externalCanvasRef,
}: DinerCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const internalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasRef = externalCanvasRef ?? internalCanvasRef;
  const overlayModeRef = useRef(overlayMode);
  overlayModeRef.current = overlayMode;
  const viewModeRef = useRef<ViewMode>(viewMode);
  viewModeRef.current = viewMode;
  const [hoverInRoom, setHoverInRoom] = useState(false);

  const fullCssHeight = getDinerCssHeight(
    secondFloorUnlocked,
    hasArcadeFloor,
    rooftopUnlocked
  );
  const cssHeight =
    viewMode === 'pill'
      ? 0
      : viewMode === 'compact'
        ? STRIP_CSS_HEIGHT
        : fullCssHeight;
  const logicalHeight = getDinerLogicalHeight(
    secondFloorUnlocked,
    hasArcadeFloor,
    rooftopUnlocked
  );

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const syncCanvasSize = () => {
      const cssWidth = Math.max(
        320,
        Math.floor(container.clientWidth || window.innerWidth)
      );
      const logicalWidth = Math.ceil(cssWidth / PIXEL_SCALE);

      canvas.width = logicalWidth * PIXEL_SCALE;
      canvas.height = logicalHeight * PIXEL_SCALE;
      engine.resize(logicalWidth);
    };

    syncCanvasSize();

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize();
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTimestamp = performance.now();

    const frame = (now: number) => {
      const rawDt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      // Simulation always ticks continuously in Full, Compact, and Pill modes
      engine.update(rawDt);

      const expectedHeight = engine.getTotalLogicalHeight() * PIXEL_SCALE;
      if (canvas.height !== expectedHeight) {
        canvas.height = expectedHeight;
      }

      if (viewModeRef.current !== 'pill') {
        ctx.setTransform(PIXEL_SCALE, 0, 0, PIXEL_SCALE, 0, 0);
        ctx.imageSmoothingEnabled = false;
        engine.render(ctx, overlayModeRef.current);
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [engine, logicalHeight, canvasRef]);

  const handlePointerMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const logicalX = (event.clientX - rect.left) / PIXEL_SCALE;
    const layout = engine.getLayout();
    const inside = logicalX >= layout.roomLeftX && logicalX <= layout.roomRightX;
    if (inside !== hoverInRoom) {
      setHoverInRoom(inside);
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const logicalX = (event.clientX - rect.left) / PIXEL_SCALE;
    const logicalY = (event.clientY - rect.top) / PIXEL_SCALE;
    engine.handleCanvasClick(logicalX, logicalY);
  };

  return (
    <div
      ref={containerRef}
      style={{ height: `${cssHeight}px` }}
      aria-hidden={viewMode === 'pill'}
      className={`fixed bottom-0 left-0 right-0 z-20 w-full overflow-hidden bg-transparent select-none pointer-events-none ${
        viewMode === 'pill' ? 'opacity-0' : ''
      }`}
    >
      <canvas
        ref={canvasRef}
        style={{ height: `${fullCssHeight}px` }}
        onClick={handleClick}
        onMouseMove={handlePointerMove}
        onMouseLeave={() => setHoverInRoom(false)}
        aria-label="Cozy Strip Diner live pixel-art restaurant canvas"
        className={`pixel-canvas absolute bottom-0 left-0 block w-full ${
          viewMode === 'pill' ? 'pointer-events-none' : 'pointer-events-auto'
        } ${hoverInRoom ? 'cursor-pointer' : 'cursor-default'}`}
      />
    </div>
  );
}
