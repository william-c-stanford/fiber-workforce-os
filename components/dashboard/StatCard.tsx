import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: number | string
  subtext?: string
  accent?: 'green' | 'amber' | 'blue' | 'red' | 'default'
  icon?: ReactNode
}

const accentMap = {
  green: 'text-green-400',
  amber: 'text-amber-400',
  blue: 'text-blue-400',
  red: 'text-red-400',
  default: 'text-white',
}

export function StatCard({ label, value, subtext, accent = 'default', icon }: StatCardProps) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</p>
        {icon && <span className="text-gray-600">{icon}</span>}
      </div>
      <p className={`text-3xl font-bold mt-1 ${accentMap[accent]}`}>{value}</p>
      {subtext && <p className="text-xs text-gray-500 mt-0.5">{subtext}</p>}
    </div>
  )
}
