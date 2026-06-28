import { motion } from 'framer-motion';
import { useApp } from '../store/AppContext';
import { PageHeader, ScoreRing, ProgressBar, EmptyState } from '../components/ui';
import { Eye, TrendingUp, Users, Star } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';

export function RecruiterInterest() {
  const { scores, candidates, hasAnalyzed, selectCandidate, navigate } = useApp();

  if (!hasAnalyzed) {
    return (
      <div className="p-6">
        <PageHeader title="Recruiter Interest Analytics" subtitle="MODULE 6 — Market demand signals" icon={<Eye size={20} />} />
        <EmptyState title="No Analysis Yet" description="Analyze a job description first." icon={<Eye size={24} />}
          action={<button onClick={() => navigate('dashboard')} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium">Go to Dashboard</button>} />
      </div>
    );
  }

  const sorted = [...scores].sort((a, b) => b.recruiterInterest - a.recruiterInterest);
  const chartData = sorted.map(s => {
    const c = candidates.find(c => c.id === s.candidateId)!;
    return { name: c.name.split(' ')[0], score: s.recruiterInterest, views: c.signals.profileViews30d, saves: c.signals.recruiterSaves30d };
  });

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Recruiter Interest Analytics"
        subtitle="MODULE 6 — Analyzing market demand signals across candidates"
        icon={<Eye size={20} />}
      />

      {/* Chart */}
      <div className="glass rounded-xl p-5 mb-6">
        <h2 className="text-sm font-semibold text-surface-800 mb-4">Recruiter Interest Score Distribution</h2>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barSize={24}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#71717a' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#71717a' }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: 8, fontSize: 11 }}
                itemStyle={{ color: '#a1a1aa' }}
                labelStyle={{ color: '#fafafa', fontWeight: 600 }}
              />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.score >= 70 ? '#10b981' : entry.score >= 50 ? '#6366f1' : entry.score >= 30 ? '#f59e0b' : '#f43f5e'} fillOpacity={0.7} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sorted.map((score, i) => {
          const candidate = candidates.find(c => c.id === score.candidateId)!;
          const s = candidate.signals;

          return (
            <motion.div
              key={score.candidateId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-4 cursor-pointer hover:border-brand-500/30 transition-colors"
              onClick={() => selectCandidate(score.candidateId)}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{candidate.avatar}</span>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-surface-800">{candidate.name}</div>
                  <div className="text-[10px] text-surface-500">{candidate.currentTitle}</div>
                </div>
                <ScoreRing score={score.recruiterInterest} size={44} strokeWidth={3} label="Interest" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-surface-100/50 rounded-lg p-2">
                  <div className="flex items-center gap-1 text-[10px] text-surface-500">
                    <Eye size={10} /> Profile Views
                  </div>
                  <div className="text-sm font-bold text-surface-800">{s.profileViews30d}</div>
                </div>
                <div className="bg-surface-100/50 rounded-lg p-2">
                  <div className="flex items-center gap-1 text-[10px] text-surface-500">
                    <Star size={10} /> Recruiter Saves
                  </div>
                  <div className="text-sm font-bold text-surface-800">{s.recruiterSaves30d}</div>
                </div>
                <div className="bg-surface-100/50 rounded-lg p-2">
                  <div className="flex items-center gap-1 text-[10px] text-surface-500">
                    <TrendingUp size={10} /> Search Appearances
                  </div>
                  <div className="text-sm font-bold text-surface-800">{s.searchAppearances30d}</div>
                </div>
                <div className="bg-surface-100/50 rounded-lg p-2">
                  <div className="flex items-center gap-1 text-[10px] text-surface-500">
                    <Users size={10} /> Connections
                  </div>
                  <div className="text-sm font-bold text-surface-800">{s.connectionCount}</div>
                </div>
              </div>

              <div className="mt-2">
                <div className="flex items-center justify-between text-[10px] text-surface-500 mb-1">
                  <span>Endorsements Received</span>
                  <span className="font-medium text-surface-700">{s.endorsementsReceived}</span>
                </div>
                <ProgressBar value={Math.min(100, s.endorsementsReceived / 10)} height={3} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
