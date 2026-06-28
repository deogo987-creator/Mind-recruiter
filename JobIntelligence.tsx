import { motion } from 'framer-motion';
import { useApp } from '../store/AppContext';
import { PageHeader, Badge, ScoreRing, EmptyState } from '../components/ui';
import { Brain, Zap, Target, Layers, Users, Code } from 'lucide-react';
import { skillClusters } from '../engines/scoring';

export function JobIntelligence() {
  const { jobIntelligence, hasAnalyzed, jobDescription, navigate } = useApp();

  if (!hasAnalyzed || !jobIntelligence) {
    return (
      <div className="p-6">
        <PageHeader title="Job Intelligence Engine" subtitle="MODULE 1 — Understand recruiter intent" icon={<Brain size={20} />} />
        <EmptyState
          title="No Job Analyzed Yet"
          description="Go to the dashboard and paste a job description to activate the Job Intelligence Engine."
          icon={<Brain size={24} />}
          action={
            <button
              onClick={() => navigate('dashboard')}
              className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-500"
            >
              Go to Dashboard
            </button>
          }
        />
      </div>
    );
  }

  const ji = jobIntelligence;

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Job Intelligence Engine"
        subtitle="MODULE 1 — Deep semantic understanding of recruiter intent"
        icon={<Brain size={20} />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Role Intelligence Profile */}
        <div className="lg:col-span-2 glass rounded-xl p-5">
          <h2 className="text-sm font-semibold text-surface-800 mb-4 flex items-center gap-2">
            <Target size={14} className="text-brand-400" />
            Role Intelligence Profile
          </h2>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-surface-100/50 rounded-lg p-3">
              <div className="text-xs text-surface-500 mb-1">Seniority Level</div>
              <div className="text-sm font-semibold text-surface-800">{ji.seniority}</div>
            </div>
            <div className="bg-surface-100/50 rounded-lg p-3">
              <div className="text-xs text-surface-500 mb-1">Ownership Level</div>
              <div className="text-sm font-semibold text-surface-800">{ji.ownershipLevel}</div>
            </div>
            <div className="bg-surface-100/50 rounded-lg p-3">
              <div className="text-xs text-surface-500 mb-1">Leadership</div>
              <div className="text-sm font-semibold text-surface-800">{ji.leadershipExpectations}</div>
            </div>
            <div className="bg-surface-100/50 rounded-lg p-3">
              <div className="text-xs text-surface-500 mb-1">Communication</div>
              <div className="text-sm font-semibold text-surface-800">{ji.communicationRequirements}</div>
            </div>
          </div>

          <div className="flex gap-3 mb-4">
            <div className="bg-surface-100/50 rounded-lg p-3 flex-1">
              <div className="text-xs text-surface-500 mb-1">Startup Mindset</div>
              <Badge variant={ji.startupMindset ? 'success' : 'default'}>
                {ji.startupMindset ? 'Required' : 'Not required'}
              </Badge>
            </div>
            <div className="bg-surface-100/50 rounded-lg p-3 flex-1">
              <div className="text-xs text-surface-500 mb-1">Product Mindset</div>
              <Badge variant={ji.productMindset ? 'success' : 'default'}>
                {ji.productMindset ? 'Required' : 'Not required'}
              </Badge>
            </div>
          </div>

          {/* Hiring Priorities */}
          <div className="mt-4">
            <div className="text-xs text-surface-500 mb-2 font-medium">Hiring Priorities</div>
            <div className="flex flex-wrap gap-2">
              {ji.hiringPriorities.map((p, i) => (
                <Badge key={i} variant="purple">{p}</Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Role Difficulty */}
        <div className="glass rounded-xl p-5 flex flex-col items-center justify-center">
          <h2 className="text-sm font-semibold text-surface-800 mb-4">Role Difficulty</h2>
          <ScoreRing score={ji.roleDifficultyScore} size={100} strokeWidth={6} label="Difficulty Score" />
          <p className="text-xs text-surface-500 mt-4 text-center">
            {ji.roleDifficultyScore >= 80
              ? 'Very hard to fill — niche requirements'
              : ji.roleDifficultyScore >= 60
                ? 'Moderately difficult — specific expertise needed'
                : 'Standard difficulty — broad talent pool'
            }
          </p>
        </div>
      </div>

      {/* Skills Extracted */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="glass rounded-xl p-5">
          <h2 className="text-sm font-semibold text-surface-800 mb-3 flex items-center gap-2">
            <Code size={14} className="text-accent-cyan" />
            Hard Skills Extracted ({ji.hardSkills.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {ji.hardSkills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
              >
                <Badge variant="info">{skill}</Badge>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass rounded-xl p-5">
          <h2 className="text-sm font-semibold text-surface-800 mb-3 flex items-center gap-2">
            <Users size={14} className="text-accent-violet" />
            Soft Skills & Culture ({ji.softSkills.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {ji.softSkills.map((skill, i) => (
              <Badge key={i} variant="purple">{skill}</Badge>
            ))}
          </div>

          <h3 className="text-xs font-semibold text-surface-700 mt-4 mb-2">Domain Expertise</h3>
          <div className="flex flex-wrap gap-2">
            {ji.domainExpertise.map((domain, i) => (
              <Badge key={i} variant="success">{domain}</Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Semantic Skill Abstraction */}
      <div className="glass rounded-xl p-5 mb-6">
        <h2 className="text-sm font-semibold text-surface-800 mb-4 flex items-center gap-2">
          <Layers size={14} className="text-accent-emerald" />
          Semantic Skill Abstraction Engine (MODULE 2) — Skill Ontology Graph
        </h2>
        <p className="text-xs text-surface-500 mb-4">
          Converting individual tools and technologies into conceptual skill clusters for semantic matching.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {skillClusters.map((cluster, i) => {
            const isRelevant = cluster.skills.some(s =>
              ji.hardSkills.some(hs => s.toLowerCase().includes(hs) || hs.includes(s.toLowerCase()))
            );
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`rounded-lg p-3 border ${
                  isRelevant
                    ? 'bg-brand-600/10 border-brand-500/30'
                    : 'bg-surface-100/30 border-surface-300/30'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={12} className={isRelevant ? 'text-brand-400' : 'text-surface-500'} />
                  <span className={`text-xs font-semibold ${isRelevant ? 'text-brand-300' : 'text-surface-600'}`}>
                    {cluster.concept}
                  </span>
                  {isRelevant && <Badge variant="success" className="text-[9px]">Relevant</Badge>}
                </div>
                <div className="flex flex-wrap gap-1">
                  {cluster.skills.map((skill, j) => (
                    <span key={j} className="text-[10px] px-1.5 py-0.5 rounded bg-surface-300/30 text-surface-600">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Original JD */}
      <div className="glass rounded-xl p-5">
        <h2 className="text-sm font-semibold text-surface-800 mb-3">Original Job Description</h2>
        <pre className="text-xs text-surface-600 whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto">
          {jobDescription}
        </pre>
      </div>
    </div>
  );
}
