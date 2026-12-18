// Inline so the first paint needs no font, texture or 3D runtime.
export function Opening() {
  return (
    <div className="opening" aria-hidden="true">
      <svg viewBox="0 0 360 176" width="360" height="176">
        <defs>
          <linearGradient id="ridge-fog" x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".26"/>
            <stop offset="1" stopColor="currentColor" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <circle className="first-light" cx="197" cy="79" r="32"/>
        <path fill="url(#ridge-fog)" d="M7 115Q52 99 66 76T92 55L105 73Q116 70 121 79T157 110L193 114L217 95Q239 83 254 51T283 53Q299 61 303 85L354 115Z"/>
        <path fill="url(#ridge-fog)" d="M48 115L76 91Q87 81 94 88T115 71Q131 47 140 79L164 115H191L215 105Q231 99 242 78T258 85L266 86L300 115Z"/>
        <path fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" d="M113 46Q118 46 121 49Q123 45 128 44 M132 34Q136 34 138 36L143 32 M144 47L148 48L152 45"/>
        <g className="first-sail">
          <path fill="currentColor" d="M137 104Q172 113 215 104L207 114H151Q142 111 137 104Z"/>
          <path stroke="currentColor" fill="none" strokeWidth="1.5" d="M178 108V44M158 108V69 M148 105L158 74M181 56L209 104"/>
          <path className="cloth" d="M181 53L192 45Q206 61 201 97L181 101Z M161 76L169 70Q176 80 174 101H161Z"/>
          <path stroke="currentColor" opacity=".5" d="M181 63L198 55 M181 73L201 66 M181 83L202 77 M181 93L202 88 M161 85L173 80 M161 94L174 90"/>
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <path opacity=".4" d="M52 115H116M121 115H225M233 115H298"/>
          <path className="wake-line" d="M106 121H161M169 121H236"/>
          <path className="wake-line" d="M149 127H205M213 127H222"/>
          <path className="wake-line" d="M160 133H190"/>
        </g>
      </svg>
    </div>
  );
}
