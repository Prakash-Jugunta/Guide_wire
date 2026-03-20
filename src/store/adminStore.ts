import { create } from 'zustand'
import type { FraudFlag } from '@/types'

const INITIAL_FRAUD_FLAGS: FraudFlag[] = [
    {
        id: 'ff-001',
        riderId: 'fd-001',
        claimId: 'cl-fd-001',
        date: '2025-07-15',
        payoutAmount: 450,
        fraudScore: 82,
        flagReason: 'GPS mismatch — delivery location does not match claimed zone',
        status: 'pending',
        triggerData: 'Trigger: rain | Severity: high | City: Bengaluru | Score delta: +38',
    },
    {
        id: 'ff-002',
        riderId: 'qc-008',
        claimId: 'cl-qc-008',
        date: '2025-07-16',
        payoutAmount: 675,
        fraudScore: 91,
        flagReason: 'Claim burst — 4 claims filed within 48-hour window',
        status: 'pending',
        triggerData: 'Trigger: hub_closure | Severity: high | City: Mumbai | Claims in window: 4',
    },
    {
        id: 'ff-003',
        riderId: 'ec-011',
        claimId: 'cl-ec-011',
        date: '2025-07-17',
        payoutAmount: 390,
        fraudScore: 74,
        flagReason: 'Zone switch abuse — rider switched city zone 3 times before filing',
        status: 'pending',
        triggerData: 'Trigger: traffic | Severity: medium | City: Delhi | Zone switches: 3',
    },
    {
        id: 'ff-004',
        riderId: 'fd-010',
        claimId: 'cl-fd-010',
        date: '2025-07-18',
        payoutAmount: 560,
        fraudScore: 88,
        flagReason: 'Duplicate claim — identical trigger conditions filed twice',
        status: 'pending',
        triggerData: 'Trigger: rain | Severity: high | City: Delhi | Duplicate claim ID: cl-fd-010b',
    },
    {
        id: 'ff-005',
        riderId: 'qc-011',
        claimId: 'cl-qc-011',
        date: '2025-07-19',
        payoutAmount: 845,
        fraudScore: 95,
        flagReason: 'Velocity anomaly — payout amount 3× above persona average',
        status: 'pending',
        triggerData: 'Trigger: flood | Severity: high | City: Delhi | Avg payout: ₹280 | Claimed: ₹845',
    },
    {
        id: 'ff-006',
        riderId: 'fd-007',
        claimId: 'cl-fd-007',
        date: '2025-07-10',
        payoutAmount: 320,
        fraudScore: 67,
        flagReason: 'App downtime claim outside reported outage window',
        status: 'approved',
        triggerData: 'Trigger: hub_closure | Severity: medium | City: Mumbai | Outage window mismatch: +2h',
    },
    {
        id: 'ff-007',
        riderId: 'ec-007',
        claimId: 'cl-ec-007',
        date: '2025-07-11',
        payoutAmount: 480,
        fraudScore: 58,
        flagReason: 'Surge claim filed during non-peak hours',
        status: 'approved',
        triggerData: 'Trigger: traffic | Severity: low | City: Mumbai | Filed at: 02:30 IST',
    },
    {
        id: 'ff-008',
        riderId: 'qc-005',
        claimId: 'cl-qc-005',
        date: '2025-07-12',
        payoutAmount: 720,
        fraudScore: 79,
        flagReason: 'GPS mismatch — rider inactive during claimed disruption period',
        status: 'rejected',
        triggerData: 'Trigger: rain | Severity: high | City: Bengaluru | GPS inactive: 4h window',
    },
    {
        id: 'ff-009',
        riderId: 'fd-003',
        claimId: 'cl-fd-003',
        date: '2025-07-20',
        payoutAmount: 290,
        fraudScore: 45,
        flagReason: 'Unusual claim pattern — first claim filed within 24h of policy activation',
        status: 'pending',
        triggerData: 'Trigger: aqi | Severity: medium | City: Bengaluru | Policy age at claim: 18h',
    },
    {
        id: 'ff-010',
        riderId: 'ec-017',
        claimId: 'cl-ec-017',
        date: '2025-07-13',
        payoutAmount: 510,
        fraudScore: 35,
        flagReason: 'Low-confidence flag — minor zone boundary discrepancy',
        status: 'rejected',
        triggerData: 'Trigger: traffic | Severity: low | City: Mumbai | Zone boundary delta: 0.8km',
    },
]

interface AdminStore {
    selectedCity: string
    fraudFlags: FraudFlag[]
    pendingFraudCount: number
    setCity: (city: string) => void
    updateFraudStatus: (id: string, status: 'approved' | 'rejected') => void
}

export const useAdminStore = create<AdminStore>((set) => ({
    selectedCity: 'Bengaluru',
    fraudFlags: INITIAL_FRAUD_FLAGS,
    pendingFraudCount: INITIAL_FRAUD_FLAGS.filter(f => f.status === 'pending').length,

    setCity: (city: string) => set({ selectedCity: city }),

    updateFraudStatus: (id: string, status: 'approved' | 'rejected') =>
        set(state => {
            const updatedFlags = state.fraudFlags.map(f =>
                f.id === id ? { ...f, status } : f
            )
            return {
                fraudFlags: updatedFlags,
                pendingFraudCount: updatedFlags.filter(f => f.status === 'pending').length,
            }
        }),
}))
