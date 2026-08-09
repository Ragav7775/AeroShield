import { useRef, useEffect, useState, useCallback } from 'react';
import { Loader2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollText } from '../ScrollText/ScrollText';
import {
  TOTAL_FRAMES,
  loadSingleFrame,
  startPriorityPreloading,
  getBestFrameImage,
  setPriorityCenter,
  subscribeFrameLoad,
  getCachedImage,
} from '../../utils/preloadImages';
import './HeroCanvas.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroCanvasProps {
  onPastTrack?: (past: boolean) => void;
  onNavigateFeatures?: () => void;
}

export function HeroCanvas({ onPastTrack }: HeroCanvasProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);

  const currentFrameRef = useRef<number>(0);
  const lastRenderedImgRef = useRef<HTMLImageElement | null>(null);
  const lastRenderedIndexRef = useRef<number | null>(null);
  const lastLoggedIndexRef = useRef<number | null>(null);
  const renderScheduledRef = useRef<boolean>(false);

  const onPastTrackRef = useRef(onPastTrack);
  useEffect(() => {
    onPastTrackRef.current = onPastTrack;
  }, [onPastTrack]);

  const [firstReady, setFirstReady] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const [progress, setProgress] = useState(0);
  // const [pastTrack, setPastTrack] = useState(false);

  /* ── 1. Initial Load & Preloader Setup ───────────────────────────────────── */
  useEffect(() => {
    let alive = true;

    // Load Frame 0 immediately. Unblock experience as soon as Frame 0 is ready.
    loadSingleFrame(0).then(() => {
      if (alive) {
        setFirstReady(true);
      }
    });

    // Start priority preloader queue for remaining frames (0..143)
    startPriorityPreloading((count) => {
      if (alive) {
        setLoadedCount(count);
      }
    });

    return () => {
      alive = false;
    };
  }, []);

  /* ── 2. Fixed Background Canvas (Specifically Frame 143) ─────────────────── */
  const drawBgFrame = useCallback(() => {
    const bgCanvas = bgCanvasRef.current;
    if (!bgCanvas) return;
    const ctx = bgCanvas.getContext('2d');
    if (!ctx) return;

    // Specifically Frame 143 (TOTAL_FRAMES - 1)
    const bgImg = getCachedImage(TOTAL_FRAMES - 1);
    if (!bgImg) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;

    const targetW = Math.floor(W * dpr);
    const targetH = Math.floor(H * dpr);

    if (bgCanvas.width !== targetW || bgCanvas.height !== targetH) {
      bgCanvas.width = targetW;
      bgCanvas.height = targetH;
      bgCanvas.style.width = `${W}px`;
      bgCanvas.style.height = `${H}px`;
    }

    const imgR = bgImg.naturalWidth / bgImg.naturalHeight;
    const canR = W / H;
    let dw = targetW, dh = targetH, dx = 0, dy = 0;
    if (canR > imgR) {
      dh = dw / imgR;
      dy = (targetH - dh) / 2;
    } else {
      dw = dh * imgR;
      dx = (targetW - dw) / 2;
    }

    ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    ctx.drawImage(bgImg, dx, dy, dw, dh);
  }, []);

  /* ── 3. Main Canvas Renderer ────────────────────────────────────────────── */
  const renderCurrentFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const targetIndex = currentFrameRef.current;

    // Priority queue center shift
    setPriorityCenter(targetIndex);

    // 4-tier visual fallback (exact -> nearest -> last rendered -> frame 0)
    const { img, index: renderedIndex, isExact } = getBestFrameImage(
      targetIndex,
      lastRenderedImgRef.current,
      lastRenderedIndexRef.current
    );

    if (!img) return;

    lastRenderedImgRef.current = img;
    lastRenderedIndexRef.current = renderedIndex;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;

    const targetW = Math.floor(W * dpr);
    const targetH = Math.floor(H * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const imgR = img.naturalWidth / img.naturalHeight;
    const canR = W / H;
    let dw = targetW, dh = targetH, dx = 0, dy = 0;
    if (canR > imgR) {
      dh = dw / imgR;
      dy = (targetH - dh) / 2;
    } else {
      dw = dh * imgR;
      dx = (targetW - dw) / 2;
    }

    ctx.drawImage(img, dx, dy, dw, dh);

    if (import.meta.env.DEV && renderedIndex !== lastLoggedIndexRef.current) {
      lastLoggedIndexRef.current = renderedIndex;
      console.debug('[HeroCanvas]', `target=${targetIndex}`, `rendered=${renderedIndex}`, `exact=${isExact}`);
    }
  }, []);

  const renderFinalFrame = useCallback(() => {
    currentFrameRef.current = TOTAL_FRAMES - 1;

    const img = getCachedImage(TOTAL_FRAMES - 1);

    if (!img || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;

    const targetW = Math.floor(W * dpr);
    const targetH = Math.floor(H * dpr);

    if (
      canvas.width !== targetW ||
      canvas.height !== targetH
    ) {
      canvas.width = targetW;
      canvas.height = targetH;

      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
    }

    const imgR = img.naturalWidth / img.naturalHeight;
    const canR = W / H;

    let dw = targetW;
    let dh = targetH;
    let dx = 0;
    let dy = 0;

    if (canR > imgR) {
      dh = dw / imgR;
      dy = (targetH - dh) / 2;
    } else {
      dw = dh * imgR;
      dx = (targetW - dw) / 2;
    }

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    ctx.drawImage(
      img,
      dx,
      dy,
      dw,
      dh
    );
  }, []);

  /* ── 4. RAF Render Coalescing ────────────────────────────────────────────── */
  const scheduleRender = useCallback(() => {
    if (renderScheduledRef.current) return;
    renderScheduledRef.current = true;

    requestAnimationFrame(() => {
      renderScheduledRef.current = false;
      renderCurrentFrame();
    });
  }, [renderCurrentFrame]);

  /* ── 5. Frame Subscriptions & Window Resize ─────────────────────────────── */
  useEffect(() => {
    const unsubscribe = subscribeFrameLoad((loadedIndex) => {
      // Draw background if frame 143 just finished loading
      if (loadedIndex === TOTAL_FRAMES - 1) {
        drawBgFrame();
      }

      const currentTarget = currentFrameRef.current;
      const currentRendered = lastRenderedIndexRef.current;

      // Re-render whenever a newly loaded frame is closer to target than currently rendered frame
      if (currentRendered === null) {
        scheduleRender();
      } else {
        const currentDist = Math.abs(currentRendered - currentTarget);
        const newDist = Math.abs(loadedIndex - currentTarget);
        if (newDist < currentDist) {
          scheduleRender();
        }
      }
    });

    const handleResize = () => {
      scheduleRender();
      drawBgFrame();
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [drawBgFrame, scheduleRender]);

  /* ── 6. Single Master GSAP ScrollTrigger Setup ──────────────────────────── */
  useEffect(() => {
    if (!firstReady) return;

    const track = trackRef.current;
    if (!track) return;

    currentFrameRef.current = 0;
    scheduleRender();
    drawBgFrame();

    const st = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        const p = self.progress;
        const targetIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(p * (TOTAL_FRAMES - 1))));

        currentFrameRef.current = targetIndex;
        scheduleRender();

        setProgress(p);

        //       /*
        //       * ───────────────────────────────────────────── 
        //      * FINAL FRAME HANDOFF 
        //      * 92% → 100%
        //  *
        //  * Hero canvas fades away.
        //  * Fixed frame-180 fades in.
        //  *
        //  * Both canvases contain the same image.
        //  * ─────────────────────────────────────────────
        //  */

        //       const handoffStart = 0.92;

        //       const handoffProgress =
        //         p <= handoffStart
        //           ? 0
        //           : Math.min(
        //             1,
        //             (p - handoffStart) /
        //             (1 - handoffStart)
        //           );

        //       const eased =
        //         handoffProgress *
        //         handoffProgress *
        //         (3 - 2 * handoffProgress);

        //       if (canvasRef.current) {
        //         canvasRef.current.style.opacity =
        //           String(1 - eased);
        //       }

        //       if (bgCanvasRef.current) {
        //         bgCanvasRef.current.style.opacity =
        //           String(eased);
        //       }

        //       const isPast = p >= 0.999;
        //       setPastTrack(isPast);
        //       onPastTrackRef.current?.(isPast);
        const handoffStart = 0.98;

        if (p < handoffStart) {
          if (canvasRef.current) {
            canvasRef.current.style.opacity = '1';
          }

          if (bgCanvasRef.current) {
            bgCanvasRef.current.style.opacity = '0';
          }
        } else {
          /*
           * Lock main canvas to the exact final frame.
           */
          renderFinalFrame();

          /*
           * Fixed canvas is already the exact same frame.
           * Put it underneath at full opacity.
           */
          if (bgCanvasRef.current) {
            bgCanvasRef.current.style.opacity = '1';
          }

          /*
           * Only fade the animated canvas.
           */
          const fadeProgress =
            Math.min(
              1,
              (p - handoffStart) /
              (1 - handoffStart)
            );

          const eased =
            fadeProgress *
            fadeProgress *
            (3 - 2 * fadeProgress);

          if (canvasRef.current) {
            canvasRef.current.style.opacity =
              String(1 - eased);
          }
        }
      },
    });

    /*
     * ─────────────────────────────────────────────
     * 7. FINAL FRAME → FOOTER HANDOFF
     *
     * IMPORTANT:
     * - Footer remains normal document flow.
     * - Footer is NOT sticky/fixed.
     * - The final-frame canvas is fixed.
     * - When the footer enters the viewport, the final
     *   frame moves upward so its bottom edge follows
     *   the footer's top edge.
     *
     * This prevents the last frame from simply sitting
     * behind the footer.
     * ─────────────────────────────────────────────
     */
    const footer = document.querySelector<HTMLElement>('.footer-root');
    const finalFrameCanvas = bgCanvasRef.current;

    let footerHandoff: ScrollTrigger | null = null;

    if (footer && finalFrameCanvas) {
      footerHandoff = ScrollTrigger.create({
        trigger: footer,

        // Start exactly when the footer starts entering the viewport.
        start: 'top bottom',

        // Finish when the footer top reaches the viewport top.
        end: 'top top',

        scrub: true,
        invalidateOnRefresh: true,

        onUpdate: () => {
          const footerTop = footer.getBoundingClientRect().top;
          const viewportHeight = window.innerHeight;

          /*
           * Keep the bottom of the fixed final-frame canvas
           * exactly aligned with the top of the footer.
           *
           * Canvas height = viewportHeight.
           */
          const translateY = footerTop - viewportHeight;

          finalFrameCanvas.style.transform =
            `translate3d(0, ${translateY}px, 0)`;
        },
      });
    }


    return () => {
      st.kill();
      footerHandoff?.kill();

      if (finalFrameCanvas) {
        finalFrameCanvas.style.transform =
          'translate3d(0, 0, 0)';
      }
    };
  }, [firstReady, scheduleRender, drawBgFrame]);

  const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  return (
    <>
      {/* ── Fixed background canvas for entire homepage (Frame 143) ────────── */}
      {/* <canvas ref={bgCanvasRef} className="fixed-homepage-bg-canvas" aria-hidden="true" /> */}
      {/* <canvas
        ref={bgCanvasRef}
        className={`fixed-homepage-bg-canvas ${pastTrack ? 'is-visible' : ''}`}
        aria-hidden="true"
      /> */}
      <canvas
        ref={bgCanvasRef}
        className="fixed-homepage-bg-canvas"
        aria-hidden="true"
      />

      {/* ── Loader (Only blocks until Frame 0 is ready) ────────────────────── */}
      {!firstReady && (
        <div className="canvas-loader-overlay">
          <div className="loader-box">
            <Loader2 size={36} color="#FAB12F" style={{ animation: 'spin 1s linear infinite' }} />
            <p className="loader-text">Loading AeroShield Experience · {loadedCount}/{TOTAL_FRAMES} ({pct}%)</p>
          </div>
        </div>
      )}

      {/* ── 600vh Master Scroll Track ────────────────────────────────────── */}
      <div ref={trackRef} className="hero-canvas-track">
        <div className="sticky-canvas-wrapper">
          {/* Main animated canvas (z-index: 1) */}
          <canvas ref={canvasRef} className="hero-canvas" />

          {/* Vignette gradient overlay (z-index: 2) */}
          <div className="canvas-gradient-overlay" />

          {/* Single ScrollText Storytelling Overlay (z-index: 20) */}
          <ScrollText progress={progress} />

          {/* Master scroll progress indicator sidebar (z-index: 30) */}
          {/* {!pastTrack && (
            <div className="scroll-indicator-track">
              <div className="scroll-indicator-fill" style={{ height: `${progress * 100}%` }} />
            </div>
          )} */}
          <div className="scroll-indicator-track">
            <div className="scroll-indicator-fill" style={{ height: `${progress * 100}%` }} />
          </div>
        </div>
      </div>
    </>
  );
}
