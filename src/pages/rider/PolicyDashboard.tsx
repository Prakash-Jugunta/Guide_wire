import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRiderStore } from '@/store/riderStore'
import { demoProfiles } from '@/data/mockRiders'
import { getClaimsByRiderId } from '@/data/mockClaims'
import PersonaSwitcher from '@/components/rider/PersonaSwitcher'

const PERSONA_BADGE: Record<string, { label: string; color: string }> = {
  food_delivery:      { label: '🍕 Food Delivery',        color: 'bg-blue-100 text-blue-700' },
  quick_commerce:     { label: '⚡ Quick Commerce',        color: 'bg-purple-100 text-purple-700' },
  ecommerce_lastmile: { label: '📦 E-Commerce Last-Mile', color: 'bg-orange-100 text-orange-700' },
}

const TIER_BADGE: Record<string, string> = {
  basic:    'bg-gray-100 text-gray-600',
  standard: 'bg-indigo-100 text-indigo-700',
  premium:  'bg-yellow-100 text-yellow-700',
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function PolicyDashboard() {
  const navigate = useNavigate()
  const activeRider = useRiderStore(s => s.activeRider)
  const setActivePersona = useRiderStore(s => s.setActivePersona)

  useEffect(() => {
    if (!activeRider) {
      setActivePersona('food_delivery')
    }
  }, [])

  const rider = activeRider ?? demoProfiles['food_delivery']
  const claims = getClaimsByRiderId(rider.id)
  const approvedClaims = claims.filter(c => c.status === 'approved')
  const approvedCount = approvedClaims.length

  const personaBadge = PERSONA_BADGE[rider.persona]
  const tierBadge = TIER_BADGE[rider.coverageTier]

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-4 pt-10 pb-4 flex items-center justify-between shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">My Policy</h1>
        <PersonaSwitcher />
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* Policy Card */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Policy ID</p>
              <p className="font-mono text-sm font-semibold text-gray-800">{rider.policyId}</p>
            </div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${rider.policyStatus === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {rider.policyStatus === 'active' ? '● Active' : '● Inactive'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${personaBadge.color}`}>
              {personaBadge.label}
            </span>
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${tierBadge}`}>
              {rider.coverageTier} Tier
            </span>
          </div>
        </div>
        {/* Eligibility Status */}
        <div className="bg-white rounded-2xl shadow p-4 border border-gray-100">
          <h2 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-1.5">
            Eligibility Check <span className="bg-gray-100 text-gray-500 text-[9px] uppercase px-1.5 py-0.5 rounded">Live</span>
          </h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-sm text-gray-600">
              <span className="text-green-500 mt-0.5">✅</span>
              <div>
                <p className="font-semibold text-gray-800 leading-tight">Platform Verified</p>
                <p className="text-[11px] text-gray-400">Partner ID: {rider.partnerId}</p>
              </div>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-600">
              <span className="text-green-500 mt-0.5">✅</span>
              <div>
                <p className="font-semibold text-gray-800 leading-tight">GPS & Zone Active</p>
                <p className="text-[11px] text-gray-400">Rider within approved operational radius</p>
              </div>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-600">
              <span className="text-green-500 mt-0.5">✅</span>
              <div>
                <p className="font-semibold text-gray-800 leading-tight">Active Delivery Status</p>
                <p className="text-[11px] text-gray-400">Online and processing {rider.persona === 'food_delivery' ? 'orders' : rider.persona === 'quick_commerce' ? 'orders' : 'assigned slots'}</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Premium Row */}
        <div className="bg-white rounded-2xl shadow p-4 flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400">This Week</p>
            <p className="text-lg font-bold text-gray-900">₹{rider.weeklyPremium}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Next Payment</p>
            <p className="text-sm font-semibold text-gray-700">{formatDate(rider.nextPaymentDate)}</p>
          </div>
        </div>

        {/* Coverage Status Indicator */}
        <button
          onClick={() => navigate('/disruption')}
          className={`w-full rounded-2xl shadow p-5 text-center transition-opacity active:opacity-80 ${rider.policyStatus === 'active' ? 'bg-green-500' : 'bg-red-500'}`}
        >
          <p className="text-2xl font-bold text-white">
            {rider.policyStatus === 'active' ? "✅ You're Covered" : '⚠️ Coverage Inactive'}
          </p>
          <p className="text-sm text-white/80 mt-1">Tap to view disruption monitor →</p>
        </button>

        {/* Total Payouts Card */}
        <div className="bg-white rounded-2xl shadow p-4">
          <p className="text-xs text-gray-400 mb-1">Total Payouts Received</p>
          <p className="text-2xl font-bold text-gray-900">₹{rider.totalPayoutsReceived}</p>
          <p className="text-xs text-gray-400 mt-1">from {approvedCount} approved claim{approvedCount !== 1 ? 's' : ''}</p>
        </div>
      </div>
    </div>
  )
}
