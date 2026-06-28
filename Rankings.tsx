import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../store/AppContext';
import { PageHeader, ScoreRing, Badge, ProgressBar, EmptyState } from '../components/ui';
import {
  Users, ChevronDown, ChevronUp, ArrowUpDown, ExternalLink,
  GitCompare, Search, Star, Zap
} from 'lucide-react';

export function Rankings() {
  const { scores, candidates, hasAnalyzed, selectCandidate, toggleComparison, comparisonIds, navigate } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'final' | 'relevance' | 'evidence' | 'momentum' | 'builder'>('final');
  const [filterText, setFilterText] = useState('');

  if (!hasAnalyzed) {
    return (
      <div className="p-6">
        <PageHeader title="Candidate Rankings" subtitle="AI-powered candidate ranking" icon={<Users size={20} />} />
        <EmptyState
          title="No Analysis Yet"
          description="Analyze a job description first to see ranked candidates."
          icon={<Users size={24} />}
          action={<button onClick={() => navigate('dashboard')} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium">Go to Dashboard</button>}
        />
      </div>
    );
  }

  const sortedScores = [...scores].sort((a, b) => {
    switch (sortBy) {
      case 'relevance': return b.jobRelevance - a.jobRelevance;
      case 'evidence': return b.skillEvidence - a.skillEvidence;
      case 'momentum': return b.careerMomentum - a.careerMomentum;
      case 'builder': return b.builderIntelligence - a.builderIntelligence;
      default: return b.finalScore - a.finalScore;
    }
  }).filter(s => {
    if (!filterText) return true;
    const c = candidates.find(c => c.id === s.candidateId)!;
    return c.name.toLowerCase().includes(filterText.toLowerCase()) ||
      c.currentTitle.toLowerCase().includes(filterText.toLowerCase());
  });

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Candidate Rankings"
        subtitle={`${scores.length} candidates ranked by RecruiterMind AI`}
        icon={<Users size={20} />}
        action={
          comparisonIds.length >= 2 ? (
            <button
              onClick={() => navigate('comparison')}
              className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-500"
            >
              <GitCompare size={14} />
              Compare ({comparisonIds.length})
            </button>
          ) : undefined
        }
      />

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
          <input
            type="text"
            value={filterText}
            onChange={e => setFilterText(e.target.value)}
            placeholder="Filter candidates..."
            className="w-full pl-9 pr-3 py-2 bg-surface-100 border border-surface-300/50 rounded-lg text-sm text-surface-800 placeholder-surface-500 focus:outline-none focus:border-brand-500/50"
          />
        </div>

        <div className="flex items-center gap-1 bg-surface-100 rounded-lg border border-surface-300/50 p-0.5">
          {[
            { key: 'final', label: 'Overall' },
            { key: 'relevance', label: 'Relevance' },
            { key: 'evidence', label: 'Evidence' },
            { key: 'momentum', label: 'Momentum' },
            { key: 'builder', label: 'Builder' }
          ].map(s => (
            <button
              key={s.key}
              onClick={() => setSortBy(s.key as typeof sortBy)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                sortBy === s.key
                  ? 'bg-brand-600 text-white'
                  : 'text-surface-600 hover:text-surface-800'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <button className="flex items-center gap-1 px-3 py-2 text-xs text-surface-600 hover:text-surface-800">
          <ArrowUpDown size={12} />
          Sort
        </button>
      </div>

      {/* Rankings List */}
      <div className="space-y-2">
        {sortedScores.map((score, index) => {
          const candidate = candidates.find(c => c.id === score.candidateId)!;
          const isExpanded = expandedId === score.candidateId;
          const isComparing = comparisonIds.includes(score.candidateId);
          const rankChange = score.atsRank - score.recruiterMindRank;

          return (
            <motion.div
              key={score.candidateId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              className={`glass rounded-xl overflow-hidden transition-all ${
                isComparing ? 'ring-2 ring-brand-500/40' : ''
              } ${score.honeypotProbability > 40 ? 'ring-1 ring-accent-rose/30' : ''}`}
            >
              {/* Main Row */}
              <div
                className="flex items-center gap-3 p-4 cursor-pointer hover:bg-surface-200/20 transition-colors"
                onClick={() => setExpandedId(isExpanded ? null : score.candidateId)}
              >
                {/* Rank */}
                <div className="flex flex-col items-center gap-0.5 w-10 shrink-0">
                  <div className={`text-lg font-black ${index < 3 ? 'text-brand-400' : 'text-surface-500'}`}>
                    #{index + 1}
                  </div>
                  {rankChange > 2 && (
                    <Badge variant="success" className="text-[8px]">↑{rankChange} vs ATS</Badge>
                  )}
                  {rankChange < -2 && (
                    <Badge variant="warning" className="text-[8px]">↓{Math.abs(rankChange)} vs ATS</Badge>
                  )}
                </div>

                {/* Avatar & Info */}
                <div className="text-3xl">{candidate.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-surface-800">{candidate.name}</span>
                    {score.isHiddenTalent && <Badge variant="info">🔍 Hidden Gem</Badge>}
                    {score.honeypotProbability > 40 && <Badge variant="danger">⚠️ Risk</Badge>}
                    {candidate.signals.openToWork && <Badge variant="success">Open to Work</Badge>}
                  </div>
                  <div className="text-xs text-surface-500 truncate">
                    {candidate.currentTitle} · {candidate.currentCompany} · {candidate.yearsOfExperience}y exp · {candidate.location}
                  </div>
                </div>

                {/* Score Rings */}
                <div className="hidden md:flex items-center gap-3">
                  <ScoreRing score={score.jobRelevance} size={36} strokeWidth={3} label="Fit" />
                  <ScoreRing score={score.skillEvidence} size={36} strokeWidth={3} label="Evidence" />
                  <ScoreRing score={score.careerMomentum} size={36} strokeWidth={3} label="Growth" />
                  <ScoreRing score={score.builderIntelligence} size={36} strokeWidth={3} label="Builder" />
                </div>

                {/* Overall Score */}
                <ScoreRing score={score.finalScore} size={48} strokeWidth={4} />

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={e => { e.stopPropagation(); toggleComparison(score.candidateId); }}
                    className={`p-1.5 rounded-md transition-colors ${
                      isComparing
                        ? 'bg-brand-600/20 text-brand-400'
                        : 'text-surface-500 hover:text-surface-700 hover:bg-surface-200/50'
                    }`}
                    title="Add to comparison"
                  >
                    <GitCompare size={14} />
                  </button>
                  <button
                    onClick={e => { e.stopPropagation(); selectCandidate(score.candidateId); }}
                    className="p-1.5 rounded-md text-surface-500 hover:text-surface-700 hover:bg-surface-200/50 transition-colors"
                    title="View details"
                  >
                    <ExternalLink size={14} />
                  </button>
                  {isExpanded ? <ChevronUp size={14} className="text-surface-500" /> : <ChevronDown size={14} className="text-surface-500" />}
                </div>
              </div>

              {/* Expanded Details */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 border-t border-surface-300/30 pt-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Score Breakdown */}
                        <div>
                          <h3 className="text-xs font-semibold text-surface-700 mb-3 flex items-center gap-1.5">
                            <Zap size={12} className="text-brand-400" />
                            Score Breakdown
                          </h3>
                          <div className="space-y-2">
                            {[
                              { label: 'Job Relevance (30%)', value: score.jobRelevance },
                              { label: 'Skill Evidence (15%)', value: score.skillEvidence },
                              { label: 'Career Momentum (10%)', value: score.careerMomentum },
                              { label: 'Recruiter Interest (10%)', value: score.recruiterInterest },
                              { label: 'Hiring Readiness (10%)', value: score.hiringReadiness },
                              { label: 'Builder Intelligence (10%)', value: score.builderIntelligence },
                              { label: 'Certifications (5%)', value: score.certificationScore },
                              { label: 'Education (5%)', value: score.educationScore },
                              { label: 'Trust (5%)', value: score.trustScore }
                            ].map((item, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <span className="text-[10px] text-surface-500 w-32 shrink-0">{item.label}</span>
                                <ProgressBar value={item.value} height={4} className="flex-1" />
                                <span className="text-[10px] font-medium text-surface-700 w-8 text-right">{item.value}%</span>
                              </div>
                            ))}
                          </div>
                          {score.penaltyScore > 0 && (
                            <div className="mt-2 text-[10px] text-accent-rose">
                              Penalty applied: -{Math.round(score.penaltyScore)} points
                            </div>
                          )}
                        </div>

                        {/* Strengths & Weaknesses */}
                        <div>
                          <h3 className="text-xs font-semibold text-accent-emerald mb-2 flex items-center gap-1.5">
                            <Star size={12} />
                            Strengths
                          </h3>
                          <ul className="space-y-1 mb-3">
                            {score.strengths.map((s, i) => (
                              <li key={i} className="text-[10px] text-surface-600 flex items-start gap-1.5">
                                <span className="text-accent-emerald mt-0.5">✓</span>
                                {s}
                              </li>
                            ))}
                          </ul>

                          <h3 className="text-xs font-semibold text-accent-amber mb-2">Weaknesses</h3>
                          <ul className="space-y-1">
                            {score.weaknesses.map((w, i) => (
                              <li key={i} className="text-[10px] text-surface-600 flex items-start gap-1.5">
                                <span className="text-accent-amber mt-0.5">△</span>
                                {w}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* AI Recommendation */}
                        <div>
                          <h3 className="text-xs font-semibold text-surface-700 mb-2">AI Recommendation</h3>
                          <div className="bg-surface-100/50 rounded-lg p-3 mb-3">
                            <p className="text-xs text-surface-700 font-medium">{score.recruiterRecommendation}</p>
                          </div>

                          <h3 className="text-xs font-semibold text-surface-700 mb-2">Growth Potential</h3>
                          <p className="text-[10px] text-surface-600 mb-3">{score.growthPotential}</p>

                          {score.missingSkills.length > 0 && (
                            <>
                              <h3 className="text-xs font-semibold text-surface-700 mb-2">Missing Skills</h3>
                              <div className="flex flex-wrap gap-1">
                                {score.missingSkills.map((skill, i) => (
                                  <Badge key={i} variant="warning">{skill}</Badge>
                                ))}
                              </div>
                            </>
                          )}

                          <div className="mt-3 flex items-center gap-2">
                            <span className="text-[10px] text-surface-500">Confidence:</span>
                            <ProgressBar value={score.confidence} height={4} className="flex-1" color="#6366f1" />
                            <span className="text-[10px] font-medium text-brand-400">{score.confidence}%</span>
                          </div>

                          <div className="mt-3 flex gap-2">
                            <span className="text-[10px] text-surface-500">ATS Rank: #{score.atsRank}</span>
                            <span className="text-[10px] text-brand-400 font-medium">RM Rank: #{score.recruiterMindRank}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
