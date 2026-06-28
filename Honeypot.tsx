import { motion } from 'framer-motion';
import { useApp } from '../store/AppContext';
import { PageHeader, ScoreRing, Badge, ProgressBar, EmptyState } from '../components/ui';
import { Shield, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

export function Honeypot() {
  const { scores, candidates, hasAnalyzed, selectCandidate, navigate } = useApp();

  if (!hasAnalyzed) {
    return (
      <div className="p-6">
        <PageHeader title="Honeypot Detection" subtitle="MODULE 10" icon={<Shield size={20} />} />
        <EmptyState title="No Analysis Yet" description="Analyze a job description first." icon={<Shield size={24} />}
          action={<button onClick={() => navigate('dashboard')} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium">Go to Dashboard</button>} />
      </div>
    );
  }

  const sorted = [...scores].sort((a, b) => b.honeypotProbability - a.honeypotProbability);
  const flagged = sorted.filter(s => s.honeypotProbability > 30);
  const clean = sorted.filter(s => s.honeypotProbability <= 30);

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Honeypot Detection Center"
        subtitle="MODULE 10 — Detecting keyword stuffing, fake expertise, and inflated profiles"
        icon={<Shield size={20} />}
      />

      {/* Alert Banner */}
      {flagged.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-accent-rose/10 border border-accent-rose/20 rounded-xl p-4 mb-6"
        >
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle size={16} className="text-accent-rose" />
            <span className="text-sm font-bold text-accent-rose">{flagged.length} Candidate{flagged.length > 1 ? 's' : ''} Flagged</span>
          </div>
          <p className="text-xs text-surface-600">
            These candidates show signs of keyword stuffing, inflated expertise claims, or profile inconsistencies.
            They have been automatically down-ranked in the final results.
          </p>
        </motion.div>
      )}

      {/* Detection Criteria */}
      <div className="glass rounded-xl p-5 mb-6">
        <h2 className="text-sm font-semibold text-surface-800 mb-3">Detection Criteria</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {[
            '🔍 Keyword stuffing detection',
            '⏰ Impossible timelines',
            '🎯 Unrealistic skill claims',
            '📊 Inconsistent history',
            '🤖 Suspicious combinations',
            '🔒 Low verification signals'
          ].map((criteria, i) => (
            <div key={i} className="text-[10px] text-surface-600 bg-surface-100/30 rounded-lg p-2">
              {criteria}
            </div>
          ))}
        </div>
      </div>

      {/* Flagged Candidates */}
      {flagged.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-accent-rose mb-3 flex items-center gap-2">
            <XCircle size={14} />
            Flagged Profiles ({flagged.length})
          </h2>
          <div className="space-y-3">
            {flagged.map((score, i) => {
              const candidate = candidates.find(c => c.id === score.candidateId)!;
              return (
                <motion.div
                  key={score.candidateId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-xl p-4 border-accent-rose/20 cursor-pointer hover:bg-surface-200/20"
                  onClick={() => selectCandidate(score.candidateId)}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{candidate.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-surface-800">{candidate.name}</span>
                        <Badge variant="danger">⚠️ Honeypot Risk: {score.honeypotProbability}%</Badge>
                      </div>
                      <div className="text-xs text-surface-500 mb-3">{candidate.currentTitle} · {candidate.currentCompany}</div>

                      {/* Red Flags Detail */}
                      <div className="bg-accent-rose/5 rounded-lg p-3 space-y-2">
                        {candidate.skills.filter(s => s.proficiency === 'Expert').length >= 5 &&
                          candidate.yearsOfExperience <= 4 && (
                          <div className="flex items-start gap-2 text-[10px] text-surface-600">
                            <span className="text-accent-rose mt-0.5 shrink-0">🔴</span>
                            Claims {candidate.skills.filter(s => s.proficiency === 'Expert').length} expert-level skills with only {candidate.yearsOfExperience} years of experience — unlikely
                          </div>
                        )}
                        {candidate.skills.filter(s => s.proficiency === 'Expert' && s.endorsements < 10).length >= 2 && (
                          <div className="flex items-start gap-2 text-[10px] text-surface-600">
                            <span className="text-accent-rose mt-0.5 shrink-0">🔴</span>
                            Multiple "expert" skills with fewer than 10 endorsements — low social proof
                          </div>
                        )}
                        {candidate.skills.filter(s => s.proficiency === 'Expert' && s.durationYears <= 1).length >= 2 && (
                          <div className="flex items-start gap-2 text-[10px] text-surface-600">
                            <span className="text-accent-rose mt-0.5 shrink-0">🔴</span>
                            Expert claims with ≤1 year experience — impossible mastery timeline
                          </div>
                        )}
                        {candidate.signals.githubActivityScore < 30 && (
                          <div className="flex items-start gap-2 text-[10px] text-surface-600">
                            <span className="text-accent-amber mt-0.5 shrink-0">🟡</span>
                            Low GitHub activity ({candidate.signals.githubActivityScore}/100) despite claiming technical expertise
                          </div>
                        )}
                        {!candidate.signals.linkedinConnected && (
                          <div className="flex items-start gap-2 text-[10px] text-surface-600">
                            <span className="text-accent-amber mt-0.5 shrink-0">🟡</span>
                            LinkedIn not connected — limited verification
                          </div>
                        )}
                        {candidate.signals.profileCompleteness < 70 && (
                          <div className="flex items-start gap-2 text-[10px] text-surface-600">
                            <span className="text-accent-amber mt-0.5 shrink-0">🟡</span>
                            Low profile completeness ({candidate.signals.profileCompleteness}%) — incomplete data
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 mt-3">
                        <span className="text-[10px] text-surface-500">Penalty Applied:</span>
                        <span className="text-[10px] font-bold text-accent-rose">-{Math.round(score.penaltyScore)} points</span>
                      </div>
                    </div>

                    <div className="text-center">
                      <ScoreRing score={score.honeypotProbability} size={52} strokeWidth={4} color="#f43f5e" />
                      <div className="text-[10px] text-accent-rose mt-1">Risk Score</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Clean Candidates */}
      <div>
        <h2 className="text-sm font-semibold text-accent-emerald mb-3 flex items-center gap-2">
          <CheckCircle size={14} />
          Verified Clean ({clean.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {clean.map((score, i) => {
            const candidate = candidates.find(c => c.id === score.candidateId)!;
            return (
              <motion.div
                key={score.candidateId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="glass rounded-xl p-3 cursor-pointer hover:bg-surface-200/20"
                onClick={() => selectCandidate(score.candidateId)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{candidate.avatar}</span>
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-surface-800">{candidate.name}</div>
                    <div className="text-[10px] text-surface-500">{candidate.currentTitle}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-bold text-accent-emerald">{score.honeypotProbability}%</div>
                    <div className="text-[8px] text-surface-500">Risk</div>
                  </div>
                </div>
                <div className="mt-2">
                  <ProgressBar value={100 - score.honeypotProbability} height={3} color="#10b981" />
                  <div className="text-[9px] text-accent-emerald mt-1">Trust: {score.trustScore}%</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
