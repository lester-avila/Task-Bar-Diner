import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  LOGICAL_HEIGHT,
  PIXEL_SCALE,
  STRIP_CSS_HEIGHT,
  THREE_FLOOR_LOGICAL_HEIGHT,
  THREE_FLOOR_STRIP_CSS_HEIGHT,
  TWO_FLOOR_LOGICAL_HEIGHT,
  TWO_FLOOR_STRIP_CSS_HEIGHT,
} from '../game/config';
import type { DinerEngine } from '../game/engine';

interface DinerCanvasProps {
  engine: DinerEngine;
  secondFloorUnlocked: boolean;
  rooftopUnlocked: boolean;
  overlayMode?: boolean;
  canvasRef?: RefObject<HTMLCanvasElement | null>;
}

export function DinerCanvas({
  engine,
  secondFloorUnlocked,
  rooftopUnlocked,
  overlayMode = false,
  canvasRef: externalCanvasRef,
}: DinerCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const internalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasRef = externalCanvasRef ?? internalCanvasRef;
  const overlayModeRef = useRef(overlayMode);
  overlayModeRef.current = overlayMode;
  const [hoverInRoom, setHoverInRoom] = useState(false);

  const cssHeight = rooftopUnlocked
    ? THREE_FLOOR_STRIP_CSS_HEIGHT
    : secondFloorUnlocked
      ? TWO_FLOOR_STRIP_CSS_HEIGHT
      : STRIP_CSS_HEIGHT;
  const logicalHeight = rooftopUnlocked
    ? THREE_FLOOR_LOGICAL_HEIGHT
    : secondFloorUnlocked
      ? TWO_FLOOR_LOGICAL_HEIGHT
      : LOGICAL_HEIGHT;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const syncCanvasSize = () => {
      const cssWidth = Math.max(320, Math.floor(container.clientWidth));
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

      engine.update(rawDt);

      const expectedHeight = engine.getTotalLogicalHeight() * PIXEL_SCALE;
      if (canvas.height !== expectedHeight) {
        canvas.height = expectedHeight;
      }

      ctx.setTransform(PIXEL_SCALE, 0, 0, PIXEL_SCALE, 0, 0);
      ctx.imageSmoothingEnabled = false;
      engine.render(ctx, overlayModeRef.current);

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
      className="fixed bottom-0 left-0 right-0 z-20 w-full overflow-hidden bg-transparent select-none pointer-events-none"
    >
      <canvas
        ref={canvasRef}
        onClick={handleClick}
        onMouseMove={handlePointerMove}
        onMouseLeave={() => setHoverInRoom(false)}
        aria-label="Cozy Strip Diner live pixel-art restaurant canvas"
        className={`pixel-canvas block h-full w-full pointer-events-auto ${
          hoverInRoom ? 'cursor-pointer' : 'cursor-default'
        }`}
      />
    </div>
  );
}
