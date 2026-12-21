// A small, static ink landscape that also prints as vector artwork.
export function ResumeLandscape() {
  return (
    <svg className="cv-landscape" viewBox="0 0 370 146" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cv-mist" x2="0" y2="1">
          <stop stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".08" />
        </linearGradient>
      </defs>
      <circle cx="224" cy="50" r="28" fill="var(--sun)" />
      <g fill="url(#cv-mist)">
        <path opacity=".38" d="M14 107C51 102 57 79 76 84Q87 86 95 75C101 65 109 66 115 60S130 48 140 60Q155 76 161 73C174 64 178 57 186 60S208 82 224 78Q242 72 249 65C257 57 263 60 272 75L319 106Z" />
        <path opacity=".63" d="M183 106C218 99 244 89 257 68C264 57 269 64 276 53S282 35 290 35C296 35 294 27 305 29Q313 30 318 52L324 63Q329 74 344 83L366 108Z" />
        <path opacity=".75" d="M4 110C34 102 55 104 81 90L104 79Q119 77 130 87T161 99L207 109Z" />
        <path d="M238 110Q280 98 290 85C304 74 305 74 309 69S317 55 323 59C336 60 330 80 347 85L369 110Z" />
      </g>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path opacity=".55" d="M50 109h88m104 0h102m-66 6h43m-60 5h29m-213-4h36m9 11h41m28 0h38m-82 6h38m17 0h9m-50 6h32" />
        <path d="M128 28q5-1 9 4 2-6 11-6m1 14q5-1 8 3 3-6 10-6m-62 5q3 0 5 3 2-4 6-4" strokeWidth="1.5" />
        <path d="M179 62v50m-13-29v30" />
      </g>
      <path fill="var(--cv-accent)" d="M182 67Q205 79 201 103L182 106ZM163 85Q147 98 150 107H163Z" />
      <path fill="none" stroke="var(--paper)" opacity=".5" d="M181 79l13-1m-13 10 18-2m-18 11 21-2m-38 1-11-1m11 7-14-1" />
      <path fill="currentColor" d="M138 109Q178 117 210 108L200 117Q176 122 148 117Z" />
      <path stroke="var(--sun)" opacity=".8" strokeLinecap="round" strokeWidth="1.6" d="M173 124h26m-17 5h20m-26 6h14" />
    </svg>
  );
}
