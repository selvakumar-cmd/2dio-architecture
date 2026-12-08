export function BrandMark({ dark = false, className = 'h-9 w-9' }) {
  const strokeColor = dark ? '#F7F6F2' : '#18181B'
  const textColor = dark ? '#F7F6F2' : '#18181B'

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Open architectural arc matching 2Dio's circular signature mark */}
      <path
        d="M36.8 14.5A17.5 17.5 0 1 0 38.5 26.5"
        stroke="#9A5B3A"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <text
        x="23"
        y="25.5"
        textAnchor="middle"
        fill={textColor}
        fontFamily="Instrument Sans, Plus Jakarta Sans, sans-serif"
        fontSize="12.5"
        fontWeight="600"
        letterSpacing="-0.02em"
      >
        2dio
      </text>
      <circle cx="38.5" cy="21" r="1.3" fill={strokeColor} opacity="0.5" />
    </svg>
  )
}
