'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PERSON } from '@/lib/data';
import {
  ARRIVAL_KEY,
  DOOR_OPEN_MS,
  SPACE_JUMP_MS,
  endSpaceJump,
  startSpaceJump,
} from '@/lib/spaceJump';
import SealEmblem from './SealEmblem';
import styles from './DoorGate.module.css';

export default function DoorGate() {
  const router = useRouter();
  const [phase, setPhase] = useState<'closed' | 'opening' | 'jumping'>('closed');
  const [armed, setArmed] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    router.prefetch('/');
    return () => {
      timers.current.forEach(clearTimeout);
      if (sessionStorage.getItem(ARRIVAL_KEY) !== '1') endSpaceJump();
    };
  }, [router]);

  function goHome(cinematic = false) {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (cinematic) sessionStorage.setItem(ARRIVAL_KEY, '1');
    else {
      sessionStorage.removeItem(ARRIVAL_KEY);
      endSpaceJump();
    }
    router.push('/');
  }

  function openDoor() {
    if (phase === 'opening' || phase === 'jumping') {
      goHome();
      return;
    }
    if (phase !== 'closed') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      goHome();
      return;
    }
    setPhase('opening');
    timers.current.push(window.setTimeout(() => {
      setPhase('jumping');
      startSpaceJump();
    }, DOOR_OPEN_MS));
    timers.current.push(window.setTimeout(() => goHome(true), DOOR_OPEN_MS + SPACE_JUMP_MS));
  }

  return (
    <div
      className={`${styles.gate} ${phase === 'opening' ? styles.opening : ''} ${phase === 'jumping' ? styles.jumping : ''} ${armed ? styles.armed : ''}`}
    >
      <div className={styles.slit} aria-hidden />
      <div className={styles.stage}>
        <div className={styles.seamCenter} aria-hidden />
        <DoorLeaf side="left" />
        <DoorLeaf side="right" />

        <button
          type="button"
          className={styles.sealButton}
          onClick={openDoor}
          onMouseEnter={() => setArmed(true)}
          onMouseLeave={() => setArmed(false)}
          onFocus={() => setArmed(true)}
          onBlur={() => setArmed(false)}
          aria-label={phase === 'closed' ? 'Press the seal and open the portfolio' : 'Skip the opening and enter the portfolio'}
        />
      </div>

      <h1 className="sr-only">{PERSON.name}</h1>
      <p className={styles.hint} aria-hidden={phase !== 'closed'}>
        {phase === 'closed' ? 'Press the seal to enter' : phase === 'opening' ? 'Opening the door' : 'Entering'}
      </p>
      <p className={styles.status} role="status" aria-live="polite">
        {phase === 'opening'
          ? 'Opening the door. Press the seal again to enter now.'
          : phase === 'jumping'
            ? 'Entering the portfolio. Press again to enter now.'
            : ''}
      </p>
      <a href="/" className={styles.skip}>
        Skip
      </a>
    </div>
  );
}

function DoorLeaf({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';

  return (
    <div className={`${styles.leaf} ${isLeft ? styles.left : styles.right}`}>
      <span className={styles.innerLip} aria-hidden />
      <span className={styles.sideRail} aria-hidden>
        <span className={styles.stileText}>
          {isLeft
            ? 'function · async · await · return · import · export'
            : '0x01 · 0x10 · 0x11 · 0x00 · { } · </> · const'}
        </span>
      </span>
      <span className={styles.topRail} aria-hidden>
        <span className={styles.railText}>
          {isLeft ? (
            <>
              <span className={styles.script}>Code is craft</span>
              {'  ⟨/⟩  '}
              <span className={styles.inscription}>COMPILE · CREATE</span>
            </>
          ) : (
            <>
              <span className={styles.inscription}>DEPLOY · ITERATE</span>
              {'  ⟨/⟩  '}
              <span className={styles.script}>build what lasts</span>
            </>
          )}
        </span>
      </span>
      <span className={styles.bottomRail} aria-hidden>
        <span className={styles.railText}>
          {isLeft ? (
            <>
              <span className={styles.arabic} lang="ar">برمجيات</span>
              {' · '}
              <span className={styles.inscription}>SOFTWARE · SYSTEMS</span>
            </>
          ) : (
            <>
              <span className={styles.inscription}>INTERFACES · DATA</span>
              {' · '}
              <span className={styles.arabic} lang="ar">تطوير</span>
            </>
          )}
        </span>
      </span>
      <span className={`${styles.cornerPlate} ${styles.cornerTop}`} aria-hidden />
      <span className={`${styles.cornerPlate} ${styles.cornerBottom}`} aria-hidden />

      <span className={`${styles.recess} ${isLeft ? styles.recessLeft : styles.recessRight}`} aria-hidden />
      <div className={`${styles.sealHalf} ${isLeft ? styles.sealLeft : styles.sealRight}`}>
        <SealEmblem idPrefix={side} className={styles.sealArt} />
      </div>
    </div>
  );
}
