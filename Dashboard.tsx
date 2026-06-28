import { useState, useRef } from 'react';
import type { ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../store/AppContext';
import { StatCard, PageHeader, ScoreRing, Badge } from '../components/ui';
import { deepAnalyzeFile, type ExtractionResult } from '../services/candidateExtraction';
import { ACCEPTED_FILE_EXTENSIONS } from '../utils/fileParser';
import {
  LayoutDashboard, Users, Search, Shield, Sparkles, Brain,
  ArrowRight, TrendingUp, Eye, Zap, Upload, FileJson, X, Download,
  CheckCircle, AlertCircle, RefreshCw, FileText, Loader2
} from 'lucide-react';

export function Dashboard() {
  const {
    hasAnalyzed, scores, candidates, navigate, analyzeJob, isAnalyzing,
    jobDescription, setJobDescription, uploadCandidates, isUsingUploadedCandidates,
    uploadedFileName, resetToDefaultCandidates, addExtractedCandidates
  } = useApp();

  const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  const [isUploading, setIsUploading] = useState(false);
  const [showSampleFormat, setShowSampleFormat] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Deep AI Analysis upload (PDF/DOCX/CSV/XLSX/TXT/JSON) ---
  const [isDeepAnalyzing, setIsDeepAnalyzing] = useState(false);
  const [deepProgress, setDeepProgress] = useState({ done: 0, total: 0 });
  const [deepResults, setDeepResults] = useState<ExtractionResult[]>([]);
  const deepFileInputRef = useRef<HTMLInputElement>(null);

  const handleDeepAnalysisUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    setIsDeepAnalyzing(true);
    setDeepResults([]);
    const allResults: ExtractionResult[] = [];

    for (const file of files) {
      const results = await deepAnalyzeFile(file, (done, total) => setDeepProgress({ done, total }));
      allResults.push(...results);
    }

    const successfulCandidates = allResults.filter((r) => r.success && r.candidate).map((r) => r.candidate!);
    if (successfulCandidates.length > 0) {
      addExtractedCandidates(successfulCandidates);
    }

    setDeepResults(allResults);
    setIsDeepAnalyzing(false);
    setDeepProgress({ done: 0, total: 0 });
    if (deepFileInputRef.current) deepFileInputRef.current.value = '';
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.json')) {
      setUploadStatus({ type: 'error', message: 'Please upload a JSON file' });
      return;
    }

    setIsUploading(true);
    setUploadStatus({ type: null, message: '' });

    const result = await uploadCandidates(file);

    setIsUploading(false);
    setUploadStatus({
      type: result.success ? 'success' : 'error',
      message: result.message
    });

    // Clear the input so the same file can be re-uploaded
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Multiple format examples to show flexibility
  const sampleFormats = {
    full: `{
  "candidates": [
    {
      "id": "c1",
      "name": "John Doe",
      "avatar": "👨‍💻",
      "headline": "Senior ML Engineer | AI/ML Expert",
      "summary": "Experienced ML engineer...",
      "currentTitle": "Senior ML Engineer",
      "currentCompany": "Google",
      "companySize": "5000+",
      "industry": "Technology",
      "yearsOfExperience": 8,
      "location": "San Francisco, CA",
      "workHistory": [
        {
          "company": "Google",
          "title": "Senior ML Engineer",
          "duration": "2020 - Present",
          "durationMonths": 48,
          "industry": "Technology",
          "companySize": "5000+",
          "achievements": ["Built recommendation system"],
          "responsibilities": ["ML development"]
        }
      ],
      "education": [
        {
          "institution": "Stanford University",
          "degree": "MS",
          "field": "Computer Science",
          "tier": "Tier 1",
          "year": 2016
        }
      ],
      "skills": [
        {
          "name": "PyTorch",
          "proficiency": "Expert",
          "endorsements": 120,
          "durationYears": 6,
          "category": "ML Framework"
        }
      ],
      "certifications": [
        { "name": "AWS ML", "issuer": "Amazon", "year": 2022 }
      ],
      "languages": [
        { "language": "English", "proficiency": "Native" }
      ],
      "signals": {
        "profileCompleteness": 95,
        "openToWork": true,
        "recruiterResponseRate": 85,
        "githubActivityScore": 88,
        "noticePeriodDays": 30
      }
    }
  ]
}`,
    minimal: `[
  {
    "name": "Alice Smith",
    "title": "ML Engineer",
    "company": "Meta",
    "experience": 5,
    "location": "NYC",
    "skills": ["Python", "PyTorch", "NLP"],
    "education": [
      { "school": "MIT", "degree": "MS", "major": "CS" }
    ]
  },
  {
    "name": "Bob Johnson",
    "position": "Data Scientist",
    "employer": "Netflix",
    "yoe": 3,
    "city": "LA",
    "skillset": ["Python", "SQL", "ML"]
  }
]`,
    linkedin: `{
  "candidates": [
    {
      "fullName": "Sarah Chen",
      "professionalHeadline": "AI Researcher",
      "currentPosition": "Research Scientist",
      "currentEmployer": "OpenAI",
      "totalExperience": 7,
      "employment": [
        {
          "companyName": "OpenAI",
          "jobTitle": "Research Scientist",
          "startDate": "2021",
          "endDate": "Present",
          "highlights": "Published 5 papers"
        }
      ],
      "academics": [
        { "university": "Stanford", "qualification": "PhD", "subject": "ML" }
      ],
      "expertise": [
        { "skill": "Deep Learning", "level": "Expert" }
      ]
    }
  ]
}`
  };

  const [selectedFormat, setSelectedFormat] = useState<'full' | 'minimal' | 'linkedin'>('minimal');
  const sampleCandidateFormat = sampleFormats[selectedFormat];

  if (!hasAnalyzed) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-3xl w-full"
        >
          {/* Hero */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 mb-6"
            >
              <Sparkles size={14} className="text-brand-400" />
              <span className="text-xs font-medium text-brand-300">REDROB AI CHALLENGE 2025</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black mb-3"
            >
              <span className="gradient-text">RecruiterMind</span>
              <span className="text-surface-900"> AI</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-surface-600 text-lg mb-2"
            >
              Beyond Keywords. Beyond ATS. <span className="text-brand-400 font-semibold">Hiring Intelligence Reimagined.</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-surface-500 text-sm max-w-lg mx-auto"
            >
              Upload your candidates, paste a job description, and let 12 AI engines
              understand recruiter intent, verify skills, and explain every ranking.
            </motion.p>
          </div>

          {/* Deep AI Analysis Upload — PDF/DOCX/CSV/XLSX/TXT/JSON */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 }}
            className="glass rounded-2xl p-5 mb-4 border border-brand-500/30"
          >
            <div className="flex items-center gap-2 mb-3">
              <Brain size={16} className="text-brand-400" />
              <label className="text-sm font-semibold text-surface-800">Deep AI Analysis</label>
              <Badge variant="info">Gemini-powered</Badge>
            </div>
            <p className="text-[11px] text-surface-500 mb-3">
              Upload real resumes or candidate files — PDF, Word, CSV, Excel, TXT, or JSON. Each one is read and
              understood by AI, not just keyword-matched, then saved to your account.
            </p>

            <div
              onClick={() => !isDeepAnalyzing && deepFileInputRef.current?.click()}
              className="border-2 border-dashed border-brand-500/40 rounded-xl p-5 text-center cursor-pointer hover:border-brand-500/70 hover:bg-brand-600/5 transition-all"
            >
              <input
                ref={deepFileInputRef}
                type="file"
                accept={ACCEPTED_FILE_EXTENSIONS}
                multiple
                onChange={handleDeepAnalysisUpload}
                className="hidden"
              />
              {isDeepAnalyzing ? (
                <>
                  <Loader2 size={24} className="text-brand-400 mx-auto mb-2 animate-spin" />
                  <div className="text-xs text-surface-600 mb-1">
                    Analyzing {deepProgress.done}/{deepProgress.total || '?'}...
                  </div>
                </>
              ) : (
                <>
                  <FileText size={24} className="text-surface-500 mx-auto mb-2" />
                  <div className="text-xs text-surface-600 mb-1">Click to upload resumes / candidate files</div>
                </>
              )}
              <div className="text-[10px] text-surface-500">PDF • DOCX • CSV • XLSX • TXT • JSON — multiple files OK</div>
            </div>

            {deepResults.length > 0 && (
              <div className="mt-3 space-y-1.5 max-h-48 overflow-y-auto">
                {deepResults.map((r, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-2 p-2 rounded-lg text-[11px] ${
                      r.success ? 'bg-accent-emerald/10 text-accent-emerald' : 'bg-accent-rose/10 text-accent-rose'
                    }`}
                  >
                    {r.success ? <CheckCircle size={12} className="mt-0.5 shrink-0" /> : <AlertCircle size={12} className="mt-0.5 shrink-0" />}
                    <span className="flex-1">
                      {r.success
                        ? `${r.candidate?.name ?? r.fileName} — extracted (${r.extractionConfidence ?? '?'}% confidence)`
                        : `${r.fileName}: ${r.error}`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Candidate Upload Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="glass rounded-2xl p-5 mb-4"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <FileJson size={16} className="text-accent-cyan" />
                <label className="text-sm font-semibold text-surface-800">Candidate Data</label>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/sample-candidates.json"
                  download="sample-candidates.json"
                  className="text-[10px] text-accent-emerald hover:text-accent-emerald/80 flex items-center gap-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Download size={10} />
                  Download Sample
                </a>
                <span className="text-surface-400">|</span>
                <button
                  onClick={() => setShowSampleFormat(!showSampleFormat)}
                  className="text-[10px] text-brand-400 hover:text-brand-300 flex items-center gap-1"
                >
                  {showSampleFormat ? 'Hide' : 'View'} Format
                </button>
              </div>
            </div>

            {/* Current Status */}
            <div className="flex items-center gap-3 mb-3 p-3 rounded-lg bg-surface-100/50 border border-surface-300/30">
              {isUsingUploadedCandidates ? (
                <>
                  <CheckCircle size={16} className="text-accent-emerald" />
                  <div className="flex-1">
                    <div className="text-xs font-medium text-surface-800">Using uploaded file: {uploadedFileName}</div>
                    <div className="text-[10px] text-surface-500">{candidates.length} candidates loaded</div>
                  </div>
                  <button
                    onClick={resetToDefaultCandidates}
                    className="flex items-center gap-1 px-2 py-1 text-[10px] text-surface-600 hover:text-surface-800 rounded border border-surface-300/50 hover:bg-surface-200/50"
                  >
                    <RefreshCw size={10} />
                    Reset to Demo
                  </button>
                </>
              ) : (
                <>
                  <Users size={16} className="text-brand-400" />
                  <div className="flex-1">
                    <div className="text-xs font-medium text-surface-800">Using demo candidates</div>
                    <div className="text-[10px] text-surface-500">{candidates.length} sample candidates ready for analysis</div>
                  </div>
                </>
              )}
            </div>

            {/* Upload Area */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-surface-300/50 rounded-xl p-5 text-center cursor-pointer hover:border-brand-500/50 hover:bg-brand-600/5 transition-all"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="hidden"
              />
              {isUploading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="inline-block"
                >
                  <Brain size={24} className="text-brand-400" />
                </motion.div>
              ) : (
                <Upload size={24} className="text-surface-500 mx-auto mb-2" />
              )}
              <div className="text-xs text-surface-600 mb-1">
                {isUploading ? 'Processing...' : 'Click to upload candidates.json'}
              </div>
              <div className="text-[10px] text-surface-500">
                or drag and drop • JSON format only
              </div>
            </div>

            {/* Upload Status */}
            {uploadStatus.type && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-3 p-3 rounded-lg flex items-start gap-2 ${
                  uploadStatus.type === 'success'
                    ? 'bg-accent-emerald/10 border border-accent-emerald/20'
                    : 'bg-accent-rose/10 border border-accent-rose/20'
                }`}
              >
                {uploadStatus.type === 'success' ? (
                  <CheckCircle size={14} className="text-accent-emerald shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={14} className="text-accent-rose shrink-0 mt-0.5" />
                )}
                <pre className={`text-[10px] whitespace-pre-wrap ${
                  uploadStatus.type === 'success' ? 'text-accent-emerald' : 'text-accent-rose'
                }`}>
                  {uploadStatus.message}
                </pre>
                <button
                  onClick={() => setUploadStatus({ type: null, message: '' })}
                  className="ml-auto shrink-0"
                >
                  <X size={12} className="text-surface-500 hover:text-surface-700" />
                </button>
              </motion.div>
            )}

            {/* Sample Format */}
            {showSampleFormat && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3"
              >
                <div className="bg-surface-100 rounded-lg p-3 border border-surface-300/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold text-surface-700">Format:</span>
                      {(['minimal', 'full', 'linkedin'] as const).map((fmt) => (
                        <button
                          key={fmt}
                          onClick={() => setSelectedFormat(fmt)}
                          className={`text-[9px] px-2 py-0.5 rounded ${
                            selectedFormat === fmt
                              ? 'bg-brand-600 text-white'
                              : 'bg-surface-200/50 text-surface-600 hover:bg-surface-300/50'
                          }`}
                        >
                          {fmt === 'minimal' ? 'Simple' : fmt === 'full' ? 'Full' : 'LinkedIn-style'}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => navigator.clipboard.writeText(sampleCandidateFormat)}
                      className="text-[10px] text-brand-400 hover:text-brand-300"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="bg-surface-50/50 rounded p-2 mb-2">
                    <p className="text-[9px] text-surface-500">
                      {selectedFormat === 'minimal' && '✨ Smart transformer auto-detects fields like "title", "company", "yoe", "skills" array of strings, etc.'}
                      {selectedFormat === 'full' && '📋 Complete format with all fields explicitly defined. Signals affect scoring accuracy.'}
                      {selectedFormat === 'linkedin' && '🔗 Alternative field names (fullName, currentPosition, expertise) are automatically mapped.'}
                    </p>
                  </div>
                  <pre className="text-[9px] text-surface-600 overflow-x-auto max-h-48 overflow-y-auto">
                    {sampleCandidateFormat}
                  </pre>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* JD Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <Upload size={16} className="text-brand-400" />
              <label className="text-sm font-semibold text-surface-800">Job Description</label>
            </div>

            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste a job description here..."
              className="w-full h-40 bg-surface-100 border border-surface-300/50 rounded-xl p-4 text-sm text-surface-800 placeholder-surface-500 focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20 transition-all resize-none"
            />

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-3">
                <span className="text-xs text-surface-500">
                  {jobDescription.length > 0 ? `${jobDescription.split(/\s+/).length} words` : 'Waiting for input...'}
                </span>
                {isUsingUploadedCandidates && (
                  <Badge variant="info">{candidates.length} candidates from {uploadedFileName}</Badge>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={analyzeJob}
                disabled={isAnalyzing || jobDescription.length < 50}
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-brand-600 to-brand-500 text-white rounded-xl text-sm font-semibold hover:from-brand-500 hover:to-brand-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-brand-600/20"
              >
                {isAnalyzing ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Brain size={16} />
                    </motion.div>
                    <span>Analyzing {candidates.length} candidates...</span>
                  </>
                ) : (
                  <>
                    <Zap size={16} />
                    <span>Analyze & Rank Candidates</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-3 mt-5"
          >
            {[
              { icon: <Brain size={16} />, label: 'Semantic Understanding' },
              { icon: <Search size={16} />, label: 'Hidden Talent Discovery' },
              { icon: <Shield size={16} />, label: 'Honeypot Detection' }
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-100/50 border border-surface-300/30">
                <span className="text-brand-400">{f.icon}</span>
                <span className="text-xs text-surface-600">{f.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // Analyzed dashboard view
  const topCandidate = scores[0];
  const hiddenTalent = scores.filter(s => s.isHiddenTalent);
  const honeypots = scores.filter(s => s.honeypotProbability > 30);
  const readyToHire = scores.filter(s => s.hiringReadiness >= 70);
  const avgScore = Math.round(scores.reduce((sum, s) => sum + s.finalScore, 0) / scores.length);

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <PageHeader
        title="Intelligence Dashboard"
        subtitle={`AI-powered analysis complete — ${candidates.length} candidates processed with 12 engines`}
        icon={<LayoutDashboard size={20} />}
        action={
          isUsingUploadedCandidates && (
            <Badge variant="info">📁 {uploadedFileName}</Badge>
          )
        }
      />

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
        <StatCard title="Candidates" value={candidates.length} subtitle="Analyzed" icon={<Users size={14} />} color="brand" />
        <StatCard title="Top Score" value={`${topCandidate?.finalScore}%`} subtitle={candidates.find(c => c.id === topCandidate?.candidateId)?.name} icon={<TrendingUp size={14} />} color="emerald" />
        <StatCard title="Hidden Gems" value={hiddenTalent.length} subtitle="Missed by ATS" icon={<Search size={14} />} color="cyan" />
        <StatCard title="Honeypots" value={honeypots.length} subtitle="Flagged" icon={<Shield size={14} />} color="rose" />
        <StatCard title="Ready to Hire" value={readyToHire.length} subtitle="Available now" icon={<Eye size={14} />} color="violet" />
        <StatCard title="Avg Score" value={`${avgScore}%`} subtitle="Pipeline quality" icon={<Sparkles size={14} />} color="amber" />
      </div>

      {/* Top 5 Rankings Quick View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-surface-800 flex items-center gap-2">
              <Sparkles size={14} className="text-brand-400" />
              Top Ranked Candidates
            </h2>
            <button
              onClick={() => navigate('rankings')}
              className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1"
            >
              View all <ArrowRight size={12} />
            </button>
          </div>

          <div className="space-y-2">
            {scores.slice(0, 5).map((score, i) => {
              const candidate = candidates.find(c => c.id === score.candidateId)!;
              return (
                <motion.div
                  key={score.candidateId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => navigate('rankings')}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-200/30 cursor-pointer transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg bg-surface-200/50 flex items-center justify-center text-xs font-bold text-surface-700">
                    #{i + 1}
                  </div>
                  <div className="text-2xl">{candidate.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-surface-800 group-hover:text-brand-400 transition-colors">
                      {candidate.name}
                    </div>
                    <div className="text-xs text-surface-500 truncate">
                      {candidate.currentTitle} at {candidate.currentCompany}
                    </div>
                  </div>
                  <ScoreRing score={score.finalScore} size={40} strokeWidth={3} />
                  <div className="text-xs text-surface-500">
                    {score.confidence}% conf
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="glass rounded-xl p-5">
            <h2 className="text-sm font-semibold text-surface-800 mb-3 flex items-center gap-2">
              <Zap size={14} className="text-accent-amber" />
              Quick Insights
            </h2>
            <div className="space-y-3">
              {[
                { label: 'ATS ranking mistakes found', value: hiddenTalent.length, color: 'text-accent-cyan', page: 'hidden-talent' as const },
                { label: 'Candidates with red flags', value: honeypots.length, color: 'text-accent-rose', page: 'honeypot' as const },
                { label: 'Immediately available', value: readyToHire.length, color: 'text-accent-emerald', page: 'hiring-readiness' as const },
                { label: 'Strong builders', value: scores.filter(s => s.builderIntelligence >= 70).length, color: 'text-accent-violet', page: 'rankings' as const },
              ].map((insight, i) => (
                <button
                  key={i}
                  onClick={() => navigate(insight.page)}
                  className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-surface-200/30 transition-colors"
                >
                  <span className="text-xs text-surface-600">{insight.label}</span>
                  <span className={`text-sm font-bold ${insight.color}`}>{insight.value}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="glass rounded-xl p-5">
            <h2 className="text-sm font-semibold text-surface-800 mb-3">AI Engines Active</h2>
            <div className="grid grid-cols-3 gap-2">
              {[
                'Job Intelligence', 'Skill Semantic', 'Candidate Intel',
                'Skill Evidence', 'Career Momentum', 'Recruiter Interest',
                'Hire Ready', 'Builder Intel', 'Trust Engine',
                'Honeypot', 'Hidden Talent', 'Explainable AI'
              ].map((engine, i) => (
                <div
                  key={i}
                  className="text-[9px] text-center py-1.5 px-1 rounded-md bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/20 font-medium"
                >
                  {engine}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Score Distribution */}
      <div className="glass rounded-xl p-5">
        <h2 className="text-sm font-semibold text-surface-800 mb-4">Score Distribution — All Candidates</h2>
        <div className="flex items-end gap-1 h-32">
          {scores.map((score, i) => {
            const candidate = candidates.find(c => c.id === score.candidateId)!;
            const height = (score.finalScore / 100) * 100;
            const color = score.finalScore >= 70 ? '#10b981' : score.finalScore >= 50 ? '#6366f1' : score.finalScore >= 35 ? '#f59e0b' : '#f43f5e';
            return (
              <motion.div
                key={score.candidateId}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="flex-1 rounded-t-md relative group cursor-pointer"
                style={{ backgroundColor: color + '40', borderTop: `2px solid ${color}` }}
                title={`${candidate.name}: ${score.finalScore}%`}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-100 border border-surface-300 rounded px-2 py-1 text-[9px] text-surface-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  {candidate.name}: {score.finalScore}%
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="flex gap-1 mt-2">
          {scores.map((score) => {
            const candidate = candidates.find(c => c.id === score.candidateId)!;
            return (
              <div key={score.candidateId} className="flex-1 text-[8px] text-surface-500 text-center truncate">
                {candidate.name.split(' ')[0]}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
