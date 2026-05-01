import { useRef, useEffect, useState } from 'react';
import AmberCascades from './AmberCascades';
import LiquidGlassButton from '../components/LiquidGlassButton';
import { heroConfig } from '../config';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [titleWidth, setTitleWidth] = useState<number>(0);

  useEffect(() => {
    const measure = () => {
      if (titleRef.current) setTitleWidth(titleRef.current.offsetWidth);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  if (!heroConfig.title) {
    return null;
  }

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh' }}
    >
      <AmberCascades />
      <div
        className="relative z-10 flex flex-col justify-between pointer-events-none"
        style={{
          height: '100%',
          padding: '28vh 5vw 8vh',
        }}
      >
        <div>
          <div className="flex items-start flex-col lg:flex-row lg:items-center" style={{ gap: 'clamp(20px, 3vw, 60px)' }}>
            <div>
              <h1
                ref={titleRef}
                className="text-white"
                style={{
                  fontFamily: "'GeistMono', monospace",
                  fontWeight: 400,
                  fontSize: 'clamp(48px, 6vw, 96px)',
                  lineHeight: 1.0,
                  letterSpacing: '-3px',
                  textShadow: '0 4px 24px rgba(0,0,0,0.8)',
                  marginBottom: 'clamp(32px, 4vw, 56px)',
                  width: 'fit-content',
                }}
              >
                {heroConfig.title}
              </h1>
              {heroConfig.subtitleLine1 && (
                <p
                  style={{
                    fontFamily: "'GeistMono', monospace",
                    fontWeight: 200,
                    fontSize: 'clamp(15px, 1.5vw, 22px)',
                    lineHeight: 1.7,
                    letterSpacing: '-0.3px',
                    color: '#ffffff',
                    margin: '0 0 12px 0',
                    width: titleWidth || 'auto',
                    maxWidth: '100%',
                    textShadow: '0 2px 12px rgba(0,0,0,0.6)',
                  }}
                >
                  {heroConfig.subtitleLine1}
                </p>
              )}
              {heroConfig.subtitleLine2 && (
                <p
                  style={{
                    fontFamily: "'GeistMono', monospace",
                    fontWeight: 200,
                    fontSize: 'clamp(15px, 1.5vw, 22px)',
                    lineHeight: 1.7,
                    letterSpacing: '-0.3px',
                    color: '#ffffff',
                    margin: 0,
                    width: titleWidth || 'auto',
                    maxWidth: '100%',
                    textShadow: '0 2px 12px rgba(0,0,0,0.6)',
                  }}
                >
                  {heroConfig.subtitleLine2}
                </p>
              )}
            </div>
            {/* ASCII Art Face */}
            <pre
              className="hidden lg:block"
              style={{
                fontFamily: "'GeistMono', 'Courier New', monospace",
                fontSize: 'clamp(11px, 1.1vw, 16px)',
                lineHeight: 1.15,
                color: 'rgba(200, 170, 130, 0.85)',
                textShadow: '0 0 40px rgba(200, 170, 130, 0.6), 0 0 80px rgba(200, 170, 130, 0.2)',
                whiteSpace: 'pre',
                userSelect: 'none',
                marginTop: 4,
                letterSpacing: '1px',
              }}
            >{`     .-------.
    /  o   o  \
   |     _     |
   |    ( )    |
    \   '-'   /
     '-.___ .-'
    / |     | \
   /  |  .  |  \
  /   |     |   \
      '-----'`}</pre>
          </div>
        </div>

        {heroConfig.ctaText && (
          <div style={{ display: 'flex', justifyContent: 'center' }} className="pointer-events-auto">
            <LiquidGlassButton
              onClick={() => {
                document.querySelector('#curriculum')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {heroConfig.ctaText}
            </LiquidGlassButton>
          </div>
        )}
      </div>
    </section>
  );
}
