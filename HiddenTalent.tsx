import { motion } from 'framer-motion';
import { useApp } from '../store/AppContext';
import { PageHeader, ScoreRing, Badge, EmptyState } from '../components/ui';
import { Search, ArrowRight, AlertTriangle, Sparkles } from 'lucide-react';

export function HiddenTalent() {
  const { scores, candidates, hasAnalyzed, selectCandidate, navigate } = useApp();

  if (!hasAnalyzed) {
    return (
      <div className="p-6">
        <PageHeader title="Hidden Talent Discovery" subtitle="MODULE 11 — Find candidates ATS systems miss" icon={<Search size={20} />} />
        <EmptyState title="No Analysis Yet" description="Analyze a job description first." icon={<Search size={24} />}
          action={<button onClick={() => navigate('dashboard')} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium">Go to Dashboard</button>} />
      </div>
    );
  }

  const hiddenGems = scores.filter(s => s.isHiddenTalent);
  const atsDiscrepancies = scores
    .map(s => ({ ...s, diff: s.atsRank - s.recruiterMindRank }))
    .filter(s => Math.abs(s.diff) >= 2)
    .sort((a, b) => b.diff - a.diff);

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Hidden Talent Discovery"
        subtitle="MODULE 11 — Candidates that ATS systems miss but elite recruiters wouldn't"
        icon={<Search size={20} />}
      />

      {/* Flagship Feature Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-brand-600/15 to-accent-cyan/15 border border-brand-500/20 rounded-xl p-5 mb-6"
      >
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={16} className="text-brand-400" />
          <span className="text-sm font-bold text-brand-300">🏆 Flagship Feature — ATS vs RecruiterMind</span>
        </div>
        <p className="text-xs text-surface-600">
          Traditional ATS systems rank by keyword matching. RecruiterMind uses 12 AI engines to understand
          candidates holistically — revealing talent that keyword-based systems consistently miss.
        </p>
        <div className="flex gap-4 mt-3">
          <div className="text-center">
            <div className="text-2xl font-black text-accent-cyan">{hiddenGems.length}</div>
            <div className="text-[10px] text-surface-500">Hidden Gems Found</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-accent-amber">{atsDiscrepancies.length}</div>
            <div className="text-[10px] text-surface-500">Ranking Discrepancies</div>
          </div>
        </div>
      </motion.div>

      {/* Hidden Gems */}
      {hiddenGems.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-surface-800 mb-3 flex items-center gap-2">
            <Search size={14} className="text-accent-cyan" />
            Hidden Gems — Candidates ATS Would Miss
          </h2>
          <div className="space-y-3">
            {hiddenGems.map((score, i) => {
              const candidate = candidates.find(c => c.id === score.candidateId)!;
              return (
                <motion.div
                  key={score.candidateId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-xl p-5 cursor-pointer hover:border-brand-500/30 transition-colors"
                  onClick={() => selectCandidate(score.candidateId)}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{candidate.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-surface-800">{candidate.name}</span>
                        <Badge variant="info">🔍 Hidden Gem</Badge>
                      </div>
                      <div className="text-xs text-surface-500 mb-3">
                        {candidate.currentTitle} · {candidate.currentCompany} · {candidate.yearsOfExperience}y
                      </div>

                      {/* ATS vs RM comparison */}
                      <div className="flex items-center gap-6 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="bg-accent-rose/10 border border-accent-rose/20 rounded-lg px-3 py-2 text-center">
                            <div className="text-[10px] text-accent-rose">ATS Rank</div>
                            <div className="text-lg font-black text-accent-rose">#{score.atsRank}</div>
                          </div>
                          <ArrowRight size={16} className="text-surface-500" />
                          <div className="bg-accent-emerald/10 border border-accent-emerald/20 rounded-lg px-3 py-2 text-center">
                            <div className="text-[10px] text-accent-emerald">RM Rank</div>
                            <div className="text-lg font-black text-accent-emerald">#{score.recruiterMindRank}</div>
                          </div>
                          <div className="text-xs font-bold text-accent-cyan">
                            ↑ {score.atsRank - score.recruiterMindRank} positions
                          </div>
                        </div>

                        <ScoreRing score={score.finalScore} size={52} strokeWidth={4} />
                      </div>

                      {/* Reasons */}
                      <div className="bg-surface-100/50 rounded-lg p-3">
                        <div className="text-[10px] font-semibold text-brand-400 mb-1">Why ATS missed this candidate:</div>
                        <ul className="space-y-0.5">
                          {score.hiddenTalentReasons.map((reason, j) => (
                            <li key={j} className="text-[10px] text-surface-600 flex items-start gap-1.5">
                              <span className="text-accent-emerald mt-0.5">✓</span>
                              {reason}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* All ATS Discrepancies */}
      <div>
        <h2 className="text-sm font-semibold text-surface-800 mb-3 flex items-center gap-2">
          <AlertTriangle size={14} className="text-accent-amber" />
          All ATS Ranking Discrepancies
        </h2>
        <div className="glass rounded-xl overflow-hidden">
          <div className="grid grid-cols-6 gap-3 px-4 py-2 border-b border-surface-300/30 text-[10px] text-surface-500 font-semibold uppercase tracking-wide">
            <div className="col-span-2">Candidate</div>
            <div className="text-center">ATS Rank</div>
            <div className="text-center">RM Rank</div>
            <div className="text-center">Difference</div>
            <div className="text-center">Score</div>
          </div>
          {atsDiscrepancies.map((score, i) => {
            const candidate = candidates.find(c => c.id === score.candidateId)!;
            const diff = score.diff;
            return (
              <motion.div
                key={score.candidateId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className={`grid grid-cols-6 gap-3 px-4 py-3 items-center cursor-pointer hover:bg-surface-200/20 transition-colors ${
                  i % 2 === 0 ? 'bg-surface-100/10' : ''
                }`}
                onClick={() => selectCandidate(score.candidateId)}
              >
                <div className="col-span-2 flex items-center gap-2">
                  <span className="text-lg">{candidate.avatar}</span>
                  <div>
                    <div className="text-xs font-medium text-surface-800">{candidate.name}</div>
                    <div className="text-[10px] text-surface-500">{candidate.currentTitle}</div>
                  </div>
                </div>
                <div className="text-center text-xs text-surface-600">#{score.atsRank}</div>
                <div className="text-center text-xs font-semibold text-brand-400">#{score.recruiterMindRank}</div>
                <div className="text-center">
                  <Badge variant={diff > 0 ? 'success' : diff < 0 ? 'warning' : 'default'}>
                    {diff > 0 ? `↑${diff}` : diff < 0 ? `↓${Math.abs(diff)}` : '—'}
                  </Badge>
                </div>
                <div className="text-center">
                  <ScoreRing score={score.finalScore} size={32} strokeWidth={2} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
