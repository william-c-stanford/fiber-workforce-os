import type {
  SeedData, Technician, Skill, TechnicianSkill, Certification,
  TechnicianCertification, Badge, TechnicianBadge, Project,
  ProjectRole, Assignment, HoursSummary, Partner
} from '@/lib/types'

const technicians: Technician[] = [
  {
    id: 'tech-marcus',
    name: 'Marcus Webb',
    email: 'marcus.webb@protech.com',
    phone: '(602) 555-0142',
    location: 'Phoenix, AZ',
    travel_ready: true,
    role: 'lead_tech',
    training_stage: 'active',
    deployability_status: 'currently_assigned',
    pay_rate: 42,
    per_diem_rate: 95,
    hire_date: '2021-03-15',
    avatar_initials: 'MW',
  },
  {
    id: 'tech-deja',
    name: 'Deja Williams',
    email: 'deja.williams@protech.com',
    phone: '(623) 555-0187',
    location: 'Tempe, AZ',
    travel_ready: true,
    role: 'fiber_tech',
    training_stage: 'training_completed',
    deployability_status: 'ready_now',
    pay_rate: 32,
    per_diem_rate: 75,
    hire_date: '2024-10-01',
    avatar_initials: 'DW',
  },
  {
    id: 'tech-rico',
    name: 'Rico Salinas',
    email: 'rico.salinas@protech.com',
    phone: '(520) 555-0234',
    location: 'Tucson, AZ',
    travel_ready: true,
    role: 'fiber_tech',
    training_stage: 'active',
    deployability_status: 'rolling_off_soon',
    pay_rate: 35,
    per_diem_rate: 75,
    hire_date: '2022-07-20',
    avatar_initials: 'RS',
  },
  {
    id: 'tech-tamara',
    name: 'Tamara Chen',
    email: 'tamara.chen@protech.com',
    phone: '(480) 555-0098',
    location: 'Scottsdale, AZ',
    travel_ready: false,
    role: 'lead_tech',
    training_stage: 'active',
    deployability_status: 'currently_assigned',
    pay_rate: 44,
    per_diem_rate: 95,
    hire_date: '2020-01-10',
    avatar_initials: 'TC',
  },
  {
    id: 'tech-jordan',
    name: 'Jordan Lee',
    email: 'jordan.lee@protech.com',
    phone: '(602) 555-0311',
    location: 'Mesa, AZ',
    travel_ready: false,
    role: 'trainee',
    training_stage: 'in_training',
    deployability_status: 'in_training',
    pay_rate: 24,
    per_diem_rate: 0,
    hire_date: '2025-01-06',
    avatar_initials: 'JL',
  },
  {
    id: 'tech-felix',
    name: 'Felix Okafor',
    email: 'felix.okafor@protech.com',
    phone: '(602) 555-0456',
    location: 'Chandler, AZ',
    travel_ready: true,
    role: 'fiber_tech',
    training_stage: 'awaiting_assignment',
    deployability_status: 'missing_cert',
    pay_rate: 33,
    per_diem_rate: 75,
    hire_date: '2023-04-12',
    avatar_initials: 'FO',
  },
  {
    id: 'tech-priya',
    name: 'Priya Nair',
    email: 'priya.nair@protech.com',
    phone: '(214) 555-0578',
    location: 'Dallas, TX',
    travel_ready: true,
    role: 'fiber_tech',
    training_stage: 'active',
    deployability_status: 'currently_assigned',
    pay_rate: 34,
    per_diem_rate: 85,
    hire_date: '2023-09-05',
    avatar_initials: 'PN',
  },
]

const skills: Skill[] = [
  { id: 'skill-pull', name: 'Pull Fiber', category: 'Fiber Installation' },
  { id: 'skill-terminate', name: 'Terminate Fiber', category: 'Fiber Installation' },
  { id: 'skill-splice', name: 'Fusion Splice', category: 'Fiber Installation' },
  { id: 'skill-test', name: 'Test & Troubleshoot', category: 'Testing' },
  { id: 'skill-rack', name: 'Rack & Stack', category: 'Data Center' },
  { id: 'skill-prints', name: 'Read Prints', category: 'Technical' },
  { id: 'skill-labeling', name: 'Labeling & Documentation', category: 'Technical' },
  { id: 'skill-lead', name: 'Lead Crew', category: 'Leadership' },
  { id: 'skill-travel', name: 'Travel Work', category: 'Availability' },
]

const technicianSkills: TechnicianSkill[] = [
  // Marcus Webb — Lead Tech
  { technician_id: 'tech-marcus', skill_id: 'skill-pull', level: 'advanced' },
  { technician_id: 'tech-marcus', skill_id: 'skill-terminate', level: 'advanced' },
  { technician_id: 'tech-marcus', skill_id: 'skill-splice', level: 'advanced' },
  { technician_id: 'tech-marcus', skill_id: 'skill-test', level: 'advanced' },
  { technician_id: 'tech-marcus', skill_id: 'skill-rack', level: 'intermediate' },
  { technician_id: 'tech-marcus', skill_id: 'skill-prints', level: 'advanced' },
  { technician_id: 'tech-marcus', skill_id: 'skill-lead', level: 'advanced' },
  { technician_id: 'tech-marcus', skill_id: 'skill-travel', level: 'advanced' },
  // Deja Williams — recently trained
  { technician_id: 'tech-deja', skill_id: 'skill-pull', level: 'intermediate' },
  { technician_id: 'tech-deja', skill_id: 'skill-terminate', level: 'intermediate' },
  { technician_id: 'tech-deja', skill_id: 'skill-splice', level: 'beginner' },
  { technician_id: 'tech-deja', skill_id: 'skill-test', level: 'beginner' },
  { technician_id: 'tech-deja', skill_id: 'skill-labeling', level: 'intermediate' },
  { technician_id: 'tech-deja', skill_id: 'skill-travel', level: 'intermediate' },
  // Rico Salinas
  { technician_id: 'tech-rico', skill_id: 'skill-pull', level: 'advanced' },
  { technician_id: 'tech-rico', skill_id: 'skill-terminate', level: 'advanced' },
  { technician_id: 'tech-rico', skill_id: 'skill-splice', level: 'intermediate' },
  { technician_id: 'tech-rico', skill_id: 'skill-test', level: 'intermediate' },
  { technician_id: 'tech-rico', skill_id: 'skill-prints', level: 'intermediate' },
  { technician_id: 'tech-rico', skill_id: 'skill-labeling', level: 'advanced' },
  { technician_id: 'tech-rico', skill_id: 'skill-travel', level: 'advanced' },
  // Tamara Chen — Lead Tech
  { technician_id: 'tech-tamara', skill_id: 'skill-pull', level: 'advanced' },
  { technician_id: 'tech-tamara', skill_id: 'skill-terminate', level: 'advanced' },
  { technician_id: 'tech-tamara', skill_id: 'skill-splice', level: 'advanced' },
  { technician_id: 'tech-tamara', skill_id: 'skill-test', level: 'advanced' },
  { technician_id: 'tech-tamara', skill_id: 'skill-rack', level: 'advanced' },
  { technician_id: 'tech-tamara', skill_id: 'skill-prints', level: 'advanced' },
  { technician_id: 'tech-tamara', skill_id: 'skill-lead', level: 'advanced' },
  // Jordan Lee — Trainee
  { technician_id: 'tech-jordan', skill_id: 'skill-pull', level: 'beginner' },
  { technician_id: 'tech-jordan', skill_id: 'skill-labeling', level: 'beginner' },
  // Felix Okafor
  { technician_id: 'tech-felix', skill_id: 'skill-pull', level: 'intermediate' },
  { technician_id: 'tech-felix', skill_id: 'skill-terminate', level: 'intermediate' },
  { technician_id: 'tech-felix', skill_id: 'skill-splice', level: 'intermediate' },
  { technician_id: 'tech-felix', skill_id: 'skill-rack', level: 'intermediate' },
  { technician_id: 'tech-felix', skill_id: 'skill-travel', level: 'intermediate' },
  // Priya Nair
  { technician_id: 'tech-priya', skill_id: 'skill-pull', level: 'advanced' },
  { technician_id: 'tech-priya', skill_id: 'skill-terminate', level: 'advanced' },
  { technician_id: 'tech-priya', skill_id: 'skill-splice', level: 'intermediate' },
  { technician_id: 'tech-priya', skill_id: 'skill-rack', level: 'advanced' },
  { technician_id: 'tech-priya', skill_id: 'skill-prints', level: 'intermediate' },
  { technician_id: 'tech-priya', skill_id: 'skill-travel', level: 'advanced' },
]

const certifications: Certification[] = [
  { id: 'cert-bicsi-1', name: 'BICSI Installer 1', issuer: 'BICSI' },
  { id: 'cert-bicsi-2', name: 'BICSI Installer 2', issuer: 'BICSI' },
  { id: 'cert-osha10', name: 'OSHA 10', issuer: 'OSHA' },
  { id: 'cert-osha30', name: 'OSHA 30', issuer: 'OSHA' },
  { id: 'cert-fiber-assoc', name: 'FOA CFOT', issuer: 'Fiber Optic Association' },
]

const technicianCertifications: TechnicianCertification[] = [
  // Marcus — fully certified
  { technician_id: 'tech-marcus', certification_id: 'cert-bicsi-2', issued_date: '2022-03-01', expiry_date: '2027-03-01', verified: true },
  { technician_id: 'tech-marcus', certification_id: 'cert-osha30', issued_date: '2022-04-15', expiry_date: '2027-04-15', verified: true },
  { technician_id: 'tech-marcus', certification_id: 'cert-fiber-assoc', issued_date: '2021-09-10', expiry_date: '2026-09-10', verified: true },
  // Deja — basic certs
  { technician_id: 'tech-deja', certification_id: 'cert-bicsi-1', issued_date: '2025-01-20', expiry_date: '2030-01-20', verified: true },
  { technician_id: 'tech-deja', certification_id: 'cert-osha10', issued_date: '2024-12-05', expiry_date: '2029-12-05', verified: true },
  // Rico
  { technician_id: 'tech-rico', certification_id: 'cert-bicsi-1', issued_date: '2022-08-10', expiry_date: '2027-08-10', verified: true },
  { technician_id: 'tech-rico', certification_id: 'cert-osha10', issued_date: '2022-07-25', expiry_date: '2027-07-25', verified: true },
  // Tamara
  { technician_id: 'tech-tamara', certification_id: 'cert-bicsi-2', issued_date: '2021-06-01', expiry_date: '2026-06-01', verified: true },
  { technician_id: 'tech-tamara', certification_id: 'cert-osha30', issued_date: '2020-03-10', expiry_date: '2025-03-10', verified: true },
  { technician_id: 'tech-tamara', certification_id: 'cert-fiber-assoc', issued_date: '2020-11-05', expiry_date: '2025-11-05', verified: true },
  // Jordan — no certs yet
  // Felix — has certs but missing one required
  { technician_id: 'tech-felix', certification_id: 'cert-bicsi-1', issued_date: '2021-04-15', expiry_date: '2026-04-15', verified: true },
  { technician_id: 'tech-felix', certification_id: 'cert-osha10', issued_date: '2023-05-10', expiry_date: '2028-05-10', verified: true },
  // Priya
  { technician_id: 'tech-priya', certification_id: 'cert-bicsi-1', issued_date: '2023-10-01', expiry_date: '2028-10-01', verified: true },
  { technician_id: 'tech-priya', certification_id: 'cert-osha10', issued_date: '2023-09-15', expiry_date: '2028-09-15', verified: true },
  { technician_id: 'tech-priya', certification_id: 'cert-fiber-assoc', issued_date: '2023-11-20', expiry_date: '2028-11-20', verified: true },
]

const badges: Badge[] = [
  { id: 'badge-google', name: 'Google Campus', client: 'Google', site_type: 'Hyperscaler' },
  { id: 'badge-meta', name: 'Meta Data Center', client: 'Meta', site_type: 'Hyperscaler' },
  { id: 'badge-cox', name: 'Cox Communications', client: 'Cox', site_type: 'Telecom' },
  { id: 'badge-phx-dc', name: 'Phoenix Data Center', client: 'Phoenix Metro', site_type: 'Data Center' },
]

const technicianBadges: TechnicianBadge[] = [
  { technician_id: 'tech-marcus', badge_id: 'badge-google', awarded_date: '2022-05-01' },
  { technician_id: 'tech-marcus', badge_id: 'badge-meta', awarded_date: '2023-02-14' },
  { technician_id: 'tech-marcus', badge_id: 'badge-cox', awarded_date: '2021-11-03' },
  { technician_id: 'tech-tamara', badge_id: 'badge-phx-dc', awarded_date: '2020-07-19' },
  { technician_id: 'tech-tamara', badge_id: 'badge-cox', awarded_date: '2021-03-08' },
  { technician_id: 'tech-rico', badge_id: 'badge-cox', awarded_date: '2023-01-15' },
  { technician_id: 'tech-priya', badge_id: 'badge-meta', awarded_date: '2024-01-22' },
]

const projects: Project[] = [
  {
    id: 'proj-phoenix-1',
    name: 'Phoenix Data Center — Phase 1',
    client: 'PhxCore Facilities',
    location: 'Phoenix, AZ',
    start_date: '2026-04-07',
    end_date: '2026-09-30',
    status: 'upcoming',
    description: 'New hyperscale data center build requiring full fiber backbone installation across 3 floors.',
  },
  {
    id: 'proj-tucson-campus',
    name: 'Tucson Campus Network',
    client: 'University of Arizona',
    location: 'Tucson, AZ',
    start_date: '2025-11-01',
    end_date: '2026-03-28',
    status: 'active',
    description: 'Campus-wide fiber network upgrade across 12 buildings.',
  },
  {
    id: 'proj-dallas-hyperscale',
    name: 'Dallas Hyperscale Build',
    client: 'CloudCore Inc.',
    location: 'Dallas, TX',
    start_date: '2025-12-01',
    end_date: '2026-06-30',
    status: 'active',
    description: 'Hyperscale data center fiber infrastructure for tier-4 facility.',
  },
  {
    id: 'proj-phoenix-0',
    name: 'Phoenix Data Center — Phase 0',
    client: 'PhxCore Facilities',
    location: 'Phoenix, AZ',
    start_date: '2025-09-01',
    end_date: '2026-04-01',
    status: 'active',
    description: 'Infrastructure prep and conduit install for Phase 1.',
  },
]

const projectRoles: ProjectRole[] = [
  // Phoenix Phase 1
  {
    id: 'role-phx1-fiber',
    project_id: 'proj-phoenix-1',
    role_type: 'fiber_tech',
    count_needed: 8,
    count_filled: 0,
    required_skill_ids: ['skill-pull', 'skill-terminate', 'skill-splice'],
  },
  {
    id: 'role-phx1-lead',
    project_id: 'proj-phoenix-1',
    role_type: 'lead_tech',
    count_needed: 2,
    count_filled: 0,
    required_skill_ids: ['skill-lead', 'skill-prints', 'skill-splice'],
  },
  // Tucson Campus
  {
    id: 'role-tucson-fiber',
    project_id: 'proj-tucson-campus',
    role_type: 'fiber_tech',
    count_needed: 4,
    count_filled: 1,
    required_skill_ids: ['skill-pull', 'skill-terminate'],
  },
  {
    id: 'role-tucson-lead',
    project_id: 'proj-tucson-campus',
    role_type: 'lead_tech',
    count_needed: 1,
    count_filled: 1,
    required_skill_ids: ['skill-lead'],
  },
  // Dallas
  {
    id: 'role-dallas-fiber',
    project_id: 'proj-dallas-hyperscale',
    role_type: 'fiber_tech',
    count_needed: 3,
    count_filled: 1,
    required_skill_ids: ['skill-pull', 'skill-rack', 'skill-terminate'],
  },
]

const assignments: Assignment[] = [
  // Marcus on Tucson (lead)
  {
    id: 'assign-marcus-tucson',
    technician_id: 'tech-marcus',
    project_id: 'proj-tucson-campus',
    role_id: 'role-tucson-lead',
    start_date: '2025-11-01',
    end_date: '2026-03-28',
    status: 'active',
  },
  // Rico on Tucson (rolling off soon)
  {
    id: 'assign-rico-tucson',
    technician_id: 'tech-rico',
    project_id: 'proj-tucson-campus',
    role_id: 'role-tucson-fiber',
    start_date: '2025-11-01',
    end_date: '2026-03-28',
    status: 'rolling_off',
  },
  // Tamara on Phoenix Phase 0
  {
    id: 'assign-tamara-phx0',
    technician_id: 'tech-tamara',
    project_id: 'proj-phoenix-0',
    role_id: 'role-phx1-lead',
    start_date: '2025-09-01',
    end_date: '2026-04-01',
    status: 'active',
  },
  // Priya on Dallas
  {
    id: 'assign-priya-dallas',
    technician_id: 'tech-priya',
    project_id: 'proj-dallas-hyperscale',
    role_id: 'role-dallas-fiber',
    start_date: '2025-12-01',
    end_date: '2026-06-30',
    status: 'active',
  },
]

const hoursSummaries: HoursSummary[] = [
  // Deja — recent training stipend weeks
  { technician_id: 'tech-deja', week_start: '2026-03-10', regular_hours: 40, overtime_hours: 0, per_diem_days: 0, pay_estimate: 1280 },
  { technician_id: 'tech-deja', week_start: '2026-03-03', regular_hours: 40, overtime_hours: 0, per_diem_days: 0, pay_estimate: 1280 },
  { technician_id: 'tech-deja', week_start: '2026-02-24', regular_hours: 40, overtime_hours: 0, per_diem_days: 0, pay_estimate: 1280 },
  { technician_id: 'tech-deja', week_start: '2026-02-17', regular_hours: 40, overtime_hours: 4, per_diem_days: 0, pay_estimate: 1472 },
  // Marcus
  { technician_id: 'tech-marcus', week_start: '2026-03-10', regular_hours: 40, overtime_hours: 8, per_diem_days: 5, pay_estimate: 2531 },
  { technician_id: 'tech-marcus', week_start: '2026-03-03', regular_hours: 40, overtime_hours: 4, per_diem_days: 5, pay_estimate: 2405 },
  { technician_id: 'tech-marcus', week_start: '2026-02-24', regular_hours: 40, overtime_hours: 0, per_diem_days: 5, pay_estimate: 2155 },
  { technician_id: 'tech-marcus', week_start: '2026-02-17', regular_hours: 40, overtime_hours: 10, per_diem_days: 5, pay_estimate: 2582 },
]

const partners: Partner[] = [
  {
    id: 'partner-phxcore',
    name: 'PhxCore Facilities',
    contact_name: 'Sarah Odom',
    contact_email: 'sodom@phxcore.com',
    project_ids: ['proj-phoenix-1', 'proj-phoenix-0'],
  },
  {
    id: 'partner-cloudcore',
    name: 'CloudCore Inc.',
    contact_name: 'Raj Patel',
    contact_email: 'rpatel@cloudcore.io',
    project_ids: ['proj-dallas-hyperscale'],
  },
]

export const seedData: SeedData = {
  technicians,
  skills,
  technicianSkills,
  certifications,
  technicianCertifications,
  badges,
  technicianBadges,
  projects,
  projectRoles,
  assignments,
  hoursSummaries,
  partners,
}

export function getTechnicianById(id: string) {
  return seedData.technicians.find(t => t.id === id)
}

export function getSkillsForTechnician(technicianId: string) {
  return seedData.technicianSkills
    .filter(ts => ts.technician_id === technicianId)
    .map(ts => ({
      ...ts,
      skill: seedData.skills.find(s => s.id === ts.skill_id)!,
    }))
}

export function getCertificationsForTechnician(technicianId: string) {
  return seedData.technicianCertifications
    .filter(tc => tc.technician_id === technicianId)
    .map(tc => ({
      ...tc,
      certification: seedData.certifications.find(c => c.id === tc.certification_id)!,
    }))
}

export function getBadgesForTechnician(technicianId: string) {
  return seedData.technicianBadges
    .filter(tb => tb.technician_id === technicianId)
    .map(tb => ({
      ...tb,
      badge: seedData.badges.find(b => b.id === tb.badge_id)!,
    }))
}

export function getAssignmentForTechnician(technicianId: string) {
  const assignment = seedData.assignments.find(
    a => a.technician_id === technicianId && (a.status === 'active' || a.status === 'rolling_off')
  )
  if (!assignment) return null
  return {
    ...assignment,
    project: seedData.projects.find(p => p.id === assignment.project_id)!,
  }
}

export function getProjectById(id: string) {
  return seedData.projects.find(p => p.id === id)
}

export function getRolesForProject(projectId: string) {
  return seedData.projectRoles.filter(r => r.project_id === projectId)
}

export function getAssignedTechniciansForProject(projectId: string) {
  return seedData.assignments
    .filter(a => a.project_id === projectId && a.status !== 'completed')
    .map(a => ({
      ...a,
      technician: seedData.technicians.find(t => t.id === a.technician_id)!,
    }))
}

export function getHoursSummaryForTechnician(technicianId: string) {
  return seedData.hoursSummaries
    .filter(h => h.technician_id === technicianId)
    .sort((a, b) => b.week_start.localeCompare(a.week_start))
}
