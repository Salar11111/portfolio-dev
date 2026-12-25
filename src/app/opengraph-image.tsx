import { ImageResponse } from 'next/og';
import { PERSON } from '@/lib/data';

export const alt = `${PERSON.name} — ${PERSON.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#000000',
          color: '#F0EDE8',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px 96px',
          border: '2px solid rgba(196,165,116,0.45)',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 22, letterSpacing: 8, color: '#C4A574', marginBottom: 28 }}>
          {PERSON.initials} · {PERSON.title.toUpperCase()}
        </div>
        <div style={{ display: 'flex', fontSize: 84, lineHeight: 1.02, letterSpacing: -2, fontFamily: 'serif' }}>
          {PERSON.name}
        </div>
        <div style={{ display: 'flex', width: 160, height: 2, background: '#C4A574', marginTop: 32, marginBottom: 32 }} />
        <div style={{ display: 'flex', fontSize: 28, color: '#C8C4BE', maxWidth: 900, lineHeight: 1.4 }}>
          {PERSON.hero}
        </div>
      </div>
    ),
    size
  );
}
