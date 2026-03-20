import type { ParametricTrigger, TriggerType } from '@/types'

const TRIGGER_ICONS: Record<TriggerType, string> = {
  rain: '🌧️',
  heat: '🌡️',
  aqi: '💨',
  flood: '🌊',
  hub_closure: '🏪',
  curfew: '🚫',
  traffic: '🚗',
}

const SEVERITY_COLORS: Record<string, string> = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
}

interface TriggerBadgeProps {
  trigger: ParametricTrigger
}

export default function TriggerBadge({ trigger }: TriggerBadgeProps) {
  const icon = TRIGGER_ICONS[trigger.type]

  return (
    <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 border border-gray-200">
      <span className="text-2xl">{icon}</span>
      <div className="flex-1">
        <div className="text-sm font-medium text-gray-800 capitalize">{trigger.type.replace('_', ' ')}</div>
        <div className="text-xs text-gray-500">Est. payout: ₹{trigger.estimatedPayout}</div>
      </div>
      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${SEVERITY_COLORS[trigger.severity]}`}>
        {trigger.severity}
      </span>
    </div>
  )
}
