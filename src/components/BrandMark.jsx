export function BrandMark({ dark = false, className = 'h-8 w-8' }) {
  const strokeColor = dark ? '#F6F4EF' : '#141413'
  const textColor = dark ? '#F6F4EF' : '#141413'

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M36.8 14.5A17.5 17.5 0 1 0 38.5 26.5"
        stroke="#8E5434"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <text
        x="23"
        y="25.5"
        textAnchor="middle"
        fill={textColor}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="13.5"
        fontWeight="500"
        letterSpacing="-0.02em"
      >
        2dio
      </text>
      <circle cx="38.5" cy="21" r="1.15" fill={strokeColor} opacity="0.45" />
    </svg>
  )
}
