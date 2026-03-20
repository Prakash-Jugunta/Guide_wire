import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PersonaCard from '@/components/rider/PersonaCard'
import CoverageTierCard from '@/components/rider/CoverageTierCard'
import { useRiderStore } from '@/store/riderStore'
import { PREMIUM_PRICING } from '@/data/mockRiders'
import type { PersonaType, CoverageTier } from '@/types'

// ── Persona summary data ──────────────────────────────────────────────────────
const PERSONA_SUMMARY: Record<PersonaType, { earnings: string; risks: string; suggested: string }> = {
  food_delivery: {
    earnings: 'Avg ₹720–₹1,800/day',
    risks: 'Heavy rain, traffic surge',
    suggested: 'Standard',
  },
  quick_commerce: {
    earnings: 'Avg ₹780–₹960/day',
    risks: 'Dark store closure, flooding, traffic',
    suggested: 'Premium',
  },
  ecommerce_lastmile: {
    earnings: 'Avg ₹1,000–₹1,400/day',
    risks: 'Hub inaccessibility, heat, traffic',
    suggested: 'Standard',
  },
}

const PERSONA_NAMES: Record<PersonaType, string> = {
  food_delivery: 'Food Delivery',
  quick_commerce: 'Quick Commerce',
  ecommerce_lastmile: 'E-Commerce Last-Mile',
}

const TIER_TRIGGERS: Record<CoverageTier, string[]> = {
  basic: ['🌧️ Rain', '🌡️ Heat'],
  standard: ['🌧️ Rain', '🌡️ Heat', '💨 AQI', '🚗 Traffic'],
  premium: ['🌧️ Rain', '🌡️ Heat', '💨 AQI', '🚗 Traffic', '🌊 Flood', '🏪 Hub Closure', '🚫 Curfew'],
}

const TIER_NAMES: Record<CoverageTier, string> = {
  basic: 'Basic',
  standard: 'Standard',
  premium: 'Premium',
}

// ── Form state ────────────────────────────────────────────────────────────────
interface FormData {
  name: string
  phone: string
  city: string
  partnerId: string
  persona: PersonaType | null
  coverageTier: CoverageTier | null
}

// ── Progress indicator ────────────────────────────────────────────────────────
function StepIndicator({ step }: { step: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      {[1, 2, 3, 4, 5].map(s => (
        <div
          key={s}
          className={`w-2.5 h-2.5 rounded-full transition-all ${
            s === step ? 'bg-blue-500 w-4' : s < step ? 'bg-blue-300' : 'bg-gray-200'
          }`}
        />
      ))}
      <span className="ml-2 text-xs text-gray-400">Step {step} of 5</span>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function OnboardingFlow() {
  const navigate = useNavigate()
  const { setOnboardingField, completeOnboarding } = useRiderStore()

  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    city: '',
    partnerId: '',
    persona: null,
    coverageTier: null,
  })
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  // ── Field update helper ──────────────────────────────────────────────────
  function updateField<K extends keyof FormData>(field: K, value: FormData[K]) {
    setForm(prev => ({ ...prev, [field]: value }))
    // Clear error on change
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }))
    // Sync to store for non-null primitive fields
    if (field === 'name' || field === 'phone' || field === 'city' || field === 'partnerId') {
      setOnboardingField(field as 'name' | 'phone' | 'city' | 'partnerId', value as string)
    } else if (field === 'persona' && value) {
      setOnboardingField('persona', value as PersonaType)
    } else if (field === 'coverageTier' && value) {
      setOnboardingField('coverageTier', value as CoverageTier)
    }
  }

  // ── Validation ───────────────────────────────────────────────────────────
  function validateStep1(): boolean {
    const newErrors: Partial<Record<keyof FormData, string>> = {}
    if (!form.name.trim()) newErrors.name = 'Full name is required'
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10}$/.test(form.phone.trim())) {
      newErrors.phone = 'Phone number must be exactly 10 digits'
    }
    if (!form.city) newErrors.city = 'Please select a city'
    if (!form.partnerId.trim()) newErrors.partnerId = 'Partner ID is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function validateStep2(): boolean {
    if (!form.persona) {
      setErrors({ persona: 'Please select a persona to continue' })
      return false
    }
    return true
  }

  function validateStep3(): boolean {
    if (!form.coverageTier) {
      setErrors({ coverageTier: 'Please select a coverage tier to continue' })
      return false
    }
    return true
  }

  // ── Navigation ───────────────────────────────────────────────────────────
  function handleNext() {
    setErrors({})
    if (step === 1 && !validateStep1()) return
    if (step === 2 && !validateStep2()) return
    if (step === 3 && !validateStep3()) return
    setStep(s => s + 1)
  }

  function handleBack() {
    setErrors({})
    setStep(s => s - 1)
  }

  function handleSubmit() {
    completeOnboarding()
    setSubmitted(true)
    setTimeout(() => navigate('/dashboard'), 2000)
  }

  // ── Success screen ───────────────────────────────────────────────────────
  if (submitted) {
    const policyId = useRiderStore.getState().activeRider?.policyId ?? '—'
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center px-4 text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Policy Activated!</h2>
        <p className="text-gray-500 mb-4">Your GigShield policy is now active.</p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-6 py-4 mb-6">
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Policy ID</p>
          <p className="text-xl font-mono font-bold text-blue-600">{policyId}</p>
        </div>
        <p className="text-sm text-gray-400">Redirecting to dashboard…</p>
      </div>
    )
  }

  // ── Derived values ───────────────────────────────────────────────────────
  const weekly =
    form.persona && form.coverageTier
      ? PREMIUM_PRICING[form.persona][form.coverageTier]
      : 0
  const monthly = Math.round(weekly * 4.3)

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 pt-6 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">🛡️</span>
          <span className="font-bold text-gray-800 text-lg">GigShield</span>
        </div>
        <p className="text-xs text-gray-400">Set up your income protection</p>
        <StepIndicator step={step} />
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-6 max-w-lg mx-auto w-full">

        {/* ── STEP 1: Personal Info ── */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">Personal Info</h2>
            <p className="text-sm text-gray-400 mb-6">Tell us a bit about yourself</p>

            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => updateField('name', e.target.value)}
                  placeholder="e.g. Ravi Kumar"
                  className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-300 transition ${
                    errors.name ? 'border-red-400' : 'border-gray-200'
                  }`}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => updateField('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="10-digit mobile number"
                  className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-300 transition ${
                    errors.phone ? 'border-red-400' : 'border-gray-200'
                  }`}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>

              {/* City */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <select
                  value={form.city}
                  onChange={e => updateField('city', e.target.value)}
                  className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-300 transition bg-white ${
                    errors.city ? 'border-red-400' : 'border-gray-200'
                  }`}
                >
                  <option value="">Select your city</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                </select>
                {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
              </div>

              {/* Partner ID */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Partner ID</label>
                <input
                  type="text"
                  value={form.partnerId}
                  onChange={e => updateField('partnerId', e.target.value)}
                  placeholder="e.g. wiggy, xomotat, amazon"
                  className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-300 transition ${
                    errors.partnerId ? 'border-red-400' : 'border-gray-200'
                  }`}
                />
                {errors.partnerId && <p className="text-xs text-red-500 mt-1">{errors.partnerId}</p>}
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 2: Persona Selection ── */}
        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">Your Delivery Type</h2>
            <p className="text-sm text-gray-400 mb-6">Choose the type that best matches your work</p>

            <div className="grid grid-cols-1 gap-3 mb-4">
              {(['food_delivery', 'quick_commerce', 'ecommerce_lastmile'] as PersonaType[]).map(p => (
                <PersonaCard
                  key={p}
                  persona={p}
                  variant="selectable"
                  selected={form.persona === p}
                  onClick={() => updateField('persona', p)}
                />
              ))}
            </div>

            {errors.persona && (
              <p className="text-xs text-red-500 mb-3">{errors.persona}</p>
            )}

            {/* Summary card */}
            {form.persona && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-2">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">
                  {PERSONA_NAMES[form.persona]} — Overview
                </p>
                <div className="space-y-1 text-sm text-gray-700">
                  <p>💰 {PERSONA_SUMMARY[form.persona].earnings}</p>
                  <p>⚠️ Risks: {PERSONA_SUMMARY[form.persona].risks}</p>
                  <p>✅ Suggested: <span className="font-semibold">{PERSONA_SUMMARY[form.persona].suggested}</span></p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── STEP 3: Coverage Tier ── */}
        {step === 3 && form.persona && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">Choose Coverage</h2>
            <p className="text-sm text-gray-400 mb-6">Pick the plan that fits your needs</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['basic', 'standard', 'premium'] as CoverageTier[]).map(tier => (
                <CoverageTierCard
                  key={tier}
                  tier={tier}
                  persona={form.persona!}
                  selected={form.coverageTier === tier}
                  onClick={() => updateField('coverageTier', tier)}
                />
              ))}
            </div>

            {errors.coverageTier && (
              <p className="text-xs text-red-500 mt-3">{errors.coverageTier}</p>
            )}
          </div>
        )}

        {/* ── STEP 4: Premium Preview ── */}
        {step === 4 && form.persona && form.coverageTier && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">Premium Preview</h2>
            <p className="text-sm text-gray-400 mb-6">Here's what your coverage looks like</p>

            <div className="bg-white rounded-xl border border-gray-200 p-5 mb-4">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Selected Plan</p>
              <p className="text-lg font-bold text-gray-800 mb-4">{TIER_NAMES[form.coverageTier]} Coverage</p>

              <div className="flex gap-6 mb-5">
                <div>
                  <p className="text-xs text-gray-400">Weekly Premium</p>
                  <p className="text-2xl font-bold text-blue-600">₹{weekly}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Monthly Estimate</p>
                  <p className="text-2xl font-bold text-gray-700">₹{monthly}</p>
                </div>
              </div>

              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Covered Triggers</p>
              <ul className="space-y-1">
                {TIER_TRIGGERS[form.coverageTier].map(t => (
                  <li key={t} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="text-green-500">✓</span> {t}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition"
            >
              Looks good, confirm!
            </button>
          </div>
        )}

        {/* ── STEP 5: Confirmation ── */}
        {step === 5 && form.persona && form.coverageTier && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">Confirm & Activate</h2>
            <p className="text-sm text-gray-400 mb-6">Review your details before activating</p>

            <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 mb-6">
              {[
                { label: 'Name', value: form.name },
                { label: 'Phone', value: form.phone },
                { label: 'City', value: form.city },
                { label: 'Partner ID', value: form.partnerId },
                { label: 'Persona', value: PERSONA_NAMES[form.persona] },
                { label: 'Coverage Tier', value: TIER_NAMES[form.coverageTier] },
                { label: 'Weekly Premium', value: `₹${weekly}` },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center px-4 py-3">
                  <span className="text-sm text-gray-400">{label}</span>
                  <span className="text-sm font-semibold text-gray-800">{value}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition"
            >
              Activate My Policy
            </button>
          </div>
        )}
      </div>

      {/* Footer nav */}
      <div className="px-4 pb-8 max-w-lg mx-auto w-full">
        {/* Step 4 has its own confirm button, skip generic Next */}
        {step !== 4 && (
          <div className="flex gap-3">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="flex-1 border border-gray-200 text-gray-600 font-semibold py-3 rounded-xl hover:bg-gray-50 transition"
              >
                ← Back
              </button>
            )}
            {step < 5 && (
              <button
                onClick={handleNext}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition"
              >
                Next →
              </button>
            )}
          </div>
        )}
        {step === 4 && step > 1 && (
          <button
            onClick={handleBack}
            className="w-full border border-gray-200 text-gray-600 font-semibold py-3 rounded-xl hover:bg-gray-50 transition mt-3"
          >
            ← Back
          </button>
        )}
      </div>
    </div>
  )
}
