import { Outlet } from 'react-router-dom'
import BottomNav from '@/components/rider/BottomNav'

export default function RiderLayout() {
  return (
    <div className="max-w-sm mx-auto min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-grow">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  )
}
