export function CloudMark() {
  return (
    <svg className="cloud-mark" viewBox="0 0 72 22" width="72" height="22" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 14h10c7 0 8-6 15-6 3 0 5 1 7 3 1-5 6-9 12-9 5 0 9 3 9 7 0 5-7 6-8 2-.6-2 1.5-3.5 3.1-2.5"/>
      <path d="M19 17h21c9 0 9-4 17-4h14M36 20h16" opacity=".8"/>
    </svg>
  );
}

export function WindArrow({ back=false }: { back?:boolean }) {
  return (
    <svg className="wind-arrow" viewBox="0 0 52 20" width="52" height="20" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
      <g transform={back?"translate(52 0) scale(-1 1)":undefined}>
        <path d="M1 10h10c5 0 6-7 12-7 5 0 6 6 2 6-2 0-2.5-2-.9-2.7"/>
        <path d="M10 14h8c7 0 7-4 15-4h17"/>
        <path d="M41 3c2 4 5 6 9 7-4 1-7 3-9 7" strokeWidth="1.7"/>
      </g>
    </svg>
  );
}

export function MountainMark() {
  return (
    <svg className="mountain-mark" viewBox="0 0 34 22" width="30" height="20" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="23.5" cy="6" r="3.2" fill="var(--ember)" stroke="none"/>
      <path d="M1 17h2c5 0 7-12 11-12 2 0 4 7 7 9M14 17c6 0 7-6 10-6s4 6 9 6M8 20h14"/>
    </svg>
  );
}
