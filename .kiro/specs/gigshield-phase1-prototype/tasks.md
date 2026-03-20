# Implementation Plan: GigShield Phase 1 Prototype

## Overview

React + Vite + TailwindCSS + React Router v6 + Zustand + Recharts frontend prototype.
Two interfaces: mobile-first Rider PWA and desktop-first Admin Dashboard. All data is static/mock.

## Tasks

- [x] 1. Project scaffolding and configuration
  - Scaffold Vite + React 18 + TypeScript project
  - Install and configure TailwindCSS
  - Install React Router v6, Zustand, Recharts, fast-check, Vitest, React Testing Library
  - Set up `tsconfig.json` with path aliases (`@/` → `src/`)
  - Create `src/` directory structure matching the design architecture
  - _Requirements: 9.3, 9.4_


- [x] 2. TypeScript types and mock data files
  - [x] 2.1 Define all TypeScript interfaces and types
    - Create `src/types/index.ts` with `Rider`, `Claim`, `ParametricTrigger`, `AdminMetrics`, `FraudFlag`, `CityForecast`, and all enum types
    - _Requirements: 10.1, 10.2_
  - [x] 2.2 Create mock riders data
    - Create `src/data/mockRiders.ts` with 50+ riders across Bengaluru, Mumbai, Delhi (≥17 per persona type)
    - _Requirements: 10.1, 10.2_
  - [ ]* 2.3 Write property test for mock data portfolio size
    - **Property 19: Mock data portfolio size**
    - **Validates: Requirements 10.2**
  - [x] 2.4 Create mock claims, triggers, metrics, and forecast data
    - `src/data/mockClaims.ts` — 10–15 claims per persona profile
    - `src/data/mockTriggers.ts` — 5–8 active/historical triggers per city
    - `src/data/mockMetrics.ts` — 12-week premium trend, policy breakdown, riders by city
    - `src/data/mockForecast.ts` — 7-day forecast per city with projected exposure and upcoming triggers
    - _Requirements: 10.1, 10.2, 10.4_
  - [ ]* 2.5 Write property test for all personas having mock data
    - **Property 1: All personas have mock data**
    - **Validates: Requirements 1.2, 10.1, 10.3**


- [x] 3. Zustand stores
  - [x] 3.1 Implement `riderStore`
    - Create `src/store/riderStore.ts` with `activeRider`, `onboardingData`, `setOnboardingField`, `completeOnboarding` (generates mock policy ID), `setActivePersona`
    - _Requirements: 2.6, 9.5, 10.3_
  - [x] 3.2 Implement `adminStore`
    - Create `src/store/adminStore.ts` with `selectedCity`, `fraudFlags` (seeded from mock data), `setCity`, `updateFraudStatus`, derived `pendingFraudCount`
    - _Requirements: 7.4, 7.5, 10.4_
  - [ ]* 3.3 Write property test for navigation preserving session state
    - **Property 18: Navigation preserves session state**
    - **Validates: Requirements 9.5**


- [x] 4. Layouts and routing
  - [x] 4.1 Implement `RiderLayout`
    - Create `src/layouts/RiderLayout.tsx` — mobile shell (max-w-sm, centered), renders `<Outlet>` above `BottomNav`
    - _Requirements: 9.1, 9.3_
  - [x] 4.2 Implement `AdminLayout`
    - Create `src/layouts/AdminLayout.tsx` — desktop shell with `Sidebar` on left, `<Outlet>` on right
    - _Requirements: 9.2, 9.4_
  - [x] 4.3 Wire up all routes in `App.tsx`
    - Define all routes per design spec: `/`, `/onboarding`, `/dashboard`, `/disruption`, `/claims`, `/admin` redirect, `/admin/metrics`, `/admin/fraud`, `/admin/forecast`
    - Add catch-all 404 route
    - _Requirements: 9.1, 9.2_


- [x] 5. Shared Rider components
  - [x] 5.1 Implement `BottomNav`
    - Create `src/components/rider/BottomNav.tsx` — links to `/dashboard`, `/disruption`, `/claims` with active state highlighting
    - _Requirements: 9.1_
  - [x] 5.2 Implement `PersonaCard` and `PersonaSwitcher`
    - `PersonaCard.tsx` — icon, name, one-line description; selectable variant for onboarding
    - `PersonaSwitcher.tsx` — dropdown calling `setActivePersona` from riderStore
    - _Requirements: 1.2, 2.2, 10.3_
  - [x] 5.3 Implement `CoverageTierCard`
    - `CoverageTierCard.tsx` — tier name, weekly premium, covered triggers list; selectable variant
    - _Requirements: 2.3, 2.4_
  - [ ]* 5.4 Write property test for coverage tier display completeness
    - **Property 2: Coverage tier display completeness**
    - **Validates: Requirements 1.4, 2.3**
  - [x] 5.5 Implement `RiskGauge`, `TriggerBadge`, `ClaimRow`
    - `RiskGauge.tsx` — SVG arc gauge 0–100, colored by threshold (green/yellow/red)
    - `TriggerBadge.tsx` — type icon, severity chip, estimated payout
    - `ClaimRow.tsx` — date, trigger type, amount, status chip; expandable inline detail
    - _Requirements: 4.1, 4.2, 5.1_
  - [ ]* 5.6 Write property test for risk score display rules
    - **Property 7: Risk score display rules**
    - **Validates: Requirements 4.3, 4.5**


- [x] 6. Shared Admin components
  - [x] 6.1 Implement `Sidebar` and `CitySwitcher`
    - `Sidebar.tsx` — nav links to `/admin/metrics`, `/admin/fraud`, `/admin/forecast`; shows `pendingFraudCount` badge on fraud link
    - `CitySwitcher.tsx` — dropdown calling `setCity` from adminStore
    - _Requirements: 9.2, 7.5, 10.4_
  - [x] 6.2 Implement `MetricCard`, `FraudClaimRow`, `FraudDetailPanel`
    - `MetricCard.tsx` — label, value, optional color coding
    - `FraudClaimRow.tsx` — Rider ID, date, amount, fraud score with color coding
    - `FraudDetailPanel.tsx` — trigger data, flag reason, Approve/Reject buttons (disabled when not pending)
    - _Requirements: 6.1, 7.1, 7.2, 7.3_


- [ ] 7. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 8. Rider PWA — LandingPage
  - [x] 8.1 Implement `LandingPage.tsx`
    - Hero section with headline, value proposition, CTA button navigating to `/onboarding`
    - Three `PersonaCard` components (display-only)
    - "How it works" 3-step visual flow
    - Premium range table (Basic / Standard / Premium × 3 personas)
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_
  - [ ]* 8.2 Write unit tests for LandingPage
    - Test CTA button navigates to `/onboarding`
    - Test all three persona cards render
    - Test premium table shows all tiers
    - _Requirements: 1.1, 1.2, 1.4_


- [x] 9. Rider PWA — OnboardingFlow
  - [x] 9.1 Implement `OnboardingFlow.tsx` steps 1–2
    - Step 1: Personal Info form (name, phone, city) with inline validation on Next press
    - Step 2: Persona selection using `PersonaCard` components; on selection show summary card (earnings, risks, suggested tier)
    - Write to `onboardingData` in riderStore on each field change
    - _Requirements: 2.1, 2.2, 2.7_
  - [ ]* 9.2 Write property test for required field validation
    - **Property 5: Required field validation**
    - **Validates: Requirements 2.7**
  - [ ]* 9.3 Write property test for persona selection triggering summary card
    - **Property 3: Persona selection triggers summary card**
    - **Validates: Requirements 2.2**
  - [x] 9.4 Implement `OnboardingFlow.tsx` steps 3–5
    - Step 3: Coverage tier selection using `CoverageTierCard` components
    - Step 4: Premium preview (weekly + monthly cost, read-only)
    - Step 5: Confirmation summary; submit calls `completeOnboarding`, shows success screen with mock Policy ID, redirects to `/dashboard`
    - _Requirements: 2.3, 2.4, 2.5, 2.6_
  - [ ]* 9.5 Write property test for selected values propagating through onboarding
    - **Property 4: Selected values propagate through onboarding**
    - **Validates: Requirements 2.4, 2.5**
  - [ ]* 9.6 Write unit tests for OnboardingFlow
    - Test step progression and back navigation
    - Test form submission updates store and redirects
    - _Requirements: 2.1, 2.6_


- [x] 10. Rider PWA — PolicyDashboard
  - [x] 10.1 Implement `PolicyDashboard.tsx`
    - Policy card: Policy ID, Persona badge, Coverage Tier, Active/Inactive status chip
    - Premium row: current week amount + next due date
    - Coverage status indicator chip (Covered / Payout Window); tap navigates to `/disruption`
    - Total payouts received aggregated from mock claims for active rider
    - `PersonaSwitcher` component for demo mode persona swapping
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_
  - [ ]* 10.2 Write property test for payout total aggregation correctness
    - **Property 6: Payout total aggregation correctness**
    - **Validates: Requirements 3.4, 5.2**
  - [ ]* 10.3 Write unit tests for PolicyDashboard
    - Test policy card renders Policy ID and tier
    - Test coverage status chip navigates to `/disruption`
    - _Requirements: 3.1, 3.5_


- [x] 11. Rider PWA — DisruptionMonitor
  - [x] 11.1 Implement `DisruptionMonitor.tsx`
    - `RiskGauge` showing active rider's risk score
    - Color-coded risk level label (Green/Yellow/Red) per threshold rules (0–39/40–70/>70)
    - Alert banner visible only when risk score > 70
    - Active triggers list using `TriggerBadge` (type, severity, estimated payout)
    - Historical trigger log (scrollable, date + type + outcome)
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_
  - [ ]* 11.2 Write property test for active trigger row completeness
    - **Property 8: Active trigger rows contain all required fields**
    - **Validates: Requirements 4.2**
  - [ ]* 11.3 Write unit tests for DisruptionMonitor
    - Test alert banner shown/hidden at score boundaries (70, 71)
    - Test risk label color at boundary values (39, 40, 70, 71)
    - _Requirements: 4.3, 4.5_


- [x] 12. Rider PWA — ClaimsView
  - [x] 12.1 Implement `ClaimsView.tsx`
    - Total lifetime payout banner at top (sum of approved claims)
    - Claims grouped by calendar month with monthly subtotal headers
    - Each claim rendered as `ClaimRow` (date, trigger type, amount, status chip)
    - Tapping a claim expands inline detail view with trigger conditions
    - Empty state: illustration + message when no claims
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_
  - [ ]* 12.2 Write property test for claims list row completeness
    - **Property 9: Claims list row completeness**
    - **Validates: Requirements 5.1**
  - [ ]* 12.3 Write property test for claims grouped by month with correct subtotals
    - **Property 10: Claims grouped by month with correct subtotals**
    - **Validates: Requirements 5.5**
  - [ ]* 12.4 Write unit tests for ClaimsView
    - Test empty state renders when claims array is empty
    - Test monthly grouping and subtotal display
    - _Requirements: 5.4, 5.5_


- [ ] 13. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 14. Admin Dashboard — MetricsOverview
  - [x] 14.1 Implement `MetricsOverview.tsx`
    - Four `MetricCard` components: Total Riders, Policies Issued, Premiums Collected, Payouts Disbursed
    - Loss ratio indicator: `totalPayoutsDisbursed / totalPremiumsCollected` with color coding
    - Recharts `LineChart`: 12-week premium collection trend
    - Recharts `BarChart` or `PieChart`: policy breakdown by persona (all 3 must appear)
    - Geographic panel: table of rider counts by city
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_
  - [ ]* 14.2 Write property test for loss ratio computation
    - **Property 11: Loss ratio computation**
    - **Validates: Requirements 6.5**
  - [ ]* 14.3 Write property test for weekly premium trend data completeness
    - **Property 12: Weekly premium trend data completeness**
    - **Validates: Requirements 6.2**
  - [ ]* 14.4 Write property test for policy breakdown covering all personas
    - **Property 13: Policy breakdown covers all personas**
    - **Validates: Requirements 6.3**
  - [ ]* 14.5 Write unit tests for MetricsOverview
    - Test all four metric cards render with non-zero values
    - Test loss ratio displays correctly
    - _Requirements: 6.1, 6.5_


- [x] 15. Admin Dashboard — FraudQueue
  - [x] 15.1 Implement `FraudQueue.tsx`
    - Table of flagged claims using `FraudClaimRow` (Rider ID, date, amount, fraud score color-coded)
    - Clicking a row opens `FraudDetailPanel` (inline expansion or slide-in)
    - `FraudDetailPanel` shows trigger data, flag reason, Approve/Reject buttons
    - Approve/Reject calls `updateFraudStatus` in adminStore; buttons disabled for non-pending items
    - Pending count badge on sidebar nav item driven by `pendingFraudCount`
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_
  - [ ]* 15.2 Write property test for fraud queue row completeness
    - **Property 14: Fraud queue row completeness**
    - **Validates: Requirements 7.1**
  - [ ]* 15.3 Write property test for fraud queue state consistency
    - **Property 15: Fraud queue state consistency**
    - **Validates: Requirements 7.4, 7.5**
  - [ ]* 15.4 Write unit tests for FraudQueue
    - Test Approve action updates status and decrements pending badge
    - Test Reject action updates status
    - Test buttons disabled for already-actioned claims
    - _Requirements: 7.3, 7.4, 7.5_


- [x] 16. Admin Dashboard — RiskForecast
  - [x] 16.1 Implement `RiskForecast.tsx`
    - `CitySwitcher` dropdown calling `setCity`; all panels update reactively
    - Recharts `LineChart`: 7-day predicted risk scores for selected city
    - Projected payout exposure amount for the period
    - Upcoming high-probability triggers list with likelihood percentage badges
    - _Requirements: 8.1, 8.2, 8.3, 8.4_
  - [ ]* 16.2 Write property test for city forecast data completeness
    - **Property 16: City forecast data completeness**
    - **Validates: Requirements 8.1, 8.3**
  - [ ]* 16.3 Write property test for city selection updating forecast data
    - **Property 17: City selection updates forecast data**
    - **Validates: Requirements 8.4**
  - [ ]* 16.4 Write unit tests for RiskForecast
    - Test city switcher updates chart data
    - Test all 7 days appear in chart
    - _Requirements: 8.1, 8.4_


- [ ] 17. Final checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Property tests use `fast-check` with `numRuns: 100` minimum; each must include the comment tag `// Feature: gigshield-phase1-prototype, Property {N}: {property_text}`
- Unit tests use Vitest + React Testing Library
- All data is static/mock — no network calls anywhere in the codebase
- Rider routes use `RiderLayout`; Admin routes use `AdminLayout` via React Router nested routes
