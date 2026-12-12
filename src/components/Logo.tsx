export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id="logo" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#a97bff" />
          <stop offset="1" stopColor="#6d9bff" />
        </linearGradient>
      </defs>
      <path
        d="M19 6v18.5a7.5 7.5 0 0 1-15 0M35 11.5C33.5 8 30 6.500 26.500 7.500c-4.500 1.300-5 7-1 9.300l4.500 2.500c5 2.800 4.500 10-1 11.700-4 1.200-8-.5-9.500-4"
        fill="none"
        stroke="url(#logo)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
