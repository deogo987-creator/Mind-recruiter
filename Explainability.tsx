import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../store/AppContext';
import { PageHeader, ScoreRing, Badge, ProgressBar, EmptyState } from '../components/ui';
import { Lightbulb, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

export function Explainability() {
  const { scores, candidates, hasAnalyzed, navigate } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showWhyBetter, setShowWhyBetter] = useState<{ a: string; b: string } | null>(null);

  if (!hasAnalyzed) {
    return (
      <div className="p-6">
        <PageHeader title="Explainability Center" subtitle="MODULE 12" icon={<Lightbulb size={20} />} />
        <EmptyState title="No Analysis Yet" description="Analyze a job description first." icon={<Lightbulb size={24} />}
          action={<button onClick={() => navigate('dashboard')} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium">Go to Dashboard</button>} />
      </div>
    );
  }

  function explainWhyBetter(aId: string, bId: string): string {
    const scoreA = scores.find(s => s.candidateId === aId)!;
    const scoreB = scores.find(s => s.candidateId === bId)!;
    const candA = candidates.find(c => c.id === aId)!;
    const candB = candidates.find(c => c.id === bId)!;

    const advantages: string[] = [];
    if (scoreA.jobRelevance > scoreB.jobRelevance) advantages.push(`Higher job relevance (${scoreA.jobRelevance}% vs ${scoreB.jobRelevance}%) — better alignment with role requirements`);
    if (scoreA.skillEvidence > scoreB.skillEvidence) advantages.push(`Stronger skill evidence (${scoreA.skillEvidence}% vs ${scoreB.skillEvidence}%) — skills backed by real experience`);
    if (scoreA.careerMomentum > scoreB.careerMomentum) advantages.push(`Better career trajectory (${scoreA.careerMomentum}% vs ${scoreB.careerMomentum}%)`);
    if (scoreA.recruiterInterest > scoreB.recruiterInterest) advantages.push(`Higher market demand (${scoreA.recruiterInterest}% vs ${scoreB.recruiterInterest}%)`);
    if (scoreA.builderIntelligence > scoreB.builderIntelligence) advantages.push(`Stronger builder profile (${scoreA.builderIntelligence}% vs ${scoreB.builderIntelligence}%) — GitHub: ${candA.signals.githubActivityScore} vs ${candB.signals.githubActivityScore}`);
    if (scoreA.honeypotProbability < scoreB.honeypotProbability) advantages.push(`Lower fraud risk (${scoreA.honeypotProbability}% vs ${scoreB.honeypotProbability}%)`);

    return `**${candA.name}** (${scoreA.finalScore}%) ranks above **${candB.name}** (${scoreB.finalScore}%) because:\n\n${advantages.map((a, i) => `${i + 1}. ${a}`).join('\n')}`;
  }

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Explainability Center"
        subtitle="MODULE 12 — Every ranking decision explained with evidence. Zero hallucination."
        icon={<Lightbulb size={20} />}
      />

      {/* Philosophy Banner */}
      <div className="glass rounded-xl p-5 mb-6 border border-brand-500/20">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb size={16} className="text-brand-400" />
          <span className="text-sm font-bold text-brand-300">Explainable AI — No Black Boxes</span>
        </div>
        <p className="text-xs text-surface-600 leading-relaxed">
          Every score and ranking in RecruiterMind is fully traceable to actual candidate data.
          No hallucinated reasons. No opaque algorithms. Every explanation references real profile information,
          verified signals, and weighted scoring criteria.
        </p>
      </div>

      {/* Why is A above B? */}
      <div className="glass rounded-xl p-5 mb-6">
        <h2 className="text-sm font-semibold text-surface-800 mb-3">Why is Candidate A above Candidate B?</h2>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <select
            className="px-3 py-2 bg-surface-100 border border-surface-300/50 rounded-lg text-xs text-surface-800 focus:outline-none"
            value={showWhyBetter?.a || ''}
            onChange={e => setShowWhyBetter(prev => ({ a: e.target.value, b: prev?.b || scores[1]?.candidateId || '' }))}
          >
            <option value="">Select Candidate A</option>
            {scores.map(s => {
              const c = candidates.find(c => c.id === s.candidateId)!;
              return <option key={s.candidateId} value={s.candidateId}>#{s.recruiterMindRank} {c.name}</option>;
            })}
          </select>
          <ArrowRight size={14} className="text-surface-500" />
          <select
            className="px-3 py-2 bg-surface-100 border border-surface-300/50 rounded-lg text-xs text-surface-800 focus:outline-none"
            value={showWhyBetter?.b || ''}
            onChange={e => setShowWhyBetter(prev => ({ a: prev?.a || scores[0]?.candidateId || '', b: e.target.value }))}
          >
            <option value="">Select Candidate B</option>
            {scores.map(s => {
              const c = candidates.find(c => c.id === s.candidateId)!;
              return <option key={s.candidateId} value={s.candidateId}>#{s.recruiterMindRank} {c.name}</option>;
            })}
          </select>
        </div>

        {showWhyBetter?.a && showWhyBetter?.b && showWhyBetter.a !== showWhyBetter.b && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface-100/50 rounded-lg p-4"
          >
            <div className="text-sm text-surface-700 whitespace-pre-wrap leading-relaxed">
              {explainWhyBetter(showWhyBetter.a, showWhyBetter.b).split('**').map((part, i) =>
                i % 2 === 1 ? <strong key={i} className="font-semibold text-surface-800">{part}</strong> : <span key={i}>{part}</span>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Full Explanations */}
      <h2 className="text-sm font-semibold text-surface-800 mb-3">Complete Explanations for All Candidates</h2>
      <div className="space-y-2">
        {scores.map((score, i) => {
          const candidate = candidates.find(c => c.id === score.candidateId)!;
          const isExpanded = expandedId === score.candidateId;

          return (
            <motion.div
              key={score.candidateId}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : score.candidateId)}
                className="w-full flex items-center gap-3 p-4 text-left hover:bg-surface-200/20 transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-surface-200/50 flex items-center justify-center text-xs font-bold text-surface-700">
                  #{score.recruiterMindRank}
                </div>
                <span className="text-xl">{candidate.avatar}</span>
                <div className="flex-1">
                  <span className="text-sm font-semibold text-surface-800">{candidate.name}</span>
                  <span className="text-xs text-surface-500 ml-2">{candidate.currentTitle}</span>
                </div>
                <ScoreRing score={score.finalScore} size={36} strokeWidth={3} />
                <Badge variant={score.confidence >= 80 ? 'success' : score.confidence >= 60 ? 'info' : 'warning'}>
                  {score.confidence}% conf
                </Badge>
                {isExpanded ? <ChevronUp size={14} className="text-surface-500" /> : <ChevronDown size={14} className="text-surface-500" />}
              </button>

              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="px-4 pb-4 border-t border-surface-300/30 pt-4"
                >
                  {/* Why Ranked */}
                  <div className="mb-4">
                    <h3 className="text-xs font-semibold text-brand-400 mb-1">📊 Why Ranked #{score.recruiterMindRank}</h3>
                    <p className="text-xs text-surface-600 leading-relaxed">{score.whyRanked}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Score Bars */}
                    <div>
                      <h3 className="text-xs font-semibold text-surface-700 mb-2">Score Components</h3>
                      {[
                        { label: 'Job Relevance', value: score.jobRelevance, weight: '30%' },
                        { label: 'Skill Evidence', value: score.skillEvidence, weight: '15%' },
                        { label: 'Career Momentum', value: score.careerMomentum, weight: '10%' },
                        { label: 'Recruiter Interest', value: score.recruiterInterest, weight: '10%' },
                        { label: 'Hiring Readiness', value: score.hiringReadiness, weight: '10%' },
                        { label: 'Builder Score', value: score.builderIntelligence, weight: '10%' },
                        { label: 'Certifications', value: score.certificationScore, weight: '5%' },
                        { label: 'Education', value: score.educationScore, weight: '5%' },
                        { label: 'Trust', value: score.trustScore, weight: '5%' },
                      ].map((item, j) => (
                        <div key={j} className="mb-1.5">
                          <div className="flex justify-between text-[9px] text-surface-500 mb-0.5">
                            <span>{item.label} ({item.weight})</span>
                            <span className="font-medium text-surface-700">{item.value}%</span>
                          </div>
                          <ProgressBar value={item.value} height={3} />
                        </div>
                      ))}
                      {score.penaltyScore > 0 && (
                        <div className="text-[10px] text-accent-rose mt-1">⚠ Penalty: -{Math.round(score.penaltyScore)} pts</div>
                      )}
                    </div>

                    {/* Strengths & Weaknesses */}
                    <div>
                      <h3 className="text-xs font-semibold text-accent-emerald mb-2">✓ Strengths</h3>
                      <ul className="space-y-1 mb-3">
                        {score.strengths.map((s, j) => (
                          <li key={j} className="text-[10px] text-surface-600">✓ {s}</li>
                        ))}
                      </ul>
                      <h3 className="text-xs font-semibold text-accent-amber mb-2">△ Weaknesses</h3>
                      <ul className="space-y-1">
                        {score.weaknesses.map((w, j) => (
                          <li key={j} className="text-[10px] text-surface-600">△ {w}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Recommendation & Risk */}
                    <div>
                      <h3 className="text-xs font-semibold text-surface-700 mb-2">AI Recommendation</h3>
                      <div className="bg-surface-100/50 rounded-lg p-2 mb-3">
                        <p className="text-[10px] text-surface-700 font-medium">{score.recruiterRecommendation}</p>
                      </div>

                      <h3 className="text-xs font-semibold text-surface-700 mb-2">Growth Potential</h3>
                      <p className="text-[10px] text-surface-600 mb-3">{score.growthPotential}</p>

                      {score.missingSkills.length > 0 && (
                        <>
                          <h3 className="text-xs font-semibold text-surface-700 mb-1">Missing Skills</h3>
                          <div className="flex flex-wrap gap-1 mb-3">
                            {score.missingSkills.map((s, j) => <Badge key={j} variant="warning">{s}</Badge>)}
                          </div>
                        </>
                      )}

                      {score.riskFactors.length > 0 && (
                        <>
                          <h3 className="text-xs font-semibold text-accent-rose mb-1">Risk Factors</h3>
                          {score.riskFactors.map((r, j) => (
                            <p key={j} className="text-[10px] text-surface-600 mb-0.5">{r}</p>
                          ))}
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
