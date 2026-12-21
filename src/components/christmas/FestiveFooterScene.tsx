'use client';

import { useChristmasTheme } from './ChristmasContext';

export default function FestiveFooterScene() {
  const { festiveEnabled } = useChristmasTheme();
  if (!festiveEnabled) return null;

  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#071f36] via-[#124259] to-[#438080] pt-6 text-center">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 60 }, (_, i) => (
          <span key={i} className="arka-footer-snow absolute rounded-full bg-white" style={{
            left: `${(i * 37) % 101}%`, top: -5, width: 2 + i % 3, height: 2 + i % 3,
            animationDuration: `${5 + i % 6}s`, animationDelay: `-${(i * 1.73) % 11}s`,
          }} />
        ))}
      </div>
      <p className="relative font-serif text-3xl sm:text-4xl italic text-[#fff3ce]">
        <span aria-hidden="true" className="arka-twinkle inline-block text-xl text-amber-300">✦</span>
        {' Merry Christmas '}
        <span aria-hidden="true" className="arka-twinkle inline-block text-xl text-amber-300">✦</span>
      </p>
      <p className="relative mt-1 px-4 text-sm text-white">Warm wishes from all of us at ARKA</p>

      <svg aria-hidden="true" width="100%" height="116" className="block">
        <defs>
          <g id="arka-fir">
            <path fill="#063735" d="M0 0l15 25h-6l12 17h-9l15 22h-54l15-22h-9l12-17h-6z"/>
            <path fill="#e2faf9" d="M0 0l10 17-10-5-10 5zm-9 25 9 4 9-4 5 7-14 2-14-2zm-3 17 12 5 12-5 6 9-18 2-18-2z"/>
            <g fill="#ffd677" className="arka-twinkle">
              <path d="M0-7l2 5 6 1-5 4 2 6-5-3-5 3 2-6-5-4 6-1z"/>
              <circle cx="-7" cy="22" r="2"/><circle cx="9" cy="38" r="2"/><circle cy="58" r="2"/>
            </g>
          </g>
          <pattern id="arka-village" width="360" height="116" patternUnits="userSpaceOnUse">
            <path fill="#a7cdd5" d="M0 72Q90 36 180 72T360 72V116H0Z"/>
            <use href="#arka-fir" transform="translate(24 37) scale(.7)"/>
            <use href="#arka-fir" x="67" y="16"/>
            <use href="#arka-fir" transform="translate(312 27) scale(.85)"/>
            <path fill="#a93338" d="M150 82V48l31-24 31 24v34zM198 37V24h9v20z"/>
            <path d="M145 51l36-28 36 28" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            <path fill="#ffcf70" d="M157 54h11v13h-11zm37 0h11v13h-11zm-19 3h12v24h-12z"/>
            <circle className="arka-twinkle" cx="181" cy="42" r="5" fill="#ffe098"/>
            <path fill="#eaf7fc" d="M0 79Q90 91 180 79T360 79V116H0Z"/>
            <path fill="white" d="M0 93Q90 77 180 93T360 93V116H0Z"/>
          </pattern>
        </defs>
        <rect width="100%" height="116" fill="url(#arka-village)"/>
      </svg>
      <div aria-hidden="true" className="arka-footer-train absolute bottom-2 w-full">
        <svg width="154" height="44" viewBox="0 0 154 44">
          <path stroke="#193847" strokeWidth="4" d="M4 34h143"/>
          {[0, 46].map(x => (
            <g key={x} transform={`translate(${x} 0)`}>
              <path fill="#107258" d="M2 20h40v14H2z"/>
              <path fill="#d82a3d" d="M5 8h15v12H5z"/>
              <path fill="#ffca55" d="M12 8h3v12h-3zm11 4h15v8H23z"/>
            </g>
          ))}
          <path fill="#c72035" d="M95 34V8h27v10h21v16z"/>
          <path fill="#183749" d="M92 4h33v5H92zm38 14V9h-3V5h13v4h-3v9z"/>
          <path fill="#ffcf66" d="M101 12h13v11h-13zm21 15h21v3h-21z"/>
          <circle cx="144" cy="22" r="4" fill="#fff0ab"/>
          {[10, 34, 56, 80, 106, 134].map(x => (
            <circle key={x} cx={x} cy="37" r="5" fill="#ffcb64" stroke="#183749" strokeWidth="4"/>
          ))}
        </svg>
      </div>
    </div>
  );
}
