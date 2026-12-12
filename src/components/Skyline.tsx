/** Berlin at dusk, with the television tower. */
export function Skyline() {
  const houses = [
    [0, 26, 30],
    [30, 18, 44],
    [48, 34, 26],
    [82, 22, 52],
    [104, 30, 34],
    [134, 16, 60],
    [150, 36, 30],
    [186, 24, 46],
    [210, 40, 28],
    [250, 20, 50],
    [270, 34, 36],
    [304, 26, 24],
    [330, 22, 42],
    [352, 48, 30],
  ];
  return (
    <svg className="skyline" viewBox="0 0 400 180" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#1b1d4d" />
          <stop offset="0.6" stopColor="#6a4a96" />
          <stop offset="1" stopColor="#e39a86" />
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#dusk)" />
      <g fill="#3a2c66">
        {houses.map(([x, w, h]) => (
          <rect key={x} x={x! + 8} width={w} y={166 - h! * 1.25} height="200" />
        ))}
      </g>
      <g fill="#131334">
        {houses.map(([x, w, h]) => (
          <rect key={x} x={x} width={w} y={180 - h!} height="200" />
        ))}
        <path d="M291 180l3-92h4l3 92zM295.300 60h1.400V14h-1.400z" />
        <circle cx="296" cy="74" r="10" />
        <rect x="294" y="50" width="4" height="16" />
      </g>
      <path d="M286.500 74h19" stroke="#e39a86" strokeWidth="1.2" />
    </svg>
  );
}
