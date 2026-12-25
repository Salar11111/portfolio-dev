'use client';

import { useEffect, useState, useRef } from 'react';
import { PERSON } from '@/lib/data';
import styles from './Navbar.module.css';

const LINKS = [
  { label: 'Work',         href: '#projects' },
  { label: 'About',        href: '#about' },
  { label: 'Experience',   href: '#experience' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Contact',      href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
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
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    drawerRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    return () => {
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
          <span className={styles.mark}>{PERSON.initials}</span>
        </a>

        <nav className={styles.nav} onMouseLeave={onNavLeave} aria-label="Main">
          <div ref={indicatorRef} className={styles.indicator} aria-hidden />
          {LINKS.map(l => (
            <a key={l.href} href={l.href} className={styles.navLink} onMouseEnter={onLinkEnter}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className={styles.hire}>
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
            <a key={l.href} href={l.href} className={styles.drawerLink} onClick={() => setOpen(false)}>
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
