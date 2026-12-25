/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { LOGO_PATH } from '../assets/logo';

const mq = q => typeof matchMedia !== 'undefined' && matchMedia(q).matches;
const fine = mq('(pointer:fine)');
const reduce = mq('(prefers-reduced-motion: reduce)');

/* ---------- readiness: wait for the TobiCodes loader (if present) ---------- */
export const ReadyCtx = createContext(true);
export function useReadyState() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const on = () => setReady(true);
    // child effects run before the loader's own effect, so check one frame later
    const id = requestAnimationFrame(() => { if (!document.documentElement.classList.contains('tc-loading')) on(); });
    window.addEventListener('tobicodes:ready', on, { once: true });
    return () => { cancelAnimationFrame(id); window.removeEventListener('tobicodes:ready', on); };
  }, []);
  return ready;
}

export function useInView(threshold = 0.18) {
  const ready = useContext(ReadyCtx);
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ready || seen || !ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ready, seen, threshold]);
  return [ref, seen];
}

/* ---------- text + reveal primitives ---------- */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, style, ...rest }) {
  const [ref, seen] = useInView();
  return (
    <Tag ref={ref} data-r="" className={`${className}${seen ? ' in' : ''}`} style={{ '--d': `${delay}s`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

export function Split({ as: Tag = 'h2', text, className = '' }) {
  const [ref, seen] = useInView();
  return (
    <Tag ref={ref} className={`split ${className}${seen ? ' in' : ''}`} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="w"><span style={{ '--i': i }}>{w}</span></span>{' '}
        </span>
      ))}
    </Tag>
  );
}

export function Stat({ n, s = '', label, delay = 0 }) {
  const [ref, seen] = useInView();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (reduce) { setV(n); return; }
    let raf; const t0 = performance.now();
    const f = t => { const k = Math.min(1, (t - t0) / 1600); setV(Math.round(n * (1 - Math.pow(1 - k, 4)))); if (k < 1) raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [seen, n]);
  return (
    <div ref={ref} data-r="" className={`st${seen ? ' in' : ''}`} style={{ '--d': `${delay}s` }}>
      <b>{v}{s}</b><span>{label}</span>
    </div>
  );
}

/* ---------- interaction ---------- */
export function useMagnetic() {
  const ref = useRef(null);
  useEffect(() => {
    const b = ref.current;
    if (!b || !fine || reduce) return;
    const mv = e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.28}px,${(e.clientY - r.top - r.height / 2) * 0.4}px)`; };
    const lv = () => { b.style.transform = ''; };
    b.addEventListener('pointermove', mv); b.addEventListener('pointerleave', lv);
    return () => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); };
  }, []);
  return ref;
}

export function Btn({ as: Tag = 'a', variant = '', className = '', ...p }) {
  const ref = useMagnetic();
  return <Tag ref={ref} className={`pf-btn ${variant} ${className}`} {...p} />;
}

export function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!fine || reduce) return;
    const cur = ref.current; let cx = 0, cy = 0, x = 0, y = 0, raf;
    const mv = e => { x = e.clientX; y = e.clientY; };
    const ov = e => cur.classList.toggle('h', !!(e.target.closest && e.target.closest('a,button,.pf-card')));
    window.addEventListener('pointermove', mv); document.addEventListener('pointerover', ov);
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; cur.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', mv); document.removeEventListener('pointerover', ov); };
  }, []);
  return <div className="cur" ref={ref} aria-hidden="true" />;
}

/* ---------- nav + scroll progress ---------- */
export function Logo() {
  return <svg viewBox="0 0 71 99" aria-hidden="true"><path fillRule="evenodd" d={LOGO_PATH} /></svg>;
}

export function Nav({ name, links, onHireClick }) {
  const [sc, setSc] = useState(false);
  const [hide, setHide] = useState(false);
  const bar = useRef(null);
  useEffect(() => {
    let ly = 0;
    const on = () => {
      const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      setSc(y > 40); setHide(y > ly && y > 300); ly = y;
    };
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <div className="bar" ref={bar} />
      <header className={`pf-nav${sc ? ' sc' : ''}${hide ? ' hide' : ''}`}>
        <a className="logo" href="#top"><Logo />{name}</a>
        <nav>
          {links.map(([l, h]) => <a key={l} href={h}>{l}</a>)}
          <Btn as="button" type="button" variant="sm" onClick={onHireClick}>Hire me</Btn>
        </nav>
      </header>
    </>
  );
}

/* ---------- hero dot field ---------- */
export function HeroField() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, g = cv.getContext('2d'), host = cv.parentElement;
    let W, H, dots = [], mx = -999, my = -999, vis = true, raf = 0;
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
      const gap = W < 640 ? 26 : 34; dots = [];
      for (let X = gap / 2; X < W; X += gap) for (let Y = gap / 2; Y < H; Y += gap) dots.push([X, Y]);
    };
    const mv = e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const lv = () => { mx = my = -999; };
    const tick = t => {
      if (!vis) return;
      g.clearRect(0, 0, W, H);
      for (const [X, Y] of dots) {
        const dx = X - mx, dy = Y - my, d = Math.hypot(dx, dy), f = d < 190 ? 1 - d / 190 : 0;
        const a = 0.12 + (reduce ? 0 : Math.sin(t * 0.0011 + X * 0.012 + Y * 0.009) * 0.05) + f * 0.75, k = f * 14;
        g.fillStyle = `rgba(255,255,255,${Math.max(0.02, a).toFixed(3)})`;
        g.beginPath(); g.arc(X + (d ? (dx / d) * k : 0), Y + (d ? (dy / d) * k : 0), 1 + f * 2.2, 0, 6.283); g.fill();
      }
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    size(); window.addEventListener('resize', size);
    host.addEventListener('pointermove', mv); host.addEventListener('pointerleave', lv);
    const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) { cancelAnimationFrame(raf); tick(performance.now()); } });
    io.observe(cv); tick(performance.now());
    return () => { vis = false; cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', size); host.removeEventListener('pointermove', mv); host.removeEventListener('pointerleave', lv); };
  }, []);
  return <canvas id="hc" ref={ref} aria-hidden="true" />;
}

/* ---------- sections' building blocks ---------- */
export function ProjectCard({ p, delay = 0 }) {
  const [ref, seen] = useInView();
  useEffect(() => {
    const c = ref.current;
    if (!c || !fine || reduce) return;
    const mv = e => {
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', px * 100 + '%'); c.style.setProperty('--my', py * 100 + '%');
      c.style.transform = `perspective(1100px) rotateX(${(0.5 - py) * 4}deg) rotateY(${(px - 0.5) * 5}deg)`;
    };
    const lv = () => { c.style.transform = ''; };
    c.addEventListener('pointermove', mv); c.addEventListener('pointerleave', lv);
    return () => { c.removeEventListener('pointermove', mv); c.removeEventListener('pointerleave', lv); };
  }, [ref]);
  return (
    <article ref={ref} data-r="" className={`pf-card${seen ? ' in' : ''}`} style={{ '--d': `${delay}s` }}>
      <div className={`shot${p.image ? ' has-img' : ''}`}>
        {p.image ? <img src={p.image} alt={`${p.title} screenshot`} /> : 'SCREENSHOT PLACEHOLDER'}
      </div>
      <div className="meta">
        <div><span className="no">{p.no}</span><h3>{p.title}</h3><p>{p.desc}</p><p className="out">{p.outcome}</p></div>
        <div>
          <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
          <div className="links" style={{ marginTop: 20 }}><a href={p.demo}>Live demo ↗</a><a href={p.code}>Code ↗</a></div>
        </div>
      </div>
    </article>
  );
}

function TimelineItem({ time, title, text, next }) {
  const [ref, seen] = useInView();
  return (
    <li ref={ref} className={`${next ? 'nx ' : ''}${seen ? 'in' : ''}`}>
      <time>{time}</time><h3>{title}</h3><p>{text}</p>
    </li>
  );
}

export function Timeline({ items }) {
  const ref = useRef(null);
  useEffect(() => {
    const on = () => { const r = ref.current.getBoundingClientRect(); ref.current.style.setProperty('--p', Math.max(0, Math.min(1, (innerHeight * 0.65 - r.top) / r.height))); };
    on(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return <ol className="tl" ref={ref}>{items.map(i => <TimelineItem key={i.title} {...i} />)}</ol>;
}

export function CopyEmail({ email }) {
  const [done, setDone] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(email); } catch (_) { /* clipboard blocked */ } setDone(true); setTimeout(() => setDone(false), 2000); };
  return (
    <>
      <Reveal><Btn as="button" variant="pri mail" onClick={copy}>{done ? 'Copied ✓' : email}</Btn></Reveal>
      <Reveal as="p" className="note">{done ? 'Copied to clipboard ✓' : 'Click to copy. I reply within 24 hours.'}</Reveal>
    </>
  );
}
