interface MetricCardProps {
  label: string
  value: string | number
  prefix?: string
  suffix?: string
  color?: string
}

export default function MetricCard({ label, value, prefix, suffix, color }: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">{label}</div>
      <div className={`text-3xl font-bold ${color ?? 'text-gray-900'}`}>
        {prefix && <span className="text-xl font-semibold">{prefix}</span>}
        {value}
        {suffix && <span className="text-xl font-semibold ml-1">{suffix}</span>}
      </div>
    </div>
  )
}
