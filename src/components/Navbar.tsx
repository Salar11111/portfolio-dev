'use client';

import { useEffect, useState, useRef } from 'react';
import { PERSON } from '@/lib/data';
import SealMark from './SealMark';
import styles from './Navbar.module.css';

const LINKS = [
  { label: 'Work',         href: '#projects',     id: 'projects' },
  { label: 'About',        href: '#about',        id: 'about' },
  { label: 'Experience',   href: '#experience',   id: 'experience' },
  { label: 'Skills',       href: '#skills',       id: 'skills' },
  { label: 'Contact',      href: '#contact',      id: 'contact' },
];

const SECTION_IDS = ['home', ...LINKS.map(l => l.id)];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState('home');
  const indicatorRef = useRef<HTMLDivElement>(null);
  const burgerRef    = useRef<HTMLButtonElement>(null);
  const drawerRef    = useRef<HTMLElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const updateActive = () => {
      const marker = window.innerHeight * 0.38;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) current = id;
      }
      setActive(current);
    };

    updateActive();
    const frame = window.requestAnimationFrame(updateActive);
    const timer = window.setTimeout(updateActive, 120);
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    window.addEventListener('hashchange', updateActive);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
      window.removeEventListener('hashchange', updateActive);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const main = document.getElementById('main');
    const footer = document.querySelector('footer');
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');

    const focusables = () => {
      const drawerLinks = drawerRef.current
        ? [...drawerRef.current.querySelectorAll<HTMLElement>('a')]
        : [];
      return [burgerRef.current, ...drawerLinks].filter((el): el is HTMLElement => el !== null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    drawerRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      document.removeEventListener('keydown', onKeyDown);
      burgerRef.current?.focus();
    };
  }, [open]);

  function onLinkEnter(e: React.MouseEvent<HTMLAnchorElement>) {
    const el  = e.currentTarget;
    const ind = indicatorRef.current;
    if (!ind) return;
    const rect = el.getBoundingClientRect();
    const nav  = el.closest('nav')!.getBoundingClientRect();
    ind.style.opacity   = '1';
    ind.style.width     = `${rect.width}px`;
    ind.style.transform = `translateX(${rect.left - nav.left}px)`;
  }
  function onNavLeave() {
    if (indicatorRef.current) indicatorRef.current.style.opacity = '0';
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.solid : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.logo} aria-label={`${PERSON.name}, home`}>
          <SealMark className={styles.mark} />
        </a>

        <nav className={styles.nav} onMouseLeave={onNavLeave} aria-label="Main">
          <div ref={indicatorRef} className={styles.indicator} aria-hidden />
          {LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`${styles.navLink} ${active === l.id ? styles.navLinkActive : ''}`}
              aria-current={active === l.id ? 'true' : undefined}
              onMouseEnter={onLinkEnter}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={PERSON.mailto}
          className={styles.hire}
        >
          Hire me
        </a>

        <button
          ref={burgerRef}
          className={`${styles.burger} ${open ? styles.burgerX : ''}`}
          onClick={() => setOpen(p => !p)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-drawer"
        >
          <span /><span />
        </button>
      </div>

      {open && (
        <nav ref={drawerRef} id="mobile-drawer" className={styles.drawer} aria-label="Mobile">
          {LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`${styles.drawerLink} ${active === l.id ? styles.drawerLinkActive : ''}`}
              aria-current={active === l.id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href={PERSON.mailto} className={styles.drawerEmail} onClick={() => setOpen(false)}>
            {PERSON.email}
          </a>
        </nav>
      )}
    </header>
  );
}
