import type { CityForecast } from '@/types'
import { bengaluruTriggers, mumbaiTriggers, delhiTriggers } from './mockTriggers'

// Helper: generate ISO date strings relative to a base date
const dateOffset = (base: string, days: number): string => {
    const d = new Date(base)
    d.setDate(d.getDate() + days)
    return d.toISOString().split('T')[0]
}

const BASE = '2025-07-28'

export const bengaluruForecast: CityForecast = {
    city: 'Bengaluru',
    days: [
        { date: dateOffset(BASE, 0), predictedRiskScore: 78 },
        { date: dateOffset(BASE, 1), predictedRiskScore: 82 },
        { date: dateOffset(BASE, 2), predictedRiskScore: 75 },
        { date: dateOffset(BASE, 3), predictedRiskScore: 68 },
        { date: dateOffset(BASE, 4), predictedRiskScore: 55 },
        { date: dateOffset(BASE, 5), predictedRiskScore: 48 },
        { date: dateOffset(BASE, 6), predictedRiskScore: 42 },
    ],
    projectedPayoutExposure: 186500,  // ₹1,86,500
    upcomingTriggers: bengaluruTriggers
        .filter(t => t.likelihood !== undefined)
        .map(t => ({ ...t })),
}

export const mumbaiForecast: CityForecast = {
    city: 'Mumbai',
    days: [
        { date: dateOffset(BASE, 0), predictedRiskScore: 88 },
        { date: dateOffset(BASE, 1), predictedRiskScore: 91 },
        { date: dateOffset(BASE, 2), predictedRiskScore: 85 },
        { date: dateOffset(BASE, 3), predictedRiskScore: 79 },
        { date: dateOffset(BASE, 4), predictedRiskScore: 72 },
        { date: dateOffset(BASE, 5), predictedRiskScore: 65 },
        { date: dateOffset(BASE, 6), predictedRiskScore: 58 },
    ],
    projectedPayoutExposure: 248000,  // ₹2,48,000
    upcomingTriggers: mumbaiTriggers
        .filter(t => t.likelihood !== undefined)
        .map(t => ({ ...t })),
}

export const delhiForecast: CityForecast = {
    city: 'Delhi',
    days: [
        { date: dateOffset(BASE, 0), predictedRiskScore: 84 },
        { date: dateOffset(BASE, 1), predictedRiskScore: 87 },
        { date: dateOffset(BASE, 2), predictedRiskScore: 80 },
        { date: dateOffset(BASE, 3), predictedRiskScore: 76 },
        { date: dateOffset(BASE, 4), predictedRiskScore: 70 },
        { date: dateOffset(BASE, 5), predictedRiskScore: 62 },
        { date: dateOffset(BASE, 6), predictedRiskScore: 55 },
    ],
    projectedPayoutExposure: 214000,  // ₹2,14,000
    upcomingTriggers: delhiTriggers
        .filter(t => t.likelihood !== undefined)
        .map(t => ({ ...t })),
}

export const mockForecasts: Record<string, CityForecast> = {
    Bengaluru: bengaluruForecast,
    Mumbai: mumbaiForecast,
    Delhi: delhiForecast,
}

export const getForecastByCity = (city: string): CityForecast | undefined =>
    mockForecasts[city]
