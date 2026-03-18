import type {
  DeployabilityStatus,
  TrainingStage,
  Technician,
  Assignment,
  TechnicianSkill,
  Project,
  ProjectRole,
} from '@/lib/types'

// --- Currency / number formatting ---

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatHourlyRate(rate: number): string {
  return `$${rate}/hr`
}

// --- Deployability config ---

interface DeployabilityConfig {
  label: string
  color: string        // Tailwind color word for bg/text classes
  bgClass: string
  textClass: string
  dotClass: string
}

export function getDeployabilityConfig(status: DeployabilityStatus): DeployabilityConfig {
  const configs: Record<DeployabilityStatus, DeployabilityConfig> = {
    ready_now: {
      label: 'Ready Now',
      color: 'green',
      bgClass: 'bg-green-900/40',
      textClass: 'text-green-400',
      dotClass: 'bg-green-400',
    },
    missing_docs: {
      label: 'Missing Docs',
      color: 'red',
      bgClass: 'bg-red-900/40',
      textClass: 'text-red-400',
      dotClass: 'bg-red-400',
    },
    missing_cert: {
      label: 'Missing Cert',
      color: 'red',
      bgClass: 'bg-red-900/40',
      textClass: 'text-red-400',
      dotClass: 'bg-red-400',
    },
    in_training: {
      label: 'In Training',
      color: 'gray',
      bgClass: 'bg-gray-800',
      textClass: 'text-gray-400',
      dotClass: 'bg-gray-400',
    },
    currently_assigned: {
      label: 'Assigned',
      color: 'blue',
      bgClass: 'bg-blue-900/40',
      textClass: 'text-blue-400',
      dotClass: 'bg-blue-400',
    },
    rolling_off_soon: {
      label: 'Rolling Off Soon',
      color: 'amber',
      bgClass: 'bg-amber-900/40',
      textClass: 'text-amber-400',
      dotClass: 'bg-amber-400',
    },
    inactive: {
      label: 'Inactive',
      color: 'gray',
      bgClass: 'bg-gray-800',
      textClass: 'text-gray-500',
      dotClass: 'bg-gray-500',
    },
  }
  return configs[status]
}

// --- Training stage ---

const TRAINING_STAGES: TrainingStage[] = [
  'sourced',
  'screened',
  'in_training',
  'training_completed',
  'awaiting_assignment',
  'deployed',
  'ready_for_upskilling',
  'active',
]

const STAGE_LABELS: Record<TrainingStage, string> = {
  sourced: 'Sourced',
  screened: 'Screened',
  in_training: 'In Training',
  training_completed: 'Training Completed',
  awaiting_assignment: 'Awaiting Assignment',
  deployed: 'Deployed',
  active: 'Active',
  ready_for_upskilling: 'Ready for Upskilling',
}

export function getTrainingStageLabel(stage: TrainingStage): string {
  return STAGE_LABELS[stage]
}

export function getTrainingStageIndex(stage: TrainingStage): number {
  return TRAINING_STAGES.indexOf(stage)
}

export function getAllTrainingStages(): TrainingStage[] {
  return TRAINING_STAGES
}

// --- Filtering ---

interface TechnicianFilter {
  deployability?: DeployabilityStatus
  location?: string
  travel_ready?: boolean
  search?: string
  training_stage?: TrainingStage
}

export function filterTechnicians(
  technicians: Technician[],
  filter: TechnicianFilter
): Technician[] {
  return technicians.filter(tech => {
    if (filter.deployability && tech.deployability_status !== filter.deployability) return false
    if (filter.location && !tech.location.toLowerCase().includes(filter.location.toLowerCase())) return false
    if (filter.travel_ready !== undefined && tech.travel_ready !== filter.travel_ready) return false
    if (filter.training_stage && tech.training_stage !== filter.training_stage) return false
    if (filter.search) {
      const q = filter.search.toLowerCase()
      if (!tech.name.toLowerCase().includes(q) && !tech.location.toLowerCase().includes(q)) return false
    }
    return true
  })
}

// --- Suggested workers ---

export function getSuggestedWorkers(
  project: Project,
  roles: ProjectRole[],
  technicians: Technician[],
  assignments: Assignment[],
  technicianSkills: TechnicianSkill[]
): Technician[] {
  const requiredSkillIds = new Set(roles.flatMap(r => r.required_skill_ids))

  // Get IDs of techs currently assigned to OTHER projects (not rolling off)
  const hardBlockedIds = new Set(
    assignments
      .filter(a => a.project_id !== project.id && a.status === 'active')
      .map(a => a.technician_id)
  )

  return technicians.filter(tech => {
    // Must not be hard-blocked (currently assigned to another project and not rolling off)
    if (hardBlockedIds.has(tech.id)) return false

    // Must be in a deployable or near-deployable state
    const isEligible = ['ready_now', 'rolling_off_soon', 'awaiting_assignment'].includes(tech.deployability_status)
    if (!isEligible) return false

    // Must have at least one required skill
    const techSkillIds = new Set(
      technicianSkills
        .filter(ts => ts.technician_id === tech.id)
        .map(ts => ts.skill_id)
    )
    const hasSkill = Array.from(requiredSkillIds).some(id => techSkillIds.has(id))
    if (!hasSkill) return false

    return true
  })
}

// --- Date helpers ---

export function getDaysUntilDate(dateStr: string): number {
  const target = new Date(dateStr)
  const now = new Date()
  const diffMs = target.getTime() - now.getTime()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

// --- Misc ---

export function getTechnicianInitials(name: string): string {
  const parts = name.split(' ')
  const first = parts[0]?.[0] ?? ''
  const last = parts[parts.length - 1]?.[0] ?? ''
  return (first + last).toUpperCase()
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ')
}
