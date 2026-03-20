import { useAdminStore } from '@/store/adminStore'

const CITIES = ['Bengaluru', 'Mumbai', 'Delhi']

export default function CitySwitcher() {
  const selectedCity = useAdminStore(s => s.selectedCity)
  const setCity = useAdminStore(s => s.setCity)

  return (
    <select
      value={selectedCity}
      onChange={e => setCity(e.target.value)}
      className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {CITIES.map(city => (
        <option key={city} value={city}>
          {city}
        </option>
      ))}
    </select>
  )
}
