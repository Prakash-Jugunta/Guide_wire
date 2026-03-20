import type { Claim, TriggerType } from '@/types'

const TRIGGER_ICONS: Record<TriggerType, string> = {
  rain: '🌧️',
  heat: '🌡️',
  aqi: '💨',
  flood: '🌊',
  hub_closure: '🏪',
  curfew: '🚫',
  traffic: '🚗',
}

const STATUS_COLORS: Record<string, string> = {
  approved: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  rejected: 'bg-red-100 text-red-700',
}

interface ClaimRowProps {
  claim: Claim
  expanded?: boolean
  onToggle?: () => void
}

export default function ClaimRow({ claim, expanded, onToggle }: ClaimRowProps) {
  const icon = TRIGGER_ICONS[claim.triggerType]
  const date = new Date(claim.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <div
      className="bg-white rounded-lg border border-gray-200 overflow-hidden cursor-pointer"
      onClick={onToggle}
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <span className="text-xl">{icon}</span>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-gray-800 capitalize">{claim.triggerType.replace('_', ' ')}</div>
          <div className="text-xs text-gray-400">{date}</div>
        </div>
        <div className="text-right">
          <div className="text-sm font-semibold text-gray-800">₹{claim.payoutAmount}</div>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${STATUS_COLORS[claim.status]}`}>
            {claim.status}
          </span>
        </div>
      </div>
      {expanded && (
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 text-xs text-gray-600">
          {claim.triggerConditions}
        </div>
      )}
    </div>
  )
}
