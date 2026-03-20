import type { Claim } from '@/types'

// Claims for Food Delivery demo rider (fd-001 — Ravi Kumar, Bengaluru)
export const foodDeliveryClaims: Claim[] = [
    {
        id: 'cl-fd-001', riderId: 'fd-001', date: '2025-07-18',
        triggerType: 'rain', payoutAmount: 250, status: 'approved',
        triggerConditions: 'Bengaluru received 94mm rainfall in 24 hours, exceeding the 80mm parametric threshold. Delivery operations severely impacted across Koramangala and Indiranagar zones.',
    },
    {
        id: 'cl-fd-002', riderId: 'fd-001', date: '2025-07-10',
        triggerType: 'traffic', payoutAmount: 150, status: 'approved',
        triggerConditions: 'Outer Ring Road traffic index reached 9.2/10 for 6+ consecutive hours due to waterlogging. Average delivery time exceeded 3× baseline.',
    },
    {
        id: 'cl-fd-003', riderId: 'fd-001', date: '2025-07-02',
        triggerType: 'rain', payoutAmount: 250, status: 'approved',
        triggerConditions: 'Heavy monsoon rainfall of 110mm in 24 hours. IMD issued orange alert for Bengaluru Urban district.',
    },
    {
        id: 'cl-fd-004', riderId: 'fd-001', date: '2025-06-25',
        triggerType: 'flood', payoutAmount: 400, status: 'approved',
        triggerConditions: 'Flash flooding in Bellandur and Sarjapur Road areas. Multiple delivery zones declared inaccessible for 18 hours.',
    },
    {
        id: 'cl-fd-005', riderId: 'fd-001', date: '2025-06-18',
        triggerType: 'rain', payoutAmount: 250, status: 'pending',
        triggerConditions: 'Rainfall of 88mm recorded at HAL weather station. Claim under review for zone-level impact verification.',
    },
    {
        id: 'cl-fd-006', riderId: 'fd-001', date: '2025-06-10',
        triggerType: 'traffic', payoutAmount: 150, status: 'rejected',
        triggerConditions: 'Traffic congestion reported but did not meet the 6-hour sustained threshold. Average traffic index was 7.8/10, below the 8.5 trigger level.',
    },
    {
        id: 'cl-fd-007', riderId: 'fd-001', date: '2025-05-28',
        triggerType: 'heat', payoutAmount: 200, status: 'approved',
        triggerConditions: 'Bengaluru recorded 38.5°C for 3 consecutive days, exceeding the 38°C heat wave threshold. IMD issued yellow alert.',
    },
    {
        id: 'cl-fd-008', riderId: 'fd-001', date: '2025-05-15',
        triggerType: 'aqi', payoutAmount: 180, status: 'approved',
        triggerConditions: 'AQI in Bengaluru reached 285 (Very Poor) for 48 hours. Outdoor activity advisory issued by BBMP.',
    },
    {
        id: 'cl-fd-009', riderId: 'fd-001', date: '2025-05-05',
        triggerType: 'rain', payoutAmount: 250, status: 'approved',
        triggerConditions: 'Pre-monsoon thunderstorm with 72mm rainfall in 6 hours. Hailstorm reported in Whitefield and Electronic City.',
    },
    {
        id: 'cl-fd-010', riderId: 'fd-001', date: '2025-04-22',
        triggerType: 'curfew', payoutAmount: 350, status: 'approved',
        triggerConditions: 'Section 144 imposed in parts of Bengaluru for 12 hours following local unrest. Delivery operations suspended in affected zones.',
    },
    {
        id: 'cl-fd-011', riderId: 'fd-001', date: '2025-04-10',
        triggerType: 'flood', payoutAmount: 400, status: 'pending',
        triggerConditions: 'Stormwater drain overflow in HSR Layout and BTM Layout. Claim verification in progress with BBMP flood data.',
    },
    {
        id: 'cl-fd-012', riderId: 'fd-001', date: '2025-04-02',
        triggerType: 'traffic', payoutAmount: 150, status: 'approved',
        triggerConditions: 'Bengaluru Marathon caused road closures on MG Road and Brigade Road for 8 hours. Delivery routes severely disrupted.',
    },
]

// Claims for Quick Commerce demo rider (qc-001 — Priya Menon, Bengaluru)
export const quickCommerceClaims: Claim[] = [
    {
        id: 'cl-qc-001', riderId: 'qc-001', date: '2025-07-20',
        triggerType: 'rain', payoutAmount: 300, status: 'approved',
        triggerConditions: 'Bengaluru received 102mm rainfall in 24 hours. Blinkit and Zepto dark stores in Koramangala reported 60% order cancellation rate.',
    },
    {
        id: 'cl-qc-002', riderId: 'qc-001', date: '2025-07-14',
        triggerType: 'hub_closure', payoutAmount: 450, status: 'approved',
        triggerConditions: 'Zepto dark store at Indiranagar closed for 14 hours due to electrical fault. Riders reassigned to distant hubs, reducing delivery capacity by 70%.',
    },
    {
        id: 'cl-qc-003', riderId: 'qc-001', date: '2025-07-07',
        triggerType: 'flood', payoutAmount: 500, status: 'approved',
        triggerConditions: 'Flooding in Bellandur area rendered 3 dark stores inaccessible. Quick commerce operations suspended for 20 hours.',
    },
    {
        id: 'cl-qc-004', riderId: 'qc-001', date: '2025-06-28',
        triggerType: 'rain', payoutAmount: 300, status: 'pending',
        triggerConditions: 'Heavy rainfall of 95mm. Claim under review — verifying dark store operational status during event.',
    },
    {
        id: 'cl-qc-005', riderId: 'qc-001', date: '2025-06-20',
        triggerType: 'hub_closure', payoutAmount: 450, status: 'approved',
        triggerConditions: 'Blinkit hub at Marathahalli closed for 10 hours due to fire safety inspection. Rider earnings dropped by 80% during closure.',
    },
    {
        id: 'cl-qc-006', riderId: 'qc-001', date: '2025-06-12',
        triggerType: 'traffic', payoutAmount: 200, status: 'rejected',
        triggerConditions: 'Traffic congestion on Outer Ring Road. Did not meet sustained 6-hour threshold required for quick commerce traffic trigger.',
    },
    {
        id: 'cl-qc-007', riderId: 'qc-001', date: '2025-06-05',
        triggerType: 'aqi', payoutAmount: 220, status: 'approved',
        triggerConditions: 'AQI reached 310 (Very Poor) for 36 hours. Health advisory issued. Quick commerce platforms reduced delivery slots.',
    },
    {
        id: 'cl-qc-008', riderId: 'qc-001', date: '2025-05-25',
        triggerType: 'rain', payoutAmount: 300, status: 'approved',
        triggerConditions: 'Thunderstorm with 85mm rainfall in 8 hours. Multiple dark stores reported flooding in storage areas.',
    },
    {
        id: 'cl-qc-009', riderId: 'qc-001', date: '2025-05-18',
        triggerType: 'hub_closure', payoutAmount: 450, status: 'approved',
        triggerConditions: 'Swiggy Instamart hub at JP Nagar closed for 16 hours due to FSSAI inspection. Rider income impacted.',
    },
    {
        id: 'cl-qc-010', riderId: 'qc-001', date: '2025-05-08',
        triggerType: 'heat', payoutAmount: 250, status: 'approved',
        triggerConditions: 'Heat wave with 39°C for 4 consecutive days. Quick commerce order volumes dropped 40% during peak afternoon hours.',
    },
    {
        id: 'cl-qc-011', riderId: 'qc-001', date: '2025-04-28',
        triggerType: 'flood', payoutAmount: 500, status: 'approved',
        triggerConditions: 'Stormwater overflow in Whitefield. 2 dark stores inaccessible for 22 hours. Verified via BBMP flood mapping data.',
    },
    {
        id: 'cl-qc-012', riderId: 'qc-001', date: '2025-04-18',
        triggerType: 'curfew', payoutAmount: 400, status: 'approved',
        triggerConditions: 'Preventive curfew imposed in East Bengaluru for 10 hours. All quick commerce deliveries suspended in affected zones.',
    },
    {
        id: 'cl-qc-013', riderId: 'qc-001', date: '2025-04-08',
        triggerType: 'rain', payoutAmount: 300, status: 'pending',
        triggerConditions: 'Pre-monsoon rain of 78mm. Claim under review — borderline threshold case being assessed.',
    },
]

// Claims for E-Commerce Last-Mile demo rider (ec-001 — Rajesh Patel, Bengaluru)
export const ecommerceClaims: Claim[] = [
    {
        id: 'cl-ec-001', riderId: 'ec-001', date: '2025-07-22',
        triggerType: 'rain', payoutAmount: 200, status: 'approved',
        triggerConditions: 'Bengaluru received 98mm rainfall. Amazon and Flipkart suspended same-day deliveries in 12 pin codes. Rider earnings reduced by 65%.',
    },
    {
        id: 'cl-ec-002', riderId: 'ec-001', date: '2025-07-15',
        triggerType: 'traffic', payoutAmount: 180, status: 'approved',
        triggerConditions: 'Severe traffic congestion on NH-44 and Hosur Road for 7 hours. Last-mile delivery SLAs breached across South Bengaluru.',
    },
    {
        id: 'cl-ec-003', riderId: 'ec-001', date: '2025-07-08',
        triggerType: 'flood', payoutAmount: 350, status: 'approved',
        triggerConditions: 'Flooding in Electronic City Phase 1 and Phase 2. Amazon fulfillment center operations disrupted for 16 hours.',
    },
    {
        id: 'cl-ec-004', riderId: 'ec-001', date: '2025-06-30',
        triggerType: 'rain', payoutAmount: 200, status: 'pending',
        triggerConditions: 'Rainfall of 82mm recorded. Claim under review for delivery zone impact assessment.',
    },
    {
        id: 'cl-ec-005', riderId: 'ec-001', date: '2025-06-22',
        triggerType: 'hub_closure', payoutAmount: 380, status: 'approved',
        triggerConditions: 'Flipkart sortation center at Hoskote closed for 12 hours due to conveyor belt malfunction. Last-mile riders had no packages to deliver.',
    },
    {
        id: 'cl-ec-006', riderId: 'ec-001', date: '2025-06-14',
        triggerType: 'traffic', payoutAmount: 180, status: 'rejected',
        triggerConditions: 'Traffic congestion reported on Sarjapur Road. Duration was 4.5 hours, below the 6-hour threshold for last-mile trigger activation.',
    },
    {
        id: 'cl-ec-007', riderId: 'ec-001', date: '2025-06-05',
        triggerType: 'aqi', payoutAmount: 160, status: 'approved',
        triggerConditions: 'AQI reached 295 for 40 hours. E-commerce platforms issued advisory to reduce outdoor delivery hours.',
    },
    {
        id: 'cl-ec-008', riderId: 'ec-001', date: '2025-05-26',
        triggerType: 'rain', payoutAmount: 200, status: 'approved',
        triggerConditions: 'Pre-monsoon storm with 90mm rainfall in 10 hours. Multiple delivery addresses inaccessible due to waterlogging.',
    },
    {
        id: 'cl-ec-009', riderId: 'ec-001', date: '2025-05-16',
        triggerType: 'heat', payoutAmount: 170, status: 'approved',
        triggerConditions: 'Heat wave with 39.2°C for 3 days. E-commerce platforms reduced delivery windows to early morning only.',
    },
    {
        id: 'cl-ec-010', riderId: 'ec-001', date: '2025-05-06',
        triggerType: 'flood', payoutAmount: 350, status: 'approved',
        triggerConditions: 'Flash flooding in Bommanahalli and Begur areas. 8 delivery zones declared inaccessible for 14 hours.',
    },
    {
        id: 'cl-ec-011', riderId: 'ec-001', date: '2025-04-25',
        triggerType: 'curfew', payoutAmount: 300, status: 'approved',
        triggerConditions: 'Section 144 in parts of Bengaluru for 8 hours. E-commerce deliveries suspended in affected areas.',
    },
    {
        id: 'cl-ec-012', riderId: 'ec-001', date: '2025-04-15',
        triggerType: 'hub_closure', payoutAmount: 380, status: 'pending',
        triggerConditions: 'Amazon delivery station at Whitefield closed for 18 hours due to fire safety audit. Claim verification in progress.',
    },
]

// All claims combined
export const mockClaims: Claim[] = [
    ...foodDeliveryClaims,
    ...quickCommerceClaims,
    ...ecommerceClaims,
]

export const getClaimsByRiderId = (riderId: string): Claim[] =>
    mockClaims.filter(c => c.riderId === riderId)
