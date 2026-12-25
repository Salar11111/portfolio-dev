'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PERSON } from '@/lib/data';
import SealEmblem from './SealEmblem';
import styles from './DoorGate.module.css';

export default function DoorGate() {
  const router = useRouter();
  const [phase, setPhase] = useState<'closed' | 'opening'>('closed');
  const [armed, setArmed] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    router.prefetch('/');
    return () => timers.current.forEach(clearTimeout);
  }, [router]);

  function openDoor() {
    if (phase !== 'closed') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      router.push('/');
      return;
    }
    setPhase('opening');
    timers.current.push(window.setTimeout(() => router.push('/'), 1350));
  }

  return (
    <div
      className={`${styles.gate} ${phase === 'opening' ? styles.opening : ''} ${armed ? styles.armed : ''}`}
    >
      <div className={styles.stage}>
        <div className={styles.seamCenter} aria-hidden />
        <DoorLeaf side="left" />
        <DoorLeaf side="right" />

        <button
          type="button"
          className={styles.sealButton}
          onClick={openDoor}
          disabled={phase !== 'closed'}
          onMouseEnter={() => setArmed(true)}
          onMouseLeave={() => setArmed(false)}
          onFocus={() => setArmed(true)}
          onBlur={() => setArmed(false)}
          aria-label="Turn the seal and open the portfolio"
        />
      </div>

      <p className={styles.hint} aria-hidden>
        Turn the seal to enter
      </p>
      <p className={styles.srName}>{PERSON.name}</p>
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
              <span className={styles.urdu}>برمجيات</span>
              {' · '}
              <span className={styles.inscription}>SOFTWARE · SYSTEMS</span>
            </>
          ) : (
            <>
              <span className={styles.inscription}>INTERFACES · DATA</span>
              {' · '}
              <span className={styles.urdu}>تطوير</span>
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
