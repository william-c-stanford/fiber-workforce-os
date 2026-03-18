export type SkillLevel = 'beginner' | 'intermediate' | 'advanced'

export type TrainingStage =
  | 'sourced'
  | 'screened'
  | 'in_training'
  | 'training_completed'
  | 'awaiting_assignment'
  | 'deployed'
  | 'active'
  | 'ready_for_upskilling'

export type DeployabilityStatus =
  | 'ready_now'
  | 'missing_docs'
  | 'missing_cert'
  | 'in_training'
  | 'currently_assigned'
  | 'rolling_off_soon'
  | 'inactive'

export type ProjectStatus = 'upcoming' | 'active' | 'completed'
export type AssignmentStatus = 'active' | 'rolling_off' | 'completed'
export type TechnicianRole = 'fiber_tech' | 'lead_tech' | 'trainee'

export interface Technician {
  id: string
  name: string
  email: string
  phone: string
  location: string
  travel_ready: boolean
  role: TechnicianRole
  training_stage: TrainingStage
  deployability_status: DeployabilityStatus
  pay_rate: number
  per_diem_rate: number
  hire_date: string
  avatar_initials: string
}

export interface Skill {
  id: string
  name: string
  category: string
}

export interface TechnicianSkill {
  technician_id: string
  skill_id: string
  level: SkillLevel
}

export interface Certification {
  id: string
  name: string
  issuer: string
}

export interface TechnicianCertification {
  technician_id: string
  certification_id: string
  issued_date: string
  expiry_date: string
  verified: boolean
}

export interface Badge {
  id: string
  name: string
  client: string
  site_type: string
}

export interface TechnicianBadge {
  technician_id: string
  badge_id: string
  awarded_date: string
}

export interface Project {
  id: string
  name: string
  client: string
  location: string
  start_date: string
  end_date: string
  status: ProjectStatus
  description: string
}

export interface ProjectRole {
  id: string
  project_id: string
  role_type: TechnicianRole
  count_needed: number
  count_filled: number
  required_skill_ids: string[]
}

export interface Assignment {
  id: string
  technician_id: string
  project_id: string
  role_id: string
  start_date: string
  end_date: string
  status: AssignmentStatus
}

export interface HoursSummary {
  technician_id: string
  week_start: string
  regular_hours: number
  overtime_hours: number
  per_diem_days: number
  pay_estimate: number
}

export interface Partner {
  id: string
  name: string
  contact_name: string
  contact_email: string
  project_ids: string[]
}

export interface SeedData {
  technicians: Technician[]
  skills: Skill[]
  technicianSkills: TechnicianSkill[]
  certifications: Certification[]
  technicianCertifications: TechnicianCertification[]
  badges: Badge[]
  technicianBadges: TechnicianBadge[]
  projects: Project[]
  projectRoles: ProjectRole[]
  assignments: Assignment[]
  hoursSummaries: HoursSummary[]
  partners: Partner[]
}
