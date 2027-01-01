import { ImageResponse } from 'next/og';
import { siteTitle } from '@/lib/site';

// The preview picture shown when the site link is shared.
export const alt = siteTitle;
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
          justifyContent: 'center',
          padding: 96,
          color: 'white',
          backgroundColor: '#0b0b14',
          backgroundImage: 'linear-gradient(135deg, #0b0b14 35%, #4b1a80 75%, #0e7490 100%)',
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700 }}>Steffin Thomas</div>
        <div style={{ fontSize: 48, marginTop: 16 }}>Data Analyst</div>
        <div style={{ fontSize: 32, marginTop: 40, color: '#d1d5db' }}>
          Python | SQL | Power BI | Tableau | Excel
        </div>
      </div>
    ),
    size
  );
}
