import { mockMetrics } from '@/data/mockMetrics'
import MetricCard from '@/components/admin/MetricCard'
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'

const PERSONA_LABELS: Record<string, string> = {
  food_delivery: 'Food Delivery',
  quick_commerce: 'Quick Commerce',
  ecommerce_lastmile: 'E-Commerce',
}

function formatINR(amount: number): string {
  return amount.toLocaleString('en-IN')
}

function lossRatioColor(ratio: number): string {
  if (ratio < 40) return 'text-green-600'
  if (ratio <= 60) return 'text-yellow-500'
  return 'text-red-600'
}

export default function MetricsOverview() {
  const {
    totalActiveRiders,
    totalPoliciesIssued,
    totalPremiumsCollected,
    totalPayoutsDisbursed,
    weeklyPremiumTrend,
    policyByPersona,
    ridersByCity,
  } = mockMetrics

  const lossRatio = (totalPayoutsDisbursed / totalPremiumsCollected) * 100
  const lossRatioStr = lossRatio.toFixed(1) + '%'
  const lossColor = lossRatioColor(lossRatio)

  const personaChartData = policyByPersona.map(p => ({
    name: PERSONA_LABELS[p.persona] ?? p.persona,
    count: p.count,
  }))

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Portfolio Overview</h1>

      <div className="grid grid-cols-2 gap-4">
        <MetricCard label="Total Active Riders" value={totalActiveRiders} />
        <MetricCard label="Policies Issued" value={totalPoliciesIssued} />
        <MetricCard label="Premiums Collected" value={formatINR(totalPremiumsCollected)} prefix="₹" />
        <MetricCard label="Payouts Disbursed" value={formatINR(totalPayoutsDisbursed)} prefix="₹" />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Loss Ratio</div>
        <div className={`text-4xl font-bold ${lossColor}`}>{lossRatioStr}</div>
        <div className="text-xs text-gray-400 mt-1">Total payouts / Total premiums</div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Weekly Premium Collection (12 Weeks)</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={weeklyPremiumTrend} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="week" tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v: number) => [`₹${formatINR(v)}`, 'Amount']} />
            <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Active Policies by Persona</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={personaChartData} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Riders by City</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase tracking-wide">City</th>
              <th className="text-right py-2 px-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Active Riders</th>
            </tr>
          </thead>
          <tbody>
            {ridersByCity.map(row => (
              <tr key={row.city} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="py-2.5 px-3 text-gray-700 font-medium">{row.city}</td>
                <td className="py-2.5 px-3 text-right text-gray-800 font-semibold">{row.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
