interface RiskGaugeProps {
  score: number
}

function getColor(score: number): string {
  if (score < 40) return '#22c55e'  // green
  if (score <= 70) return '#eab308' // yellow
  return '#ef4444'                  // red
}

function getLabel(score: number): string {
  if (score < 40) return 'Low Risk'
  if (score <= 70) return 'Medium Risk'
  return 'High Risk'
}

export default function RiskGauge({ score }: RiskGaugeProps) {
  const clampedScore = Math.max(0, Math.min(100, score))
  const color = getColor(clampedScore)
  const label = getLabel(clampedScore)

  // SVG arc parameters
  const cx = 60
  const cy = 60
  const r = 48
  const startAngle = -210
  const totalAngle = 240
  const angle = startAngle + (clampedScore / 100) * totalAngle

  function polarToCartesian(angleDeg: number) {
    const rad = (angleDeg * Math.PI) / 180
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    }
  }

  const start = polarToCartesian(startAngle)
  const end = polarToCartesian(angle)
  const largeArc = (clampedScore / 100) * totalAngle > 180 ? 1 : 0

  const trackEnd = polarToCartesian(startAngle + totalAngle)
  const trackLargeArc = totalAngle > 180 ? 1 : 0

  return (
    <div className="flex flex-col items-center">
      <svg width="120" height="100" viewBox="0 0 120 100">
        {/* Track */}
        <path
          d={`M ${start.x} ${start.y} A ${r} ${r} 0 ${trackLargeArc} 1 ${trackEnd.x} ${trackEnd.y}`}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Value arc */}
        {clampedScore > 0 && (
          <path
            d={`M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
          />
        )}
        {/* Score text */}
        <text x={cx} y={cy + 6} textAnchor="middle" fontSize="20" fontWeight="bold" fill={color}>
          {clampedScore}
        </text>
      </svg>
      <span className="text-sm font-medium mt-1" style={{ color }}>{label}</span>
    </div>
  )
}
