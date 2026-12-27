import React from 'react';
import sonyHeadImg from '../../assets/sony-head.png';
import './character.css';

export interface SonyBobbleheadProps {
  mode?: 'climber' | 'study';
  celebrating?: boolean;
  studying?: boolean;
  size?: number;
  className?: string;
}

/**
 * SonyBobblehead
 * Unified single-SVG character using Sony's exact cutout face seamlessly attached
 * to a continuous neck and lean athletic body in a deep burgundy two-piece gym set
 * (sports bra, high-waisted biker shorts, white crew socks, white sneakers) + mini backpack.
 * - Idle: gentle bobblehead head tilt with arms naturally at sides.
 * - Celebrating: both arms & clearly drawn hands swing wide and high in a "Hurray!" V-pose
 *   with zero lip/face distortion.
 * - Study mode: same outfit & seamless neck seated at a cozy desk with laptop & iced coffee.
 */
export const SonyBobblehead: React.FC<SonyBobbleheadProps> = ({
  mode = 'climber',
  celebrating = false,
  studying = false,
  size = 96,
  className = '',
}) => {
  const stateClass = celebrating
    ? 'sony-char--celebrating'
    : studying
      ? 'sony-char--studying'
      : 'sony-char--idle';

  if (mode === 'study') {
    return (
      <div
        className={`sony-char sony-char--study ${stateClass} ${className}`}
        style={{ width: size * 1.5, height: size * 1.38 }}
        aria-label={celebrating ? 'Sony celebrating hurray' : 'Sony studying'}
      >
        {celebrating && (
          <div className="sony-sparkles" aria-hidden="true">
            <span className="sony-sparkle s1">✦</span>
            <span className="sony-sparkle s2">✧</span>
            <span className="sony-sparkle s3">✦</span>
            <span className="sony-sparkle s4">★</span>
          </div>
        )}

        <svg
          viewBox="0 0 210 192"
          className="sony-unified-svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Mini backpack behind shoulders */}
          <rect x="74" y="100" width="62" height="44" rx="16" fill="#c98598" stroke="#ffffff" strokeWidth="2.4" />
          <path d="M84 110 C94 104, 116 104, 126 110" stroke="#f5d1dc" strokeWidth="2.4" strokeLinecap="round" />

          {/* Left Arm + Detailed Hand (pivots from shoulder 84, 114 -> flares wide UP for Hurray!) */}
          <g className="sony-arm sony-arm--study-left">
            <path
              d="M84 114 C71 124, 65 138, 70 150"
              stroke="#ffffff"
              strokeWidth="12.5"
              strokeLinecap="round"
            />
            <path
              d="M84 114 C71 124, 65 138, 70 150"
              stroke="#e3b599"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            {/* Hand palm + thumb + fingers */}
            <g transform="translate(70, 152)">
              <ellipse cx="0" cy="3" rx="6" ry="5.5" fill="#e3b599" stroke="#ffffff" strokeWidth="1.4" />
              <line x1="-4" y1="6" x2="-6" y2="11" stroke="#e3b599" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="-1" y1="7" x2="-1.5" y2="12.5" stroke="#e3b599" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="2.2" y1="7" x2="3" y2="12" stroke="#e3b599" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="5" y1="4" x2="8" y2="7" stroke="#e3b599" strokeWidth="2.3" strokeLinecap="round" />
            </g>
          </g>

          {/* Right Arm + Detailed Hand (pivots from shoulder 126, 114 -> flares wide UP for Hurray!) */}
          <g className="sony-arm sony-arm--study-right">
            <path
              d="M126 114 C139 124, 145 138, 140 150"
              stroke="#ffffff"
              strokeWidth="12.5"
              strokeLinecap="round"
            />
            <path
              d="M126 114 C139 124, 145 138, 140 150"
              stroke="#e3b599"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            <g transform="translate(140, 152)">
              <ellipse cx="0" cy="3" rx="6" ry="5.5" fill="#e3b599" stroke="#ffffff" strokeWidth="1.4" />
              <line x1="4" y1="6" x2="6" y2="11" stroke="#e3b599" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="1" y1="7" x2="1.5" y2="12.5" stroke="#e3b599" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="-2.2" y1="7" x2="-3" y2="12" stroke="#e3b599" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="-5" y1="4" x2="-8" y2="7" stroke="#e3b599" strokeWidth="2.3" strokeLinecap="round" />
            </g>
          </g>

          {/* Continuous Neck & Collarbone (connects seamlessly up behind chin — ZERO gap!) */}
          <path
            d="M98 86 L112 86 L114 112 C121 112, 127 115, 127 120 L123 152 L87 152 L83 120 C83 115, 89 112, 96 112 Z"
            fill="#e3b599"
            stroke="#ffffff"
            strokeWidth="2.2"
          />
          {/* Subtle neck shadow under chin */}
          <ellipse cx="105" cy="100" rx="8" ry="3.5" fill="rgba(162, 106, 78, 0.24)" />

          {/* Deep Burgundy Athletic Sports Bra */}
          <path
            d="M92 110 L98 110 L100 122 C102 126, 108 126, 110 122 L112 110 L118 110 L124 121 L122 140 C115 142, 95 142, 88 140 L86 121 Z"
            fill="#611932"
            stroke="#ffffff"
            strokeWidth="1.6"
          />
          <path d="M88 136 C96 138, 114 138, 122 136" stroke="#7d2544" strokeWidth="2.2" />

          {/* Cozy Frosted Study Desk */}
          <rect x="20" y="148" width="170" height="14" rx="7" fill="rgba(255,255,255,0.9)" stroke="#e7d6e9" strokeWidth="2" />
          <rect x="34" y="162" width="8" height="24" rx="4" fill="rgba(255,255,255,0.68)" />
          <rect x="168" y="162" width="8" height="24" rx="4" fill="rgba(255,255,255,0.68)" />

          {/* Sleek Laptop */}
          <path d="M77 148 L84 125 L126 125 L133 148 Z" fill="#f9f6fc" stroke="#9e8fb8" strokeWidth="2" />
          <rect x="70" y="145" width="70" height="5" rx="2.5" fill="#d9cfe8" />
          <circle cx="105" cy="136" r="3" fill="#c79bd4" />

          {/* Burgundy Insulated Tumbler / Iced Coffee */}
          <path d="M148 126 L151 148 L165 148 L168 126 Z" fill="#6b1d38" stroke="#ffffff" strokeWidth="1.8" />
          <path d="M146 126 L170 126" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="160" y1="117" x2="158" y2="126" stroke="#f5d0dc" strokeWidth="2.2" strokeLinecap="round" />

          {/* Sony's Exact Face Cutout (anchored right on top of neck — ZERO gap!) */}
          <g className="sony-head-group sony-head-group--study">
            <image
              href={sonyHeadImg}
              x="61"
              y="8"
              width="88"
              height="94"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`sony-char sony-char--climber ${stateClass} ${className}`}
      style={{ width: size * 1.18, height: size * 1.54 }}
      aria-label={celebrating ? 'Sony celebrating hurray' : 'Sony climbing the mountain'}
    >
      {celebrating && (
        <div className="sony-sparkles" aria-hidden="true">
          <span className="sony-sparkle s1">✦</span>
          <span className="sony-sparkle s2">✧</span>
          <span className="sony-sparkle s3">✦</span>
          <span className="sony-sparkle s4">★</span>
        </div>
      )}

      <svg
        viewBox="0 0 180 232"
        className="sony-unified-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ground shadow */}
        <ellipse cx="90" cy="224" rx="26" ry="5.5" fill="rgba(45, 31, 68, 0.22)" />

        {/* Sleek Sporty Mini Hiking Backpack behind torso */}
        <g className="sony-backpack">
          <rect x="61" y="106" width="58" height="44" rx="15" fill="#c97d93" stroke="#ffffff" strokeWidth="2.4" />
          <rect x="68" y="114" width="44" height="12" rx="6" fill="#efb4c5" />
          <rect x="69" y="100" width="42" height="8" rx="4" fill="#f3cfa0" stroke="#ffffff" strokeWidth="1.6" />
        </g>

        {/* Sleek Full-Length Deep Burgundy Athletic Leggings + White Crew Socks + White Sneakers */}
        <g className="sony-legs">
          {/* Left full-length burgundy legging leg */}
          <path d="M81 164 C79 180, 77 194, 76 205" stroke="#ffffff" strokeWidth="14" strokeLinecap="round" />
          <path d="M81 164 C79 180, 77 194, 76 205" stroke="#611932" strokeWidth="10.8" strokeLinecap="round" />
          <path d="M80 168 C78.5 180, 77 192, 76.5 200" stroke="#7d2544" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />

          {/* Right full-length burgundy legging leg */}
          <path d="M99 164 C101 180, 103 194, 104 205" stroke="#ffffff" strokeWidth="14" strokeLinecap="round" />
          <path d="M99 164 C101 180, 103 194, 104 205" stroke="#611932" strokeWidth="10.8" strokeLinecap="round" />
          <path d="M100 168 C101.5 180, 103 192, 103.5 200" stroke="#7d2544" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />

          {/* Crisp White Crew Socks pulled cleanly over legging cuffs */}
          <rect x="70.5" y="195" width="11" height="16" rx="4" fill="#ffffff" stroke="#e2d9e8" strokeWidth="1.4" />
          <line x1="72" y1="199" x2="80" y2="199" stroke="#e2d9e8" strokeWidth="1.2" />
          <rect x="98.5" y="195" width="11" height="16" rx="4" fill="#ffffff" stroke="#e2d9e8" strokeWidth="1.4" />
          <line x1="100" y1="199" x2="108" y2="199" stroke="#e2d9e8" strokeWidth="1.2" />

          {/* White Athletic Sneakers */}
          <path d="M64 217 C64 211, 72 208, 81 210 L83 217 C83 220, 64 221, 64 217 Z" fill="#ffffff" stroke="#d5cce0" strokeWidth="1.8" />
          <path d="M65 218 L82 218" stroke="#b9b0c7" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M71 214 L77 213" stroke="#362c44" strokeWidth="1.6" strokeLinecap="round" />

          <path d="M116 217 C116 211, 108 208, 99 210 L97 217 C97 220, 116 221, 116 217 Z" fill="#ffffff" stroke="#d5cce0" strokeWidth="1.8" />
          <path d="M98 218 L115 218" stroke="#b9b0c7" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M103 213 L109 214" stroke="#362c44" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Continuous Neck + Lean Athletic Shoulders & Toned Midriff (ZERO gap to head!) */}
        <path
          d="M84 86 L96 86 L98 109 C105 110, 111 113, 111 119 L105 148 L108 156 L72 156 L75 148 L69 119 C69 113, 75 110, 82 109 Z"
          fill="#e3b599"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Subtle chin shadow on neck + gentle athletic ab-line shading */}
        <ellipse cx="90" cy="100" rx="7" ry="3" fill="rgba(162, 106, 78, 0.24)" />
        <path d="M90 137 L90 146" stroke="rgba(176, 118, 90, 0.35)" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M84 139 C84 143, 85 146, 86 147" stroke="rgba(176, 118, 90, 0.26)" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M96 139 C96 143, 95 146, 94 147" stroke="rgba(176, 118, 90, 0.26)" strokeWidth="1.3" strokeLinecap="round" />

        {/* Deep Burgundy Sports Bra (matching reference photo!) */}
        <path
          d="M78 109 L84 109 L86 120 C88 124, 92 124, 94 120 L96 109 L102 109 L109 119 L105 135 C98 137, 82 137, 75 135 L71 119 Z"
          fill="#611932"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M75 132 C83 134, 97 134, 105 132" stroke="#7d2544" strokeWidth="2.2" />

        {/* Thin sporty backpack straps over shoulders */}
        <path d="M78 109 L76 135" stroke="#efb4c5" strokeWidth="3" strokeLinecap="round" />
        <path d="M102 109 L104 135" stroke="#efb4c5" strokeWidth="3" strokeLinecap="round" />

        {/* High-Waisted Deep Burgundy Leggings Waistband & Hips (seamless into legs!) */}
        <path
          d="M74 147 C82 149, 98 149, 106 147 L111 163 L105 170 L93 170 L90 163 L87 170 L75 170 L69 163 Z"
          fill="#611932"
          stroke="#611932"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M74 147 C82 149, 98 149, 106 147" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M74 152 C82 154, 98 154, 106 152" stroke="#7d2544" strokeWidth="2" />

        {/* Sony's Exact Face Cutout (mounted right onto continuous neck — ZERO gap!) */}
        <g className="sony-head-group sony-head-group--climber">
          <image
            href={sonyHeadImg}
            x="47"
            y="10"
            width="86"
            height="93"
            preserveAspectRatio="xMidYMid meet"
          />
        </g>

        {/* Sculpted Arms + Visible Open Hands (drawn cleanly so raised Hurray hands are 100% visible outside hair!) */}
        <g className="sony-arm sony-arm--climber-left">
          <path
            d="M71 117 C62 132, 59 148, 63 163"
            stroke="#ffffff"
            strokeWidth="11.5"
            strokeLinecap="round"
          />
          <path
            d="M71 117 C62 132, 59 148, 63 163"
            stroke="#e3b599"
            strokeWidth="8.2"
            strokeLinecap="round"
          />
          {/* Clear Open Hand (palm + fingers + thumb) */}
          <g transform="translate(63, 165)">
            <ellipse cx="0" cy="3" rx="5.6" ry="5.2" fill="#e3b599" stroke="#ffffff" strokeWidth="1.4" />
            <line x1="-4" y1="5.5" x2="-6.5" y2="11" stroke="#e3b599" strokeWidth="2.3" strokeLinecap="round" />
            <line x1="-1.2" y1="6.8" x2="-2" y2="13" stroke="#e3b599" strokeWidth="2.3" strokeLinecap="round" />
            <line x1="1.8" y1="6.8" x2="2.5" y2="12.6" stroke="#e3b599" strokeWidth="2.3" strokeLinecap="round" />
            <line x1="4.4" y1="4.5" x2="7.5" y2="8.5" stroke="#e3b599" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>

        <g className="sony-arm sony-arm--climber-right">
          <path
            d="M109 117 C118 132, 121 148, 117 163"
            stroke="#ffffff"
            strokeWidth="11.5"
            strokeLinecap="round"
          />
          <path
            d="M109 117 C118 132, 121 148, 117 163"
            stroke="#e3b599"
            strokeWidth="8.2"
            strokeLinecap="round"
          />
          {/* Clear Open Hand (palm + fingers + thumb) */}
          <g transform="translate(117, 165)">
            <ellipse cx="0" cy="3" rx="5.6" ry="5.2" fill="#e3b599" stroke="#ffffff" strokeWidth="1.4" />
            <line x1="4" y1="5.5" x2="6.5" y2="11" stroke="#e3b599" strokeWidth="2.3" strokeLinecap="round" />
            <line x1="1.2" y1="6.8" x2="2" y2="13" stroke="#e3b599" strokeWidth="2.3" strokeLinecap="round" />
            <line x1="-1.8" y1="6.8" x2="-2.5" y2="12.6" stroke="#e3b599" strokeWidth="2.3" strokeLinecap="round" />
            <line x1="-4.4" y1="4.5" x2="-7.5" y2="8.5" stroke="#e3b599" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </div>
  );
};
