# Requirements Document

## Introduction

GigShield is an AI-enabled parametric income insurance platform for India's gig delivery workers. This document covers the Phase 1 hackathon prototype — a frontend-only UI built with React + Vite + TailwindCSS. The prototype uses mock/static data to demonstrate the full product concept across two interfaces: a mobile-first Rider PWA and an Admin/Insurer Dashboard. No real backend or live API integration is required for Phase 1.

The prototype must demonstrate three delivery worker personas (Food Delivery, Quick Commerce, E-Commerce Last-Mile), a weekly premium model, parametric trigger visualization, and the end-to-end rider journey from onboarding through claims.

---

## Glossary

- **GigShield**: The parametric income insurance platform for gig delivery workers
- **Rider**: A gig delivery worker who is the primary end-user of the Rider PWA
- **Rider_PWA**: The mobile-first Progressive Web App interface used by Riders
- **Admin_Dashboard**: The web interface used by insurers and platform administrators
- **Persona**: One of three delivery worker archetypes — Food Delivery, Quick Commerce, or E-Commerce Last-Mile
- **Parametric_Trigger**: A predefined environmental or platform condition (e.g., rain, surge, app downtime) that automatically activates a payout
- **Disruption_Monitor**: The UI component that displays real-time risk scores and active parametric triggers
- **Policy**: A weekly income protection plan purchased by a Rider
- **Premium**: The weekly cost of a Policy, calculated based on Persona and coverage tier
- **Claims_View**: The UI screen showing a Rider's payout history and claim statuses
- **Fraud_Queue**: The Admin_Dashboard section listing flagged claims for manual review
- **Risk_Score**: A mock numeric value (0–100) representing current disruption risk for a Rider's area
- **Coverage_Tier**: One of three coverage levels (Basic, Standard, Premium) available to Riders

---

## Requirements

### Requirement 1: Landing Page

**User Story:** As a visitor, I want to understand what GigShield offers, so that I can decide whether to sign up as a Rider.

#### Acceptance Criteria

1. THE Rider_PWA SHALL display a landing page with a headline, value proposition, and a call-to-action button to begin onboarding.
2. THE Rider_PWA SHALL display the three Persona types (Food Delivery, Quick Commerce, E-Commerce Last-Mile) with icons and brief descriptions.
3. THE Rider_PWA SHALL display a section explaining how parametric insurance works using simple visual steps.
4. THE Rider_PWA SHALL display sample weekly premium ranges for each Coverage_Tier.
5. WHEN a visitor taps the call-to-action button, THE Rider_PWA SHALL navigate to the onboarding flow.

---

### Requirement 2: Rider Onboarding Flow

**User Story:** As a Rider, I want to register and select my delivery Persona, so that I can get a Policy tailored to my work type.

#### Acceptance Criteria

1. THE Rider_PWA SHALL present a multi-step onboarding form collecting: name, phone number, city, and Persona selection.
2. WHEN a Rider selects a Persona, THE Rider_PWA SHALL display a summary card showing typical earnings, common disruption risks, and suggested Coverage_Tier for that Persona.
3. THE Rider_PWA SHALL display a Coverage_Tier selection step with side-by-side comparison of Basic, Standard, and Premium tiers including weekly Premium amounts and covered triggers.
4. WHEN a Rider selects a Coverage_Tier, THE Rider_PWA SHALL display a Premium preview showing the weekly cost and estimated monthly cost.
5. THE Rider_PWA SHALL display a confirmation step summarizing the Rider's selected Persona, Coverage_Tier, and weekly Premium before final submission.
6. WHEN a Rider submits the onboarding form, THE Rider_PWA SHALL display a success screen with a mock Policy ID and navigate to the Policy Dashboard.
7. IF a Rider attempts to proceed without completing a required field, THEN THE Rider_PWA SHALL display an inline validation message identifying the missing field.

---

### Requirement 3: Policy Dashboard

**User Story:** As a Rider, I want to view my active Policy details and current coverage status, so that I know what protection I have.

#### Acceptance Criteria

1. THE Rider_PWA SHALL display the Policy Dashboard as the primary screen after onboarding, showing Policy ID, Persona, Coverage_Tier, and Policy status (Active/Inactive).
2. THE Rider_PWA SHALL display the current week's Premium amount and the next payment due date.
3. THE Rider_PWA SHALL display a coverage status indicator showing whether the Rider is currently covered or in a disruption payout window.
4. THE Rider_PWA SHALL display a summary of the Rider's total payouts received to date using mock data.
5. WHEN a Rider taps the coverage status indicator, THE Rider_PWA SHALL navigate to the Disruption_Monitor screen.

---

### Requirement 4: Disruption Monitor

**User Story:** As a Rider, I want to see active disruption triggers and my current risk score, so that I understand when a payout may be triggered.

#### Acceptance Criteria

1. THE Rider_PWA SHALL display the Disruption_Monitor screen with a mock Risk_Score (0–100) rendered as a visual gauge or progress indicator.
2. THE Rider_PWA SHALL display a list of currently active Parametric_Triggers using mock data, each showing trigger type, severity, and estimated payout amount.
3. THE Rider_PWA SHALL display a color-coded risk level (Green = Low, Yellow = Medium, Red = High) corresponding to the current Risk_Score.
4. THE Rider_PWA SHALL display a historical log of past Parametric_Trigger events for the Rider's city using mock data.
5. WHEN the Risk_Score mock value is above 70, THE Rider_PWA SHALL display a prominent alert banner indicating high disruption risk.

---

### Requirement 5: Claims History and Status View

**User Story:** As a Rider, I want to view my past claims and their payout statuses, so that I can track my income protection history.

#### Acceptance Criteria

1. THE Rider_PWA SHALL display a Claims_View screen listing all mock claims with: date, trigger type, payout amount, and status (Approved / Pending / Rejected).
2. THE Rider_PWA SHALL display a total lifetime payout amount aggregated from mock claims data.
3. WHEN a Rider taps a claim entry, THE Rider_PWA SHALL display a detail view showing the Parametric_Trigger conditions that activated the claim.
4. THE Rider_PWA SHALL display an empty state message WHEN no claims exist in the mock data.
5. THE Rider_PWA SHALL display claims grouped by month with monthly subtotals.

---

### Requirement 6: Admin Dashboard — Aggregate Metrics

**User Story:** As an insurer admin, I want to see platform-wide metrics, so that I can monitor the health of the GigShield portfolio.

#### Acceptance Criteria

1. THE Admin_Dashboard SHALL display a metrics overview panel showing: total active Riders, total Policies issued, total Premiums collected, and total payouts disbursed — all using mock data.
2. THE Admin_Dashboard SHALL display a chart visualizing weekly Premium collection trends over a mock 12-week period.
3. THE Admin_Dashboard SHALL display a breakdown of active Policies by Persona type using a chart or visual summary.
4. THE Admin_Dashboard SHALL display a geographic distribution panel showing mock Rider counts by city.
5. THE Admin_Dashboard SHALL display a loss ratio indicator (total payouts / total premiums) using mock data.

---

### Requirement 7: Admin Dashboard — Fraud Queue

**User Story:** As an insurer admin, I want to review flagged claims, so that I can approve or reject suspicious payout requests.

#### Acceptance Criteria

1. THE Admin_Dashboard SHALL display a Fraud_Queue panel listing mock flagged claims with: Rider ID, claim date, payout amount, and a mock fraud confidence score.
2. WHEN an admin clicks a flagged claim, THE Admin_Dashboard SHALL display a detail panel showing the claim's Parametric_Trigger data and the reason for flagging.
3. THE Admin_Dashboard SHALL display Approve and Reject action buttons on each flagged claim detail view.
4. WHEN an admin clicks Approve or Reject, THE Admin_Dashboard SHALL update the claim's status in the UI using local state (no backend call required).
5. THE Admin_Dashboard SHALL display a count badge on the Fraud_Queue navigation item showing the number of pending flagged claims.

---

### Requirement 8: Admin Dashboard — Risk Forecast Display

**User Story:** As an insurer admin, I want to see a risk forecast for upcoming periods, so that I can anticipate payout exposure.

#### Acceptance Criteria

1. THE Admin_Dashboard SHALL display a risk forecast panel showing mock predicted Risk_Score values for the next 7 days per city.
2. THE Admin_Dashboard SHALL display a projected payout exposure amount for the forecast period using mock data.
3. THE Admin_Dashboard SHALL display a list of upcoming high-probability Parametric_Triggers with mock likelihood percentages.
4. WHEN a city is selected from a dropdown, THE Admin_Dashboard SHALL update the forecast panel to show mock data for that city.

---

### Requirement 9: Navigation and Layout

**User Story:** As a Rider or admin, I want consistent navigation, so that I can move between screens without confusion.

#### Acceptance Criteria

1. THE Rider_PWA SHALL display a bottom navigation bar with links to: Policy Dashboard, Disruption Monitor, and Claims_View.
2. THE Admin_Dashboard SHALL display a sidebar navigation with links to: Metrics Overview, Fraud_Queue, and Risk Forecast.
3. THE Rider_PWA SHALL be optimized for mobile viewports with a minimum supported width of 375px.
4. THE Admin_Dashboard SHALL be optimized for desktop viewports with a minimum supported width of 1024px.
5. WHEN a Rider navigates between screens, THE Rider_PWA SHALL preserve the active mock session state within the same browser session.

---

### Requirement 10: Mock Data and Prototype Fidelity

**User Story:** As a hackathon evaluator, I want the prototype to feel realistic, so that I can assess the product concept without needing a live backend.

#### Acceptance Criteria

1. THE Rider_PWA SHALL populate all screens with realistic mock data representing each of the three Persona types.
2. THE Admin_Dashboard SHALL populate all panels with mock data reflecting a portfolio of at least 50 mock Riders across 3 cities.
3. THE Rider_PWA SHALL support switching between the three Persona mock profiles to demonstrate persona-based scenarios during a demo.
4. THE Admin_Dashboard SHALL support switching between mock cities to demonstrate geographic variation in risk data.
5. WHERE English-only mode is active, THE Rider_PWA SHALL display all UI text in English with placeholder hooks for Kannada and Hindi strings.
