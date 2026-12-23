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
    const measure = new ResizeObserver(entries => {
      for (const { target, contentRect } of entries) {
        target.parentElement.style.setProperty('--full', contentRect.width + 'px');
      }
    });
    bar.querySelectorAll('.' + styles.fold + ' > span').forEach(part => measure.observe(part));

    // Keep the logo tied to native scroll position, including restored pages.
    function update() {
      const y = Math.max(0, window.scrollY);
      const range = Math.max(1, Math.min(210, document.documentElement.scrollHeight - window.innerHeight));
      bar.style.setProperty('--fold', String(Math.min(1, y / range)));
      bar.style.setProperty('--surface-alpha', String(Math.min(1, y / 70)));
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('pageshow', update);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('pageshow', update);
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
