'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import {
  getProjectById,
  getRolesForProject,
  seedData,
} from '@/lib/data/seed'
import type { Technician, ProjectRole } from '@/lib/types'

const DEPLOY_CONFIG: Record<string, { label: string; classes: string; dot: string }> = {
  ready_now: { label: 'Ready Now', classes: 'bg-green-900/40 text-green-400 border-green-800', dot: 'bg-green-400' },
  missing_cert: { label: 'Missing Cert', classes: 'bg-red-900/40 text-red-400 border-red-800', dot: 'bg-red-400' },
  missing_docs: { label: 'Missing Docs', classes: 'bg-red-900/40 text-red-400 border-red-800', dot: 'bg-red-400' },
  in_training: { label: 'In Training', classes: 'bg-gray-800 text-gray-400 border-gray-700', dot: 'bg-gray-400' },
  currently_assigned: { label: 'Assigned', classes: 'bg-blue-900/40 text-blue-400 border-blue-800', dot: 'bg-blue-400' },
  rolling_off_soon: { label: 'Rolling Off Soon', classes: 'bg-amber-900/40 text-amber-400 border-amber-800', dot: 'bg-amber-400' },
  inactive: { label: 'Inactive', classes: 'bg-gray-800 text-gray-500 border-gray-700', dot: 'bg-gray-500' },
}

const SKILL_NAMES: Record<string, string> = {
  'skill-pull': 'Pull Fiber',
  'skill-terminate': 'Terminate Fiber',
  'skill-splice': 'Fusion Splice',
  'skill-test': 'Test & Troubleshoot',
  'skill-rack': 'Rack & Stack',
  'skill-prints': 'Read Prints',
  'skill-labeling': 'Labeling & Docs',
  'skill-lead': 'Lead Crew',
  'skill-travel': 'Travel Work',
}

function DeployPill({ status }: { status: string }) {
  const cfg = DEPLOY_CONFIG[status] ?? { label: status, classes: 'bg-gray-800 text-gray-400 border-gray-700', dot: 'bg-gray-400' }
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${cfg.classes}`}>
      <span className={`w-1 h-1 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  )
}

function TechCard({ tech, onAssign, assigned = false, isRollingOff = false }: {
  tech: Technician
  onAssign?: () => void
  assigned?: boolean
  isRollingOff?: boolean
}) {
  const skills = seedData.technicianSkills
    .filter(ts => ts.technician_id === tech.id)
    .map(ts => ({ ...ts, skill: seedData.skills.find(s => s.id === ts.skill_id)! }))
    .slice(0, 3)

  return (
    <div className={`p-4 rounded-xl border ${assigned ? 'bg-blue-950/20 border-blue-800/50' : isRollingOff ? 'bg-amber-950/20 border-amber-800/40' : 'bg-gray-800 border-gray-700'}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-sky-900 text-sky-300 font-semibold text-sm flex items-center justify-center flex-shrink-0">
            {tech.avatar_initials}
          </div>
          <div>
            <Link href={`/technicians/${tech.id}`} className="text-sm font-medium text-white hover:text-sky-400 transition-colors">
              {tech.name}
            </Link>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-gray-400 capitalize">{tech.role.replace('_', ' ')}</span>
              <span className="text-gray-600">·</span>
              <span className="text-xs text-gray-400">📍 {tech.location}</span>
              {tech.travel_ready && <span className="text-xs text-sky-500">✈</span>}
            </div>
          </div>
        </div>
        <DeployPill status={tech.deployability_status} />
      </div>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {skills.map((ts, i) => (
          <span key={i} className="text-xs px-2 py-0.5 rounded bg-gray-700 text-gray-300">
            {ts.skill?.name ?? ts.skill_id}
            {ts.level === 'advanced' && <span className="ml-1 text-green-400">●</span>}
            {ts.level === 'intermediate' && <span className="ml-1 text-sky-400">●</span>}
            {ts.level === 'beginner' && <span className="ml-1 text-gray-500">●</span>}
          </span>
        ))}
      </div>
      {isRollingOff && (
        <div className="mt-2 text-xs text-amber-400">
          Rolling off Tucson project — available in ~10 days
        </div>
      )}
      {onAssign && !assigned && (
        <button
          onClick={onAssign}
          className="mt-3 w-full text-xs font-medium py-1.5 rounded-lg bg-sky-900/50 text-sky-300 border border-sky-800 hover:bg-sky-900 transition-colors"
        >
          + Assign to Project
        </button>
      )}
      {assigned && (
        <div className="mt-2 text-xs text-blue-400 font-medium">✓ Assigned</div>
      )}
    </div>
  )
}

export default function ProjectStaffingPage() {
  const params = useParams()
  const projectId = typeof params.id === 'string' ? params.id : 'proj-phoenix-1'

  const project = getProjectById(projectId)

  const { technicians, assignments, technicianSkills } = seedData
  const roles = project ? getRolesForProject(project.id) : []

  // Workers currently assigned to this project
  const assignedOnProject = project
    ? assignments
        .filter(a => a.project_id === project.id && a.status !== 'completed')
        .map(a => technicians.find(t => t.id === a.technician_id)!)
        .filter(Boolean)
    : []

  // Local state: simulate assignment — must be before any early returns
  const [localAssigned, setLocalAssigned] = useState<string[]>(assignedOnProject.map(t => t.id))

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400">Project not found</p>
          <Link href="/" className="text-sky-400 text-sm mt-2 block">← Back to Dashboard</Link>
        </div>
      </div>
    )
  }

  // Hard-blocked: assigned to another project with active status
  const hardBlockedIds = new Set(
    assignments
      .filter(a => a.project_id !== project.id && a.status === 'active')
      .map(a => a.technician_id)
  )

  // Suggested workers: ready_now or rolling_off_soon, not hard-blocked
  const requiredSkillIds = new Set(roles.flatMap(r => r.required_skill_ids))
  const suggested = technicians.filter(tech => {
    if (hardBlockedIds.has(tech.id)) return false
    if (assignedOnProject.find(t => t.id === tech.id)) return false
    if (!['ready_now', 'rolling_off_soon', 'awaiting_assignment'].includes(tech.deployability_status)) return false
    const techSkillIds = new Set(technicianSkills.filter(ts => ts.technician_id === tech.id).map(ts => ts.skill_id))
    return Array.from(requiredSkillIds).some(id => techSkillIds.has(id))
  })

  // Rolling off soon from OTHER projects
  const rollingOff = technicians.filter(t =>
    t.deployability_status === 'rolling_off_soon' &&
    !assignedOnProject.find(a => a.id === t.id)
  )

  const handleAssign = (techId: string) => {
    setLocalAssigned(prev => [...prev, techId])
  }

  const totalOpen = roles.reduce((sum, r) => sum + r.count_needed - r.count_filled, 0)

  const statusBadge = {
    upcoming: { label: 'Upcoming', classes: 'bg-sky-900/40 text-sky-300 border-sky-800' },
    active: { label: 'Active', classes: 'bg-green-900/40 text-green-400 border-green-800' },
    completed: { label: 'Completed', classes: 'bg-gray-800 text-gray-400 border-gray-700' },
  }[project.status]

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Nav */}
      <nav className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-4">
          <Link href="/" className="font-bold text-sky-400 text-lg tracking-tight">Pro-Tech</Link>
          <span className="text-gray-700">/</span>
          <Link href="/" className="text-sm text-gray-400 hover:text-white">Dashboard</Link>
          <span className="text-gray-700">/</span>
          <span className="text-sm text-gray-300">Projects</span>
          <span className="text-gray-700">/</span>
          <span className="text-sm text-gray-300">{project.name}</span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Project Header */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-white">{project.name}</h1>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusBadge.classes}`}>
                  {statusBadge.label}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-400 flex-wrap">
                <span>🏢 {project.client}</span>
                <span>📍 {project.location}</span>
                <span>📅 {new Date(project.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} – {new Date(project.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <p className="text-sm text-gray-500 mt-2 max-w-2xl">{project.description}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Headcount</p>
              <p className="text-2xl font-bold text-white">{localAssigned.length}<span className="text-gray-600 text-base"> / {roles.reduce((sum, r) => sum + r.count_needed, 0)}</span></p>
              <p className="text-xs text-gray-500">filled</p>
            </div>
          </div>
        </div>

        {/* Role Requirements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {roles.map(role => {
            const filled = role.count_filled + localAssigned.filter(id => {
              const tech = technicians.find(t => t.id === id)
              return tech?.role === role.role_type
            }).length
            const open = Math.max(0, role.count_needed - filled)
            return (
              <div key={role.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white capitalize">{role.role_type.replace('_', ' ')}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{filled} / {role.count_needed} filled</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {open > 0 ? (
                      <span className="text-sm font-bold text-amber-400">{open} open</span>
                    ) : (
                      <span className="text-sm font-bold text-green-400">Full ✓</span>
                    )}
                  </div>
                </div>
                {/* Filled slots */}
                <div className="flex gap-1.5 mb-3">
                  {Array.from({ length: role.count_needed }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 flex-1 rounded-full ${i < filled ? 'bg-sky-500' : 'bg-gray-800'}`}
                    />
                  ))}
                </div>
                {/* Required skills */}
                <div className="flex flex-wrap gap-1.5">
                  {role.required_skill_ids.map(sid => (
                    <span key={sid} className="text-xs px-2 py-0.5 rounded bg-gray-800 text-gray-400 border border-gray-700">
                      {SKILL_NAMES[sid] ?? sid}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Assigned Crew + Suggested Workers */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-sm font-semibold text-white">Assigned Crew</h2>
                <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full border border-gray-700">{localAssigned.length}</span>
              </div>
              {localAssigned.length === 0 ? (
                <div className="p-8 bg-gray-900 border border-dashed border-gray-700 rounded-xl text-center">
                  <p className="text-gray-500 text-sm">No workers assigned yet</p>
                  <p className="text-gray-600 text-xs mt-1">Use suggested workers below to build the crew</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {localAssigned.map(id => {
                    const tech = technicians.find(t => t.id === id)!
                    return <TechCard key={id} tech={tech} assigned={true} />
                  })}
                </div>
              )}
            </div>

            {/* Suggested Workers */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-sm font-semibold text-white">Suggested Workers</h2>
                <span className="text-xs bg-sky-900/50 text-sky-400 px-2 py-0.5 rounded-full border border-sky-800">{suggested.filter(t => !localAssigned.includes(t.id)).length} available</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {suggested.map(tech => (
                  <TechCard
                    key={tech.id}
                    tech={tech}
                    assigned={localAssigned.includes(tech.id)}
                    isRollingOff={tech.deployability_status === 'rolling_off_soon'}
                    onAssign={!localAssigned.includes(tech.id) ? () => handleAssign(tech.id) : undefined}
                  />
                ))}
                {suggested.length === 0 && (
                  <div className="col-span-2 p-6 bg-gray-900 border border-gray-800 rounded-xl text-center">
                    <p className="text-gray-500 text-sm">No suggested workers at this time</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div>
            {rollingOff.length > 0 && (
              <div className="bg-amber-950/20 border border-amber-800/40 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-amber-400 text-sm font-semibold">⚡ Rolling Off Soon</span>
                </div>
                <p className="text-xs text-gray-400 mb-4">These workers are finishing other projects and will be available soon.</p>
                <div className="space-y-3">
                  {rollingOff.map(tech => {
                    const assignment = seedData.assignments.find(a => a.technician_id === tech.id && a.status === 'rolling_off')
                    const project_name = assignment ? seedData.projects.find(p => p.id === assignment.project_id)?.name : null
                    const daysLeft = assignment ? Math.ceil((new Date(assignment.end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : null
                    return (
                      <div key={tech.id} className="flex items-center gap-3 p-3 bg-gray-900 border border-gray-800 rounded-lg">
                        <div className="w-8 h-8 rounded-full bg-sky-900 text-sky-300 font-semibold text-xs flex items-center justify-center flex-shrink-0">
                          {tech.avatar_initials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link href={`/technicians/${tech.id}`} className="text-sm font-medium text-white hover:text-sky-400">
                            {tech.name}
                          </Link>
                          {project_name && <p className="text-xs text-gray-500 truncate">{project_name}</p>}
                        </div>
                        {daysLeft !== null && (
                          <span className="text-xs font-bold text-amber-400 flex-shrink-0">{daysLeft}d</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Staffing summary */}
            <div className="mt-4 bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-white mb-3">Staffing Summary</h3>
              <div className="space-y-2">
                {roles.map(role => {
                  const filled = role.count_filled + localAssigned.filter(id => {
                    const tech = technicians.find(t => t.id === id)
                    return tech?.role === role.role_type
                  }).length
                  return (
                    <div key={role.id} className="flex justify-between items-center">
                      <span className="text-xs text-gray-400 capitalize">{role.role_type.replace('_', ' ')}</span>
                      <span className={`text-xs font-semibold ${filled >= role.count_needed ? 'text-green-400' : 'text-amber-400'}`}>
                        {filled}/{role.count_needed}
                      </span>
                    </div>
                  )
                })}
              </div>
              <div className="border-t border-gray-800 mt-3 pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-gray-300">Total</span>
                  <span className={`text-sm font-bold ${localAssigned.length >= roles.reduce((sum, r) => sum + r.count_needed, 0) ? 'text-green-400' : 'text-amber-400'}`}>
                    {localAssigned.length}/{roles.reduce((sum, r) => sum + r.count_needed, 0)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
