import { describe, it, expect } from 'vitest'
import { seedData } from '@/lib/data/seed'

describe('Seed Data', () => {
  it('has exactly 7 technicians', () => {
    expect(seedData.technicians).toHaveLength(7)
  })

  it('each technician has a valid deployability status', () => {
    const validStatuses = [
      'ready_now', 'missing_docs', 'missing_cert', 'in_training',
      'currently_assigned', 'rolling_off_soon', 'inactive'
    ]
    seedData.technicians.forEach(tech => {
      expect(validStatuses).toContain(tech.deployability_status)
    })
  })

  it('has the Phoenix Phase 1 project with upcoming status', () => {
    const phoenix = seedData.projects.find(p => p.id === 'proj-phoenix-1')
    expect(phoenix).toBeDefined()
    expect(phoenix?.status).toBe('upcoming')
  })

  it('Felix Okafor has missing_cert deployability', () => {
    const felix = seedData.technicians.find(t => t.name === 'Felix Okafor')
    expect(felix).toBeDefined()
    expect(felix?.deployability_status).toBe('missing_cert')
  })

  it('Deja Williams has ready_now deployability', () => {
    const deja = seedData.technicians.find(t => t.name === 'Deja Williams')
    expect(deja).toBeDefined()
    expect(deja?.deployability_status).toBe('ready_now')
  })

  it('Rico Salinas has rolling_off_soon deployability', () => {
    const rico = seedData.technicians.find(t => t.name === 'Rico Salinas')
    expect(rico).toBeDefined()
    expect(rico?.deployability_status).toBe('rolling_off_soon')
  })

  it('has at least 4 projects', () => {
    expect(seedData.projects.length).toBeGreaterThanOrEqual(4)
  })

  it('has skills for each main fiber task', () => {
    const skillNames = seedData.skills.map(s => s.name)
    expect(skillNames).toContain('Fusion Splice')
    expect(skillNames).toContain('Pull Fiber')
    expect(skillNames).toContain('Terminate Fiber')
  })

  it('each assigned technician has an assignment record', () => {
    const assignedTechs = seedData.technicians.filter(
      t => t.deployability_status === 'currently_assigned' || t.deployability_status === 'rolling_off_soon'
    )
    assignedTechs.forEach(tech => {
      const assignment = seedData.assignments.find(a => a.technician_id === tech.id)
      expect(assignment).toBeDefined()
    })
  })

  it('Phoenix Phase 1 has open roles needing fiber techs and leads', () => {
    const roles = seedData.projectRoles.filter(r => r.project_id === 'proj-phoenix-1')
    const fiberRoles = roles.filter(r => r.role_type === 'fiber_tech')
    const leadRoles = roles.filter(r => r.role_type === 'lead_tech')
    expect(fiberRoles.length).toBeGreaterThan(0)
    expect(leadRoles.length).toBeGreaterThan(0)
    expect(fiberRoles[0].count_needed).toBe(8)
    expect(leadRoles[0].count_needed).toBe(2)
  })
})
