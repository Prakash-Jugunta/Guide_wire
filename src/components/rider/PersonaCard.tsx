import type { PersonaType } from '@/types'

const PERSONA_META: Record<PersonaType, { icon: string; name: string; description: string }> = {
  food_delivery: {
    icon: '🍕',
    name: 'Food Delivery',
    description: 'Restaurant & cloud kitchen deliveries, peak-hour earnings',
  },
  quick_commerce: {
    icon: '⚡',
    name: 'Quick Commerce',
    description: '10-minute grocery & essentials, high-frequency short runs',
  },
  ecommerce_lastmile: {
    icon: '📦',
    name: 'E-Commerce Last-Mile',
    description: 'Parcel & package delivery, scheduled multi-drop routes',
  },
}

interface PersonaCardProps {
  persona: PersonaType
  selected?: boolean
  onClick?: () => void
  variant: 'display' | 'selectable'
}

export default function PersonaCard({ persona, selected, onClick, variant }: PersonaCardProps) {
  const { icon, name, description } = PERSONA_META[persona]

  return (
    <div
      onClick={variant === 'selectable' ? onClick : undefined}
      className={`rounded-xl p-4 bg-white border-2 transition-all ${
        variant === 'selectable' ? 'cursor-pointer' : ''
      } ${
        selected
          ? 'border-blue-500 shadow-md'
          : 'border-gray-200 hover:border-gray-300'
      }`}
    >
      <div className="text-3xl mb-2">{icon}</div>
      <div className="font-semibold text-gray-800 text-sm">{name}</div>
      <div className="text-xs text-gray-500 mt-1">{description}</div>
    </div>
  )
}
