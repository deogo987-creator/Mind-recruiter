import { motion } from 'framer-motion';
import { useApp } from '../store/AppContext';
import { PageHeader, ScoreRing, Badge, ProgressBar, EmptyState } from '../components/ui';
import {
  User, ArrowLeft, Briefcase, GraduationCap, Award,
  Globe, Activity, Shield, Zap, TrendingUp, Eye
} from 'lucide-react';

export function CandidateDetail() {
  const { selectedCandidateId, getCandidateById, getScoreById, navigate } = useApp();

  const candidate = selectedCandidateId ? getCandidateById(selectedCandidateId) : null;
  const score = selectedCandidateId ? getScoreById(selectedCandidateId) : null;

  if (!candidate || !score) {
    return (
      <div className="p-6">
        <EmptyState
          title="No Candidate Selected"
          description="Select a candidate from the rankings to view their detailed profile."
          icon={<User size={24} />}
          action={<button onClick={() => navigate('rankings')} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium">Go to Rankings</button>}
        />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <button
        onClick={() => navigate('rankings')}
        className="flex items-center gap-1.5 text-sm text-surface-500 hover:text-surface-700 mb-4 transition-colors"
      >
        <ArrowLeft size={14} />
        Back to Rankings
      </button>

      <PageHeader
        title={candidate.name}
        subtitle={`${candidate.currentTitle} at ${candidate.currentCompany}`}
        icon={<span className="text-2xl">{candidate.avatar}</span>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Left Column - Profile */}
        <div className="lg:col-span-1 space-y-4">
          {/* Score Card */}
          <div className="glass rounded-xl p-5 text-center">
            <ScoreRing score={score.finalScore} size={80} strokeWidth={5} />
            <div className="text-xs text-surface-600 mt-2">RecruiterMind Score</div>
            <div className="text-sm font-semibold mt-2">
              {score.recruiterRecommendation}
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <div className="bg-surface-100/50 rounded-lg p-2">
                <div className="text-[10px] text-surface-500">RM Rank</div>
                <div className="text-sm font-bold text-brand-400">#{score.recruiterMindRank}</div>
              </div>
              <div className="bg-surface-100/50 rounded-lg p-2">
                <div className="text-[10px] text-surface-500">ATS Rank</div>
                <div className="text-sm font-bold text-surface-600">#{score.atsRank}</div>
              </div>
            </div>
          </div>

          {/* Profile Info */}
          <div className="glass rounded-xl p-5">
            <h3 className="text-xs font-semibold text-surface-700 mb-3">Profile</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-surface-500">Experience</span>
                <span className="text-surface-800">{candidate.yearsOfExperience} years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-500">Location</span>
                <span className="text-surface-800">{candidate.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-500">Industry</span>
                <span className="text-surface-800">{candidate.industry}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-500">Company Size</span>
                <span className="text-surface-800">{candidate.companySize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-500">Notice Period</span>
                <span className="text-surface-800">{candidate.signals.noticePeriodDays} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-500">Salary</span>
                <span className="text-surface-800">{candidate.signals.salaryExpectation}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-surface-300/30">
              {candidate.signals.openToWork && <Badge variant="success">Open to Work</Badge>}
              {candidate.signals.verifiedEmail && <Badge variant="info">✉ Verified</Badge>}
              {candidate.signals.linkedinConnected && <Badge variant="info">🔗 LinkedIn</Badge>}
              {candidate.signals.relocationPreference && <Badge variant="default">✈ Will Relocate</Badge>}
            </div>
          </div>

          {/* Languages */}
          <div className="glass rounded-xl p-5">
            <h3 className="text-xs font-semibold text-surface-700 mb-3 flex items-center gap-1.5">
              <Globe size={12} />
              Languages
            </h3>
            <div className="space-y-1">
              {candidate.languages.map((lang, i) => (
                <div key={i} className="flex justify-between text-xs">
                  <span className="text-surface-600">{lang.language}</span>
                  <Badge variant="default">{lang.proficiency}</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="lg:col-span-3 space-y-4">
          {/* Summary */}
          <div className="glass rounded-xl p-5">
            <h3 className="text-xs font-semibold text-surface-700 mb-2">Summary</h3>
            <p className="text-sm text-surface-600 leading-relaxed">{candidate.summary}</p>
          </div>

          {/* Score Breakdown Grid */}
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {[
              { label: 'Job Relevance', value: score.jobRelevance, icon: <Zap size={12} /> },
              { label: 'Skill Evidence', value: score.skillEvidence, icon: <Award size={12} /> },
              { label: 'Career Momentum', value: score.careerMomentum, icon: <TrendingUp size={12} /> },
              { label: 'Builder Score', value: score.builderIntelligence, icon: <Activity size={12} /> },
              { label: 'Trust Score', value: score.trustScore, icon: <Shield size={12} /> },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-xl p-3 text-center"
              >
                <div className="text-surface-500 mb-2 flex justify-center">{item.icon}</div>
                <ScoreRing score={item.value} size={44} strokeWidth={3} />
                <div className="text-[10px] text-surface-500 mt-1">{item.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Work History */}
          <div className="glass rounded-xl p-5">
            <h3 className="text-xs font-semibold text-surface-700 mb-4 flex items-center gap-1.5">
              <Briefcase size={12} />
              Career History
            </h3>
            <div className="space-y-4">
              {candidate.workHistory.map((work, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-6 border-l-2 border-surface-300/50"
                >
                  <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-brand-500" />
                  <div className="text-sm font-semibold text-surface-800">{work.title}</div>
                  <div className="text-xs text-surface-500">{work.company} · {work.duration} · {work.companySize}</div>
                  <div className="mt-2 space-y-1">
                    {work.achievements.map((a, j) => (
                      <div key={j} className="text-[11px] text-surface-600 flex items-start gap-1.5">
                        <span className="text-accent-emerald mt-0.5 shrink-0">▸</span>
                        {a}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="glass rounded-xl p-5">
            <h3 className="text-xs font-semibold text-surface-700 mb-4 flex items-center gap-1.5">
              <Zap size={12} />
              Skills with Evidence Scores
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {candidate.skills.map((skill, i) => {
                const evidenceScore = Math.min(100,
                  (skill.durationYears >= 4 ? 30 : skill.durationYears * 8) +
                  (skill.endorsements >= 50 ? 30 : skill.endorsements) +
                  (skill.proficiency === 'Expert' ? 20 : skill.proficiency === 'Advanced' ? 12 : 5)
                );
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="flex items-center gap-3 p-2 rounded-lg bg-surface-100/30"
                  >
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-surface-700">{skill.name}</span>
                        <Badge variant={
                          skill.proficiency === 'Expert' ? 'success' :
                            skill.proficiency === 'Advanced' ? 'info' :
                              skill.proficiency === 'Intermediate' ? 'warning' : 'default'
                        }>
                          {skill.proficiency}
                        </Badge>
                      </div>
                      <ProgressBar value={evidenceScore} height={3} />
                      <div className="flex gap-3 mt-1">
                        <span className="text-[9px] text-surface-500">{skill.durationYears}y exp</span>
                        <span className="text-[9px] text-surface-500">{skill.endorsements} endorsements</span>
                        <span className="text-[9px] text-surface-500">Evidence: {evidenceScore}%</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Education & Certs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass rounded-xl p-5">
              <h3 className="text-xs font-semibold text-surface-700 mb-3 flex items-center gap-1.5">
                <GraduationCap size={12} />
                Education
              </h3>
              <div className="space-y-3">
                {candidate.education.map((edu, i) => (
                  <div key={i}>
                    <div className="text-sm font-medium text-surface-800">{edu.institution}</div>
                    <div className="text-xs text-surface-500">{edu.degree} — {edu.field} ({edu.year})</div>
                    <Badge variant={edu.tier === 'Tier 1' ? 'success' : edu.tier === 'Tier 2' ? 'info' : 'default'} className="mt-1">
                      {edu.tier}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass rounded-xl p-5">
              <h3 className="text-xs font-semibold text-surface-700 mb-3 flex items-center gap-1.5">
                <Award size={12} />
                Certifications
              </h3>
              {candidate.certifications.length > 0 ? (
                <div className="space-y-2">
                  {candidate.certifications.map((cert, i) => (
                    <div key={i} className="bg-surface-100/50 rounded-lg p-2">
                      <div className="text-xs font-medium text-surface-700">{cert.name}</div>
                      <div className="text-[10px] text-surface-500">{cert.issuer} · {cert.year}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-surface-500">No certifications listed.</p>
              )}
            </div>
          </div>

          {/* Redrob Signals */}
          <div className="glass rounded-xl p-5">
            <h3 className="text-xs font-semibold text-surface-700 mb-4 flex items-center gap-1.5">
              <Eye size={12} />
              Redrob Intelligence Signals
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Profile Views (30d)', value: candidate.signals.profileViews30d },
                { label: 'Recruiter Saves (30d)', value: candidate.signals.recruiterSaves30d },
                { label: 'Search Appearances', value: candidate.signals.searchAppearances30d },
                { label: 'GitHub Activity', value: `${candidate.signals.githubActivityScore}/100` },
                { label: 'Response Rate', value: `${candidate.signals.recruiterResponseRate}%` },
                { label: 'Avg Response Time', value: `${candidate.signals.avgResponseTimeHours}h` },
                { label: 'Interview Completion', value: `${candidate.signals.interviewCompletionRate}%` },
                { label: 'Offer Acceptance', value: `${candidate.signals.offerAcceptanceRate}%` },
              ].map((signal, i) => (
                <div key={i} className="bg-surface-100/50 rounded-lg p-2.5">
                  <div className="text-[10px] text-surface-500">{signal.label}</div>
                  <div className="text-sm font-bold text-surface-800">{signal.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Explanation */}
          <div className="glass rounded-xl p-5 border border-brand-500/20">
            <h3 className="text-xs font-semibold text-brand-400 mb-3 flex items-center gap-1.5">
              <Zap size={12} />
              RecruiterMind AI Explanation
            </h3>
            <p className="text-sm text-surface-600 mb-4">{score.whyRanked}</p>

            {score.riskFactors.length > 0 && (
              <div className="mt-3">
                <h4 className="text-xs font-semibold text-accent-rose mb-1">Risk Factors</h4>
                <ul className="space-y-1">
                  {score.riskFactors.map((r, i) => (
                    <li key={i} className="text-[10px] text-surface-600">{r}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
