import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 94;

function getFrameUrl(index: number): string {
  const clamped = Math.max(1, Math.min(TOTAL_FRAMES, index));
  const padded = String(clamped).padStart(4, '0');
  const suffix = clamped <= 7 ? '-enhanced' : '';
  return `/frames/frame_${padded}${suffix}.webp`;
}

interface FrameScrollCanvasProps {
  reducedMotion: boolean;
}

export function FrameScrollCanvas({ reducedMotion }: FrameScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<(ImageBitmap | HTMLImageElement | null)[]>(
    Array(TOTAL_FRAMES).fill(null),
  );
  const targetFrameRef = useRef<number>(0);
  const currentFrameRef = useRef<number>(0);
  const lastDrawnIndexRef = useRef<number>(-1);
  const rafIdRef = useRef<number>(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;

    let cancelled = false;

    const findNearestLoadedFrame = (
      desiredIdx: number,
    ): ImageBitmap | HTMLImageElement | null => {
      const frames = framesRef.current;
      if (frames[desiredIdx]) return frames[desiredIdx];
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (desiredIdx - offset >= 0 && frames[desiredIdx - offset]) {
          return frames[desiredIdx - offset];
        }
        if (desiredIdx + offset < TOTAL_FRAMES && frames[desiredIdx + offset]) {
          return frames[desiredIdx + offset];
        }
      }
      return null;
    };

    const drawFrame = (source: ImageBitmap | HTMLImageElement) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = 'naturalWidth' in source ? source.naturalWidth || 1440 : source.width;
      const ih = 'naturalHeight' in source ? source.naturalHeight || 810 : source.height;

      ctx.fillStyle = '#060609';
      ctx.fillRect(0, 0, cw, ch);

      // Full-bleed cover framing keeping Priyadarsini centered and unobstructed
      const scale = Math.max(cw / iw, ch / ih);
      const drawW = iw * scale;
      const drawH = ih * scale;
      const dx = (cw - drawW) / 2;
      const dy = (ch - drawH) * 0.25;

      ctx.drawImage(source, dx, dy, drawW, drawH);
    };

    const scheduleTick = () => {
      if (rafIdRef.current !== 0) return;
      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    const tick = () => {
      rafIdRef.current = 0;
      const target = targetFrameRef.current;

      if (reducedMotion) {
        currentFrameRef.current = target;
      } else {
        const diff = target - currentFrameRef.current;
        if (Math.abs(diff) < 0.04) {
          currentFrameRef.current = target;
        } else {
          currentFrameRef.current += diff * 0.25;
          scheduleTick();
        }
      }

      const frameIdx = Math.max(
        0,
        Math.min(TOTAL_FRAMES - 1, Math.round(currentFrameRef.current)),
      );

      if (frameIdx !== lastDrawnIndexRef.current) {
        const img = findNearestLoadedFrame(frameIdx);
        if (img) {
          drawFrame(img);
          lastDrawnIndexRef.current = frameIdx;
        }
      }
    };

    const syncTargetFromScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
      // Cycle cleanly across the 94 frames with scroll
      targetFrameRef.current = progress * (TOTAL_FRAMES - 1);
      scheduleTick();
    };

    const resizeCanvas = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      lastDrawnIndexRef.current = -1;
      syncTargetFromScroll();
    };

    const loadFrame = async (zeroIndex: number): Promise<void> => {
      if (cancelled || framesRef.current[zeroIndex]) return;
      try {
        const res = await fetch(getFrameUrl(zeroIndex + 1));
        if (!res.ok || cancelled) return;
        const blob = await res.blob();
        if (cancelled) return;

        if ('createImageBitmap' in window) {
          const bitmap = await createImageBitmap(blob);
          if (cancelled) {
            bitmap.close();
            return;
          }
          framesRef.current[zeroIndex] = bitmap;
        } else {
          const img = new Image();
          const url = URL.createObjectURL(blob);
          await new Promise<void>((resolve) => {
            img.onload = () => {
              URL.revokeObjectURL(url);
              resolve();
            };
            img.onerror = () => {
              URL.revokeObjectURL(url);
              resolve();
            };
            img.src = url;
          });
          if (!cancelled) {
            framesRef.current[zeroIndex] = img;
          }
        }

        if (zeroIndex === 0 && !cancelled) {
          setFirstFrameReady(true);
          lastDrawnIndexRef.current = -1;
          scheduleTick();
        }
      } catch {
        // Ignore transient aborted fetches
      }
    };

    const preloadAllFrames = async () => {
      await loadFrame(0);

      const keyIndices: number[] = [];
      for (let i = 4; i < TOTAL_FRAMES; i += 6) {
        keyIndices.push(i);
      }
      keyIndices.push(TOTAL_FRAMES - 1);
      await Promise.all(keyIndices.map(loadFrame));

      const remaining: number[] = [];
      for (let i = 1; i < TOTAL_FRAMES; i++) {
        if (!framesRef.current[i]) remaining.push(i);
      }

      const batchSize = 10;
      for (let start = 0; start < remaining.length; start += batchSize) {
        if (cancelled) break;
        await Promise.all(remaining.slice(start, start + batchSize).map(loadFrame));
      }
    };

    resizeCanvas();
    window.addEventListener('scroll', syncTargetFromScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });
    preloadAllFrames();

    return () => {
      cancelled = true;
      if (rafIdRef.current !== 0) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      window.removeEventListener('scroll', syncTargetFromScroll);
      window.removeEventListener('resize', resizeCanvas);
      framesRef.current.forEach((frame) => {
        if (frame && 'close' in frame) {
          frame.close();
        }
      });
    };
  }, [reducedMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060609]"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className={`h-full w-full transition-opacity duration-300 ${
          firstFrameReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* Subtle outer edge contrast falloff leaving the central portrait untouched */}
      <div
        className="absolute inset-0 hidden sm:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(6,6,9,0.78) 0%, rgba(6,6,9,0.42) 26%, rgba(6,6,9,0) 36%, rgba(6,6,9,0) 64%, rgba(6,6,9,0.42) 74%, rgba(6,6,9,0.78) 100%)',
        }}
      />
    </div>
  );
}
