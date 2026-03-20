import type { PersonaType } from '@/types'
import { useRiderStore } from '@/store/riderStore'

const PERSONA_OPTIONS: { value: PersonaType; label: string }[] = [
  { value: 'food_delivery', label: '🍕 Food Delivery' },
  { value: 'quick_commerce', label: '⚡ Quick Commerce' },
  { value: 'ecommerce_lastmile', label: '📦 E-Commerce Last-Mile' },
]

export default function PersonaSwitcher() {
  const activeRider = useRiderStore(s => s.activeRider)
  const setActivePersona = useRiderStore(s => s.setActivePersona)

  return (
    <select
      value={activeRider?.persona ?? 'food_delivery'}
      onChange={e => setActivePersona(e.target.value as PersonaType)}
      className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {PERSONA_OPTIONS.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  )
}
