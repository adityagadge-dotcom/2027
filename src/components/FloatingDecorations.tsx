import React from 'react';

interface FloatingDecorationsProps {
  variant?: 'universe' | 'petals' | 'finale';
}

const STARS = [
  { top: '8%', left: '12%', size: 2, delay: '0s', duration: '4.2s' },
  { top: '14%', left: '28%', size: 3, delay: '1.1s', duration: '5.1s' },
  { top: '10%', left: '66%', size: 2, delay: '0.6s', duration: '3.8s' },
  { top: '19%', left: '84%', size: 3, delay: '1.9s', duration: '4.6s' },
  { top: '28%', left: '18%', size: 2, delay: '2.4s', duration: '5.4s' },
  { top: '32%', left: '74%', size: 2, delay: '0.3s', duration: '4.0s' },
  { top: '44%', left: '9%', size: 3, delay: '1.5s', duration: '4.9s' },
  { top: '48%', left: '91%', size: 2, delay: '2.8s', duration: '3.7s' },
  { top: '62%', left: '14%', size: 2, delay: '0.9s', duration: '5.0s' },
  { top: '68%', left: '83%', size: 3, delay: '1.7s', duration: '4.4s' },
  { top: '79%', left: '24%', size: 2, delay: '2.1s', duration: '4.8s' },
  { top: '84%', left: '69%', size: 2, delay: '0.4s', duration: '3.9s' },
  { top: '23%', left: '49%', size: 2, delay: '1.3s', duration: '5.3s' },
  { top: '56%', left: '42%', size: 2, delay: '2.6s', duration: '4.3s' },
];

const PETALS = [
  { left: '10%', bottom: '12%', delay: '0s', duration: '11s', scale: 0.9 },
  { left: '26%', bottom: '6%', delay: '2.2s', duration: '13s', scale: 1.1 },
  { left: '48%', bottom: '16%', delay: '4.1s', duration: '12s', scale: 0.85 },
  { left: '72%', bottom: '10%', delay: '1.4s', duration: '10.5s', scale: 1.0 },
  { left: '88%', bottom: '18%', delay: '3.3s', duration: '12.5s', scale: 0.95 },
];

export const FloatingDecorations: React.FC<FloatingDecorationsProps> = ({
  variant = 'universe',
}) => {
  if (variant === 'petals') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {PETALS.map((petal, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            className={`animate-float-up absolute h-5 w-5 text-[#e57a99]/35 ${
              idx % 2 === 1 ? 'hidden sm:block' : ''
            }`}
            style={
              {
                left: petal.left,
                bottom: petal.bottom,
                '--float-delay': petal.delay,
                '--float-duration': petal.duration,
                transform: `scale(${petal.scale})`,
              } as React.CSSProperties
            }
            fill="currentColor"
          >
            <path d="M12 2C8.8 5.2 6 9.3 6 13.4C6 17.5 8.7 21 12 21C15.3 21 18 17.5 18 13.4C18 9.3 15.2 5.2 12 2Z" />
          </svg>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Ambient rose and lavender twilight clouds (lighter on mobile for smooth Safari scrolling) */}
      <div className="animate-drift absolute -top-20 -left-16 h-56 w-56 rounded-full bg-[#e57a99]/16 blur-2xl sm:-top-24 sm:-left-20 sm:h-96 sm:w-96 sm:bg-[#e57a99]/18 sm:blur-3xl" />
      <div className="animate-drift hidden sm:block absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full bg-[#cdb4db]/16 blur-3xl" />
      <div className="hidden sm:block absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#e6c687]/10 blur-3xl" />

      {/* Twinkling starfield (trimmed on mobile to reduce repaint overhead) */}
      {STARS.map((star, index) => (
        <span
          key={index}
          className={`animate-twinkle absolute rounded-full bg-[#faf6f0] ${
            index % 2 === 1 ? 'hidden sm:block' : ''
          }`}
          style={
            {
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: '0 0 8px rgba(250, 246, 240, 0.75)',
              '--twinkle-delay': star.delay,
              '--twinkle-duration': star.duration,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Subtle shooting stars in upper sky */}
      <span
        className="animate-shooting-star absolute top-[7%] right-[14%] h-[1.5px] w-20 rounded-full bg-gradient-to-l from-[#f3e2bc]/75 via-[#f5b8c8]/55 to-transparent"
        style={
          {
            '--shoot-delay': '2.2s',
            '--shoot-duration': variant === 'finale' ? '7s' : '10.5s',
          } as React.CSSProperties
        }
      />
      <span
        className="animate-shooting-star hidden sm:block absolute top-[12%] left-[26%] h-[1.5px] w-16 rounded-full bg-gradient-to-l from-[#faf6f0]/70 via-[#cdb4db]/50 to-transparent"
        style={
          {
            '--shoot-delay': '6.4s',
            '--shoot-duration': variant === 'finale' ? '8s' : '12s',
          } as React.CSSProperties
        }
      />
    </div>
  );
};
