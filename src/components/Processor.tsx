// Decorative isometric illustration. Reuse one bank of traces on all four sides.
export function Processor() {
  return (
    <svg className="processor" viewBox="-500 -500 1000 1000" fill="none" focusable="false">
      <defs>
        <linearGradient id="silicon" x2="1" y2="1">
          <stop stopColor="#566773" />
          <stop offset=".42" stopColor="#19232b" />
          <stop offset=".72" stopColor="#0a0f13" />
          <stop offset="1" stopColor="#34424c" />
        </linearGradient>
        <pattern id="cells" width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 1H8V8H0Z" fill="#080f17" stroke="#8896a5" strokeWidth=".45" />
        </pattern>
        <g id="pins">
          {Array.from({ length: 33 }, (_, i) => {
            const x = (i - 16) * 9;
            const bend = 322 - Math.abs(i - 16) * 5;
            const end = 460 + (i * 97) % 310;
            const active = [3, 11, 17, 25, 28].includes(i);
            return (
              <g key={i} stroke={active ? "#ff7f3d" : "#455666"}>
                <path d={`M${x} 179V${bend}l${x} ${Math.abs(x)}V${end}`} strokeWidth="1.6" />
                <circle cx={2*x} cy={end} r="4" />
                <path d={`M${x} 178v28`} stroke="#b5aa94" strokeWidth="5" />
              </g>
            );
          })}
        </g>
      </defs>
      <g transform="translate(0 55) scale(1 .64) rotate(-36)">
        {[0, 90, 180, 270].map(angle => <use key={angle} href="#pins" transform={`rotate(${angle})`} />)}
        <rect x="-189" y="-189" width="378" height="378" rx="12" fill="#090e12" stroke="#637381" strokeWidth="3" />
        <rect x="-174" y="-174" width="348" height="348" rx="6" fill="url(#cells)" />
      </g>
      {[30, 12, -6, -24].map((y, i) => (
        <g key={y} transform={`translate(0 ${y}) scale(1 .64) rotate(-36)`}>
          <rect x="-159" y="-159" width="318" height="318" rx="10" fill="url(#silicon)"
            stroke={i === 1 ? "#ff742a" : "#91a2ad"} strokeWidth={i === 1 ? 5 : 1.5} />
        </g>
      ))}
      <g transform="translate(0 -24) scale(1 .64) rotate(-36)">
        <rect x="-142" y="-142" width="284" height="284" fill="url(#cells)" stroke="#a4b5bf" />
        {[0, 90, 180, 270].map(angle => (
          <g key={angle} transform={`rotate(${angle})`} stroke="#8b9da9" strokeWidth="2">
            <path d="M-128 -128H-12V-63H-128ZM0 -128H53V-63H0ZM65 -128H128V-63H65Z" />
            <path d="M-116 -114h91m-91 12h91m-91 12h91m-91 12h91" strokeWidth="5" />
          </g>
        ))}
        <rect className="processor-core" x="-48" y="-48" width="96" height="96" fill="#ff702b" stroke="#ffe0a2" strokeWidth="3" />
        <path d="M-27 -21L-6 0L-27 21M5 21H30" stroke="#1a1210" strokeWidth="10" />
      </g>
    </svg>
  );
}
