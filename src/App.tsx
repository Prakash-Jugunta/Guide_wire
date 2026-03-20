import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import RiderLayout from '@/layouts/RiderLayout'
import AdminLayout from '@/layouts/AdminLayout'

const LandingPage = lazy(() => import('@/pages/rider/LandingPage'))
const OnboardingFlow = lazy(() => import('@/pages/rider/OnboardingFlow'))
const PolicyDashboard = lazy(() => import('@/pages/rider/PolicyDashboard'))
const DisruptionMonitor = lazy(() => import('@/pages/rider/DisruptionMonitor'))
const ClaimsView = lazy(() => import('@/pages/rider/ClaimsView'))
const MetricsOverview = lazy(() => import('@/pages/admin/MetricsOverview'))
const FraudQueue = lazy(() => import('@/pages/admin/FraudQueue'))
const RiskForecast = lazy(() => import('@/pages/admin/RiskForecast'))

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-gray-600">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <Link to="/" className="text-blue-600 underline">
        Go back home
      </Link>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-400">Loading…</div>}>
        <Routes>
          {/* Standalone pages (no layout) */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/onboarding" element={<OnboardingFlow />} />

          {/* Rider routes */}
          <Route element={<RiderLayout />}>
            <Route path="/dashboard" element={<PolicyDashboard />} />
            <Route path="/disruption" element={<DisruptionMonitor />} />
            <Route path="/claims" element={<ClaimsView />} />
          </Route>

          {/* Admin routes */}
          <Route path="/admin" element={<Navigate to="/admin/metrics" replace />} />
          <Route element={<AdminLayout />}>
            <Route path="/admin/metrics" element={<MetricsOverview />} />
            <Route path="/admin/fraud" element={<FraudQueue />} />
            <Route path="/admin/forecast" element={<RiskForecast />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
