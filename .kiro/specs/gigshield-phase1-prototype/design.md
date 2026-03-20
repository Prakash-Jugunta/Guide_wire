# Design Document: GigShield Phase 1 Prototype

## Overview

GigShield Phase 1 is a frontend-only React prototype demonstrating a parametric income insurance platform for India's gig delivery workers. The prototype has two distinct interfaces:

- **Rider PWA** — mobile-first (375px+), simulates the end-to-end rider journey from landing through claims
- **Admin Dashboard** — desktop-first (1024px+), simulates insurer operations including metrics, fraud review, and risk forecasting

All data is static/mock. No backend or API calls. State is managed in-memory via Zustand and persists within the browser session.

Tech stack: React 18 + Vite, TailwindCSS, React Router v6, Zustand, Recharts.

---

## Architecture

```
src/
├── main.tsx                  # App entry, router setup
├── App.tsx                   # Root with route definitions
├── store/
│   ├── riderStore.ts         # Rider session, persona, policy state
│   └── adminStore.ts         # Admin fraud queue, city selection state
├── data/
│   ├── mockRiders.ts         # 50+ mock rider profiles
│   ├── mockClaims.ts         # Claims per rider
│   ├── mockTriggers.ts       # Parametric trigger events
│   ├── mockMetrics.ts        # Admin aggregate metrics
│   └── mockForecast.ts       # Risk forecast per city
├── pages/
│   ├── rider/
│   │   ├── LandingPage.tsx
│   │   ├── OnboardingFlow.tsx
│   │   ├── PolicyDashboard.tsx
│   │   ├── DisruptionMonitor.tsx
│   │   └── ClaimsView.tsx
│   └── admin/
│       ├── MetricsOverview.tsx
│       ├── FraudQueue.tsx
│       └── RiskForecast.tsx
├── components/
│   ├── rider/
│   │   ├── BottomNav.tsx
│   │   ├── PersonaCard.tsx
│   │   ├── CoverageTierCard.tsx
│   │   ├── RiskGauge.tsx
│   │   ├── TriggerBadge.tsx
│   │   ├── ClaimRow.tsx
│   │   └── PersonaSwitcher.tsx
│   └── admin/
│       ├── Sidebar.tsx
│       ├── MetricCard.tsx
│       ├── FraudClaimRow.tsx
│       ├── FraudDetailPanel.tsx
│       └── CitySwitcher.tsx
└── layouts/
    ├── RiderLayout.tsx       # Mobile shell + BottomNav
    └── AdminLayout.tsx       # Desktop shell + Sidebar
```

### Routing

```
/                         → LandingPage (Rider)
/onboarding               → OnboardingFlow (Rider)
/dashboard                → PolicyDashboard (Rider)
/disruption               → DisruptionMonitor (Rider)
/claims                   → ClaimsView (Rider)
/admin                    → redirect → /admin/metrics
/admin/metrics            → MetricsOverview
/admin/fraud              → FraudQueue
/admin/forecast           → RiskForecast
```

Rider routes are wrapped in `RiderLayout`. Admin routes are wrapped in `AdminLayout`. React Router `<Outlet>` handles nested rendering.

---

## Components and Interfaces

### Rider PWA

#### LandingPage
- Hero section: headline + value proposition + CTA button
- `PersonaCard` × 3: icon, name, one-line description
- "How it works" steps: 3-step visual flow (Sign Up → Get Covered → Get Paid)
- Premium range table: Basic / Standard / Premium tiers with ₹/week ranges
- CTA navigates to `/onboarding`

#### OnboardingFlow
Multi-step wizard managed by local `step` state (1–5):
1. **Personal Info** — name, phone, city (text inputs with inline validation)
2. **Persona Selection** — 3 selectable `PersonaCard` components; selecting one shows a summary card (earnings, risks, suggested tier)
3. **Coverage Tier** — 3 `CoverageTierCard` components side-by-side; shows weekly + monthly cost
4. **Premium Preview** — read-only summary of selected tier cost
5. **Confirmation** — full summary of persona + tier + premium; submit button
- On submit: writes to `riderStore`, shows success screen with mock Policy ID, redirects to `/dashboard`
- Validation: required fields checked on "Next" press; inline error messages shown below inputs

#### PolicyDashboard
- Policy card: Policy ID, Persona badge, Coverage Tier, status chip (Active/Inactive)
- Premium row: current week amount + next due date
- Coverage status indicator: colored chip (Covered / Payout Window); tapping navigates to `/disruption`
- Total payouts received: aggregated from mock claims
- `PersonaSwitcher` component: dropdown to swap active mock persona (demo mode)

#### DisruptionMonitor
- `RiskGauge`: SVG arc gauge 0–100, colored by threshold (green/yellow/red)
- Risk level label: Green = Low (<40), Yellow = Medium (40–70), Red = High (>70)
- Alert banner: shown when risk score > 70 (red background, prominent text)
- Active triggers list: each item uses `TriggerBadge` showing type icon, severity, estimated payout
- Historical trigger log: scrollable list of past events with date, type, outcome

#### ClaimsView
- Total lifetime payout banner at top
- Claims grouped by month with monthly subtotal headers
- Each claim: `ClaimRow` with date, trigger type, amount, status chip
- Tapping a claim expands an inline detail view showing trigger conditions
- Empty state: illustration + message when no claims in mock data

### Admin Dashboard

#### MetricsOverview
- 4 `MetricCard` components: Total Riders, Policies Issued, Premiums Collected, Payouts Disbursed
- Loss ratio indicator: computed from mock totals, shown as percentage with color coding
- `LineChart` (Recharts): 12-week premium collection trend
- `PieChart` or `BarChart` (Recharts): policy breakdown by persona
- Geographic panel: table or card grid of mock rider counts by city

#### FraudQueue
- Count badge on sidebar nav item (pending claims count)
- Table of flagged claims: Rider ID, date, amount, fraud confidence score (color-coded)
- Clicking a row opens `FraudDetailPanel` (slide-in or inline expansion):
  - Trigger data, flagging reason
  - Approve / Reject buttons
  - On action: updates claim status in `adminStore` local state

#### RiskForecast
- `CitySwitcher` dropdown: selecting a city updates all panels
- 7-day forecast chart (Recharts `LineChart`): predicted risk scores per day
- Projected payout exposure: mock ₹ amount for the period
- High-probability triggers list: trigger name + likelihood percentage badge

---

## Data Models

```typescript
// Persona types
type PersonaType = 'food_delivery' | 'quick_commerce' | 'ecommerce_lastmile'
type CoverageTier = 'basic' | 'standard' | 'premium'
type ClaimStatus = 'approved' | 'pending' | 'rejected'
type RiskLevel = 'low' | 'medium' | 'high'
type TriggerType = 'rain' | 'surge' | 'app_downtime' | 'traffic' | 'festival_surge'

interface Rider {
  id: string
  name: string
  phone: string
  city: string
  persona: PersonaType
  coverageTier: CoverageTier
  policyId: string
  policyStatus: 'active' | 'inactive'
  weeklyPremium: number        // ₹
  nextPaymentDate: string      // ISO date
  totalPayoutsReceived: number // ₹
  riskScore: number            // 0–100
}

interface Claim {
  id: string
  riderId: string
  date: string                 // ISO date
  triggerType: TriggerType
  payoutAmount: number         // ₹
  status: ClaimStatus
  triggerConditions: string    // human-readable description
}

interface ParametricTrigger {
  id: string
  type: TriggerType
  severity: 'low' | 'medium' | 'high'
  city: string
  date: string
  estimatedPayout: number      // ₹
  active: boolean
  likelihood?: number          // 0–100, used in forecast
}

interface AdminMetrics {
  totalActiveRiders: number
  totalPoliciesIssued: number
  totalPremiumsCollected: number  // ₹
  totalPayoutsDisbursed: number   // ₹
  weeklyPremiumTrend: { week: string; amount: number }[]
  policyByPersona: { persona: PersonaType; count: number }[]
  ridersByCity: { city: string; count: number }[]
}

interface FraudFlag {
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

interface CityForecast {
  city: string
  days: { date: string; predictedRiskScore: number }[]
  projectedPayoutExposure: number  // ₹
  upcomingTriggers: ParametricTrigger[]
}
```

### Mock Data Scope
- 3 rider personas × ~17 riders each = ~50 riders across 3 cities (Bengaluru, Mumbai, Delhi)
- 10–15 claims per persona profile
- 5–8 active/historical triggers per city
- 12 weeks of premium trend data
- 7-day forecast per city

### Premium Pricing (mock)
| Tier     | Food Delivery | Quick Commerce | E-Commerce |
|----------|--------------|----------------|------------|
| Basic    | ₹49/wk       | ₹59/wk         | ₹45/wk     |
| Standard | ₹89/wk       | ₹99/wk         | ₹79/wk     |
| Premium  | ₹149/wk      | ₹169/wk        | ₹129/wk    |

---

## State Management

### `riderStore` (Zustand)
```typescript
interface RiderStore {
  activeRider: Rider | null
  onboardingData: Partial<Rider>   // in-progress form state
  setOnboardingField: (field, value) => void
  completeOnboarding: () => void   // finalizes rider, generates policyId
  setActivePersona: (persona: PersonaType) => void  // demo switcher
}
```

### `adminStore` (Zustand)
```typescript
interface AdminStore {
  selectedCity: string
  fraudFlags: FraudFlag[]
  setCity: (city: string) => void
  updateFraudStatus: (id: string, status: 'approved' | 'rejected') => void
  pendingFraudCount: number        // derived
}
```

State persists for the browser session only (no localStorage). The `PersonaSwitcher` on the Rider PWA calls `setActivePersona` which swaps the active mock rider profile, updating all downstream screens reactively.

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: All personas have mock data

*For any* persona type (food_delivery, quick_commerce, ecommerce_lastmile), the mock data set must contain at least one rider with that persona, and all screens that display persona-specific data must render non-empty content.

**Validates: Requirements 1.2, 10.1, 10.3**

---

### Property 2: Coverage tier display completeness

*For any* coverage tier (basic, standard, premium), the landing page premium table and the onboarding tier selection step must both display that tier with a weekly premium amount greater than zero.

**Validates: Requirements 1.4, 2.3**

---

### Property 3: Persona selection triggers summary card

*For any* persona selected during onboarding, the UI must render a summary card containing: typical earnings, at least one common disruption risk, and a suggested coverage tier.

**Validates: Requirements 2.2**

---

### Property 4: Selected values propagate through onboarding

*For any* combination of persona and coverage tier selected during onboarding, the confirmation step must display exactly those selected values, and the premium preview must show the correct weekly amount for that persona/tier combination.

**Validates: Requirements 2.4, 2.5**

---

### Property 5: Required field validation

*For any* required onboarding field (name, phone, city, persona) left empty, attempting to advance to the next step must display an inline validation error for that field and must not advance the step counter.

**Validates: Requirements 2.7**

---

### Property 6: Payout total aggregation correctness

*For any* rider, the total payouts displayed on both the Policy Dashboard and the Claims View must equal the sum of all approved claim amounts for that rider in the mock data.

**Validates: Requirements 3.4, 5.2**

---

### Property 7: Risk score display rules

*For any* risk score value, the Disruption Monitor must display: green/Low for scores 0–39, yellow/Medium for scores 40–70, and red/High for scores above 70. Additionally, the alert banner must be visible if and only if the score is above 70.

**Validates: Requirements 4.3, 4.5**

---

### Property 8: Active trigger rows contain all required fields

*For any* active parametric trigger in the mock data, the Disruption Monitor trigger list must render a row containing: trigger type, severity level, and estimated payout amount.

**Validates: Requirements 4.2**

---

### Property 9: Claims list row completeness

*For any* claim in the mock data, the Claims View must render a row containing: date, trigger type, payout amount, and status.

**Validates: Requirements 5.1**

---

### Property 10: Claims grouped by month with correct subtotals

*For any* set of claims, the Claims View must group them by calendar month, and each month's subtotal must equal the sum of payout amounts for claims in that month.

**Validates: Requirements 5.5**

---

### Property 11: Loss ratio computation

*For any* mock metrics data set, the loss ratio displayed on the Admin Dashboard must equal total payouts disbursed divided by total premiums collected (within floating-point rounding tolerance).

**Validates: Requirements 6.5**

---

### Property 12: Weekly premium trend data completeness

*For any* rendering of the Admin metrics chart, the underlying data passed to the chart component must contain exactly 12 data points.

**Validates: Requirements 6.2**

---

### Property 13: Policy breakdown covers all personas

*For any* rendering of the Admin policy breakdown chart, all three persona types must appear as distinct segments/bars with a count greater than zero.

**Validates: Requirements 6.3**

---

### Property 14: Fraud queue row completeness

*For any* fraud flag in the mock data, the Fraud Queue must render a row containing: Rider ID, claim date, payout amount, and fraud confidence score.

**Validates: Requirements 7.1**

---

### Property 15: Fraud queue state consistency

*For any* fraud flag, after an admin clicks Approve or Reject, the flag's status in the store must reflect the chosen action, and the pending fraud count badge must equal the number of flags still in pending status.

**Validates: Requirements 7.4, 7.5**

---

### Property 16: City forecast data completeness

*For any* city selected in the Admin Risk Forecast panel, the forecast data must contain exactly 7 day entries, each with a predicted risk score, and all displayed upcoming triggers must include a likelihood percentage.

**Validates: Requirements 8.1, 8.3**

---

### Property 17: City selection updates forecast data

*For any* city selected from the city switcher dropdown, all forecast panel values (7-day chart, projected exposure, upcoming triggers) must reflect mock data for that specific city and not data from a previously selected city.

**Validates: Requirements 8.4**

---

### Property 18: Navigation preserves session state

*For any* sequence of navigation events between Rider PWA screens, the Zustand rider store must retain the same active rider data (persona, policy ID, coverage tier) after navigation as it held before.

**Validates: Requirements 9.5**

---

### Property 19: Mock data portfolio size

*For any* rendering of the Admin Dashboard, the underlying mock riders array must contain at least 50 riders distributed across exactly 3 cities, with each city having at least one rider.

**Validates: Requirements 10.2**

---

## Error Handling

Since this is a frontend-only prototype with no network calls, error handling focuses on UI state edge cases:

- **Empty claims**: Claims View renders an empty state component (illustration + message) when the active rider has zero claims
- **Onboarding validation**: Each required field shows an inline error on blur or on "Next" press; the step does not advance until all fields are valid
- **Unknown routes**: A catch-all route renders a simple "Page not found" message with a link back to `/`
- **Missing mock data**: If a persona switcher selects a persona with no associated mock rider, the store falls back to the first available rider for that persona
- **Fraud action on non-pending item**: Approve/Reject buttons are disabled for claims already in approved or rejected status

---

## Testing Strategy

### Dual Testing Approach

Both unit tests and property-based tests are required. They are complementary:
- Unit tests catch concrete bugs in specific scenarios and edge cases
- Property tests verify universal correctness across all generated inputs

### Unit Tests (Vitest + React Testing Library)

Focus on:
- Specific rendering examples (landing page has CTA, dashboard shows policy ID)
- Navigation interactions (CTA click routes to /onboarding, status chip routes to /disruption)
- Edge cases: empty claims list, risk score exactly at threshold boundaries (40, 70)
- Integration: onboarding form submission updates riderStore and redirects

Avoid writing unit tests for every possible input — property tests handle that.

### Property-Based Tests (fast-check + Vitest)

Library: `fast-check` (TypeScript-native, works with Vitest)

Each property test must run a minimum of 100 iterations (`numRuns: 100`).

Each test must include a comment tag in this format:
`// Feature: gigshield-phase1-prototype, Property {N}: {property_text}`

Property test mapping:

| Property | Test Description | Arbitraries |
|----------|-----------------|-------------|
| P1 | All personas have mock data | `fc.constantFrom(...personaTypes)` |
| P2 | Coverage tier display completeness | `fc.constantFrom(...tiers)` |
| P3 | Persona selection triggers summary card | `fc.constantFrom(...personaTypes)` |
| P4 | Selected values propagate through onboarding | `fc.record({ persona, tier })` |
| P5 | Required field validation | `fc.constantFrom(...requiredFields)` |
| P6 | Payout total aggregation | `fc.array(fc.record({ status, amount }))` |
| P7 | Risk score display rules | `fc.integer({ min: 0, max: 100 })` |
| P8 | Active trigger row completeness | `fc.array(mockTriggerArbitrary)` |
| P9 | Claims list row completeness | `fc.array(mockClaimArbitrary)` |
| P10 | Claims grouped by month with subtotals | `fc.array(mockClaimArbitrary)` |
| P11 | Loss ratio computation | `fc.record({ premiums, payouts })` |
| P12 | Weekly trend data completeness | `fc.constant(mockMetrics)` |
| P13 | Policy breakdown covers all personas | `fc.constant(mockMetrics)` |
| P14 | Fraud queue row completeness | `fc.array(mockFraudFlagArbitrary)` |
| P15 | Fraud queue state consistency | `fc.constantFrom('approved', 'rejected')` |
| P16 | City forecast data completeness | `fc.constantFrom(...cities)` |
| P17 | City selection updates forecast | `fc.constantFrom(...cities)` |
| P18 | Navigation preserves session state | `fc.array(fc.constantFrom(...routes))` |
| P19 | Mock data portfolio size | `fc.constant(mockRiders)` |

### Test File Structure

```
src/
└── __tests__/
    ├── unit/
    │   ├── LandingPage.test.tsx
    │   ├── OnboardingFlow.test.tsx
    │   ├── PolicyDashboard.test.tsx
    │   ├── DisruptionMonitor.test.tsx
    │   ├── ClaimsView.test.tsx
    │   ├── MetricsOverview.test.tsx
    │   ├── FraudQueue.test.tsx
    │   └── RiskForecast.test.tsx
    └── property/
        ├── riderPwa.property.test.ts
        └── adminDashboard.property.test.ts
```
