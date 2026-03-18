import type { TrainingStage } from '@/lib/types'

const labels: Record<TrainingStage, string> = {
  sourced: 'Sourced',
  screened: 'Screened',
  in_training: 'In Training',
  training_completed: 'Training Completed',
  awaiting_assignment: 'Awaiting Assignment',
  deployed: 'Deployed',
  active: 'Active',
  ready_for_upskilling: 'Ready for Upskilling',
}

export function StagePill({ stage }: { stage: TrainingStage }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-800 text-gray-300 border border-gray-700">
      {labels[stage]}
    </span>
  )
}
