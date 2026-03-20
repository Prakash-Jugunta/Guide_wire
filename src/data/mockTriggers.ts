import type { ParametricTrigger } from '@/types'

// ── Bengaluru triggers ─────────────────────────────────────────────────────────
export const bengaluruTriggers: ParametricTrigger[] = [
    {
        id: 'tr-blr-001', type: 'rain', severity: 'high', city: 'Bengaluru',
        date: '2025-07-28', estimatedPayout: 250, active: true, likelihood: 85,
    },
    {
        id: 'tr-blr-002', type: 'flood', severity: 'medium', city: 'Bengaluru',
        date: '2025-07-27', estimatedPayout: 400, active: true, likelihood: 60,
    },
    {
        id: 'tr-blr-003', type: 'traffic', severity: 'medium', city: 'Bengaluru',
        date: '2025-07-26', estimatedPayout: 150, active: false, likelihood: 40,
    },
    {
        id: 'tr-blr-004', type: 'aqi', severity: 'low', city: 'Bengaluru',
        date: '2025-07-20', estimatedPayout: 180, active: false,
    },
    {
        id: 'tr-blr-005', type: 'rain', severity: 'high', city: 'Bengaluru',
        date: '2025-07-18', estimatedPayout: 250, active: false,
    },
    {
        id: 'tr-blr-006', type: 'hub_closure', severity: 'medium', city: 'Bengaluru',
        date: '2025-07-14', estimatedPayout: 450, active: false,
    },
    {
        id: 'tr-blr-007', type: 'flood', severity: 'high', city: 'Bengaluru',
        date: '2025-07-07', estimatedPayout: 500, active: false,
    },
    {
        id: 'tr-blr-008', type: 'curfew', severity: 'high', city: 'Bengaluru',
        date: '2025-06-25', estimatedPayout: 350, active: false,
    },
]

// ── Mumbai triggers ────────────────────────────────────────────────────────────
export const mumbaiTriggers: ParametricTrigger[] = [
    {
        id: 'tr-mum-001', type: 'rain', severity: 'high', city: 'Mumbai',
        date: '2025-07-28', estimatedPayout: 300, active: true, likelihood: 92,
    },
    {
        id: 'tr-mum-002', type: 'flood', severity: 'high', city: 'Mumbai',
        date: '2025-07-27', estimatedPayout: 500, active: true, likelihood: 78,
    },
    {
        id: 'tr-mum-003', type: 'traffic', severity: 'high', city: 'Mumbai',
        date: '2025-07-26', estimatedPayout: 200, active: true, likelihood: 70,
    },
    {
        id: 'tr-mum-004', type: 'rain', severity: 'high', city: 'Mumbai',
        date: '2025-07-22', estimatedPayout: 300, active: false,
    },
    {
        id: 'tr-mum-005', type: 'flood', severity: 'medium', city: 'Mumbai',
        date: '2025-07-15', estimatedPayout: 400, active: false,
    },
    {
        id: 'tr-mum-006', type: 'aqi', severity: 'medium', city: 'Mumbai',
        date: '2025-07-08', estimatedPayout: 220, active: false,
    },
    {
        id: 'tr-mum-007', type: 'hub_closure', severity: 'low', city: 'Mumbai',
        date: '2025-06-30', estimatedPayout: 380, active: false,
    },
]

// ── Delhi triggers ─────────────────────────────────────────────────────────────
export const delhiTriggers: ParametricTrigger[] = [
    {
        id: 'tr-del-001', type: 'heat', severity: 'high', city: 'Delhi',
        date: '2025-07-28', estimatedPayout: 280, active: true, likelihood: 88,
    },
    {
        id: 'tr-del-002', type: 'aqi', severity: 'high', city: 'Delhi',
        date: '2025-07-27', estimatedPayout: 240, active: true, likelihood: 82,
    },
    {
        id: 'tr-del-003', type: 'traffic', severity: 'medium', city: 'Delhi',
        date: '2025-07-26', estimatedPayout: 180, active: false, likelihood: 55,
    },
    {
        id: 'tr-del-004', type: 'heat', severity: 'high', city: 'Delhi',
        date: '2025-07-20', estimatedPayout: 280, active: false,
    },
    {
        id: 'tr-del-005', type: 'aqi', severity: 'high', city: 'Delhi',
        date: '2025-07-12', estimatedPayout: 240, active: false,
    },
    {
        id: 'tr-del-006', type: 'curfew', severity: 'medium', city: 'Delhi',
        date: '2025-07-05', estimatedPayout: 320, active: false,
    },
    {
        id: 'tr-del-007', type: 'flood', severity: 'high', city: 'Delhi',
        date: '2025-06-28', estimatedPayout: 450, active: false,
    },
    {
        id: 'tr-del-008', type: 'rain', severity: 'medium', city: 'Delhi',
        date: '2025-06-20', estimatedPayout: 200, active: false,
    },
]

// All triggers combined
export const mockTriggers: ParametricTrigger[] = [
    ...bengaluruTriggers,
    ...mumbaiTriggers,
    ...delhiTriggers,
]

export const getActiveTriggersByCity = (city: string): ParametricTrigger[] =>
    mockTriggers.filter(t => t.city === city && t.active)

export const getTriggersByCity = (city: string): ParametricTrigger[] =>
    mockTriggers.filter(t => t.city === city)
