import React, { useState } from 'react';
import { LockKeyhole } from 'lucide-react';

const HERO_IMAGE = '/src/assets/images/hero_cyber_shield_1797647045756.jpg';

export const HeroCyberVisual: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative w-full max-w-[440px] mx-auto rounded-2xl overflow-hidden border border-cyan-400/35 bg-[#050b16] shadow-[0_0_40px_rgba(0,240,255,0.14)] aspect-[4/3]">
      {!imgFailed ? (
        <img
          src={HERO_IMAGE}
          alt="Perisai keamanan siber holografik dan gembok digital bernuansa neon cyan"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover opacity-95 scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#061326] via-[#040914] to-[#082438]">
          <LockKeyhole className="w-20 h-20 text-cyan-400/80" />
        </div>
      )}

      {/* Subtle vignette scrim for seamless edge integration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, transparent 42%, rgba(4, 9, 20, 0.72) 100%)',
        }}
      />

      {/* Animated cyber HUD rings overlay */}
      <svg
        viewBox="0 0 400 300"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <g className="svg-spin-slow" style={{ transformOrigin: '200px 150px' }}>
          <circle
            cx="200"
            cy="150"
            r="116"
            fill="none"
            stroke="#00f0ff"
            strokeOpacity="0.32"
            strokeWidth="1.2"
            strokeDasharray="10 14"
          />
          <circle cx="200" cy="34" r="3" fill="#00f0ff" />
          <circle cx="200" cy="266" r="2.5" fill="#22d3ee" />
        </g>

        <g className="svg-spin-reverse" style={{ transformOrigin: '200px 150px' }}>
          <circle
            cx="200"
            cy="150"
            r="88"
            fill="none"
            stroke="#38bdf8"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
        </g>

        {/* Horizontal scan beam */}
        <line
          x1="78"
          y1="150"
          x2="322"
          y2="150"
          stroke="#00f0ff"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          className="svg-scan-sweep"
        />

        {/* Crisp corner bracket accents */}
        <path d="M18 38 V18 H38" fill="none" stroke="#00f0ff" strokeOpacity="0.7" strokeWidth="1.8" />
        <path d="M382 38 V18 H362" fill="none" stroke="#00f0ff" strokeOpacity="0.7" strokeWidth="1.8" />
        <path d="M18 262 V282 H38" fill="none" stroke="#00f0ff" strokeOpacity="0.7" strokeWidth="1.8" />
        <path d="M382 262 V282 H362" fill="none" stroke="#00f0ff" strokeOpacity="0.7" strokeWidth="1.8" />
      </svg>

      {/* Clean corner formula captions */}
      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono text-cyan-200/95 bg-[#040a17]/75 backdrop-blur-sm border border-cyan-400/25 rounded-lg px-3 py-1.5">
        <span className="tabular-nums">N^L = 94^12</span>
        <span aria-hidden="true" className="text-cyan-400/50">·</span>
        <span className="tabular-nums">10^9 tebakan/dtk</span>
      </div>
    </div>
  );
};
