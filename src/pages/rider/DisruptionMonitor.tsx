import { useEffect } from 'react'
import { useRiderStore } from '@/store/riderStore'
import { demoProfiles } from '@/data/mockRiders'
import { getActiveTriggersByCity, getTriggersByCity } from '@/data/mockTriggers'
import RiskGauge from '@/components/rider/RiskGauge'
import TriggerBadge from '@/components/rider/TriggerBadge'

const TRIGGER_ICONS: Record<string, string> = {
  rain: '🌧️',
  heat: '🌡️',
  aqi: '💨',
  flood: '🌊',
  hub_closure: '🏪',
  curfew: '🚫',
  traffic: '🚗',
}

function getRiskLabel(score: number): { label: string; color: string; dot: string } {
  if (score < 40) return { label: 'Low', color: 'text-green-600', dot: 'bg-green-500' }
  if (score <= 70) return { label: 'Medium', color: 'text-yellow-600', dot: 'bg-yellow-500' }
  return { label: 'High', color: 'text-red-600', dot: 'bg-red-500' }
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function DisruptionMonitor() {
  const activeRider = useRiderStore(s => s.activeRider)
  const setActivePersona = useRiderStore(s => s.setActivePersona)

  useEffect(() => {
    if (!activeRider) {
      setActivePersona('food_delivery')
    }
  }, [])

  const rider = activeRider ?? demoProfiles['food_delivery']
  const city = rider.city
  const riskScore = rider.riskScore

  const activeTriggers = getActiveTriggersByCity(city)
  const allCityTriggers = getTriggersByCity(city)
  const historicalTriggers = allCityTriggers.filter(t => !t.active).slice(0, 5)

  const risk = getRiskLabel(riskScore)

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-4 pt-10 pb-4 shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">Disruption Monitor</h1>
        <p className="text-sm text-gray-500 mt-0.5">{city}</p>
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* High Risk Alert Banner */}
        {riskScore > 70 && (
          <div className="bg-red-500 rounded-2xl px-4 py-3 text-white font-semibold text-sm">
            ⚠️ High Disruption Risk — Payout may trigger soon
          </div>
        )}

        {/* Risk Gauge */}
        <div className="bg-white rounded-2xl shadow p-4 flex flex-col items-center gap-2">
          <RiskGauge score={riskScore} />
          <div className="flex items-center gap-2 mt-1">
            <span className={`w-2.5 h-2.5 rounded-full ${risk.dot}`} />
            <span className={`text-sm font-semibold ${risk.color}`}>Risk Level: {risk.label}</span>
          </div>
        </div>
        {/* Risk Breakdown (Formula View) */}
        <div className="bg-white rounded-2xl shadow p-4">
          <h2 className="text-sm font-bold text-gray-700 mb-3">Risk Breakdown <span className="text-[10px] font-normal text-gray-400 ml-1">Formula</span></h2>
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-gray-700 flex justify-between"><span>Environmental Risk</span> <span className="text-blue-600">{Math.round(riskScore * 0.4)} / 100</span></p>
              <div className="h-1.5 bg-gray-100 rounded-full mt-1.5"><div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: `${Math.round(riskScore * 0.4)}%` }} /></div>
              <p className="text-[10px] text-gray-400 mt-1">0.35×Heat + 0.30×Rain + 0.20×Flood + 0.15×AQI</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700 flex justify-between"><span>Operational Risk {rider.persona === 'food_delivery' ? '(Food)' : rider.persona === 'quick_commerce' ? '(Quick)' : '(E-comm)'}</span> <span className="text-purple-600">{Math.round(riskScore * 0.6)} / 100</span></p>
              <div className="h-1.5 bg-gray-100 rounded-full mt-1.5"><div className="h-full bg-purple-500 rounded-full transition-all" style={{ width: `${Math.round(riskScore * 0.6)}%` }} /></div>
              <p className="text-[10px] text-gray-400 mt-1">
                {rider.persona === 'food_delivery' ? '0.60×Orders + 0.25×Restaurant + 0.15×Traffic' : 
                 rider.persona === 'quick_commerce' ? '0.60×DarkStore + 0.40×Traffic' : 
                 '0.65×Hub + 0.35×Route'}
              </p>
            </div>
          </div>
        </div>

        {/* Active Triggers */}
        <div className="bg-white rounded-2xl shadow p-4">
          <h2 className="text-sm font-bold text-gray-700 mb-3">Active Triggers</h2>
          {activeTriggers.length > 0 ? (
            <div className="space-y-2">
              {activeTriggers.map(trigger => (
                <TriggerBadge key={trigger.id} trigger={trigger} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 text-center py-2">No active triggers right now ✅</p>
          )}
        </div>

        {/* Historical Trigger Log */}
        <div className="bg-white rounded-2xl shadow p-4">
          <h2 className="text-sm font-bold text-gray-700 mb-3">Historical Trigger Log</h2>
          {historicalTriggers.length > 0 ? (
            <div className="space-y-2 overflow-y-auto max-h-64">
              {historicalTriggers.map(trigger => (
                <div key={trigger.id} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
                  <span className="text-xl">{TRIGGER_ICONS[trigger.type]}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 capitalize">{trigger.type.replace('_', ' ')}</p>
                    <p className="text-xs text-gray-400">{formatDate(trigger.date)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-medium capitalize px-2 py-0.5 rounded-full ${
                      trigger.severity === 'high' ? 'bg-red-100 text-red-600' :
                      trigger.severity === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {trigger.severity}
                    </span>
                    <span className="text-xs font-medium bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                      Resolved
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 text-center py-2">No historical triggers</p>
          )}
        </div>
      </div>
    </div>
  )
}
