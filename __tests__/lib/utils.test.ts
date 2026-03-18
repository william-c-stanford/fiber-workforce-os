import { describe, it, expect } from 'vitest'
import {
  formatCurrency,
  formatHourlyRate,
  getDeployabilityConfig,
  getTrainingStageLabel,
  getTrainingStageIndex,
  filterTechnicians,
  getSuggestedWorkers,
  getDaysUntilDate,
  formatDate,
  getTechnicianInitials,
} from '@/lib/utils'
import { seedData } from '@/lib/data/seed'
import type { DeployabilityStatus, TrainingStage } from '@/lib/types'

describe('formatCurrency', () => {
  it('formats whole dollar amounts', () => {
    expect(formatCurrency(1280)).toBe('$1,280')
  })
  it('formats large amounts with commas', () => {
    expect(formatCurrency(15000)).toBe('$15,000')
  })
})

describe('formatHourlyRate', () => {
  it('formats hourly rate with /hr suffix', () => {
    expect(formatHourlyRate(35)).toBe('$35/hr')
  })
  it('formats rate correctly', () => {
    expect(formatHourlyRate(42)).toBe('$42/hr')
  })
})

describe('getDeployabilityConfig', () => {
  it('returns green config for ready_now', () => {
    const config = getDeployabilityConfig('ready_now')
    expect(config.color).toContain('green')
    expect(config.label).toBe('Ready Now')
  })
  it('returns red config for missing_cert', () => {
    const config = getDeployabilityConfig('missing_cert')
    expect(config.color).toContain('red')
    expect(config.label).toBe('Missing Cert')
  })
  it('returns blue config for currently_assigned', () => {
    const config = getDeployabilityConfig('currently_assigned')
    expect(config.color).toContain('blue')
    expect(config.label).toBe('Assigned')
  })
  it('returns amber config for rolling_off_soon', () => {
    const config = getDeployabilityConfig('rolling_off_soon')
    expect(config.color).toContain('amber')
    expect(config.label).toBe('Rolling Off Soon')
  })
  it('returns gray config for in_training', () => {
    const config = getDeployabilityConfig('in_training')
    expect(config.label).toBe('In Training')
  })
})

describe('getTrainingStageLabel', () => {
  it('returns human-readable label for training_completed', () => {
    expect(getTrainingStageLabel('training_completed')).toBe('Training Completed')
  })
  it('returns human-readable label for in_training', () => {
    expect(getTrainingStageLabel('in_training')).toBe('In Training')
  })
  it('returns human-readable label for awaiting_assignment', () => {
    expect(getTrainingStageLabel('awaiting_assignment')).toBe('Awaiting Assignment')
  })
})

describe('getTrainingStageIndex', () => {
  it('sourced is index 0', () => {
    expect(getTrainingStageIndex('sourced')).toBe(0)
  })
  it('active is index 7', () => {
    expect(getTrainingStageIndex('active')).toBe(7)
  })
  it('training_completed comes after in_training', () => {
    expect(getTrainingStageIndex('training_completed')).toBeGreaterThan(getTrainingStageIndex('in_training'))
  })
})

describe('filterTechnicians', () => {
  it('returns all technicians when no filter applied', () => {
    const result = filterTechnicians(seedData.technicians, {})
    expect(result).toHaveLength(7)
  })
  it('filters by deployability status', () => {
    const result = filterTechnicians(seedData.technicians, { deployability: 'ready_now' })
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Deja Williams')
  })
  it('filters by location substring', () => {
    const result = filterTechnicians(seedData.technicians, { location: 'Phoenix' })
    expect(result.length).toBeGreaterThan(0)
    result.forEach(t => expect(t.location).toContain('Phoenix'))
  })
  it('filters by travel_ready', () => {
    const result = filterTechnicians(seedData.technicians, { travel_ready: true })
    result.forEach(t => expect(t.travel_ready).toBe(true))
  })
  it('filters by search text (name)', () => {
    const result = filterTechnicians(seedData.technicians, { search: 'Marcus' })
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Marcus Webb')
  })
})

describe('getSuggestedWorkers', () => {
  it('returns ready_now workers for a project', () => {
    const project = seedData.projects.find(p => p.id === 'proj-phoenix-1')!
    const roles = seedData.projectRoles.filter(r => r.project_id === project.id)
    const result = getSuggestedWorkers(project, roles, seedData.technicians, seedData.assignments, seedData.technicianSkills)
    const names = result.map(t => t.name)
    expect(names).toContain('Deja Williams')
  })
  it('includes rolling_off_soon workers as suggested', () => {
    const project = seedData.projects.find(p => p.id === 'proj-phoenix-1')!
    const roles = seedData.projectRoles.filter(r => r.project_id === project.id)
    const result = getSuggestedWorkers(project, roles, seedData.technicians, seedData.assignments, seedData.technicianSkills)
    const names = result.map(t => t.name)
    expect(names).toContain('Rico Salinas')
  })
  it('does not include currently_assigned workers (except rolling off)', () => {
    const project = seedData.projects.find(p => p.id === 'proj-phoenix-1')!
    const roles = seedData.projectRoles.filter(r => r.project_id === project.id)
    const result = getSuggestedWorkers(project, roles, seedData.technicians, seedData.assignments, seedData.technicianSkills)
    const names = result.map(t => t.name)
    expect(names).not.toContain('Marcus Webb')  // currently assigned, not rolling off
    expect(names).not.toContain('Priya Nair')   // currently assigned
  })
})

describe('getDaysUntilDate', () => {
  it('returns a number', () => {
    const result = getDaysUntilDate('2026-12-31')
    expect(typeof result).toBe('number')
  })
  it('returns positive for future dates', () => {
    const result = getDaysUntilDate('2030-01-01')
    expect(result).toBeGreaterThan(0)
  })
})

describe('formatDate', () => {
  it('formats ISO date to readable format', () => {
    const result = formatDate('2026-04-07')
    expect(result).toContain('Apr')
    expect(result).toContain('2026')
  })
})

describe('getTechnicianInitials', () => {
  it('returns initials from name', () => {
    expect(getTechnicianInitials('Marcus Webb')).toBe('MW')
  })
  it('returns initials from three-word name using first and last', () => {
    expect(getTechnicianInitials('Mary Jane Watson')).toBe('MW')
  })
})
