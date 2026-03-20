import type { Rider, PersonaType } from '@/types'

// Premium pricing by persona and tier
export const PREMIUM_PRICING: Record<PersonaType, { basic: number; standard: number; premium: number }> = {
    food_delivery: { basic: 49, standard: 89, premium: 149 },
    quick_commerce: { basic: 59, standard: 99, premium: 169 },
    ecommerce_lastmile: { basic: 45, standard: 79, premium: 129 },
}

// ── Food Delivery riders (18 riders) ──────────────────────────────────────────
const foodDeliveryRiders: Rider[] = [
    {
        id: 'fd-001', name: 'Ravi Kumar', phone: '9845012345', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'standard', policyId: 'GS-FD-BLR-001',
        policyStatus: 'active', weeklyPremium: 89, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 1250, riskScore: 62,
    },
    {
        id: 'fd-002', name: 'Suresh Babu', phone: '9741023456', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'basic', policyId: 'GS-FD-BLR-002',
        policyStatus: 'active', weeklyPremium: 49, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 500, riskScore: 38,
    },
    {
        id: 'fd-003', name: 'Arjun Nair', phone: '9632034567', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'premium', policyId: 'GS-FD-BLR-003',
        policyStatus: 'active', weeklyPremium: 149, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 3200, riskScore: 78,
    },
    {
        id: 'fd-004', name: 'Kiran Reddy', phone: '9523045678', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'standard', policyId: 'GS-FD-BLR-004',
        policyStatus: 'active', weeklyPremium: 89, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 890, riskScore: 55,
    },
    {
        id: 'fd-005', name: 'Manoj Sharma', phone: '9414056789', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'basic', policyId: 'GS-FD-MUM-001',
        policyStatus: 'active', weeklyPremium: 49, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 0, riskScore: 45,
    },
    {
        id: 'fd-006', name: 'Deepak Patil', phone: '9305067890', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'standard', policyId: 'GS-FD-MUM-002',
        policyStatus: 'active', weeklyPremium: 89, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 1780, riskScore: 71,
    },
    {
        id: 'fd-007', name: 'Rahul Desai', phone: '9196078901', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'premium', policyId: 'GS-FD-MUM-003',
        policyStatus: 'active', weeklyPremium: 149, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 4500, riskScore: 83,
    },
    {
        id: 'fd-008', name: 'Amit Joshi', phone: '9087089012', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'basic', policyId: 'GS-FD-MUM-004',
        policyStatus: 'inactive', weeklyPremium: 49, nextPaymentDate: '2025-07-28',
        totalPayoutsReceived: 250, riskScore: 30,
    },
    {
        id: 'fd-009', name: 'Vikram Singh', phone: '8978090123', city: 'Delhi', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'standard', policyId: 'GS-FD-DEL-001',
        policyStatus: 'active', weeklyPremium: 89, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 2100, riskScore: 68,
    },
    {
        id: 'fd-010', name: 'Rohit Yadav', phone: '8869101234', city: 'Delhi', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'premium', policyId: 'GS-FD-DEL-002',
        policyStatus: 'active', weeklyPremium: 149, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 5600, riskScore: 88,
    },
    {
        id: 'fd-011', name: 'Sanjay Gupta', phone: '8760112345', city: 'Delhi', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'basic', policyId: 'GS-FD-DEL-003',
        policyStatus: 'active', weeklyPremium: 49, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 750, riskScore: 42,
    },
    {
        id: 'fd-012', name: 'Pradeep Tiwari', phone: '8651123456', city: 'Delhi', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'standard', policyId: 'GS-FD-DEL-004',
        policyStatus: 'active', weeklyPremium: 89, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 1340, riskScore: 59,
    },
    {
        id: 'fd-013', name: 'Naveen Gowda', phone: '8542134567', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'standard', policyId: 'GS-FD-BLR-005',
        policyStatus: 'active', weeklyPremium: 89, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 980, riskScore: 50,
    },
    {
        id: 'fd-014', name: 'Ganesh Murthy', phone: '8433145678', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'basic', policyId: 'GS-FD-BLR-006',
        policyStatus: 'active', weeklyPremium: 49, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 0, riskScore: 22,
    },
    {
        id: 'fd-015', name: 'Santosh Kumar', phone: '8324156789', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'premium', policyId: 'GS-FD-MUM-005',
        policyStatus: 'active', weeklyPremium: 149, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 2980, riskScore: 74,
    },
    {
        id: 'fd-016', name: 'Harish Verma', phone: '8215167890', city: 'Delhi', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'standard', policyId: 'GS-FD-DEL-005',
        policyStatus: 'active', weeklyPremium: 89, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 1560, riskScore: 65,
    },
    {
        id: 'fd-017', name: 'Sunil Pandey', phone: '8106178901', city: 'Delhi', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'basic', policyId: 'GS-FD-DEL-006',
        policyStatus: 'inactive', weeklyPremium: 49, nextPaymentDate: '2025-07-21',
        totalPayoutsReceived: 250, riskScore: 35,
    },
    {
        id: 'fd-018', name: 'Arun Pillai', phone: '7997189012', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'food_delivery', coverageTier: 'premium', policyId: 'GS-FD-BLR-007',
        policyStatus: 'active', weeklyPremium: 149, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 4100, riskScore: 80,
    },
]

// ── Quick Commerce riders (17 riders) ─────────────────────────────────────────
const quickCommerceRiders: Rider[] = [
    {
        id: 'qc-001', name: 'Priya Menon', phone: '9845201001', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'standard', policyId: 'GS-QC-BLR-001',
        policyStatus: 'active', weeklyPremium: 99, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 1980, riskScore: 66,
    },
    {
        id: 'qc-002', name: 'Ananya Krishnan', phone: '9736212002', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'premium', policyId: 'GS-QC-BLR-002',
        policyStatus: 'active', weeklyPremium: 169, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 5400, riskScore: 85,
    },
    {
        id: 'qc-003', name: 'Divya Rao', phone: '9627223003', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'basic', policyId: 'GS-QC-BLR-003',
        policyStatus: 'active', weeklyPremium: 59, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 590, riskScore: 40,
    },
    {
        id: 'qc-004', name: 'Sneha Iyer', phone: '9518234004', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'standard', policyId: 'GS-QC-BLR-004',
        policyStatus: 'active', weeklyPremium: 99, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 1485, riskScore: 57,
    },
    {
        id: 'qc-005', name: 'Kavitha Nair', phone: '9409245005', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'premium', policyId: 'GS-QC-BLR-005',
        policyStatus: 'active', weeklyPremium: 169, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 6750, riskScore: 90,
    },
    {
        id: 'qc-006', name: 'Pooja Shah', phone: '9300256006', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'standard', policyId: 'GS-QC-MUM-001',
        policyStatus: 'active', weeklyPremium: 99, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 2376, riskScore: 72,
    },
    {
        id: 'qc-007', name: 'Neha Kulkarni', phone: '9191267007', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'basic', policyId: 'GS-QC-MUM-002',
        policyStatus: 'active', weeklyPremium: 59, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 0, riskScore: 28,
    },
    {
        id: 'qc-008', name: 'Ritu Mehta', phone: '9082278008', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'premium', policyId: 'GS-QC-MUM-003',
        policyStatus: 'active', weeklyPremium: 169, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 7200, riskScore: 92,
    },
    {
        id: 'qc-009', name: 'Sunita Jain', phone: '8973289009', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'standard', policyId: 'GS-QC-MUM-004',
        policyStatus: 'inactive', weeklyPremium: 99, nextPaymentDate: '2025-07-28',
        totalPayoutsReceived: 990, riskScore: 33,
    },
    {
        id: 'qc-010', name: 'Meena Agarwal', phone: '8864290010', city: 'Delhi', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'standard', policyId: 'GS-QC-DEL-001',
        policyStatus: 'active', weeklyPremium: 99, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 2970, riskScore: 76,
    },
    {
        id: 'qc-011', name: 'Rekha Sharma', phone: '8755201011', city: 'Delhi', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'premium', policyId: 'GS-QC-DEL-002',
        policyStatus: 'active', weeklyPremium: 169, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 8450, riskScore: 95,
    },
    {
        id: 'qc-012', name: 'Geeta Mishra', phone: '8646212012', city: 'Delhi', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'basic', policyId: 'GS-QC-DEL-003',
        policyStatus: 'active', weeklyPremium: 59, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 1180, riskScore: 48,
    },
    {
        id: 'qc-013', name: 'Shweta Dubey', phone: '8537223013', city: 'Delhi', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'standard', policyId: 'GS-QC-DEL-004',
        policyStatus: 'active', weeklyPremium: 99, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 1980, riskScore: 63,
    },
    {
        id: 'qc-014', name: 'Lakshmi Pillai', phone: '8428234014', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'basic', policyId: 'GS-QC-BLR-006',
        policyStatus: 'active', weeklyPremium: 59, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 295, riskScore: 20,
    },
    {
        id: 'qc-015', name: 'Usha Venkat', phone: '8319245015', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'premium', policyId: 'GS-QC-BLR-007',
        policyStatus: 'active', weeklyPremium: 169, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 3380, riskScore: 79,
    },
    {
        id: 'qc-016', name: 'Pallavi Shetty', phone: '8210256016', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'standard', policyId: 'GS-QC-MUM-005',
        policyStatus: 'active', weeklyPremium: 99, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 1485, riskScore: 55,
    },
    {
        id: 'qc-017', name: 'Madhuri Tiwari', phone: '8101267017', city: 'Delhi', partnerId: 'wiggy',
        persona: 'quick_commerce', coverageTier: 'basic', policyId: 'GS-QC-DEL-005',
        policyStatus: 'active', weeklyPremium: 59, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 590, riskScore: 44,
    },
]

// ── E-Commerce Last-Mile riders (17 riders) ───────────────────────────────────
const ecommerceRiders: Rider[] = [
    {
        id: 'ec-001', name: 'Rajesh Patel', phone: '9845301001', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'standard', policyId: 'GS-EC-BLR-001',
        policyStatus: 'active', weeklyPremium: 79, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 1580, riskScore: 58,
    },
    {
        id: 'ec-002', name: 'Dinesh Hegde', phone: '9736312002', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'basic', policyId: 'GS-EC-BLR-002',
        policyStatus: 'active', weeklyPremium: 45, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 450, riskScore: 32,
    },
    {
        id: 'ec-003', name: 'Suresh Naik', phone: '9627323003', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'premium', policyId: 'GS-EC-BLR-003',
        policyStatus: 'active', weeklyPremium: 129, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 3870, riskScore: 77,
    },
    {
        id: 'ec-004', name: 'Mohan Das', phone: '9518334004', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'standard', policyId: 'GS-EC-BLR-004',
        policyStatus: 'active', weeklyPremium: 79, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 790, riskScore: 46,
    },
    {
        id: 'ec-005', name: 'Venkat Raman', phone: '9409345005', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'basic', policyId: 'GS-EC-BLR-005',
        policyStatus: 'active', weeklyPremium: 45, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 0, riskScore: 18,
    },
    {
        id: 'ec-006', name: 'Prakash Sawant', phone: '9300356006', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'standard', policyId: 'GS-EC-MUM-001',
        policyStatus: 'active', weeklyPremium: 79, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 2370, riskScore: 69,
    },
    {
        id: 'ec-007', name: 'Nilesh Pawar', phone: '9191367007', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'premium', policyId: 'GS-EC-MUM-002',
        policyStatus: 'active', weeklyPremium: 129, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 5160, riskScore: 82,
    },
    {
        id: 'ec-008', name: 'Sachin More', phone: '9082378008', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'basic', policyId: 'GS-EC-MUM-003',
        policyStatus: 'active', weeklyPremium: 45, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 225, riskScore: 25,
    },
    {
        id: 'ec-009', name: 'Ajay Bhosale', phone: '8973389009', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'standard', policyId: 'GS-EC-MUM-004',
        policyStatus: 'inactive', weeklyPremium: 79, nextPaymentDate: '2025-07-28',
        totalPayoutsReceived: 790, riskScore: 36,
    },
    {
        id: 'ec-010', name: 'Ramesh Chauhan', phone: '8864390010', city: 'Delhi', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'standard', policyId: 'GS-EC-DEL-001',
        policyStatus: 'active', weeklyPremium: 79, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 1580, riskScore: 61,
    },
    {
        id: 'ec-011', name: 'Mukesh Rawat', phone: '8755301011', city: 'Delhi', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'premium', policyId: 'GS-EC-DEL-002',
        policyStatus: 'active', weeklyPremium: 129, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 6450, riskScore: 87,
    },
    {
        id: 'ec-012', name: 'Ashok Saxena', phone: '8646312012', city: 'Delhi', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'basic', policyId: 'GS-EC-DEL-003',
        policyStatus: 'active', weeklyPremium: 45, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 900, riskScore: 52,
    },
    {
        id: 'ec-013', name: 'Pankaj Srivastava', phone: '8537323013', city: 'Delhi', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'standard', policyId: 'GS-EC-DEL-004',
        policyStatus: 'active', weeklyPremium: 79, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 1185, riskScore: 56,
    },
    {
        id: 'ec-014', name: 'Vinod Tripathi', phone: '8428334014', city: 'Delhi', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'premium', policyId: 'GS-EC-DEL-005',
        policyStatus: 'active', weeklyPremium: 129, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 3870, riskScore: 73,
    },
    {
        id: 'ec-015', name: 'Hemant Misra', phone: '8319345015', city: 'Delhi', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'basic', policyId: 'GS-EC-DEL-006',
        policyStatus: 'active', weeklyPremium: 45, nextPaymentDate: '2025-08-11',
        totalPayoutsReceived: 450, riskScore: 41,
    },
    {
        id: 'ec-016', name: 'Girish Kamath', phone: '8210356016', city: 'Bengaluru', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'standard', policyId: 'GS-EC-BLR-006',
        policyStatus: 'active', weeklyPremium: 79, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 1185, riskScore: 53,
    },
    {
        id: 'ec-017', name: 'Shiva Prasad', phone: '8101367017', city: 'Mumbai', partnerId: 'wiggy',
        persona: 'ecommerce_lastmile', coverageTier: 'premium', policyId: 'GS-EC-MUM-005',
        policyStatus: 'active', weeklyPremium: 129, nextPaymentDate: '2025-08-04',
        totalPayoutsReceived: 2580, riskScore: 67,
    },
]

// ── Combined export ────────────────────────────────────────────────────────────
export const mockRiders: Rider[] = [
    ...foodDeliveryRiders,
    ...quickCommerceRiders,
    ...ecommerceRiders,
]

// ── Demo profiles (one per persona) for PersonaSwitcher ───────────────────────
export const demoProfiles: Record<PersonaType, Rider> = {
    food_delivery: foodDeliveryRiders[0],   // Ravi Kumar
    quick_commerce: quickCommerceRiders[0],  // Priya Menon
    ecommerce_lastmile: ecommerceRiders[0],      // Rajesh Patel
}

export const getRidersByPersona = (persona: PersonaType): Rider[] =>
    mockRiders.filter(r => r.persona === persona)

export const getRiderById = (id: string): Rider | undefined =>
    mockRiders.find(r => r.id === id)
