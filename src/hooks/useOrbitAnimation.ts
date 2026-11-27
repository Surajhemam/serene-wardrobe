/**
 * useOrbitAnimation — v3
 * ——————————————————————
 * Drives a continuous tilted elliptical orbit with simulated 3-D depth
 * and pixel-synchronized SVG ellipse geometry.
 *
 * Key architecture:
 *   • Single shared geometry configuration drives both the animated cards
 *     and the visible SVG <ellipse> element (exact pixel coordinates).
 *   • Rotated-ellipse maths (tiltDeg) around (centerX, centerY).
 *   • Continuous depth from sin(theta):
 *       - Rear half (sin < 0): z-index 4..9 (behind model z-index 10)
 *       - Front half (sin >= 0): z-index 11..16 (in front of model z-index 10)
 *       - All z-index values are strictly positive so cards never vanish
 *         behind the hero background or SVG layer.
 *   • Hover-to-pause via pointerenter/pointerleave (ignoring touch pointers)
 *     using a ref counter — zero React re-renders per frame.
 *   • Keyboard-focus pause kept separate via :focus-visible.
 */

import { useRef, useEffect, useCallback, useState } from 'react';

/* ───────────────────────── Public types ────────────────────────── */

export interface OrbitConfig {
  /** Number of items orbiting */
  itemCount: number;
  /** Milliseconds for one full revolution (default 30 000) */
  durationMs?: number;
  /** 'cw' or 'ccw' (default) */
  direction?: 'cw' | 'ccw';
  /** Centre X as a fraction of hero width on desktop (default 0.485) */
  centerXRatio?: number;
  /** Centre Y as a fraction of hero height on desktop (default 0.44) */
  centerYRatio?: number;
  /** Horizontal radius as a fraction of hero width on desktop (default 0.275) */
  radiusXRatio?: number;
  /** Vertical radius as a fraction of hero height on desktop (default 0.125) */
  radiusYRatio?: number;
  /** Ellipse tilt in degrees (default -19) */
  tiltDeg?: number;
  /** Starting angle in radians (default -π/2 = rear top) */
  initialPhase?: number;
  /** Front-half scale (default 1.08) */
  scaleFront?: number;
  /** Rear-half scale (default 0.78) */
  scaleRear?: number;
  /** Front-half opacity (default 1.0) */
  opacityFront?: number;
  /** Rear-half opacity (default 0.80) */
  opacityRear?: number;
  /** Stacking z-index of the central model (default 10) */
  modelZIndex?: number;
}

export interface OrbitAnimationResult {
  /** Attach to the full hero section (desktop geometry reference) */
  heroRef: React.RefObject<HTMLElement | null>;
  /** Attach to the .serene-hero__orbit-cards container */
  containerRef: React.RefObject<HTMLDivElement | null>;
  /** Attach to the .serene-hero__orbit-svg element */
  svgRef: React.RefObject<SVGSVGElement | null>;
  /** Attach to the .serene-hero__orbit-path <ellipse> element */
  ellipseRef: React.RefObject<SVGEllipseElement | null>;
  /** Attach each to the wrapper <div> around each orbit card (index-matched) */
  cardRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  /** Call on pointerenter of any card wrapper */
  onCardPointerEnter: (e: React.PointerEvent) => void;
  /** Call on pointerleave of any card wrapper */
  onCardPointerLeave: (e: React.PointerEvent) => void;
  /** Whether keyboard focus is holding the orbit paused */
  isKeyboardPaused: boolean;
  /** Set keyboard-focus pause */
  setKeyboardPaused: React.Dispatch<React.SetStateAction<boolean>>;
}

/* ───────────────────────── Hook ────────────────────────── */

export function useOrbitAnimation(config: OrbitConfig): OrbitAnimationResult {
  const {
    itemCount,
    durationMs = 30_000,
    direction = 'ccw',
    centerXRatio = 0.485,
    centerYRatio = 0.44,
    radiusXRatio = 0.275,
    radiusYRatio = 0.125,
    tiltDeg = -19,
    initialPhase = -Math.PI / 2,
    scaleFront = 1.08,
    scaleRear = 0.78,
    opacityFront = 1.0,
    opacityRear = 0.80,
    modelZIndex = 10,
  } = config;

  const heroRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const ellipseRef = useRef<SVGEllipseElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Keyboard-focus pause (React state — toggled only on keyboard Tab focus)
  const [isKeyboardPaused, setKeyboardPaused] = useState(false);

  // Hover pause — ref-based counter so no re-render on pointer enter/leave
  const hoverCountRef = useRef(0);

  // Mutable animation bookkeeping
  const dimsRef = useRef({ w: 0, h: 0, rx: 0, ry: 0, cx: 0, cy: 0 });
  const pausedAtRef = useRef(0);
  const rafIdRef = useRef(0);
  const reducedMotionRef = useRef(false);

  const tiltRad = (tiltDeg * Math.PI) / 180;
  const cosTilt = Math.cos(tiltRad);
  const sinTilt = Math.sin(tiltRad);

  /* ── Hover pause helpers (desktop pointers only, no re-renders) ── */
  const onCardPointerEnter = useCallback((e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    hoverCountRef.current += 1;
  }, []);

  const onCardPointerLeave = useCallback((e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    hoverCountRef.current = Math.max(0, hoverCountRef.current - 1);
  }, []);

  /* ── Measure container & synchronize SVG ellipse ─────────────── */
  const measure = useCallback(() => {
    const containerEl = containerRef.current;
    if (!containerEl) return;

    const cRect = containerEl.getBoundingClientRect();
    const w = cRect.width;
    const h = cRect.height;
    if (w === 0 || h === 0) return;

    const heroEl = heroRef.current;
    const isDesktop = window.innerWidth > 1120 && heroEl !== null;

    let cx: number;
    let cy: number;
    let rx: number;
    let ry: number;

    if (isDesktop && heroEl) {
      // Desktop: compute ellipse relative to the full hero area (excluding header),
      // then translate into the orbit-cards container's local coordinate system.
      const hRect = heroEl.getBoundingClientRect();
      const heroCx = hRect.width * centerXRatio;
      const heroCy = hRect.height * centerYRatio;

      cx = heroCx - (cRect.left - hRect.left);
      cy = heroCy - (cRect.top - hRect.top);
      rx = hRect.width * radiusXRatio;
      ry = hRect.height * radiusYRatio;
    } else {
      // Tablet (<= 1120px): panels sit below the orbital stage, so measure
      // relative to the orbital stage itself.
      cx = w * 0.5;
      cy = h * 0.46;
      rx = w * 0.37;
      ry = h * 0.16;
    }

    dimsRef.current = { w, h, rx, ry, cx, cy };

    // Synchronize the SVG ellipse in exact pixel units so the visible path
    // and animated card centres match 1:1 without aspect-ratio distortion.
    const svgEl = svgRef.current;
    const ellipseEl = ellipseRef.current;
    if (svgEl && ellipseEl) {
      svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
      ellipseEl.setAttribute('cx', String(cx));
      ellipseEl.setAttribute('cy', String(cy));
      ellipseEl.setAttribute('rx', String(rx));
      ellipseEl.setAttribute('ry', String(ry));
      ellipseEl.setAttribute('transform', `rotate(${tiltDeg} ${cx} ${cy})`);
    }
  }, [centerXRatio, centerYRatio, radiusXRatio, radiusYRatio, tiltDeg]);

  /* ── Apply positions, depth scale, opacity & z-index ─────────── */
  const applyPositions = useCallback(
    (elapsedMs: number) => {
      const { w, h, rx, ry, cx, cy } = dimsRef.current;
      if (w === 0 || h === 0) return;

      const angularSpeed = (2 * Math.PI) / durationMs;
      const sign = direction === 'ccw' ? -1 : 1;
      const baseAngle = initialPhase + sign * angularSpeed * elapsedMs;
      const step = (2 * Math.PI) / itemCount;

      for (let i = 0; i < itemCount; i++) {
        const theta = baseAngle + i * step;

        // 1. Unrotated ellipse coordinates
        const localX = rx * Math.cos(theta);
        const localY = ry * Math.sin(theta);

        // 2. Apply tilt rotation
        const x = cx + localX * cosTilt - localY * sinTilt;
        const y = cy + localX * sinTilt + localY * cosTilt;

        // 3. Depth from sin(theta): +1 = closest front, -1 = furthest rear
        const depth = Math.sin(theta);
        const t = (depth + 1) / 2; // normalized [0, 1]

        const scale = scaleRear + t * (scaleFront - scaleRear);
        const opacity = opacityRear + t * (opacityFront - opacityRear);

        // Layering around modelZIndex (10):
        //   Rear half  (depth < 0): z-index 4..9  (above SVG/headline, behind model)
        //   Front half (depth >= 0): z-index 11..16 (in front of model)
        const zIndex =
          depth >= 0
            ? Math.round(modelZIndex + 1 + depth * 5)
            : Math.round(modelZIndex - 1 + depth * 5);

        const el = cardRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(zIndex);
        }
      }
    },
    [
      durationMs,
      direction,
      initialPhase,
      itemCount,
      cosTilt,
      sinTilt,
      scaleFront,
      scaleRear,
      opacityFront,
      opacityRear,
      modelZIndex,
    ],
  );

  /* ── Animation loop ──────────────────────────────────────────── */
  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mql.matches;

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      measure();
      applyPositions(pausedAtRef.current);
    };
    mql.addEventListener('change', onMotionChange);

    const ro = new ResizeObserver(() => {
      measure();
      if (isKeyboardPaused || reducedMotionRef.current || hoverCountRef.current > 0) {
        applyPositions(pausedAtRef.current);
      }
    });

    if (heroRef.current) ro.observe(heroRef.current);
    if (containerRef.current) ro.observe(containerRef.current);

    measure();

    if (reducedMotionRef.current || isKeyboardPaused) {
      applyPositions(pausedAtRef.current);
      return () => {
        ro.disconnect();
        mql.removeEventListener('change', onMotionChange);
      };
    }

    let lastTickTime: number | null = null;

    const tick = (now: number) => {
      if (lastTickTime === null) {
        lastTickTime = now;
      }

      if (hoverCountRef.current === 0) {
        const delta = now - lastTickTime;
        pausedAtRef.current += delta;
      }
      lastTickTime = now;

      applyPositions(pausedAtRef.current);
      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafIdRef.current);
      ro.disconnect();
      mql.removeEventListener('change', onMotionChange);
    };
  }, [isKeyboardPaused, measure, applyPositions]);

  return {
    heroRef,
    containerRef,
    svgRef,
    ellipseRef,
    cardRefs,
    onCardPointerEnter,
    onCardPointerLeave,
    isKeyboardPaused,
    setKeyboardPaused,
  };
}
