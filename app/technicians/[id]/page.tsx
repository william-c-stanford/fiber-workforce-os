import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getTechnicianById,
  getSkillsForTechnician,
  getCertificationsForTechnician,
  getBadgesForTechnician,
  getAssignmentForTechnician,
  getHoursSummaryForTechnician,
  seedData,
} from '@/lib/data/seed'
import type { SkillLevel, TrainingStage } from '@/lib/types'

const TRAINING_STAGES: TrainingStage[] = [
  'sourced', 'screened', 'in_training', 'training_completed',
  'awaiting_assignment', 'deployed', 'active', 'ready_for_upskilling',
]

const STAGE_LABELS: Record<TrainingStage, string> = {
  sourced: 'Sourced', screened: 'Screened', in_training: 'In Training',
  training_completed: 'Training Completed', awaiting_assignment: 'Awaiting Assignment',
  deployed: 'Deployed', active: 'Active', ready_for_upskilling: 'Ready for Upskilling',
}

const SKILL_LEVEL_CONFIG: Record<SkillLevel, { label: string; width: string; color: string }> = {
  beginner: { label: 'Beginner', width: 'w-1/3', color: 'bg-gray-500' },
  intermediate: { label: 'Intermediate', width: 'w-2/3', color: 'bg-sky-500' },
  advanced: { label: 'Advanced', width: 'w-full', color: 'bg-green-500' },
}

const DEPLOY_CONFIG: Record<string, { label: string; classes: string }> = {
  ready_now: { label: 'Ready Now', classes: 'bg-green-900/40 text-green-400 border-green-800' },
  missing_cert: { label: 'Missing Cert', classes: 'bg-red-900/40 text-red-400 border-red-800' },
  missing_docs: { label: 'Missing Docs', classes: 'bg-red-900/40 text-red-400 border-red-800' },
  in_training: { label: 'In Training', classes: 'bg-gray-800 text-gray-400 border-gray-700' },
  currently_assigned: { label: 'Assigned', classes: 'bg-blue-900/40 text-blue-400 border-blue-800' },
  rolling_off_soon: { label: 'Rolling Off Soon', classes: 'bg-amber-900/40 text-amber-400 border-amber-800' },
  inactive: { label: 'Inactive', classes: 'bg-gray-800 text-gray-500 border-gray-700' },
}

export function generateStaticParams() {
  return [
    { id: 'tech-marcus' }, { id: 'tech-deja' }, { id: 'tech-rico' },
    { id: 'tech-tamara' }, { id: 'tech-jordan' }, { id: 'tech-felix' }, { id: 'tech-priya' },
  ]
}

export default function TechnicianProfilePage({ params }: { params: { id: string } }) {
  const tech = getTechnicianById(params.id)
  if (!tech) notFound()

  const skills = getSkillsForTechnician(tech.id)
  const certs = getCertificationsForTechnician(tech.id)
  const badges = getBadgesForTechnician(tech.id)
  const assignment = getAssignmentForTechnician(tech.id)
  const hours = getHoursSummaryForTechnician(tech.id).slice(0, 4)

  const stageIndex = TRAINING_STAGES.indexOf(tech.training_stage)
  const deployConfig = DEPLOY_CONFIG[tech.deployability_status] ?? { label: tech.deployability_status, classes: 'bg-gray-800 text-gray-400 border-gray-700' }

  const totalPay = hours.reduce((sum, h) => sum + h.pay_estimate, 0)
  const totalHours = hours.reduce((sum, h) => sum + h.regular_hours + h.overtime_hours, 0)

  // Group skills by category
  const skillsByCategory = skills.reduce((acc, ts) => {
    const cat = ts.skill.category
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(ts)
    return acc
  }, {} as Record<string, typeof skills>)

  const today = new Date()
  const expiringCerts = certs.filter(c => {
    const days = Math.ceil((new Date(c.expiry_date).getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return days <= 180
  })

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Nav */}
      <nav className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-4">
          <Link href="/" className="font-bold text-sky-400 text-lg tracking-tight">Pro-Tech</Link>
          <span className="text-gray-700">/</span>
          <Link href="/" className="text-sm text-gray-400 hover:text-white">Dashboard</Link>
          <span className="text-gray-700">/</span>
          <span className="text-sm text-gray-300">{tech.name}</span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Profile header */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-full bg-sky-900 text-sky-300 font-bold text-xl flex items-center justify-center flex-shrink-0">
              {tech.avatar_initials}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-white">{tech.name}</h1>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-sm text-gray-400 capitalize">{tech.role.replace(/_/g, ' ')}</span>
                    <span className="text-gray-700">·</span>
                    <span className="text-sm text-gray-400">📍 {tech.location}</span>
                    {tech.travel_ready && <span className="text-xs bg-sky-950 text-sky-400 border border-sky-800 px-2 py-0.5 rounded-full">✈ Travel Ready</span>}
                  </div>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold border ${deployConfig.classes}`}>
                      {deployConfig.label}
                    </span>
                    {tech.deployability_status === 'missing_cert' && (
                      <span className="text-xs text-red-400 bg-red-950/40 border border-red-900/40 px-2 py-1 rounded">
                        Action required: Renew expired certification
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Hire date</p>
                  <p className="text-sm text-gray-300">{new Date(tech.hire_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Skills + Certs + Badges */}
          <div className="lg:col-span-2 space-y-6">
            {/* Skill Matrix */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-white mb-4">Skill Matrix</h2>
              {Object.entries(skillsByCategory).map(([category, catSkills]) => (
                <div key={category} className="mb-5">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">{category}</p>
                  <div className="space-y-3">
                    {catSkills.map(ts => {
                      const cfg = SKILL_LEVEL_CONFIG[ts.level]
                      return (
                        <div key={ts.skill_id} className="flex items-center gap-4">
                          <span className="text-sm text-gray-300 w-44 flex-shrink-0">{ts.skill.name}</span>
                          <div className="flex-1 flex items-center gap-3">
                            <div className="flex-1 bg-gray-800 rounded-full h-2 overflow-hidden">
                              <div className={`h-full rounded-full ${cfg.width} ${cfg.color} transition-all`} />
                            </div>
                            <span className={`text-xs font-medium w-24 ${ts.level === 'advanced' ? 'text-green-400' : ts.level === 'intermediate' ? 'text-sky-400' : 'text-gray-500'}`}>
                              {cfg.label}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
              {skills.length === 0 && (
                <p className="text-sm text-gray-500">No skills recorded yet</p>
              )}
            </div>

            {/* Certifications */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-white">Certifications</h2>
                {expiringCerts.length > 0 && (
                  <span className="text-xs text-amber-400 bg-amber-950/40 border border-amber-900/40 px-2 py-0.5 rounded">{expiringCerts.length} expiring</span>
                )}
              </div>
              {certs.length === 0 ? (
                <p className="text-sm text-gray-500">No certifications on file</p>
              ) : (
                <div className="space-y-2">
                  {certs.map((c, i) => {
                    const expiryDate = new Date(c.expiry_date)
                    const daysLeft = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
                    const isExpiringSoon = daysLeft <= 180
                    const isExpired = daysLeft <= 0
                    return (
                      <div key={i} className={`flex items-center justify-between p-3 rounded-lg border ${isExpired ? 'bg-red-950/20 border-red-900/40' : isExpiringSoon ? 'bg-amber-950/20 border-amber-900/40' : 'bg-gray-800 border-gray-700'}`}>
                        <div className="flex items-center gap-3">
                          <span className={`text-sm ${isExpired ? 'text-red-300' : 'text-gray-200'}`}>
                            {c.verified ? '✓' : '○'} {c.certification.name}
                          </span>
                          <span className="text-xs text-gray-500">{c.certification.issuer}</span>
                        </div>
                        <div className="text-right">
                          <p className={`text-xs ${isExpired ? 'text-red-400 font-medium' : isExpiringSoon ? 'text-amber-400' : 'text-gray-400'}`}>
                            {isExpired ? 'Expired' : `Expires ${expiryDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`}
                          </p>
                          {isExpiringSoon && !isExpired && (
                            <p className="text-xs text-amber-500">{daysLeft}d left</p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Badges */}
            {badges.length > 0 && (
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <h2 className="text-sm font-semibold text-white mb-4">Site Badges</h2>
                <div className="flex flex-wrap gap-3">
                  {badges.map((b, i) => (
                    <div key={i} className="flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2">
                      <span className="text-xs font-semibold text-indigo-400">{b.badge.site_type.slice(0,2).toUpperCase()}</span>
                      <div>
                        <p className="text-sm font-medium text-white">{b.badge.name}</p>
                        <p className="text-xs text-gray-500">{b.badge.client} · {b.badge.site_type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Stage + Assignment + Pay */}
          <div className="space-y-6">
            {/* Training Stage */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-white mb-4">Training Stage</h2>
              <div className="space-y-2">
                {TRAINING_STAGES.map((stage, idx) => {
                  const isPast = idx < stageIndex
                  const isCurrent = idx === stageIndex
                  const isFuture = idx > stageIndex
                  return (
                    <div key={stage} className={`flex items-center gap-3 py-2 px-3 rounded-lg ${isCurrent ? 'bg-sky-950/40 border border-sky-800' : 'bg-transparent'}`}>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${isPast ? 'bg-green-800 text-green-300' : isCurrent ? 'bg-sky-600 text-white' : 'bg-gray-800 text-gray-600'}`}>
                        {isPast ? '✓' : idx + 1}
                      </div>
                      <span className={`text-sm ${isCurrent ? 'text-white font-medium' : isPast ? 'text-gray-500' : 'text-gray-600'}`}>
                        {STAGE_LABELS[stage]}
                      </span>
                      {isCurrent && <span className="ml-auto text-xs text-sky-400 font-medium">Current</span>}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Current Assignment */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-white mb-3">Current Assignment</h2>
              {assignment ? (
                <div>
                  <Link href={`/projects/${assignment.project.id}`} className="block p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                    <p className="text-sm font-medium text-white">{assignment.project.name}</p>
                    <p className="text-xs text-gray-400 mt-1">📍 {assignment.project.location}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">
                        {new Date(assignment.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} –{' '}
                        {new Date(assignment.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      {assignment.status === 'rolling_off' && (
                        <span className="text-xs text-amber-400 font-medium">Rolling off</span>
                      )}
                    </div>
                  </Link>
                </div>
              ) : (
                <div className="p-3 bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-400">No active assignment</p>
                  {tech.deployability_status === 'ready_now' && (
                    <p className="text-xs text-green-400 mt-1">Ready for immediate deployment</p>
                  )}
                </div>
              )}
            </div>

            {/* Pay Snapshot */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-white mb-3">Pay Snapshot</h2>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Rate</p>
                  <p className="text-lg font-bold text-white">${tech.pay_rate}<span className="text-xs text-gray-500 font-normal">/hr</span></p>
                </div>
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Per Diem</p>
                  <p className="text-lg font-bold text-white">${tech.per_diem_rate}<span className="text-xs text-gray-500 font-normal">/day</span></p>
                </div>
              </div>
              {hours.length > 0 ? (
                <div>
                  <p className="text-xs text-gray-500 mb-2">Last 4 weeks</p>
                  <div className="space-y-2">
                    {hours.map((h, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-gray-400 text-xs">
                          {new Date(h.week_start).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                        <span className="text-xs text-gray-500">{h.regular_hours}h{h.overtime_hours > 0 ? ` +${h.overtime_hours}OT` : ''}</span>
                        <span className="text-sm font-medium text-white">${h.pay_estimate.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-800 mt-3 pt-3 flex justify-between">
                    <span className="text-xs text-gray-500">{totalHours}h total</span>
                    <span className="text-sm font-bold text-green-400">${totalPay.toLocaleString()}</span>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-gray-500">No hours recorded yet</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
