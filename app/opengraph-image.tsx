import { ImageResponse } from 'next/og';

export const alt = 'Ather Labs — Android Apps, AI Systems & Flagship Websites';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#060608',
          display: 'flex',
          padding: '44px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top-right subtle cobalt radial glow */}
        <div
          style={{
            position: 'absolute',
            top: '-140px',
            right: '-100px',
            width: '720px',
            height: '520px',
            borderRadius: '9999px',
            background:
              'radial-gradient(circle, rgba(79, 125, 243, 0.24) 0%, rgba(79, 125, 243, 0.06) 45%, transparent 72%)',
          }}
        />

        {/* Framed studio card */}
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderRadius: '28px',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            backgroundColor: 'rgba(14, 16, 21, 0.72)',
            padding: '52px 56px',
            position: 'relative',
          }}
        >
          {/* Top Badge */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 20px',
                borderRadius: '9999px',
                border: '1px solid rgba(79, 125, 243, 0.35)',
                backgroundColor: 'rgba(79, 125, 243, 0.1)',
                color: '#F5F5F7',
                fontSize: '18px',
                fontWeight: 600,
                letterSpacing: '0.14em',
              }}
            >
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '9999px',
                  backgroundColor: '#4F7DF3',
                }}
              />
              <span>ATHER LABS · PRODUCT ENGINEERING STUDIO</span>
            </div>
          </div>

          {/* Main Display Headline */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              maxWidth: '920px',
            }}
          >
            <div
              style={{
                fontSize: '64px',
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: '#F5F5F7',
              }}
            >
              Android Apps, AI Systems & Flagship Websites.
            </div>
          </div>

          {/* Bottom Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '28px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: '20px',
            }}
          >
            <span style={{ color: '#8A8F98', fontWeight: 500 }}>
              5+ Android Apps Built · Production AI · Mobile-First Web
            </span>
            <span style={{ color: '#F5F5F7', fontWeight: 600 }}>
              ather-labs.vercel.app
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
