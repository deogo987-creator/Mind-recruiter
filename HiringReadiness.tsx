import { motion } from 'framer-motion';
import { useApp } from '../store/AppContext';
import { PageHeader, ScoreRing, Badge, ProgressBar, EmptyState } from '../components/ui';
import { Clock, CheckCircle, Zap } from 'lucide-react';

export function HiringReadiness() {
  const { scores, candidates, hasAnalyzed, selectCandidate, navigate } = useApp();

  if (!hasAnalyzed) {
    return (
      <div className="p-6">
        <PageHeader title="Hiring Readiness" subtitle="MODULE 7" icon={<Clock size={20} />} />
        <EmptyState title="No Analysis Yet" description="Analyze a job description first." icon={<Clock size={24} />}
          action={<button onClick={() => navigate('dashboard')} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium">Go to Dashboard</button>} />
      </div>
    );
  }

  const sorted = [...scores].sort((a, b) => b.hiringReadiness - a.hiringReadiness);

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Hiring Readiness Analytics"
        subtitle="MODULE 7 — Who is ready to join and likely to accept?"
        icon={<Clock size={20} />}
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-2xl font-black text-accent-emerald">
            {scores.filter(s => {
              const c = candidates.find(c => c.id === s.candidateId)!;
              return c.signals.openToWork;
            }).length}
          </div>
          <div className="text-xs text-surface-500">Open to Work</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-2xl font-black text-accent-cyan">
            {scores.filter(s => {
              const c = candidates.find(c => c.id === s.candidateId)!;
              return c.signals.noticePeriodDays <= 30;
            }).length}
          </div>
          <div className="text-xs text-surface-500">≤30 Day Notice</div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-2xl font-black text-accent-violet">
            {scores.filter(s => s.hiringReadiness >= 70).length}
          </div>
          <div className="text-xs text-surface-500">Highly Ready</div>
        </div>
      </div>

      {/* Readiness Cards */}
      <div className="space-y-3">
        {sorted.map((score, i) => {
          const candidate = candidates.find(c => c.id === score.candidateId)!;
          const s = candidate.signals;

          return (
            <motion.div
              key={score.candidateId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="glass rounded-xl p-4 cursor-pointer hover:border-brand-500/30 transition-colors"
              onClick={() => selectCandidate(score.candidateId)}
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">{candidate.avatar}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-surface-800">{candidate.name}</span>
                    {s.openToWork && <Badge variant="success">Open to Work</Badge>}
                    {s.noticePeriodDays <= 15 && <Badge variant="info">Immediate</Badge>}
                    {s.recruiterResponseRate >= 80 && <Badge variant="purple">Responsive</Badge>}
                  </div>
                  <div className="text-[10px] text-surface-500">{candidate.currentTitle}</div>
                </div>

                <div className="hidden md:grid grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-xs font-bold text-surface-800">{s.noticePeriodDays}d</div>
                    <div className="text-[9px] text-surface-500">Notice</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-bold text-surface-800">{s.recruiterResponseRate}%</div>
                    <div className="text-[9px] text-surface-500">Response</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-bold text-surface-800">{s.avgResponseTimeHours}h</div>
                    <div className="text-[9px] text-surface-500">Avg Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-bold text-surface-800">{s.interviewCompletionRate}%</div>
                    <div className="text-[9px] text-surface-500">Completion</div>
                  </div>
                </div>

                <ScoreRing score={score.hiringReadiness} size={48} strokeWidth={4} label="Ready" />

                <div className="flex items-center">
                  {score.hiringReadiness >= 70 ? (
                    <CheckCircle size={16} className="text-accent-emerald" />
                  ) : score.hiringReadiness >= 40 ? (
                    <Zap size={16} className="text-accent-amber" />
                  ) : (
                    <Clock size={16} className="text-surface-500" />
                  )}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2">
                {[
                  { label: 'Response Rate', value: s.recruiterResponseRate },
                  { label: 'Interview Completion', value: s.interviewCompletionRate },
                  { label: 'Offer Acceptance', value: s.offerAcceptanceRate },
                  { label: 'Profile Completeness', value: s.profileCompleteness }
                ].map((item, j) => (
                  <div key={j}>
                    <div className="flex justify-between text-[9px] text-surface-500 mb-0.5">
                      <span>{item.label}</span>
                      <span>{item.value}%</span>
                    </div>
                    <ProgressBar value={item.value} height={3} />
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
