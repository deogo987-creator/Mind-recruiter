import { motion } from 'framer-motion';
import { useApp } from '../store/AppContext';
import { PageHeader, ScoreRing, Badge, ProgressBar, EmptyState } from '../components/ui';
import { GitCompare, X } from 'lucide-react';

export function Comparison() {
  const { comparisonIds, getCandidateById, getScoreById, toggleComparison, navigate } = useApp();

  if (comparisonIds.length < 2) {
    return (
      <div className="p-6">
        <PageHeader title="Candidate Comparison" subtitle="Compare candidates side by side" icon={<GitCompare size={20} />} />
        <EmptyState
          title="Select Candidates to Compare"
          description="Add at least 2 candidates from the Rankings page using the compare button."
          icon={<GitCompare size={24} />}
          action={<button onClick={() => navigate('rankings')} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium">Go to Rankings</button>}
        />
      </div>
    );
  }

  const comparisons = comparisonIds.map(id => ({
    candidate: getCandidateById(id)!,
    score: getScoreById(id)!
  })).filter(c => c.candidate && c.score);

  const dimensions = [
    { label: 'Overall Score', key: 'finalScore' },
    { label: 'Job Relevance', key: 'jobRelevance' },
    { label: 'Skill Evidence', key: 'skillEvidence' },
    { label: 'Career Momentum', key: 'careerMomentum' },
    { label: 'Recruiter Interest', key: 'recruiterInterest' },
    { label: 'Hiring Readiness', key: 'hiringReadiness' },
    { label: 'Builder Intelligence', key: 'builderIntelligence' },
    { label: 'Trust Score', key: 'trustScore' },
    { label: 'Honeypot Risk', key: 'honeypotProbability' }
  ] as const;

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Candidate Comparison"
        subtitle={`Comparing ${comparisons.length} candidates side by side`}
        icon={<GitCompare size={20} />}
      />

      {/* Header Cards */}
      <div className="grid gap-4 mb-6" style={{ gridTemplateColumns: `200px repeat(${comparisons.length}, 1fr)` }}>
        <div /> {/* spacer */}
        {comparisons.map(({ candidate, score }) => (
          <motion.div
            key={candidate.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl p-4 text-center relative"
          >
            <button
              onClick={() => toggleComparison(candidate.id)}
              className="absolute top-2 right-2 p-1 rounded text-surface-500 hover:text-surface-700 hover:bg-surface-200/50"
            >
              <X size={12} />
            </button>
            <div className="text-3xl mb-2">{candidate.avatar}</div>
            <div className="text-sm font-semibold text-surface-800">{candidate.name}</div>
            <div className="text-[10px] text-surface-500 mb-3">{candidate.currentTitle}</div>
            <ScoreRing score={score.finalScore} size={56} strokeWidth={4} />
            <div className="text-[10px] text-surface-500 mt-1">Rank #{score.recruiterMindRank}</div>
          </motion.div>
        ))}
      </div>

      {/* Comparison Grid */}
      <div className="glass rounded-xl overflow-hidden">
        {dimensions.map((dim, i) => {
          const values = comparisons.map(c => (c.score as any)[dim.key] as number);
          const maxVal = Math.max(...values);
          const isRisk = dim.key === 'honeypotProbability';

          return (
            <div
              key={dim.key}
              className={`grid items-center gap-4 px-4 py-3 ${
                i % 2 === 0 ? 'bg-surface-100/20' : ''
              } border-b border-surface-300/20`}
              style={{ gridTemplateColumns: `200px repeat(${comparisons.length}, 1fr)` }}
            >
              <div className="text-xs font-medium text-surface-600">{dim.label}</div>
              {comparisons.map(({ candidate, score }) => {
                const val = (score as any)[dim.key] as number;
                const isBest = !isRisk ? val === maxVal : val === Math.min(...values);
                return (
                  <div key={candidate.id} className="flex items-center gap-2">
                    <ProgressBar
                      value={val}
                      height={6}
                      color={isRisk
                        ? (val > 40 ? '#f43f5e' : val > 20 ? '#f59e0b' : '#10b981')
                        : undefined
                      }
                      className="flex-1"
                    />
                    <span className={`text-xs font-bold w-10 text-right ${
                      isBest ? (isRisk ? 'text-accent-emerald' : 'text-accent-emerald') : 'text-surface-600'
                    }`}>
                      {val}%
                    </span>
                    {isBest && <Badge variant="success" className="text-[8px]">Best</Badge>}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Experience Comparison */}
      <div className="grid gap-4 mt-4" style={{ gridTemplateColumns: `repeat(${comparisons.length}, 1fr)` }}>
        {comparisons.map(({ candidate, score }) => (
          <div key={candidate.id} className="glass rounded-xl p-4">
            <h3 className="text-xs font-semibold text-surface-700 mb-2">{candidate.name} — Quick Facts</h3>
            <div className="space-y-1 text-[10px] text-surface-600">
              <div>📍 {candidate.location}</div>
              <div>🏢 {candidate.currentCompany} ({candidate.companySize})</div>
              <div>📅 {candidate.yearsOfExperience} years experience</div>
              <div>💰 {candidate.signals.salaryExpectation}</div>
              <div>⏰ {candidate.signals.noticePeriodDays} day notice</div>
              <div>🐙 GitHub: {candidate.signals.githubActivityScore}/100</div>
              <div>📊 Confidence: {score.confidence}%</div>
            </div>
            <div className="mt-3 pt-2 border-t border-surface-300/30">
              <div className="text-[10px] font-medium text-surface-700 mb-1">Top Skills:</div>
              <div className="flex flex-wrap gap-1">
                {candidate.skills.slice(0, 4).map((s, i) => (
                  <Badge key={i} variant="info">{s.name}</Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
