import type { FraudFlag } from '@/types'

function fraudScoreColor(score: number): string {
  if (score < 40) return 'text-green-600 bg-green-50'
  if (score <= 70) return 'text-yellow-600 bg-yellow-50'
  return 'text-red-600 bg-red-50'
}

interface FraudClaimRowProps {
  flag: FraudFlag
  onClick: () => void
  selected?: boolean
}

export default function FraudClaimRow({ flag, onClick, selected }: FraudClaimRowProps) {
  const date = new Date(flag.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <tr
      onClick={onClick}
      className={`cursor-pointer border-b border-gray-100 transition-colors ${
        selected ? 'bg-blue-50' : 'hover:bg-gray-50'
      }`}
    >
      <td className="px-4 py-3 text-sm font-mono text-gray-700">{flag.riderId}</td>
      <td className="px-4 py-3 text-sm text-gray-600">{date}</td>
      <td className="px-4 py-3 text-sm font-medium text-gray-800">₹{flag.payoutAmount}</td>
      <td className="px-4 py-3">
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${fraudScoreColor(flag.fraudScore)}`}>
          {flag.fraudScore}
        </span>
      </td>
    </tr>
  )
}
