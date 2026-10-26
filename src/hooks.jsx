import { useEffect, useRef, useState } from 'react';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Fx: a wrapper that adds two optional effects to any element.
 *  - reveal: fades up the first time it scrolls into view
 *  - tilt:   3D tilt toward the mouse, finger or pen (value = max degrees)
 */
export function Fx({ as: Tag = 'div', reveal = false, tilt = 0, delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(!reveal);

  useEffect(() => {
    if (!reveal || shown) return;
    const el = ref.current;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) { setShown(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [reveal, shown]);

  useEffect(() => {
    if (!tilt || prefersReducedMotion()) return;
    const el = ref.current;
    let raf = 0, px = 0.5, py = 0.5;
    const apply = () => {
      raf = 0;
      el.style.setProperty('--ry', ((px - 0.5) * 2 * tilt).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((0.5 - py) * 2 * tilt).toFixed(2) + 'deg');
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      el.dataset.tilting = '1';
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const reset = () => {
      delete el.dataset.tilting;
      px = 0.5; py = 0.5;
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };
    const up = (e) => { if (e.pointerType !== 'mouse') reset(); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerdown', move);
    el.addEventListener('pointerleave', reset);
    el.addEventListener('pointercancel', reset);
    el.addEventListener('pointerup', up);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerdown', move);
      el.removeEventListener('pointerleave', reset);
      el.removeEventListener('pointercancel', reset);
      el.removeEventListener('pointerup', up);
    };
  }, [tilt]);

  const cls = [className, reveal ? 'reveal' : '', reveal && shown ? 'in' : ''].filter(Boolean).join(' ');
  return (
    <Tag ref={ref} className={cls} data-tilt={tilt ? '' : undefined} style={reveal ? { '--d': delay + 'ms' } : undefined} {...rest}>
      {children}
    </Tag>
  );
}

/** Counts a number up from 0 the first time it is visible. The final number is the first render. */
export function CountUp({ value }) {
  const ref = useRef(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    const el = ref.current;
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / 1100);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      setN(0);
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n}</span>;
}

/** Returns the id of the section currently in the middle of the screen. */
export function useScrollSpy(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const seen = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? seen.add(en.target.id) : seen.delete(en.target.id)));
      const current = ids.find((id) => seen.has(id));
      setActive(current || '');
    }, { rootMargin: '-35% 0px -55% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}
