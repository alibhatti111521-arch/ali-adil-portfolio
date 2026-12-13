export default function CartoonDeveloper({ className = '' }) {
  return (
    <svg
      viewBox="0 0 320 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Stylized cartoon illustration of Ali Adil standing in a tailored dark pant-coat suit"
    >
      <defs>
        {/* Subtle studio ground glow */}
        <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#07080a" stopOpacity="0" />
        </radialGradient>

        {/* Skin shading */}
        <linearGradient id="skinTone" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3c6a5" />
          <stop offset="100%" stopColor="#d99f79" />
        </linearGradient>

        {/* Tailored dark slate/navy pant-coat jacket */}
        <linearGradient id="coatBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#263142" />
          <stop offset="55%" stopColor="#171f2b" />
          <stop offset="100%" stopColor="#0f141d" />
        </linearGradient>

        {/* Coat lapel highlight */}
        <linearGradient id="coatLapel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#324157" />
          <stop offset="100%" stopColor="#1b2433" />
        </linearGradient>

        {/* Crisp inner shirt */}
        <linearGradient id="innerShirt" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e4e8ef" />
          <stop offset="100%" stopColor="#b8c2d1" />
        </linearGradient>

        {/* Tailored dress trousers */}
        <linearGradient id="trouserGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a2230" />
          <stop offset="100%" stopColor="#0d121a" />
        </linearGradient>

        {/* Studio emerald/cyan rim light */}
        <linearGradient id="rimEmerald" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Transparent background: only glowing holographic floor disc */}
      <ellipse cx="160" cy="488" rx="92" ry="18" fill="url(#floorGlow)" />
      <ellipse
        cx="160" cy="488" rx="68" ry="11"
        stroke="#34d399" strokeOpacity="0.38" strokeWidth="1.2" strokeDasharray="4 6"
      />

      {/* Shoes */}
      <g>
        {/* Left shoe */}
        <path
          d="M112 470 C108 478, 92 483, 88 488 C86 492, 95 495, 118 494 C132 494, 141 490, 140 481 L136 468 Z"
          fill="#11161f"
          stroke="#34d399"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <path d="M90 488 C102 492, 126 492, 139 486" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />

        {/* Right shoe */}
        <path
          d="M180 468 L178 482 C178 490, 188 494, 206 494 C226 494, 234 491, 231 486 C227 481, 212 477, 207 468 Z"
          fill="#11161f"
          stroke="#38bdf8"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <path d="M180 487 C194 492, 218 492, 229 487" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Tailored Pant Trousers */}
      <g>
        {/* Left leg */}
        <path
          d="M114 294 L156 294 L147 472 L114 472 C110 412, 110 352, 114 294 Z"
          fill="url(#trouserGrad)"
        />
        {/* Left crease highlight */}
        <path d="M132 308 L129 464" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="1.5" strokeLinecap="round" />

        {/* Right leg */}
        <path
          d="M164 294 L206 294 C210 352, 210 412, 206 472 L175 472 Z"
          fill="url(#trouserGrad)"
        />
        {/* Right crease highlight */}
        <path d="M188 308 L190 464" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="1.5" strokeLinecap="round" />

        {/* Belt & silver buckle */}
        <rect x="114" y="284" width="92" height="12" rx="3" fill="#0b0e14" />
        <rect x="152" y="283" width="16" height="14" rx="2.5" fill="#94a3b8" />
        <rect x="156" y="286" width="8" height="8" rx="1" fill="#0b0e14" />
      </g>

      {/* Left Arm (relaxed hand near coat pocket) */}
      <g>
        <path
          d="M99 152 C77 166, 68 206, 75 248 C79 268, 92 278, 104 276 L112 246 C103 228, 102 195, 110 168 Z"
          fill="url(#coatBody)"
        />
        {/* Sleeve rim light */}
        <path
          d="M99 152 C77 166, 68 206, 75 248"
          stroke="url(#rimEmerald)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Shirt cuff & hand */}
        <path d="M94 265 L110 267 L107 276 L91 273 Z" fill="#dbe2ec" />
        <path
          d="M92 273 C88 286, 93 298, 102 297 C108 296, 111 285, 109 275 Z"
          fill="url(#skinTone)"
        />
      </g>

      {/* Right Arm (confident hand tucked by waist / holding phone/stylus pose) */}
      <g>
        <path
          d="M221 152 C244 166, 253 206, 245 248 C241 268, 228 278, 216 276 L208 246 C217 228, 218 195, 210 168 Z"
          fill="url(#coatBody)"
        />
        {/* Sleeve cyan rim highlight */}
        <path
          d="M221 152 C244 166, 253 206, 245 248"
          stroke="#38bdf8"
          strokeOpacity="0.48"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Shirt cuff & hand */}
        <path d="M210 267 L226 265 L229 273 L213 276 Z" fill="#dbe2ec" />
        <path
          d="M211 275 C209 285, 212 296, 218 297 C227 298, 232 286, 228 273 Z"
          fill="url(#skinTone)"
        />
      </g>

      {/* Crisp Dress Shirt & Collar */}
      <path d="M135 135 L185 135 L178 284 L142 284 Z" fill="url(#innerShirt)" />
      {/* Subtle shirt V shadow */}
      <path d="M160 148 L160 284" stroke="#94a3b8" strokeOpacity="0.4" strokeWidth="1.2" />
      {/* Shirt Collar */}
      <path d="M136 128 L160 154 L144 164 L129 144 Z" fill="#f8fafc" />
      <path d="M184 128 L160 154 L176 164 L191 144 Z" fill="#f8fafc" />
      {/* Sleek dark tie */}
      <path d="M155 150 L165 150 L163 162 L157 162 Z" fill="#1e293b" />
      <path d="M157 162 L163 162 L168 258 L160 272 L152 258 Z" fill="#182232" />
      <path d="M160 165 L160 266" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.2" />

      {/* Tailored Pant-Coat Torso */}
      <g>
        {/* Left coat panel */}
        <path
          d="M99 152 C112 142, 128 138, 137 137 L154 228 L156 306 L104 300 C98 255, 97 198, 99 152 Z"
          fill="url(#coatBody)"
        />
        {/* Right coat panel */}
        <path
          d="M221 152 C208 142, 192 138, 183 137 L166 228 L164 306 L216 300 C222 255, 223 198, 221 152 Z"
          fill="url(#coatBody)"
        />
        {/* Lapels */}
        <path d="M134 137 L120 174 L134 182 L126 196 L154 232 L144 152 Z" fill="url(#coatLapel)" />
        <path d="M186 137 L200 174 L186 182 L194 196 L166 232 L176 152 Z" fill="url(#coatLapel)" />

        {/* Emerald Pocket Square */}
        <path d="M182 198 L198 193 L202 204 L180 206 Z" fill="#34d399" fillOpacity="0.85" />
        <path d="M179 205 L204 205" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.5" strokeLinecap="round" />

        {/* Coat buttons */}
        <circle cx="159" cy="240" r="3.4" fill="#0b0e14" stroke="#64748b" strokeWidth="1" />
        <circle cx="159" cy="264" r="3.4" fill="#0b0e14" stroke="#64748b" strokeWidth="1" />

        {/* Subtle shoulder rim highlight */}
        <path
          d="M100 152 C113 142, 126 138, 136 137"
          stroke="#34d399"
          strokeOpacity="0.65"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M220 152 C207 142, 194 138, 184 137"
          stroke="#38bdf8"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Neck */}
      <path d="M145 112 L175 112 L177 142 C166 150, 154 150, 143 142 Z" fill="#d89d76" />
      <path d="M146 117 Q160 128 174 117" fill="#b97b56" fillOpacity="0.45" />

      {/* Head, Face, Glasses, Hair & Neat Beard (Ali Adil Stylized Likeness) */}
      <g>
        {/* Ears */}
        <ellipse cx="122" cy="84" rx="7" ry="11" fill="#d99f79" />
        <ellipse cx="198" cy="84" rx="7" ry="11" fill="#d99f79" />

        {/* Head shape */}
        <path
          d="M124 68 C124 40, 196 40, 196 68 L195 92 C194 114, 178 126, 160 126 C142 126, 126 114, 125 92 Z"
          fill="url(#skinTone)"
        />

        {/* Neat Dark Beard & Mustache */}
        <path
          d="M125 88 C126 112, 140 127, 160 127 C180 127, 194 112, 195 88 C191 96, 184 106, 174 107 C168 108, 165 102, 160 102 C155 102, 152 108, 146 107 C136 106, 129 96, 125 88 Z"
          fill="#1b1c22"
        />
        {/* Mustache & subtle confident smile */}
        <path
          d="M147 97 C153 93, 167 93, 173 97 C171 101, 165 101, 160 100 C155 101, 149 101, 147 97 Z"
          fill="#14151a"
        />
        <path d="M153 105 Q160 109 167 105" stroke="#f3c6a5" strokeWidth="2.1" strokeLinecap="round" />

        {/* Eyebrows */}
        <path d="M135 66 Q144 62 152 65" stroke="#181920" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M168 65 Q176 62 185 66" stroke="#181920" strokeWidth="3.2" strokeLinecap="round" />

        {/* Eyes */}
        <circle cx="144" cy="77" r="3.4" fill="#181920" />
        <circle cx="176" cy="77" r="3.4" fill="#181920" />
        <circle cx="145" cy="75.8" r="1.1" fill="#ffffff" />
        <circle cx="177" cy="75.8" r="1.1" fill="#ffffff" />

        {/* Nose */}
        <path d="M160 74 L158 88 Q160 91 163 88" stroke="#c3845e" strokeWidth="2.1" strokeLinecap="round" fill="none" />

        {/* Stylish Dark Rectangular Glasses */}
        <g>
          <rect
            x="131" y="68" width="24" height="17" rx="4.5"
            fill="#38bdf8" fillOpacity="0.1"
            stroke="#111319" strokeWidth="2.8"
          />
          <rect
            x="165" y="68" width="24" height="17" rx="4.5"
            fill="#34d399" fillOpacity="0.1"
            stroke="#111319" strokeWidth="2.8"
          />
          <path d="M155 75 L165 75" stroke="#111319" strokeWidth="2.6" />
          <path d="M124 74 L131 74" stroke="#111319" strokeWidth="2.4" />
          <path d="M189 74 L196 74" stroke="#111319" strokeWidth="2.4" />
          {/* Lens glint */}
          <path d="M135 72 L141 72" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M169 72 L175 72" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        {/* Textured Dark Hair */}
        <path
          d="M121 73 C117 44, 136 22, 164 22 C188 22, 203 38, 199 72 C194 58, 185 48, 168 48 C154 48, 144 54, 134 56 C128 57, 124 63, 121 73 Z"
          fill="#181920"
        />
        {/* Hair volume highlight */}
        <path
          d="M134 38 C148 28, 174 28, 188 40"
          stroke="#34d399"
          strokeOpacity="0.35"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
