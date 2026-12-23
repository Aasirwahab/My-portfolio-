'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import Nav from './nav';
import styles from './style.module.scss';

export default function Header() {
  const header = useRef(null);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    const bar = header.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const measure = new ResizeObserver(entries => {
      for (const { target, contentRect } of entries) {
        target.parentElement.style.setProperty('--full', contentRect.width + 'px');
      }
    });
    bar.querySelectorAll('.' + styles.fold + ' > span').forEach(part => measure.observe(part));

    // Follow the scroll continuously. Limit each step so a fast flick or a
    // missed frame cannot jump straight from the full name to the initials.
    const progress = () => Math.max(0, Math.min(1, window.scrollY / 210));
    let current = progress();
    let frame = 0;
    let previous = 0;
    function draw(time) {
      const target = progress();
      const dt = previous ? Math.min(34, time - previous) : 16;
      previous = time;
      const distance = target - current;
      if (reduced.matches || Math.abs(distance) < .001) {
        current = target;
        previous = frame = 0;
      } else {
        const step = Math.min(dt / 430, Math.abs(distance) * (1 - Math.exp(-dt / 105)));
        current += Math.sign(distance) * step;
        frame = requestAnimationFrame(draw);
      }
      bar.style.setProperty('--fold', reduced.matches ? '0' : current.toFixed(5));
      bar.style.setProperty('--surface-alpha', Math.min(1, window.scrollY / 70).toString());
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    draw(performance.now());
    reduced.addEventListener('change', update);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      reduced.removeEventListener('change', update);
      measure.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return
    const wide = window.matchMedia('(min-width: 769px)')
    const close = () => setOpen(false)
    const onKey = event => { if (event.key === 'Escape') close() }
    wide.addEventListener('change', close)
    window.addEventListener('keydown', onKey)
    return () => {
      wide.removeEventListener('change', close)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header ref={header} className={styles.header} data-dark={pathname === '/contact'}>
        <nav aria-label="Main">
          <Link href="/work">Projects</Link>
          <Link href="/about">About</Link>
        </nav>
        <Link href="/" aria-label="Aasir Wahab home" className={styles.logo}>
          <span aria-hidden="true">&lt;A</span>
          <span className={styles.fold} aria-hidden="true"><span>asir&nbsp;</span></span>
          <span aria-hidden="true">W</span>
          <span className={styles.fold} aria-hidden="true"><span>ahab</span></span>
          <span aria-hidden="true">&nbsp;/&gt;</span>
        </Link>
        <Link className={styles.contact} href="/contact">Contact ↗</Link>
      </header>
      <button type="button" className={styles.menu} aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <AnimatePresence mode="wait">
        {open && <Nav onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
