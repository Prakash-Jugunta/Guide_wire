import type { AdminMetrics } from '@/types'

export const mockMetrics: AdminMetrics = {
    totalActiveRiders: 52,
    totalPoliciesIssued: 58,
    totalPremiumsCollected: 412800,  // ₹4,12,800
    totalPayoutsDisbursed: 148600,   // ₹1,48,600

    // 12-week premium collection trend (weeks ending dates)
    weeklyPremiumTrend: [
        { week: 'May 5', amount: 28400 },
        { week: 'May 12', amount: 29800 },
        { week: 'May 19', amount: 31200 },
        { week: 'May 26', amount: 30600 },
        { week: 'Jun 2', amount: 32400 },
        { week: 'Jun 9', amount: 33800 },
        { week: 'Jun 16', amount: 35200 },
        { week: 'Jun 23', amount: 34600 },
        { week: 'Jun 30', amount: 36800 },
        { week: 'Jul 7', amount: 38200 },
        { week: 'Jul 14', amount: 39600 },
        { week: 'Jul 21', amount: 42200 },
    ],

    // Policy breakdown by persona
    policyByPersona: [
        { persona: 'food_delivery', count: 20 },
        { persona: 'quick_commerce', count: 19 },
        { persona: 'ecommerce_lastmile', count: 19 },
    ],

    // Riders by city
    ridersByCity: [
        { city: 'Bengaluru', count: 20 },
        { city: 'Mumbai', count: 17 },
        { city: 'Delhi', count: 15 },
    ],
}
