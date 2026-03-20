import { useEffect, useState } from 'react'
import { useRiderStore } from '@/store/riderStore'
import { demoProfiles } from '@/data/mockRiders'
import { getClaimsByRiderId } from '@/data/mockClaims'
import ClaimRow from '@/components/rider/ClaimRow'
import type { Claim } from '@/types'

function getMonthKey(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

function groupByMonth(claims: Claim[]): { month: string; claims: Claim[]; subtotal: number }[] {
  const map = new Map<string, Claim[]>()
  for (const claim of claims) {
    const key = getMonthKey(claim.date)
    if (!map.has(key)) map.set(key, [])
    map.get(key)!.push(claim)
  }
  return Array.from(map.entries()).map(([month, items]) => ({
    month,
    claims: items,
    subtotal: items.reduce((sum, c) => sum + c.payoutAmount, 0),
  }))
}

export default function ClaimsView() {
  const activeRider = useRiderStore(s => s.activeRider)
  const setActivePersona = useRiderStore(s => s.setActivePersona)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  useEffect(() => {
    if (!activeRider) {
      setActivePersona('food_delivery')
    }
  }, [])

  const rider = activeRider ?? demoProfiles['food_delivery']
  const claims = getClaimsByRiderId(rider.id)
  const approvedTotal = claims
    .filter(c => c.status === 'approved')
    .reduce((sum, c) => sum + c.payoutAmount, 0)

  const grouped = groupByMonth(claims)

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-4 pt-10 pb-4 shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">Claims History</h1>
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* Total Lifetime Payout Banner */}
        <div className="bg-indigo-600 rounded-2xl px-4 py-4 text-white">
          <p className="text-sm text-indigo-200">Total Lifetime Payout</p>
          <p className="text-3xl font-bold mt-0.5">₹{approvedTotal}</p>
          <p className="text-xs text-indigo-300 mt-1">total received</p>
        </div>

        {/* Claims List or Empty State */}
        {claims.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-8 text-center">
            <p className="text-4xl mb-3">📋</p>
            <p className="text-base font-semibold text-gray-700">No claims yet</p>
            <p className="text-sm text-gray-400 mt-1">Your payouts will appear here when disruptions trigger</p>
          </div>
        ) : (
          grouped.map(({ month, claims: monthClaims, subtotal }) => (
            <div key={month}>
              {/* Month Header */}
              <div className="flex items-center justify-between mb-2 px-1">
                <p className="text-sm font-bold text-gray-600">{month}</p>
                <p className="text-sm font-semibold text-gray-500">₹{subtotal}</p>
              </div>
              {/* Claims in this month */}
              <div className="space-y-2">
                {monthClaims.map(claim => (
                  <ClaimRow
                    key={claim.id}
                    claim={claim}
                    expanded={expandedId === claim.id}
                    onToggle={() => setExpandedId(expandedId === claim.id ? null : claim.id)}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
