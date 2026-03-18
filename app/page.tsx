'use client'

import { useState } from 'react'
import Link from 'next/link'
import { seedData } from '@/lib/data/seed'
import type { DeployabilityStatus } from '@/lib/types'
import { DeployabilityPill } from '@/components/ui/DeployabilityPill'
import { StagePill } from '@/components/ui/StagePill'
import { Avatar } from '@/components/ui/Avatar'
import { StatCard } from '@/components/dashboard/StatCard'

export default function OpsDashboard() {
  const [search, setSearch] = useState('')
  const [deployFilter, setDeployFilter] = useState<DeployabilityStatus | 'all'>('all')

  const { technicians, projects, technicianCertifications, certifications } = seedData

  // Derived stats
  const activeCount = technicians.filter(t => ['currently_assigned', 'rolling_off_soon', 'active'].includes(t.deployability_status)).length
  const readyNowCount = technicians.filter(t => t.deployability_status === 'ready_now').length
  const inTrainingCount = technicians.filter(t => t.deployability_status === 'in_training').length
  const rollingOffCount = technicians.filter(t => t.deployability_status === 'rolling_off_soon').length

  // Expiring certs (within 90 days)
  const today = new Date()
  const expiringSoon = technicianCertifications.filter(tc => {
    const expiry = new Date(tc.expiry_date)
    const daysUntil = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return daysUntil <= 90 && daysUntil > 0
  }).map(tc => {
    const tech = technicians.find(t => t.id === tc.technician_id)!
    const cert = certifications.find(c => c.id === tc.certification_id)!
    const expiry = new Date(tc.expiry_date)
    const daysUntil = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return { tech, cert, expiry_date: tc.expiry_date, daysUntil }
  })

  // Open project roles
  const openRolesCount = seedData.projectRoles.reduce((sum, r) => sum + (r.count_needed - r.count_filled), 0)

  // Filtered technician list
  const filtered = technicians.filter(t => {
    if (deployFilter !== 'all' && t.deployability_status !== deployFilter) return false
    if (search && !t.name.toLowerCase().includes(search.toLowerCase()) && !t.location.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const activeProjects = projects.filter(p => p.status === 'active' || p.status === 'upcoming')

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Top Nav */}
      <nav className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="font-bold text-sky-400 text-lg tracking-tight">Pro-Tech</span>
            <div className="flex items-center gap-1">
              <Link href="/" className="px-3 py-1.5 text-sm font-medium text-white bg-gray-800 rounded-md">Dashboard</Link>
              <Link href="/pipeline" className="px-3 py-1.5 text-sm text-gray-400 hover:text-white rounded-md transition-colors">Pipeline</Link>
              <Link href="/projects/proj-phoenix-1" className="px-3 py-1.5 text-sm text-gray-400 hover:text-white rounded-md transition-colors">Projects</Link>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600 border border-gray-800 rounded px-2 py-1">Ops View</span>
            <Link href="/portal" className="text-xs text-sky-400 border border-sky-900 rounded px-2 py-1 hover:bg-sky-950 transition-colors">Tech Portal →</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Workforce Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">Real-time technician readiness and project staffing overview</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard label="Active Technicians" value={activeCount} subtext="Deployed or assigned" accent="blue" />
          <StatCard label="Ready Now" value={readyNowCount} subtext="Available for immediate deployment" accent="green" />
          <StatCard label="In Training" value={inTrainingCount} subtext="In pipeline" accent="default" />
          <StatCard label="Rolling Off Soon" value={rollingOffCount} subtext="Available within 2 weeks" accent="amber" />
        </div>

        {/* Alert: Expiring Certs */}
        {expiringSoon.length > 0 && (
          <div className="mb-6 bg-amber-950/40 border border-amber-800/50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-amber-400 text-sm font-semibold">⚠ Expiring Certifications</span>
              <span className="text-xs bg-amber-900/60 text-amber-300 px-2 py-0.5 rounded-full">{expiringSoon.length} cert{expiringSoon.length > 1 ? 's' : ''}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {expiringSoon.map((item, i) => (
                <div key={i} className="flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-lg px-3 py-2">
                  <Avatar initials={item.tech.avatar_initials} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-white">{item.tech.name}</p>
                    <p className="text-xs text-gray-400">{item.cert.name} · <span className="text-amber-400">{item.daysUntil}d left</span></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Technician Table */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between gap-4">
                <h2 className="text-sm font-semibold text-white">Technicians</h2>
                <div className="flex items-center gap-2 flex-1 max-w-md">
                  <input
                    type="text"
                    placeholder="Search name or location..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-sky-600"
                  />
                  <select
                    value={deployFilter}
                    onChange={e => setDeployFilter(e.target.value as DeployabilityStatus | 'all')}
                    className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-300 focus:outline-none focus:border-sky-600"
                  >
                    <option value="all">All Status</option>
                    <option value="ready_now">Ready Now</option>
                    <option value="currently_assigned">Assigned</option>
                    <option value="rolling_off_soon">Rolling Off</option>
                    <option value="in_training">In Training</option>
                    <option value="missing_cert">Missing Cert</option>
                  </select>
                </div>
              </div>

              <div className="divide-y divide-gray-800">
                {filtered.length === 0 ? (
                  <div className="px-5 py-8 text-center text-gray-500 text-sm">No technicians match your filters</div>
                ) : (
                  filtered.map(tech => (
                    <Link
                      key={tech.id}
                      href={`/technicians/${tech.id}`}
                      className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-800/50 transition-colors"
                    >
                      <Avatar initials={tech.avatar_initials} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-white">{tech.name}</p>
                          <span className="text-xs text-gray-500 capitalize">{tech.role.replace('_', ' ')}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">{tech.location} {tech.travel_ready && '· ✈ Travel'}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StagePill stage={tech.training_stage} />
                        <DeployabilityPill status={tech.deployability_status} />
                      </div>
                      <span className="text-gray-600 text-sm">→</span>
                    </Link>
                  ))
                )}
              </div>

              <div className="px-5 py-3 border-t border-gray-800">
                <p className="text-xs text-gray-600">{filtered.length} of {technicians.length} technicians shown</p>
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="flex flex-col gap-4">
            {/* Open Roles */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-white mb-3">Open Project Roles</h2>
              <div className="space-y-3">
                {activeProjects.map(project => {
                  const roles = seedData.projectRoles.filter(r => r.project_id === project.id)
                  const openSlots = roles.reduce((sum, r) => sum + (r.count_needed - r.count_filled), 0)
                  if (openSlots === 0) return null
                  return (
                    <Link key={project.id} href={`/projects/${project.id}`} className="block">
                      <div className="flex items-start justify-between gap-2 p-3 bg-gray-800 rounded-lg hover:bg-gray-700/60 transition-colors">
                        <div>
                          <p className="text-sm font-medium text-white leading-tight">{project.name}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{project.location}</p>
                        </div>
                        <span className="flex-shrink-0 text-xs font-semibold bg-sky-900/50 text-sky-300 border border-sky-800 px-2 py-0.5 rounded-full">
                          {openSlots} open
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Rolling Off Soon */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-white mb-3">Rolling Off Soon</h2>
              <div className="space-y-3">
                {technicians
                  .filter(t => t.deployability_status === 'rolling_off_soon')
                  .map(tech => {
                    const assignment = seedData.assignments.find(a => a.technician_id === tech.id && a.status === 'rolling_off')
                    const project = assignment ? seedData.projects.find(p => p.id === assignment.project_id) : null
                    const daysLeft = assignment ? Math.ceil((new Date(assignment.end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : null
                    return (
                      <Link key={tech.id} href={`/technicians/${tech.id}`} className="flex items-center gap-3 p-3 bg-amber-950/20 border border-amber-900/30 rounded-lg hover:bg-amber-950/30 transition-colors">
                        <Avatar initials={tech.avatar_initials} size="sm" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white">{tech.name}</p>
                          <p className="text-xs text-gray-400">{project?.name ?? 'Unknown project'}</p>
                        </div>
                        {daysLeft !== null && (
                          <span className="text-xs font-medium text-amber-400">{daysLeft}d</span>
                        )}
                      </Link>
                    )
                  })}
                {technicians.filter(t => t.deployability_status === 'rolling_off_soon').length === 0 && (
                  <p className="text-sm text-gray-500">None rolling off soon</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
