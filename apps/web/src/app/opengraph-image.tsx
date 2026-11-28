import { ImageResponse } from 'next/og';

export const alt = 'Avitus Materia — meble z litego, starego i odzyskanego drewna';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #1D1916 0%, #28211C 60%, #3a2c22 100%)',
          color: '#F4F0E7',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 10, color: '#C09261' }}>AVITUS MATERIA</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 76, lineHeight: 1.08, fontFamily: 'serif' }}>Drewno z historią.</div>
          <div style={{ display: 'flex', fontSize: 76, lineHeight: 1.08, fontFamily: 'serif' }}>Formy na pokolenia.</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#EBE3D6' }}>
          <span>Meble na wymiar · stary dąb · drewno z odzysku</span>
          <span style={{ color: '#C09261', letterSpacing: 6 }}>BUILT FOR GENERATIONS</span>
        </div>
      </div>
    ),
    size,
  );
}
