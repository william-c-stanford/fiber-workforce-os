import type { DeployabilityStatus } from '@/lib/types'

const configs: Record<DeployabilityStatus, { label: string; classes: string; dot: string }> = {
  ready_now: { label: 'Ready Now', classes: 'bg-green-900/40 text-green-400 border border-green-800', dot: 'bg-green-400' },
  missing_docs: { label: 'Missing Docs', classes: 'bg-red-900/40 text-red-400 border border-red-800', dot: 'bg-red-400' },
  missing_cert: { label: 'Missing Cert', classes: 'bg-red-900/40 text-red-400 border border-red-800', dot: 'bg-red-400' },
  in_training: { label: 'In Training', classes: 'bg-gray-800 text-gray-400 border border-gray-700', dot: 'bg-gray-400' },
  currently_assigned: { label: 'Assigned', classes: 'bg-blue-900/40 text-blue-400 border border-blue-800', dot: 'bg-blue-400' },
  rolling_off_soon: { label: 'Rolling Off Soon', classes: 'bg-amber-900/40 text-amber-400 border border-amber-800', dot: 'bg-amber-400' },
  inactive: { label: 'Inactive', classes: 'bg-gray-800 text-gray-500 border border-gray-700', dot: 'bg-gray-500' },
}

export function DeployabilityPill({ status }: { status: DeployabilityStatus }) {
  const { label, classes, dot } = configs[status]
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${classes}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  )
}
