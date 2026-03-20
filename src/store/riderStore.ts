import { create } from 'zustand'
import type { Rider, PersonaType, OnboardingData, CoverageTier } from '@/types'
import { demoProfiles, PREMIUM_PRICING } from '@/data/mockRiders'

// Persona code map for policy ID generation
const PERSONA_CODE: Record<PersonaType, string> = {
    food_delivery: 'FD',
    quick_commerce: 'QC',
    ecommerce_lastmile: 'EC',
}

function generatePolicyId(persona: PersonaType): string {
    const code = PERSONA_CODE[persona]
    const rand = String(Math.floor(1000 + Math.random() * 9000))
    return `GS-${code}-${rand}`
}

interface RiderStore {
    activeRider: Rider | null
    onboardingData: Partial<OnboardingData>
    setOnboardingField: <K extends keyof OnboardingData>(field: K, value: OnboardingData[K]) => void
    completeOnboarding: () => void
    setActivePersona: (persona: PersonaType) => void
    resetOnboarding: () => void
}

export const useRiderStore = create<RiderStore>((set, get) => ({
    activeRider: null,
    onboardingData: {},

    setOnboardingField: (field, value) =>
        set(state => ({
            onboardingData: { ...state.onboardingData, [field]: value },
        })),

    completeOnboarding: () => {
        const { onboardingData } = get()
        const persona = onboardingData.persona ?? 'food_delivery'
        const tier = (onboardingData.coverageTier ?? 'basic') as CoverageTier
        const weeklyPremium = PREMIUM_PRICING[persona][tier]

        const rider: Rider = {
            id: `new-${Date.now()}`,
            name: onboardingData.name ?? '',
            phone: onboardingData.phone ?? '',
            city: onboardingData.city ?? '',
            partnerId: onboardingData.partnerId ?? '',
            persona,
            coverageTier: tier,
            policyId: generatePolicyId(persona),
            policyStatus: 'active',
            weeklyPremium,
            nextPaymentDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
                .toISOString()
                .split('T')[0],
            totalPayoutsReceived: 0,
            riskScore: 0,
        }

        set({ activeRider: rider, onboardingData: {} })
    },

    setActivePersona: (persona: PersonaType) =>
        set({ activeRider: demoProfiles[persona] }),

    resetOnboarding: () => set({ onboardingData: {} }),
}))
