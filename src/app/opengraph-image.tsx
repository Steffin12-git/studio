import { ImageResponse } from 'next/og';
import { about } from '@/lib/data';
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
          backgroundColor: '#0b0914',
          backgroundImage: 'linear-gradient(100deg, #6d28d9 -30%, #0b0914 45%, #0b0914 60%, #0f766e 130%)',
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700 }}>Steffin Thomas</div>
        <div style={{ fontSize: 48, marginTop: 16 }}>{about.role}</div>
        <div style={{ fontSize: 32, marginTop: 40, color: '#45e0d6' }}>
          Python, SQL, dbt, BigQuery, AWS, Power BI, RAG
        </div>
      </div>
    ),
    size
  );
}
