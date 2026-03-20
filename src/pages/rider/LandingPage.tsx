import { useNavigate } from 'react-router-dom'
import PersonaCard from '@/components/rider/PersonaCard'
import type { PersonaType } from '@/types'

const PERSONAS: PersonaType[] = ['food_delivery', 'quick_commerce', 'ecommerce_lastmile']

const HOW_IT_WORKS = [
  {
    step: 1,
    icon: '📝',
    title: 'Sign Up',
    description: 'Choose your persona and coverage tier',
  },
  {
    step: 2,
    icon: '🛡️',
    title: 'Get Covered',
    description: 'Weekly policy activates every Monday',
  },
  {
    step: 3,
    icon: '💰',
    title: 'Get Paid',
    description: 'Automatic payout when disruption triggers',
  },
]

const PREMIUM_TABLE = [
  { tier: 'Basic', food: '₹49/wk', quick: '₹59/wk', ecom: '₹45/wk' },
  { tier: 'Standard', food: '₹89/wk', quick: '₹99/wk', ecom: '₹79/wk' },
  { tier: 'Premium', food: '₹149/wk', quick: '₹169/wk', ecom: '₹129/wk' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-600 to-blue-800 text-white px-4 pt-12 pb-16">
        <div className="max-w-lg mx-auto text-center">
          <div className="text-4xl mb-3">🛡️</div>
          <h1 className="text-3xl font-bold leading-tight mb-4">
            Protect Your Income. Every Week.
          </h1>
          <p className="text-blue-100 text-base mb-8 leading-relaxed">
            GigShield gives India's gig delivery workers automatic weekly payouts when
            weather, traffic, or platform disruptions cut into your earnings — no claims
            process needed.
          </p>
          <button
            onClick={() => navigate('/onboarding')}
            className="bg-white text-blue-700 font-bold px-8 py-3 rounded-full text-base shadow-lg hover:bg-blue-50 active:scale-95 transition-all"
          >
            Get Protected Now
          </button>
        </div>
      </section>

      {/* Personas */}
      <section className="px-4 py-10 max-w-lg mx-auto">
        <h2 className="text-xl font-bold text-gray-800 mb-2 text-center">
          Built for Every Delivery Worker
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Coverage tailored to your delivery type
        </p>
        <div className="grid grid-cols-1 gap-3">
          {PERSONAS.map((persona) => (
            <PersonaCard key={persona} persona={persona} variant="display" />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white px-4 py-10">
        <div className="max-w-lg mx-auto">
          <h2 className="text-xl font-bold text-gray-800 mb-2 text-center">
            How It Works
          </h2>
          <p className="text-sm text-gray-500 text-center mb-8">
            Three simple steps to income protection
          </p>
          <div className="flex flex-col gap-6">
            {HOW_IT_WORKS.map(({ step, icon, title, description }) => (
              <div key={step} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-2xl shadow-sm">
                  {icon}
                </div>
                <div className="pt-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 rounded-full px-2 py-0.5">
                      Step {step}
                    </span>
                    <span className="font-semibold text-gray-800">{title}</span>
                  </div>
                  <p className="text-sm text-gray-500">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium table */}
      <section className="px-4 py-10 max-w-lg mx-auto">
        <h2 className="text-xl font-bold text-gray-800 mb-2 text-center">
          Simple Weekly Pricing
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Pick the coverage that fits your earnings
        </p>
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="py-3 px-3 text-left font-semibold">Tier</th>
                <th className="py-3 px-2 text-center font-semibold">🍕 Food</th>
                <th className="py-3 px-2 text-center font-semibold">⚡ Quick</th>
                <th className="py-3 px-2 text-center font-semibold">📦 E-Com</th>
              </tr>
            </thead>
            <tbody>
              {PREMIUM_TABLE.map(({ tier, food, quick, ecom }, i) => (
                <tr
                  key={tier}
                  className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="py-3 px-3 font-semibold text-gray-700">{tier}</td>
                  <td className="py-3 px-2 text-center text-gray-600">{food}</td>
                  <td className="py-3 px-2 text-center text-gray-600">{quick}</td>
                  <td className="py-3 px-2 text-center text-gray-600">{ecom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 pb-6 max-w-lg mx-auto text-center">
        <button
          onClick={() => navigate('/onboarding')}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl text-base shadow-md hover:bg-blue-700 active:scale-95 transition-all"
        >
          Get Protected Now
        </button>
      </section>

      {/* Admin link */}
      <div className="text-center pb-8">
        <a
          href="/admin/metrics"
          className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
        >
          Insurer/Admin? →
        </a>
      </div>
    </div>
  )
}
