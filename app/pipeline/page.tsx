import Link from 'next/link'
import { seedData } from '@/lib/data/seed'
import type { TrainingStage, Technician } from '@/lib/types'

const STAGES: { key: TrainingStage; label: string; description: string; action: string }[] = [
  { key: 'sourced', label: 'Sourced', description: 'In talent pool', action: 'Schedule screening' },
  { key: 'screened', label: 'Screened', description: 'Passed initial review', action: 'Begin onboarding' },
  { key: 'in_training', label: 'In Training', description: 'Actively training', action: 'Check progress' },
  { key: 'training_completed', label: 'Training Completed', description: 'Ready for placement', action: 'Assign to project' },
  { key: 'awaiting_assignment', label: 'Awaiting Assignment', description: 'Cleared, waiting', action: 'Find project fit' },
  { key: 'active', label: 'Active / Deployed', description: 'On project', action: 'Monitor deployment' },
  { key: 'ready_for_upskilling', label: 'Upskilling', description: 'Expanding skills', action: 'Assign training' },
]

function getRecommendedAction(tech: Technician): string {
  if (tech.id === 'tech-felix') return 'Update BICSI Cert — required for placement'
  if (tech.deployability_status === 'rolling_off_soon') return 'Find next project — rolling off soon'
  if (tech.deployability_status === 'ready_now') return 'Assign to Phoenix Phase 1'
  if (tech.training_stage === 'in_training') return 'Complete training — est. 2 weeks remaining'
  if (tech.training_stage === 'training_completed') return 'Ready for assignment — no blockers'
  if (tech.training_stage === 'active') return 'Monitor project progress'
  return 'Review status'
}

function getDeployabilityDot(status: string) {
  const map: Record<string, string> = {
    ready_now: 'bg-green-400',
    missing_cert: 'bg-red-400',
    missing_docs: 'bg-red-400',
    in_training: 'bg-gray-400',
    currently_assigned: 'bg-blue-400',
    rolling_off_soon: 'bg-amber-400',
    inactive: 'bg-gray-500',
  }
  return map[status] ?? 'bg-gray-400'
}

function DeployPill({ status }: { status: string }) {
  const configs: Record<string, { label: string; classes: string }> = {
    ready_now: { label: 'Ready Now', classes: 'bg-green-900/40 text-green-400 border-green-800' },
    missing_cert: { label: 'Missing Cert', classes: 'bg-red-900/40 text-red-400 border-red-800' },
    missing_docs: { label: 'Missing Docs', classes: 'bg-red-900/40 text-red-400 border-red-800' },
    in_training: { label: 'In Training', classes: 'bg-gray-800 text-gray-400 border-gray-700' },
    currently_assigned: { label: 'Assigned', classes: 'bg-blue-900/40 text-blue-400 border-blue-800' },
    rolling_off_soon: { label: 'Rolling Off Soon', classes: 'bg-amber-900/40 text-amber-400 border-amber-800' },
    inactive: { label: 'Inactive', classes: 'bg-gray-800 text-gray-500 border-gray-700' },
  }
  const cfg = configs[status] ?? { label: status, classes: 'bg-gray-800 text-gray-400 border-gray-700' }
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${cfg.classes}`}>
      <span className={`w-1 h-1 rounded-full ${getDeployabilityDot(status)}`} />
      {cfg.label}
    </span>
  )
}

export default function PipelinePage() {
  const { technicians } = seedData

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Nav */}
      <nav className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="font-bold text-sky-400 text-lg tracking-tight">Pro-Tech</Link>
            <div className="flex items-center gap-1">
              <Link href="/" className="px-3 py-1.5 text-sm text-gray-400 hover:text-white rounded-md transition-colors">Dashboard</Link>
              <Link href="/pipeline" className="px-3 py-1.5 text-sm font-medium text-white bg-gray-800 rounded-md">Pipeline</Link>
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
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Training Pipeline</h1>
          <p className="text-gray-400 text-sm mt-1">Track every technician from sourcing to deployment</p>
        </div>

        {/* Summary counts */}
        <div className="flex flex-wrap gap-3 mb-8">
          {STAGES.map(stage => {
            const count = technicians.filter(t => t.training_stage === stage.key).length
            return (
              <div key={stage.key} className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${count > 0 ? 'bg-gray-900 border-gray-700' : 'bg-gray-900/40 border-gray-800'}`}>
                <span className="text-sm font-medium text-gray-300">{stage.label}</span>
                <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${count > 0 ? 'bg-sky-900 text-sky-300' : 'bg-gray-800 text-gray-600'}`}>{count}</span>
              </div>
            )
          })}
        </div>

        {/* Stage sections */}
        <div className="space-y-6">
          {STAGES.map(stage => {
            const stageTechs = technicians.filter(t => t.training_stage === stage.key)
            if (stageTechs.length === 0) return null

            return (
              <div key={stage.key} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                {/* Stage header */}
                <div className="px-5 py-3.5 border-b border-gray-800 flex items-center justify-between bg-gray-900/80">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{stage.label}</span>
                      <span className="text-xs font-bold bg-sky-900/70 text-sky-300 px-2 py-0.5 rounded-full">{stageTechs.length}</span>
                    </div>
                    <span className="text-xs text-gray-500">{stage.description}</span>
                  </div>
                </div>

                {/* Workers in this stage */}
                <div className="divide-y divide-gray-800/60">
                  {stageTechs.map(tech => {
                    const action = getRecommendedAction(tech)
                    const assignment = seedData.assignments.find(a => a.technician_id === tech.id && a.status !== 'completed')
                    const project = assignment ? seedData.projects.find(p => p.id === assignment.project_id) : null

                    return (
                      <Link
                        key={tech.id}
                        href={`/technicians/${tech.id}`}
                        className="flex items-center gap-4 px-5 py-4 hover:bg-gray-800/40 transition-colors"
                      >
                        {/* Avatar */}
                        <div className="w-9 h-9 rounded-full bg-sky-900 text-sky-300 font-semibold text-sm flex items-center justify-center flex-shrink-0">
                          {tech.avatar_initials}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-white">{tech.name}</span>
                            <span className="text-xs text-gray-500 capitalize">{tech.role.replace('_', ' ')}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs text-gray-400">{tech.location}</span>
                            {project && (
                              <>
                                <span className="text-gray-700">·</span>
                                <span className="text-xs text-gray-400">{project.name}</span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Deployability */}
                        <DeployPill status={tech.deployability_status} />

                        {/* Recommended action */}
                        <div className="hidden md:flex items-center gap-2 min-w-[260px]">
                          <span className="text-xs text-gray-600">→</span>
                          <span className={`text-xs ${tech.id === 'tech-felix' ? 'text-red-400' : tech.deployability_status === 'ready_now' ? 'text-green-400' : 'text-gray-400'}`}>
                            {action}
                          </span>
                        </div>

                        <span className="text-gray-700">›</span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}
