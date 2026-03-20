import type { FraudFlag } from '@/types'

interface FraudDetailPanelProps {
  flag: FraudFlag | null
  onApprove: () => void
  onReject: () => void
}

export default function FraudDetailPanel({ flag, onApprove, onReject }: FraudDetailPanelProps) {
  if (!flag) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400 text-sm">
        No claim selected
      </div>
    )
  }

  const isPending = flag.status === 'pending'
  const date = new Date(flag.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <div className="p-6 space-y-5">
      <div>
        <h3 className="text-base font-semibold text-gray-800 mb-1">Claim Detail</h3>
        <div className="text-xs text-gray-500 space-y-1">
          <div><span className="font-medium text-gray-700">Rider ID:</span> {flag.riderId}</div>
          <div><span className="font-medium text-gray-700">Date:</span> {date}</div>
          <div><span className="font-medium text-gray-700">Amount:</span> ₹{flag.payoutAmount}</div>
          <div><span className="font-medium text-gray-700">Status:</span> <span className="capitalize">{flag.status}</span></div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-1">Trigger Data</h4>
        <p className="text-xs text-gray-600 bg-gray-50 rounded-lg p-3 font-mono">{flag.triggerData}</p>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-1">Flag Reason</h4>
        <p className="text-xs text-gray-600">{flag.flagReason}</p>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          onClick={onApprove}
          disabled={!isPending}
          className="flex-1 py-2 rounded-lg text-sm font-semibold bg-green-500 text-white hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Approve
        </button>
        <button
          onClick={onReject}
          disabled={!isPending}
          className="flex-1 py-2 rounded-lg text-sm font-semibold bg-red-500 text-white hover:bg-red-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Reject
        </button>
      </div>
    </div>
  )
}
