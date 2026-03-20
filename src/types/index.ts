// Enum types
export type PersonaType = 'food_delivery' | 'quick_commerce' | 'ecommerce_lastmile'
export type CoverageTier = 'basic' | 'standard' | 'premium'
export type ClaimStatus = 'approved' | 'pending' | 'rejected'
export type RiskLevel = 'low' | 'medium' | 'high'
export type TriggerType = 'rain' | 'heat' | 'aqi' | 'flood' | 'hub_closure' | 'curfew' | 'traffic'

// Core interfaces
export interface Rider {
    id: string
    name: string
    phone: string
    city: string
    partnerId: string
    persona: PersonaType
    coverageTier: CoverageTier
    policyId: string
    policyStatus: 'active' | 'inactive'
    weeklyPremium: number        // ₹
    nextPaymentDate: string      // ISO date
    totalPayoutsReceived: number // ₹
    riskScore: number            // 0–100
}

export interface Claim {
    id: string
    riderId: string
    date: string                 // ISO date
    triggerType: TriggerType
    payoutAmount: number         // ₹
    status: ClaimStatus
    triggerConditions: string    // human-readable description
}

export interface ParametricTrigger {
    id: string
    type: TriggerType
    severity: 'low' | 'medium' | 'high'
    city: string
    date: string
    estimatedPayout: number      // ₹
    active: boolean
    likelihood?: number          // 0–100, used in forecast
}

export interface AdminMetrics {
    totalActiveRiders: number
    totalPoliciesIssued: number
    totalPremiumsCollected: number  // ₹
    totalPayoutsDisbursed: number   // ₹
    weeklyPremiumTrend: { week: string; amount: number }[]
    policyByPersona: { persona: PersonaType; count: number }[]
    ridersByCity: { city: string; count: number }[]
}

export interface FraudFlag {
    id: string
    riderId: string
    claimId: string
    date: string
    payoutAmount: number
    fraudScore: number           // 0–100
    flagReason: string
    status: 'pending' | 'approved' | 'rejected'
    triggerData: string
}

export interface CityForecast {
    city: string
    days: { date: string; predictedRiskScore: number }[]
    projectedPayoutExposure: number  // ₹
    upcomingTriggers: ParametricTrigger[]
}

// Partial rider data during onboarding
export interface OnboardingData {
    name?: string
    phone?: string
    city?: string
    partnerId?: string
    persona?: PersonaType
    coverageTier?: CoverageTier
}
