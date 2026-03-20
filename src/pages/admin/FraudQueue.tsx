import { useState } from 'react'
import { useAdminStore } from '@/store/adminStore'
import FraudClaimRow from '@/components/admin/FraudClaimRow'
import FraudDetailPanel from '@/components/admin/FraudDetailPanel'

export default function FraudQueue() {
  const fraudFlags = useAdminStore(s => s.fraudFlags)
  const pendingFraudCount = useAdminStore(s => s.pendingFraudCount)
  const updateFraudStatus = useAdminStore(s => s.updateFraudStatus)
  const [selectedFlagId, setSelectedFlagId] = useState<string | null>(null)
  const selectedFlag = fraudFlags.find(f => f.id === selectedFlagId) ?? null

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold text-gray-900">Fraud Review Queue</h1>
        {pendingFraudCount > 0 && (
          <span className="bg-red-100 text-red-700 text-xs font-bold px-2.5 py-1 rounded-full">
            {pendingFraudCount} pending
          </span>
        )}
      </div>

      {fraudFlags.length === 0 ? (
        <div className="flex items-center justify-center h-48 text-gray-400 text-sm bg-white rounded-xl border border-gray-200">
          No flagged claims
        </div>
      ) : (
        <div className="flex gap-6 items-start">
          <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Rider ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Score</th>
                </tr>
              </thead>
              <tbody>
                {fraudFlags.map(flag => (
                  <FraudClaimRow
                    key={flag.id}
                    flag={flag}
                    onClick={() => setSelectedFlagId(flag.id)}
                    selected={flag.id === selectedFlagId}
                  />
                ))}
              </tbody>
            </table>
          </div>
          <div className="w-80 bg-white rounded-xl border border-gray-200 shadow-sm min-h-[300px]">
            <FraudDetailPanel
              flag={selectedFlag}
              onApprove={() => selectedFlag && updateFraudStatus(selectedFlag.id, 'approved')}
              onReject={() => selectedFlag && updateFraudStatus(selectedFlag.id, 'rejected')}
            />
          </div>
        </div>
      )}
    </div>
  )
}
