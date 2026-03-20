import { useAdminStore } from '@/store/adminStore'
import { getForecastByCity } from '@/data/mockForecast'
import CitySwitcher from '@/components/admin/CitySwitcher'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ResponsiveContainer,
} from 'recharts'
import type { TriggerType } from '@/types'

const TRIGGER_ICONS: Record<TriggerType, string> = {
  rain: '🌧️',
  heat: '🌡️',
  aqi: '💨',
  flood: '🌊',
  hub_closure: '🏭',
  curfew: '🚫',
  traffic: '🚦',
}

function likelihoodColor(likelihood: number): string {
  if (likelihood >= 70) return 'bg-red-100 text-red-700'
  if (likelihood >= 40) return 'bg-yellow-100 text-yellow-700'
  return 'bg-green-100 text-green-700'
}

function formatINR(amount: number): string {
  return amount.toLocaleString('en-IN')
}

export default function RiskForecast() {
  const selectedCity = useAdminStore(s => s.selectedCity)
  const forecast = getForecastByCity(selectedCity)

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Risk Forecast</h1>
        <CitySwitcher />
      </div>

      {!forecast ? (
        <div className="flex items-center justify-center h-48 text-gray-400 text-sm bg-white rounded-xl border border-gray-200">
          No forecast data available
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">7-Day Risk Score Forecast</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={forecast.days} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => [v, 'Risk Score']} />
                <ReferenceLine y={40} stroke="#eab308" strokeDasharray="4 4" label={{ value: '40', position: 'right', fontSize: 10, fill: '#eab308' }} />
                <ReferenceLine y={70} stroke="#ef4444" strokeDasharray="4 4" label={{ value: '70', position: 'right', fontSize: 10, fill: '#ef4444' }} />
                <Line type="monotone" dataKey="predictedRiskScore" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Projected Exposure</div>
            <div className="text-3xl font-bold text-gray-900">₹{formatINR(forecast.projectedPayoutExposure)}</div>
            <div className="text-xs text-gray-400 mt-1">Projected exposure this week</div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Upcoming High-Probability Triggers</h2>
            {forecast.upcomingTriggers.length === 0 ? (
              <p className="text-sm text-gray-400">No upcoming triggers</p>
            ) : (
              <ul className="space-y-3">
                {forecast.upcomingTriggers.map(trigger => (
                  <li key={trigger.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{TRIGGER_ICONS[trigger.type]}</span>
                      <span className="text-sm text-gray-700 capitalize">{trigger.type.replace('_', ' ')}</span>
                    </div>
                    {trigger.likelihood !== undefined && (
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${likelihoodColor(trigger.likelihood)}`}>
                        {trigger.likelihood}%
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  )
}
