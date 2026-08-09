/**
 * Single Unified Image Sequence Manager for AeroShield 180-Frame Sequence
 *
 * Target frames: index 0..179 (zero-indexed internally)
 * Public paths: /frames/ezgif-frame-001.jpg .. /frames/ezgif-frame-180.jpg
 * Files are 1-indexed on disk: index 0 → ezgif-frame-001.jpg
 */

export const TOTAL_FRAMES = 180;
const MAX_CONCURRENT_LOADS = 6;

/**
 * Returns canonical public URL for frame index (0-indexed: 0 to 179)
 * Disk files are 1-indexed: index 0 → ezgif-frame-001.jpg
 */
export function getFrameUrl(index: number): string {
  const clamped = Math.max(0, Math.min(index, TOTAL_FRAMES - 1));
  const frameNumber = String(clamped + 1).padStart(3, '0');
  return `/frames/ezgif-frame-${frameNumber}.png`;
}

// Single application-wide image cache & loading promises
const imageCache: Array<HTMLImageElement | null> = new Array(TOTAL_FRAMES).fill(null);
const loadingPromises: Array<Promise<HTMLImageElement> | null> = new Array(TOTAL_FRAMES).fill(null);

type FrameLoadCallback = (frameIndex: number, img: HTMLImageElement) => void;
const loadListeners = new Set<FrameLoadCallback>();

export function subscribeFrameLoad(cb: FrameLoadCallback): () => void {
  loadListeners.add(cb);
  return () => {
    loadListeners.delete(cb);
  };
}

/**
 * Check if a frame is loaded and has non-zero natural dimensions
 */
export function isFrameLoaded(index: number): boolean {
  if (index < 0 || index >= TOTAL_FRAMES) return false;
  const img = imageCache[index];
  return !!(img && img.complete && img.naturalWidth > 0);
}

/**
 * Synchronously fetch cached image if available
 */
export function getCachedImage(index: number): HTMLImageElement | null {
  if (isFrameLoaded(index)) {
    return imageCache[index];
  }
  return null;
}

/**
 * Load a single frame by index (0..179)
 * Guarantees no duplicate Image requests for the same frame index.
 */
export function loadSingleFrame(index: number): Promise<HTMLImageElement> {
  const clamped = Math.max(0, Math.min(index, TOTAL_FRAMES - 1));

  if (isFrameLoaded(clamped)) {
    return Promise.resolve(imageCache[clamped]!);
  }

  if (loadingPromises[clamped]) {
    return loadingPromises[clamped]!;
  }

  const promise = new Promise<HTMLImageElement>((resolve) => {
    const img = new Image();
    img.src = getFrameUrl(clamped);

    img.onload = () => {
      imageCache[clamped] = img;
      loadingPromises[clamped] = null;
      loadListeners.forEach((cb) => cb(clamped, img));
      resolve(img);
    };

    img.onerror = () => {
      console.warn(`[HeroSequence] Failed to load frame ${clamped} (${getFrameUrl(clamped)})`);
      imageCache[clamped] = null;
      loadingPromises[clamped] = null;
      resolve(img);
    };
  });

  loadingPromises[clamped] = promise;
  return promise;
}

/* ── Priority Queue & Concurrency Pool Manager ───────────────────────────── */
let activeLoadCount = 0;
let currentPriorityCenter = 0;
let isPreloadStarted = false;

function processQueue(): void {
  if (activeLoadCount >= MAX_CONCURRENT_LOADS) return;

  const candidates: number[] = [];
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    if (!isFrameLoaded(i) && !loadingPromises[i]) {
      candidates.push(i);
    }
  }

  if (candidates.length === 0) return;

  // Sort candidates by distance to current priority center
  candidates.sort((a, b) => {
    const distA = Math.abs(a - currentPriorityCenter);
    const distB = Math.abs(b - currentPriorityCenter);
    if (distA === distB) return a - b;
    return distA - distB;
  });

  while (activeLoadCount < MAX_CONCURRENT_LOADS && candidates.length > 0) {
    const nextFrame = candidates.shift()!;
    activeLoadCount++;

    loadSingleFrame(nextFrame).finally(() => {
      activeLoadCount--;
      setTimeout(processQueue, 0);
    });
  }
}

/**
 * Dynamically shift the priority center whenever scroll position changes
 */
export function setPriorityCenter(targetIndex: number): void {
  const clamped = Math.max(0, Math.min(Math.round(targetIndex), TOTAL_FRAMES - 1));
  if (currentPriorityCenter !== clamped) {
    currentPriorityCenter = clamped;
    processQueue();
  }
}

/**
 * Preloader initializer:
 * Loads frame 0 first. Once frame 0 is ready, queues frame 179 and starts priority queue.
 */
export function startPriorityPreloading(onProgress?: (loadedCount: number) => void): void {
  if (isPreloadStarted) return;
  isPreloadStarted = true;

  const notifyProgress = () => {
    if (onProgress) {
      const count = imageCache.filter((_, i) => isFrameLoaded(i)).length;
      onProgress(count);
    }
  };

  subscribeFrameLoad(() => {
    notifyProgress();
  });

  // Priority 1: Frame 0
  loadSingleFrame(0).then(() => {
    notifyProgress();

    // Priority 1.5: Frame 179 (TOTAL_FRAMES - 1) — used for fixed background
    loadSingleFrame(TOTAL_FRAMES - 1).then(() => {
      notifyProgress();
    });

    // Start priority background preloader
    processQueue();
  });
}

/**
 * Nearest loaded frame search:
 * Performs outward radial search from targetIndex to find the closest loaded frame.
 */
export function getNearestLoadedImage(targetIndex: number): { img: HTMLImageElement | null; index: number } {
  const center = Math.max(0, Math.min(Math.round(targetIndex), TOTAL_FRAMES - 1));

  if (isFrameLoaded(center)) {
    return { img: imageCache[center], index: center };
  }

  for (let dist = 1; dist < TOTAL_FRAMES; dist++) {
    const prev = center - dist;
    const next = center + dist;

    if (prev >= 0 && isFrameLoaded(prev)) {
      return { img: imageCache[prev], index: prev };
    }
    if (next < TOTAL_FRAMES && isFrameLoaded(next)) {
      return { img: imageCache[next], index: next };
    }
  }

  if (isFrameLoaded(0)) {
    return { img: imageCache[0], index: 0 };
  }

  return { img: null, index: -1 };
}

/**
 * 4-Tier Visual Fallback Selector:
 * 1. Exact requested frame
 * 2. Nearest loaded frame (closest distance to target)
 * 3. Last successfully rendered frame
 * 4. Frame 0 ONLY during initial startup
 */
export function getBestFrameImage(
  targetIndex: number,
  lastRenderedImg?: HTMLImageElement | null,
  lastRenderedIndex?: number | null
): { img: HTMLImageElement | null; index: number; isExact: boolean } {
  const clampedTarget = Math.max(0, Math.min(Math.round(targetIndex), TOTAL_FRAMES - 1));

  // 1. Exact frame
  if (isFrameLoaded(clampedTarget)) {
    return { img: imageCache[clampedTarget], index: clampedTarget, isExact: true };
  }

  // 2. Nearest loaded frame
  const nearest = getNearestLoadedImage(clampedTarget);
  if (nearest.img) {
    return { img: nearest.img, index: nearest.index, isExact: false };
  }

  // 3. Last rendered image
  if (lastRenderedImg && lastRenderedImg.complete && lastRenderedImg.naturalWidth > 0 && lastRenderedIndex != null) {
    return { img: lastRenderedImg, index: lastRenderedIndex, isExact: false };
  }

  // 4. Frame 0 startup fallback
  if (isFrameLoaded(0)) {
    return { img: imageCache[0], index: 0, isExact: false };
  }

  return { img: null, index: -1, isExact: false };
}

/**
 * Returns current count of loaded frames
 */
export function getLoadedCount(): number {
  return imageCache.filter((_, i) => isFrameLoaded(i)).length;
}
