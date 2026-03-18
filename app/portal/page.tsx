import Link from 'next/link'
import {
  getTechnicianById,
  getSkillsForTechnician,
  getCertificationsForTechnician,
  getAssignmentForTechnician,
  getHoursSummaryForTechnician,
} from '@/lib/data/seed'
import type { TrainingStage, SkillLevel } from '@/lib/types'

// Default to Deja Williams for demo
const DEMO_TECH_ID = 'tech-deja'

const TRAINING_STAGES: TrainingStage[] = [
  'sourced', 'screened', 'in_training', 'training_completed',
  'awaiting_assignment', 'deployed', 'active', 'ready_for_upskilling',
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

const SKILL_LEVEL_LABEL: Record<SkillLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

const SKILL_LEVEL_COLOR: Record<SkillLevel, string> = {
  beginner: 'text-gray-400 bg-gray-800',
  intermediate: 'text-sky-400 bg-sky-950',
  advanced: 'text-green-400 bg-green-950',
}

export default function TechnicianPortalPage() {
  const tech = getTechnicianById(DEMO_TECH_ID)
  if (!tech) return <div className="p-8 text-gray-400">Technician not found</div>

  const skills = getSkillsForTechnician(tech.id)
  const certs = getCertificationsForTechnician(tech.id)
  const assignment = getAssignmentForTechnician(tech.id)
  const hours = getHoursSummaryForTechnician(tech.id).slice(0, 4)

  const stageIndex = TRAINING_STAGES.indexOf(tech.training_stage)
  const progressPercent = Math.round((stageIndex / (TRAINING_STAGES.length - 1)) * 100)

  const totalPay = hours.reduce((sum, h) => sum + h.pay_estimate, 0)
  const totalHours = hours.reduce((sum, h) => sum + h.regular_hours + h.overtime_hours, 0)

  const today = new Date()

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Nav */}
      <nav className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-bold text-sky-400 text-lg tracking-tight">Pro-Tech</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-sky-400 border border-sky-900 rounded px-2 py-1">My Portal</span>
            <Link href="/" className="text-xs text-gray-500 hover:text-gray-300 border border-gray-800 rounded px-2 py-1 transition-colors">Ops View →</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Welcome banner */}
        <div className="bg-gradient-to-r from-sky-950/60 to-gray-900 border border-sky-900/40 rounded-xl p-6 mb-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-sky-900 text-sky-300 font-bold text-lg flex items-center justify-center flex-shrink-0">
                {tech.avatar_initials}
              </div>
              <div>
                <p className="text-sm text-gray-400">Welcome back</p>
                <h1 className="text-2xl font-bold text-white">{tech.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm text-gray-400 capitalize">{tech.role.replace('_', ' ')}</span>
                  <span className="text-gray-600">·</span>
                  <span className="text-sm text-gray-400">{tech.location}</span>
                  {tech.travel_ready && <span className="text-xs text-sky-400">✈ Travel Ready</span>}
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold bg-green-900/50 text-green-400 border border-green-800">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Ready Now
              </span>
              <p className="text-xs text-gray-500 mt-1">No blockers · Available for deployment</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Training Progress */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-white">Training Progress</h2>
              <span className="text-xs text-sky-400 font-medium">{progressPercent}%</span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-gray-800 rounded-full h-2 mb-5">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-sky-600 to-green-500 transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="space-y-1.5">
              {TRAINING_STAGES.map((stage, idx) => {
                const isPast = idx < stageIndex
                const isCurrent = idx === stageIndex
                const isFuture = idx > stageIndex
                // Show only meaningful stages for this worker
                if (isFuture && idx > stageIndex + 1) return null
                return (
                  <div key={stage} className={`flex items-center gap-3 py-1.5 px-2 rounded-lg ${isCurrent ? 'bg-green-950/40 border border-green-800/50' : ''}`}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${isPast ? 'bg-green-700 text-white' : isCurrent ? 'bg-green-500 text-white' : 'bg-gray-800 text-gray-600'}`}>
                      {isPast ? '✓' : isCurrent ? '●' : '○'}
                    </div>
                    <span className={`text-sm ${isCurrent ? 'text-green-300 font-semibold' : isPast ? 'text-gray-500 line-through' : 'text-gray-600'}`}>
                      {STAGE_LABELS[stage]}
                    </span>
                    {isCurrent && <span className="ml-auto text-xs text-green-400 font-medium bg-green-950/60 px-2 py-0.5 rounded">You are here</span>}
                  </div>
                )
              })}
            </div>

            <div className="mt-4 p-3 bg-green-950/30 border border-green-900/40 rounded-lg">
              <p className="text-xs text-green-300 font-medium">✓ Training complete — no blockers</p>
              <p className="text-xs text-gray-400 mt-1">You&apos;ll be contacted when a project is confirmed.</p>
            </div>
          </div>

          {/* Current Assignment */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-white mb-4">My Assignment</h2>
            {assignment ? (
              <div className="p-4 bg-blue-950/20 border border-blue-800/40 rounded-lg">
                <p className="text-sm font-semibold text-white">{assignment.project.name}</p>
                <div className="mt-2 space-y-1">
                  <p className="text-xs text-gray-400">📍 {assignment.project.location}</p>
                  <p className="text-xs text-gray-400">
                    📅 {new Date(assignment.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} –{' '}
                    {new Date(assignment.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-4 bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-300">No active assignment</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Your coordinator will be in touch when a project match is confirmed.
                  </p>
                </div>
                <div className="p-3 bg-sky-950/30 border border-sky-900/30 rounded-lg">
                  <p className="text-xs text-sky-400 font-medium">Upcoming opportunity</p>
                  <p className="text-sm text-white mt-1">Phoenix Data Center — Phase 1</p>
                  <p className="text-xs text-gray-400">Phoenix, AZ · Starting Apr 7, 2026</p>
                  <p className="text-xs text-gray-500 mt-1">You&apos;ve been flagged as a strong fit for this project.</p>
                </div>
              </div>
            )}

            {/* Certs */}
            <div className="mt-5">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">My Certifications</h3>
              {certs.length === 0 ? (
                <p className="text-sm text-gray-500">No certifications on file</p>
              ) : (
                <div className="space-y-2">
                  {certs.map((c, i) => {
                    const expiryDate = new Date(c.expiry_date)
                    const daysLeft = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
                    return (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
                        <div className="flex items-center gap-2">
                          <span className="text-green-400 text-xs">✓</span>
                          <span className="text-sm text-gray-200">{c.certification.name}</span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {expiryDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          {/* My Skills */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-white mb-4">My Skills</h2>
            <div className="space-y-3">
              {skills.map((ts, i) => {
                const levelCfg = SKILL_LEVEL_COLOR[ts.level]
                return (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">{ts.skill.name}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded ${levelCfg}`}>
                      {SKILL_LEVEL_LABEL[ts.level]}
                    </span>
                  </div>
                )
              })}
            </div>
            {skills.length === 0 && (
              <p className="text-sm text-gray-500">No skills recorded yet</p>
            )}
            <div className="mt-4 pt-4 border-t border-gray-800">
              <p className="text-xs text-gray-500">Skills are updated by your coordinator after training assessments.</p>
            </div>
          </div>

          {/* Hours & Pay */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-white mb-4">Hours & Pay</h2>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-xs text-gray-500">Pay Rate</p>
                <p className="text-xl font-bold text-white">${tech.pay_rate}<span className="text-xs text-gray-500 font-normal">/hr</span></p>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-xs text-gray-500">Per Diem</p>
                <p className="text-xl font-bold text-white">${tech.per_diem_rate}<span className="text-xs text-gray-500 font-normal">/day</span></p>
              </div>
            </div>

            {hours.length > 0 ? (
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Recent Weeks</p>
                <div className="space-y-2">
                  {hours.map((h, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
                      <div>
                        <p className="text-sm text-gray-300">
                          Week of {new Date(h.week_start).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                        <p className="text-xs text-gray-500">
                          {h.regular_hours}h regular{h.overtime_hours > 0 ? ` · ${h.overtime_hours}h OT` : ''}
                          {h.per_diem_days > 0 ? ` · ${h.per_diem_days}d per diem` : ''}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-white">${h.pay_estimate.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-gray-700 flex justify-between items-center">
                  <div>
                    <p className="text-xs text-gray-500">4-week total</p>
                    <p className="text-xs text-gray-500">{totalHours} hours worked</p>
                  </div>
                  <p className="text-xl font-bold text-green-400">${totalPay.toLocaleString()}</p>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-gray-800 rounded-lg text-center">
                <p className="text-sm text-gray-400">No hours recorded yet</p>
                <p className="text-xs text-gray-500 mt-1">Hours will appear once your first project begins.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
