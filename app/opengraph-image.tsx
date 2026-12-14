import { ImageResponse } from 'next/og';
import { company } from '@/lib/content';

export const runtime = 'edge';
export const alt = `${company.name} | ${company.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

  const logoFile = new URL('../public/logo.png', import.meta.url);

  export default async function OgImage() {
    const buf = await fetch(logoFile).then((r) => r.arrayBuffer());
    const bytes = new Uint8Array(buf);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    const logoSrc = `data:image/png;base64,${btoa(binary)}`;

    return new ImageResponse(
      (
        <div
          style={{
            width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72,
            backgroundColor: '#000000',
            backgroundImage: 'radial-gradient(circle at 80% 20%, #9114FF 0%, rgba(145,20,255,0) 45%)',
            color: '#F5F7FF', fontFamily: 'sans-serif',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, fontWeight: 600 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={56} height={56} alt="" style={{ borderRadius: 12 }} />
            {company.name}
          </div>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, lineHeight: 1, letterSpacing: -3, maxWidth: 1000 }}>Launch your IT career.</div>
          <div style={{ display: 'flex', fontSize: 24, color: '#929BB6', letterSpacing: 4, textTransform: 'uppercase' }}>Snowflake · Azure · Java · Salesforce · Testing</div>
        </div>
      ),
      size,
    );
  }
