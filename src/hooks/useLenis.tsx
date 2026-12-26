<<<<<<< HEAD
import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
=======
import { createContext, useContext, useEffect, useRef } from 'react';
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
import type { ReactNode } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from './useReducedMotion';

interface LenisApi {
  scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number }) => void;
<<<<<<< HEAD
  lockScroll: () => void;
  unlockScroll: () => void;
}

const noop = (): void => {};

=======
}

>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
const LenisContext = createContext<LenisApi>({
  scrollTo: (target, opts) => {
    if (typeof target === 'number') window.scrollTo({ top: target });
    else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView();
    } else target.scrollIntoView();
    void opts;
  },
<<<<<<< HEAD
  lockScroll: noop,
  unlockScroll: noop,
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
});

export const useLenis = (): LenisApi => useContext(LenisContext);

/** Smooth inertial scrolling. Disabled automatically for prefers-reduced-motion. */
export function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
<<<<<<< HEAD
  const scrollLocks = useRef(0);
  const lockedScrollY = useRef(0);

  const lockScroll = useCallback((): void => {
    if (scrollLocks.current === 0) lockedScrollY.current = window.scrollY;
    scrollLocks.current += 1;
    document.documentElement.classList.add('lenis-stopped');
    lenisRef.current?.stop();
  }, []);

  const unlockScroll = useCallback((): void => {
    if (scrollLocks.current === 0) return;
    scrollLocks.current -= 1;
    if (scrollLocks.current === 0) {
      document.documentElement.classList.remove('lenis-stopped');
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.start();
        lenis.scrollTo(lockedScrollY.current, { immediate: true, force: true });
      } else {
        window.scrollTo({ top: lockedScrollY.current, behavior: 'auto' });
      }
    }
  }, []);

  const scrollTo = useCallback((target: string | number | HTMLElement, opts?: { offset?: number }): void => {
    const offset = opts?.offset ?? -120;
    const l = lenisRef.current;
    if (l) {
      l.scrollTo(target, { offset });
      return;
    }
    if (typeof target === 'number') window.scrollTo({ top: target });
    else {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: 'auto' });
      }
    }
  }, []);
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e

  useEffect(() => {
    if (reduced) return undefined;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenisRef.current = lenis;
<<<<<<< HEAD
    if (scrollLocks.current > 0) lenis.stop();
=======
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e
    let raf = 0;
    const loop = (time: number): void => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

<<<<<<< HEAD
  const api = useMemo(() => ({ scrollTo, lockScroll, unlockScroll }), [scrollTo, lockScroll, unlockScroll]);
=======
  const api: LenisApi = {
    scrollTo: (target, opts) => {
      const offset = opts?.offset ?? -120;
      const l = lenisRef.current;
      if (l) {
        l.scrollTo(target, { offset });
        return;
      }
      if (typeof target === 'number') window.scrollTo({ top: target });
      else {
        const el = typeof target === 'string' ? document.querySelector(target) : target;
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior: 'auto' });
        }
      }
    },
  };
>>>>>>> 4626899f3c4e332ce401523b903b7d2aced89a8e

  return <LenisContext.Provider value={api}>{children}</LenisContext.Provider>;
}
