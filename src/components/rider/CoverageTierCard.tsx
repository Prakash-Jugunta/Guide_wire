import type { CoverageTier, PersonaType } from '@/types'
import { PREMIUM_PRICING } from '@/data/mockRiders'

const TIER_META: Record<CoverageTier, { name: string; triggers: string[] }> = {
  basic: {
    name: 'Basic',
    triggers: ['🌧️ Rain', '🌡️ Heat'],
  },
  standard: {
    name: 'Standard',
    triggers: ['🌧️ Rain', '🌡️ Heat', '💨 AQI', '🚗 Traffic'],
  },
  premium: {
    name: 'Premium',
    triggers: ['🌧️ Rain', '🌡️ Heat', '💨 AQI', '🚗 Traffic', '🌊 Flood', '🏪 Hub Closure', '🚫 Curfew'],
  },
}

interface CoverageTierCardProps {
  tier: CoverageTier
  persona: PersonaType
  selected?: boolean
  onClick?: () => void
}

export default function CoverageTierCard({ tier, persona, selected, onClick }: CoverageTierCardProps) {
  const { name, triggers } = TIER_META[tier]
  const weekly = PREMIUM_PRICING[persona][tier]
  const monthly = Math.round(weekly * 4.3)

  return (
    <div
      onClick={onClick}
      className={`rounded-xl p-4 bg-white border-2 cursor-pointer transition-all ${
        selected ? 'border-blue-500 shadow-md' : 'border-gray-200 hover:border-gray-300'
      }`}
    >
      <div className="font-bold text-gray-800 mb-1">{name}</div>
      <div className="text-2xl font-semibold text-blue-600">₹{weekly}<span className="text-sm font-normal text-gray-500">/wk</span></div>
      <div className="text-xs text-gray-400 mb-3">≈ ₹{monthly}/mo</div>
      <ul className="space-y-1">
        {triggers.map(t => (
          <li key={t} className="text-xs text-gray-600 flex items-center gap-1">
            <span className="text-green-500">✓</span> {t}
          </li>
        ))}
      </ul>
    </div>
  )
}
