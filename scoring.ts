import { Candidate } from '../data/candidates';

export interface JobIntelligence {
  hardSkills: string[];
  softSkills: string[];
  seniority: string;
  ownershipLevel: string;
  domainExpertise: string[];
  leadershipExpectations: string;
  startupMindset: boolean;
  productMindset: boolean;
  communicationRequirements: string;
  roleDifficultyScore: number;
  hiringPriorities: string[];
}

export interface SkillCluster {
  concept: string;
  skills: string[];
}

export interface CandidateScores {
  candidateId: string;
  jobRelevance: number;
  skillEvidence: number;
  careerMomentum: number;
  recruiterInterest: number;
  hiringReadiness: number;
  builderIntelligence: number;
  certificationScore: number;
  educationScore: number;
  trustScore: number;
  honeypotProbability: number;
  penaltyScore: number;
  finalScore: number;
  confidence: number;
  atsScore: number;
  atsRank: number;
  recruiterMindRank: number;
  isHiddenTalent: boolean;
  hiddenTalentReasons: string[];
  strengths: string[];
  weaknesses: string[];
  missingSkills: string[];
  riskFactors: string[];
  growthPotential: string;
  recruiterRecommendation: string;
  whyRanked: string;
}

export const skillClusters: SkillCluster[] = [
  { concept: 'Vector Search Expertise', skills: ['FAISS', 'Pinecone', 'Qdrant', 'Weaviate', 'Milvus', 'Chroma'] },
  { concept: 'Retrieval Expertise', skills: ['Recommendation Systems', 'Search Systems', 'Ranking Systems', 'Information Retrieval', 'Elasticsearch', 'Retrieval Models'] },
  { concept: 'LLM Tooling', skills: ['LangChain', 'LlamaIndex', 'Prompt Engineering', 'LLM Fine-tuning'] },
  { concept: 'Deep Learning', skills: ['PyTorch', 'TensorFlow', 'Transformer Models', 'Transformer Architecture', 'Deep Learning'] },
  { concept: 'ML Infrastructure', skills: ['MLflow', 'Kubernetes', 'Docker', 'Feature Stores', 'Model Serving'] },
  { concept: 'NLP Expertise', skills: ['NLP', 'Sentence Transformers', 'Cross-Encoders', 'Hugging Face', 'BERT', 'GPT'] },
  { concept: 'Cloud Infrastructure', skills: ['AWS', 'GCP', 'Azure', 'Kubernetes', 'Docker', 'Terraform'] },
  { concept: 'Data Engineering', skills: ['Spark', 'Kafka', 'Airflow', 'Data Pipelines', 'ETL'] },
  { concept: 'Programming Mastery', skills: ['Python', 'Java', 'Go', 'Rust', 'C++', 'Scala'] },
  { concept: 'Leadership & Management', skills: ['Engineering Management', 'People Management', 'Technical Leadership', 'Mentorship'] }
];

export function analyzeJobDescription(jd: string): JobIntelligence {
  const jdLower = jd.toLowerCase();

  const hardSkills: string[] = [];
  const softSkills: string[] = [];
  const domainExpertise: string[] = [];
  const hiringPriorities: string[] = [];

  const hardSkillKeywords = [
    'python', 'pytorch', 'tensorflow', 'faiss', 'pinecone', 'vector database',
    'search', 'ranking', 'nlp', 'transformer', 'embedding', 'llm', 'rag',
    'langchain', 'llamaindex', 'ml', 'machine learning', 'deep learning',
    'kubernetes', 'docker', 'aws', 'gcp', 'sql', 'spark', 'kafka',
    'recommendation', 'information retrieval', 'a/b testing', 'mlops',
    'sentence transformers', 'cross-encoder', 'fine-tuning'
  ];

  const softSkillKeywords = [
    'mentor', 'collaborate', 'communicate', 'leadership', 'ownership',
    'growth mindset', 'team player', 'self-starter', 'initiative'
  ];

  const domainKeywords = [
    'search', 'ranking', 'recommendation', 'nlp', 'information retrieval',
    'personalization', 'relevance', 'ai', 'machine learning'
  ];

  hardSkillKeywords.forEach(skill => {
    if (jdLower.includes(skill)) hardSkills.push(skill);
  });

  softSkillKeywords.forEach(skill => {
    if (jdLower.includes(skill)) softSkills.push(skill);
  });

  domainKeywords.forEach(domain => {
    if (jdLower.includes(domain)) domainExpertise.push(domain);
  });

  let seniority = 'Mid-level';
  if (jdLower.includes('staff') || jdLower.includes('principal')) seniority = 'Staff+';
  else if (jdLower.includes('senior') || jdLower.includes('5+ years') || jdLower.includes('7+ years')) seniority = 'Senior';
  else if (jdLower.includes('lead')) seniority = 'Lead';
  else if (jdLower.includes('junior') || jdLower.includes('entry')) seniority = 'Junior';

  const ownershipLevel = jdLower.includes('ownership') || jdLower.includes('own') ? 'High' : 'Medium';
  const leadershipExpectations = jdLower.includes('mentor') || jdLower.includes('lead') ? 'Mentorship expected' : 'IC role';
  const startupMindset = jdLower.includes('startup') || jdLower.includes('fast') || jdLower.includes('ship');
  const productMindset = jdLower.includes('product') || jdLower.includes('user');
  const communicationRequirements = jdLower.includes('collaborate') || jdLower.includes('cross-functional') ? 'Strong' : 'Standard';

  if (hardSkills.length > 8) hiringPriorities.push('Technical depth critical');
  if (domainExpertise.length > 3) hiringPriorities.push('Domain expertise required');
  if (softSkills.length > 2) hiringPriorities.push('Culture fit important');
  if (seniority === 'Senior' || seniority === 'Staff+') hiringPriorities.push('Experience level non-negotiable');

  const roleDifficultyScore = Math.min(100,
    hardSkills.length * 5 +
    (seniority === 'Staff+' ? 30 : seniority === 'Senior' ? 20 : 10) +
    domainExpertise.length * 5 +
    (startupMindset ? 10 : 0)
  );

  return {
    hardSkills,
    softSkills,
    seniority,
    ownershipLevel,
    domainExpertise,
    leadershipExpectations,
    startupMindset,
    productMindset,
    communicationRequirements,
    roleDifficultyScore,
    hiringPriorities
  };
}

function computeJobRelevance(candidate: Candidate, ji: JobIntelligence): number {
  let score = 0;
  const candidateSkills = candidate.skills.map(s => s.name.toLowerCase());
  const candidateHistory = candidate.workHistory.map(w =>
    [...w.achievements, ...w.responsibilities, w.title, w.industry].join(' ').toLowerCase()
  ).join(' ');

  const allText = (candidate.headline + ' ' + candidate.summary + ' ' + candidateHistory).toLowerCase();

  // Hard skill matching with semantic understanding
  let hardSkillMatch = 0;
  ji.hardSkills.forEach(skill => {
    if (candidateSkills.some(cs => cs.includes(skill) || skill.includes(cs))) {
      hardSkillMatch++;
    } else if (allText.includes(skill)) {
      hardSkillMatch += 0.7;
    } else {
      // Check semantic clusters
      const cluster = skillClusters.find(c => c.skills.some(s => s.toLowerCase().includes(skill)));
      if (cluster && candidateSkills.some(cs => cluster.skills.some(s => s.toLowerCase().includes(cs)))) {
        hardSkillMatch += 0.5;
      }
    }
  });
  score += (hardSkillMatch / Math.max(ji.hardSkills.length, 1)) * 40;

  // Domain expertise matching
  let domainMatch = 0;
  ji.domainExpertise.forEach(domain => {
    if (allText.includes(domain)) domainMatch++;
  });
  score += (domainMatch / Math.max(ji.domainExpertise.length, 1)) * 25;

  // Seniority matching
  const expYears = candidate.yearsOfExperience;
  if (ji.seniority === 'Senior' && expYears >= 5) score += 20;
  else if (ji.seniority === 'Senior' && expYears >= 3) score += 10;
  else if (ji.seniority === 'Staff+' && expYears >= 8) score += 20;
  else if (ji.seniority === 'Staff+' && expYears >= 5) score += 12;
  else if (ji.seniority === 'Mid-level' && expYears >= 3) score += 20;
  else if (ji.seniority === 'Junior') score += 15;
  else score += 5;

  // Soft skill & culture match
  let softMatch = 0;
  ji.softSkills.forEach(skill => {
    if (allText.includes(skill)) softMatch++;
  });
  score += (softMatch / Math.max(ji.softSkills.length, 1)) * 15;

  return Math.min(100, Math.round(score));
}

function computeSkillEvidence(candidate: Candidate): number {
  let totalEvidence = 0;
  let totalSkills = candidate.skills.length;

  candidate.skills.forEach(skill => {
    let evidence = 0;

    // Duration-based evidence
    if (skill.durationYears >= 5) evidence += 30;
    else if (skill.durationYears >= 3) evidence += 20;
    else if (skill.durationYears >= 1) evidence += 10;
    else evidence += 3;

    // Endorsement-based evidence
    if (skill.endorsements >= 100) evidence += 25;
    else if (skill.endorsements >= 50) evidence += 18;
    else if (skill.endorsements >= 20) evidence += 12;
    else if (skill.endorsements >= 5) evidence += 6;
    else evidence += 2;

    // Proficiency consistency check
    if (skill.proficiency === 'Expert' && skill.durationYears >= 4 && skill.endorsements >= 30) evidence += 25;
    else if (skill.proficiency === 'Expert' && (skill.durationYears < 2 || skill.endorsements < 5)) evidence -= 10;
    else if (skill.proficiency === 'Advanced' && skill.durationYears >= 2) evidence += 15;
    else evidence += 8;

    // Career history verification
    const mentionedInHistory = candidate.workHistory.some(w =>
      [...w.achievements, ...w.responsibilities].join(' ').toLowerCase().includes(skill.name.toLowerCase())
    );
    if (mentionedInHistory) evidence += 20;

    totalEvidence += Math.max(0, evidence);
  });

  return Math.min(100, Math.round(totalEvidence / Math.max(totalSkills, 1)));
}

function computeCareerMomentum(candidate: Candidate): number {
  let score = 0;
  const history = candidate.workHistory;

  if (history.length < 2) return 30;

  // Title progression
  const titleLevels: Record<string, number> = {
    'intern': 1, 'junior': 2, 'associate': 2,
    'software engineer': 3, 'ml engineer': 3, 'developer': 3, 'engineer': 3,
    'research assistant': 3, 'analyst': 3, 'data scientist': 3,
    'senior': 5, 'staff': 7, 'principal': 8, 'lead': 6,
    'manager': 7, 'director': 8, 'vp': 9
  };

  let maxLevel = 0;
  let minLevel = 10;
  history.forEach(w => {
    const titleLower = w.title.toLowerCase();
    Object.entries(titleLevels).forEach(([key, level]) => {
      if (titleLower.includes(key)) {
        maxLevel = Math.max(maxLevel, level);
        minLevel = Math.min(minLevel, level);
      }
    });
  });

  const progression = maxLevel - minLevel;
  score += Math.min(35, progression * 10);

  // Company progression
  const companySizes = { '1': 1, '50-200': 2, '100-200': 2, '200-500': 3, '500-1000': 4, '1000-5000': 5, '5000+': 6, 'University': 3 };
  let companyGrowth = 0;
  for (let i = 1; i < history.length; i++) {
    const prevSize = (companySizes as any)[history[i].companySize] || 3;
    const currSize = (companySizes as any)[history[i - 1].companySize] || 3;
    if (currSize >= prevSize) companyGrowth++;
  }
  score += Math.min(25, companyGrowth * 12);

  // Achievement density
  const totalAchievements = history.reduce((sum, w) => sum + w.achievements.length, 0);
  score += Math.min(25, totalAchievements * 3);

  // Tenure stability
  const avgTenure = history.reduce((sum, w) => sum + w.durationMonths, 0) / history.length;
  if (avgTenure >= 24) score += 15;
  else if (avgTenure >= 18) score += 10;
  else score += 5;

  return Math.min(100, Math.round(score));
}

function computeRecruiterInterest(candidate: Candidate): number {
  const s = candidate.signals;
  let score = 0;

  // Profile views
  if (s.profileViews30d >= 300) score += 25;
  else if (s.profileViews30d >= 150) score += 18;
  else if (s.profileViews30d >= 50) score += 10;
  else score += 3;

  // Recruiter saves
  if (s.recruiterSaves30d >= 20) score += 25;
  else if (s.recruiterSaves30d >= 10) score += 18;
  else if (s.recruiterSaves30d >= 5) score += 10;
  else score += 3;

  // Search appearances
  if (s.searchAppearances30d >= 1500) score += 20;
  else if (s.searchAppearances30d >= 800) score += 14;
  else if (s.searchAppearances30d >= 300) score += 8;
  else score += 3;

  // Endorsements
  if (s.endorsementsReceived >= 500) score += 15;
  else if (s.endorsementsReceived >= 200) score += 10;
  else if (s.endorsementsReceived >= 50) score += 6;
  else score += 2;

  // Connection count
  if (s.connectionCount >= 3000) score += 15;
  else if (s.connectionCount >= 1500) score += 10;
  else if (s.connectionCount >= 500) score += 6;
  else score += 2;

  return Math.min(100, Math.round(score));
}

function computeHiringReadiness(candidate: Candidate): number {
  const s = candidate.signals;
  let score = 0;

  if (s.openToWork) score += 25;
  else score += 5;

  if (s.noticePeriodDays <= 15) score += 20;
  else if (s.noticePeriodDays <= 30) score += 15;
  else if (s.noticePeriodDays <= 60) score += 8;
  else score += 3;

  if (s.recruiterResponseRate >= 80) score += 20;
  else if (s.recruiterResponseRate >= 50) score += 12;
  else if (s.recruiterResponseRate >= 30) score += 6;
  else score += 2;

  if (s.avgResponseTimeHours <= 6) score += 15;
  else if (s.avgResponseTimeHours <= 24) score += 10;
  else if (s.avgResponseTimeHours <= 48) score += 5;
  else score += 2;

  if (s.interviewCompletionRate >= 90) score += 10;
  else if (s.interviewCompletionRate >= 70) score += 6;
  else score += 2;

  if (s.offerAcceptanceRate >= 60) score += 10;
  else if (s.offerAcceptanceRate >= 40) score += 6;
  else score += 2;

  return Math.min(100, Math.round(score));
}

function computeBuilderIntelligence(candidate: Candidate): number {
  const s = candidate.signals;
  let score = 0;

  // GitHub activity
  if (s.githubActivityScore >= 90) score += 40;
  else if (s.githubActivityScore >= 70) score += 30;
  else if (s.githubActivityScore >= 50) score += 20;
  else if (s.githubActivityScore >= 30) score += 10;
  else score += 3;

  // Open source evidence from work history
  const allText = candidate.workHistory.map(w =>
    [...w.achievements, ...w.responsibilities].join(' ')
  ).join(' ').toLowerCase();

  if (allText.includes('open source') || allText.includes('open-source') || allText.includes('contributor')) score += 20;
  if (allText.includes('built') || allText.includes('designed') || allText.includes('architected')) score += 15;
  if (allText.includes('published') || allText.includes('paper') || allText.includes('research')) score += 15;
  if (allText.includes('patent')) score += 10;

  return Math.min(100, Math.round(score));
}

function computeCertificationScore(candidate: Candidate): number {
  if (candidate.certifications.length === 0) return 10;

  let score = 0;
  const premiumIssuers = ['google', 'amazon', 'aws', 'microsoft', 'cncf', 'elastic', 'deeplearning.ai'];

  candidate.certifications.forEach(cert => {
    const issuerLower = cert.issuer.toLowerCase();
    if (premiumIssuers.some(p => issuerLower.includes(p))) {
      score += 25;
    } else if (issuerLower.includes('coursera') || issuerLower.includes('stanford')) {
      score += 15;
    } else if (issuerLower.includes('udemy') || issuerLower.includes('udacity')) {
      score += 8;
    } else {
      score += 5;
    }
  });

  return Math.min(100, Math.round(score));
}

function computeEducationScore(candidate: Candidate): number {
  let score = 0;

  candidate.education.forEach(edu => {
    if (edu.tier === 'Tier 1') score += 30;
    else if (edu.tier === 'Tier 2') score += 18;
    else score += 8;

    if (edu.degree === 'PhD') score += 20;
    else if (edu.degree === 'MS' || edu.degree === 'MSc') score += 12;
    else if (edu.degree === 'BS' || edu.degree === 'BE' || edu.degree === 'BTech' || edu.degree === 'BCS') score += 6;

    const fieldLower = edu.field.toLowerCase();
    if (fieldLower.includes('computer science') || fieldLower.includes('machine learning') || fieldLower.includes('ai') || fieldLower.includes('nlp')) {
      score += 10;
    } else if (fieldLower.includes('eecs') || fieldLower.includes('engineering') || fieldLower.includes('statistics') || fieldLower.includes('math')) {
      score += 7;
    } else {
      score += 3;
    }
  });

  return Math.min(100, Math.round(score));
}

function computeTrustScore(candidate: Candidate): number {
  const s = candidate.signals;
  let score = 0;

  if (s.verifiedEmail) score += 15;
  if (s.verifiedPhone) score += 15;
  if (s.linkedinConnected) score += 15;

  if (s.profileCompleteness >= 90) score += 20;
  else if (s.profileCompleteness >= 75) score += 12;
  else if (s.profileCompleteness >= 60) score += 6;
  else score += 2;

  // Consistency checks
  const hasConsistentHistory = candidate.workHistory.length >= 2;
  if (hasConsistentHistory) score += 15;

  const hasDetailedAchievements = candidate.workHistory.every(w => w.achievements.length >= 2);
  if (hasDetailedAchievements) score += 10;

  if (s.connectionCount >= 500) score += 10;
  else if (s.connectionCount >= 100) score += 5;

  return Math.min(100, Math.round(score));
}

function computeHoneypotProbability(candidate: Candidate): number {
  let redFlags = 0;

  // Keyword stuffing detection
  const expertSkills = candidate.skills.filter(s => s.proficiency === 'Expert');
  if (expertSkills.length >= 8 && candidate.yearsOfExperience <= 4) redFlags += 25;

  // Low endorsement for "expert" skills
  const lowEndorsementExperts = expertSkills.filter(s => s.endorsements < 10);
  if (lowEndorsementExperts.length >= 3) redFlags += 20;

  // Too many unrelated skills
  const uniqueCategories = new Set(candidate.skills.map(s => s.category));
  if (uniqueCategories.size >= 6 && candidate.yearsOfExperience <= 5) redFlags += 15;

  // Short duration for expert claims
  const shortDurationExperts = expertSkills.filter(s => s.durationYears <= 1);
  if (shortDurationExperts.length >= 2) redFlags += 20;

  // Low github but claims builder skills
  if (candidate.signals.githubActivityScore < 20 &&
    candidate.skills.some(s => s.name.toLowerCase().includes('open source'))) redFlags += 15;

  // Unrealistic salary for experience
  if (candidate.yearsOfExperience <= 3 && candidate.signals.salaryExpectation.includes('200K')) redFlags += 10;

  // Low profile completeness with many claims
  if (candidate.signals.profileCompleteness < 70 && candidate.skills.length >= 8) redFlags += 10;

  // No recruiter saves despite being "open to work"
  if (candidate.signals.openToWork && candidate.signals.recruiterSaves30d === 0) redFlags += 10;

  return Math.min(100, redFlags);
}

function generateATSRank(candidate: Candidate, ji: JobIntelligence): number {
  // Simulate a simple ATS keyword match ranking
  const allText = (candidate.headline + ' ' + candidate.summary +
    candidate.skills.map(s => s.name).join(' ')).toLowerCase();

  let keywordHits = 0;
  ji.hardSkills.forEach(skill => {
    if (allText.includes(skill)) keywordHits++;
  });

  // ATS overweights keyword count and education
  let atsScore = keywordHits * 10;
  if (candidate.education.some(e => e.tier === 'Tier 1')) atsScore += 15;
  atsScore += candidate.certifications.length * 5;
  atsScore += candidate.yearsOfExperience * 2;

  return atsScore;
}

function generateStrengths(candidate: Candidate, scores: Partial<CandidateScores>): string[] {
  const strengths: string[] = [];

  if ((scores.jobRelevance || 0) >= 75) strengths.push(`Strong job relevance (${scores.jobRelevance}%) — deep alignment with role requirements`);
  if ((scores.skillEvidence || 0) >= 70) strengths.push(`High skill evidence (${scores.skillEvidence}%) — skills backed by real experience and endorsements`);
  if ((scores.careerMomentum || 0) >= 70) strengths.push(`Excellent career trajectory — consistent upward progression`);
  if ((scores.recruiterInterest || 0) >= 70) strengths.push(`High recruiter demand — ${candidate.signals.recruiterSaves30d} saves and ${candidate.signals.profileViews30d} views in 30 days`);
  if ((scores.builderIntelligence || 0) >= 70) strengths.push(`Strong builder — GitHub activity score ${candidate.signals.githubActivityScore}/100`);
  if ((scores.hiringReadiness || 0) >= 70) strengths.push(`Ready to hire — ${candidate.signals.openToWork ? 'actively looking' : 'responsive'}, ${candidate.signals.noticePeriodDays}-day notice`);
  if ((scores.trustScore || 0) >= 80) strengths.push(`Highly trustworthy profile — verified and complete`);

  if (candidate.yearsOfExperience >= 8) strengths.push(`${candidate.yearsOfExperience} years of deep industry experience`);
  if (candidate.workHistory.some(w => ['Google', 'Meta', 'Netflix', 'Stripe', 'Anthropic', 'OpenAI', 'Uber', 'LinkedIn'].some(c => w.company.includes(c)))) {
    strengths.push(`Elite company pedigree — proven at top-tier companies`);
  }
  if (candidate.education.some(e => e.degree === 'PhD')) strengths.push(`PhD-level research expertise`);

  return strengths.slice(0, 5);
}

function generateWeaknesses(candidate: Candidate, scores: Partial<CandidateScores>, _ji: JobIntelligence): string[] {
  const weaknesses: string[] = [];

  if ((scores.jobRelevance || 0) < 50) weaknesses.push(`Limited direct relevance to role requirements`);
  if ((scores.skillEvidence || 0) < 50) weaknesses.push(`Skill claims lack strong evidence or endorsements`);
  if ((scores.careerMomentum || 0) < 50) weaknesses.push(`Career progression shows limited growth`);
  if (!candidate.signals.openToWork) weaknesses.push(`Not actively looking — may be harder to engage`);
  if (candidate.signals.avgResponseTimeHours > 48) weaknesses.push(`Slow recruiter response time (${candidate.signals.avgResponseTimeHours}h avg)`);
  if (candidate.signals.noticePeriodDays > 60) weaknesses.push(`Long notice period (${candidate.signals.noticePeriodDays} days)`);
  if (candidate.signals.githubActivityScore < 40) weaknesses.push(`Limited public engineering activity`);
  if ((scores.honeypotProbability || 0) > 30) weaknesses.push(`⚠️ Profile shows potential red flags — review carefully`);
  if (candidate.signals.offerAcceptanceRate < 50) weaknesses.push(`Low offer acceptance rate (${candidate.signals.offerAcceptanceRate}%) — may decline`);

  return weaknesses.slice(0, 4);
}

function generateMissingSkills(candidate: Candidate, ji: JobIntelligence): string[] {
  const candidateSkillsLower = candidate.skills.map(s => s.name.toLowerCase());
  const allText = (candidate.headline + ' ' + candidate.summary +
    candidate.workHistory.map(w => [...w.achievements, ...w.responsibilities].join(' ')).join(' ')).toLowerCase();

  return ji.hardSkills.filter(skill => {
    const hasDirectMatch = candidateSkillsLower.some(cs => cs.includes(skill) || skill.includes(cs));
    const hasTextMatch = allText.includes(skill);
    const hasSemanticMatch = skillClusters.some(cluster => {
      const clusterHasSkill = cluster.skills.some(s => s.toLowerCase().includes(skill));
      const candidateHasCluster = candidateSkillsLower.some(cs => cluster.skills.some(s => s.toLowerCase().includes(cs)));
      return clusterHasSkill && candidateHasCluster;
    });
    return !hasDirectMatch && !hasTextMatch && !hasSemanticMatch;
  });
}

function generateRiskFactors(candidate: Candidate, scores: Partial<CandidateScores>): string[] {
  const risks: string[] = [];

  if ((scores.honeypotProbability || 0) > 40) risks.push(`🔴 High honeypot probability (${scores.honeypotProbability}%) — possible keyword stuffing or inflated claims`);
  if (candidate.signals.offerAcceptanceRate < 40) risks.push(`May decline offer — historical acceptance rate only ${candidate.signals.offerAcceptanceRate}%`);
  if (!candidate.signals.linkedinConnected) risks.push(`LinkedIn not connected — limited verification`);
  if (!candidate.signals.verifiedPhone) risks.push(`Phone not verified`);
  if (candidate.signals.profileCompleteness < 70) risks.push(`Incomplete profile (${candidate.signals.profileCompleteness}%) — limited data for assessment`);
  if (candidate.signals.interviewCompletionRate < 70) risks.push(`Low interview completion rate (${candidate.signals.interviewCompletionRate}%) — may drop out`);

  return risks;
}

function generateGrowthPotential(_candidate: Candidate, scores: Partial<CandidateScores>): string {
  const momentum = scores.careerMomentum || 0;
  if (momentum >= 80) return 'Exceptional — trajectory suggests future leadership potential within 2-3 years';
  if (momentum >= 60) return 'Strong — consistent growth pattern with room for senior/staff progression';
  if (momentum >= 40) return 'Moderate — steady progression, may need mentorship for acceleration';
  return 'Developing — early career, growth potential depends on environment and mentorship';
}

function generateRecommendation(_candidate: Candidate, scores: Partial<CandidateScores>): string {
  const finalScore = scores.finalScore || 0;
  if (finalScore >= 85) return '🟢 STRONGLY RECOMMEND — Exceptional match. Fast-track for interviews.';
  if (finalScore >= 70) return '🟢 RECOMMEND — Strong candidate. Schedule technical screen.';
  if (finalScore >= 55) return '🟡 CONSIDER — Good potential with some gaps. Worth a conversation.';
  if (finalScore >= 40) return '🟠 MAYBE — Partial match. Consider if pipeline is thin.';
  return '🔴 PASS — Significant gaps. Not recommended for this role.';
}

function generateWhyRanked(candidate: Candidate, scores: Partial<CandidateScores>, rank: number): string {
  const parts: string[] = [];
  parts.push(`Ranked #${rank} overall with ${scores.finalScore}% confidence.`);

  if ((scores.jobRelevance || 0) >= 70) parts.push(`Strong role alignment from ${candidate.yearsOfExperience} years in ${candidate.industry}.`);
  if ((scores.skillEvidence || 0) >= 70) parts.push(`Skills verified through career history and ${candidate.signals.endorsementsReceived}+ endorsements.`);
  if ((scores.recruiterInterest || 0) >= 70) parts.push(`High market demand with ${candidate.signals.recruiterSaves30d} recruiter saves.`);
  if ((scores.builderIntelligence || 0) >= 70) parts.push(`Active builder with ${candidate.signals.githubActivityScore}/100 GitHub score.`);
  if (candidate.signals.openToWork) parts.push(`Currently open to opportunities.`);

  return parts.join(' ');
}

export function scoreAllCandidates(candidates: Candidate[], jobDescription: string): CandidateScores[] {
  const ji = analyzeJobDescription(jobDescription);

  // First pass: compute all scores
  const rawScores = candidates.map(candidate => {
    const jobRelevance = computeJobRelevance(candidate, ji);
    const skillEvidence = computeSkillEvidence(candidate);
    const careerMomentum = computeCareerMomentum(candidate);
    const recruiterInterest = computeRecruiterInterest(candidate);
    const hiringReadiness = computeHiringReadiness(candidate);
    const builderIntelligence = computeBuilderIntelligence(candidate);
    const certificationScore = computeCertificationScore(candidate);
    const educationScore = computeEducationScore(candidate);
    const trustScore = computeTrustScore(candidate);
    const honeypotProbability = computeHoneypotProbability(candidate);

    // Penalty calculation
    let penalty = 0;
    if (honeypotProbability > 40) penalty += honeypotProbability * 0.3;
    if (candidate.signals.recruiterResponseRate < 30) penalty += 5;
    if (candidate.signals.noticePeriodDays > 60) penalty += 3;
    if (candidate.signals.profileCompleteness < 70) penalty += 5;
    if (candidate.signals.githubActivityScore < 20) penalty += 3;

    // Weighted final score
    const rawFinal =
      jobRelevance * 0.30 +
      skillEvidence * 0.15 +
      careerMomentum * 0.10 +
      recruiterInterest * 0.10 +
      hiringReadiness * 0.10 +
      builderIntelligence * 0.10 +
      certificationScore * 0.05 +
      educationScore * 0.05 +
      trustScore * 0.05;

    const finalScore = Math.max(0, Math.round(rawFinal - penalty));
    const confidence = Math.round(
      (candidate.signals.profileCompleteness * 0.3 +
        (100 - honeypotProbability) * 0.3 +
        trustScore * 0.2 +
        Math.min(100, candidate.skills.length * 10) * 0.2)
    );

    const atsScore = generateATSRank(candidate, ji);

    return {
      candidateId: candidate.id,
      jobRelevance,
      skillEvidence,
      careerMomentum,
      recruiterInterest,
      hiringReadiness,
      builderIntelligence,
      certificationScore,
      educationScore,
      trustScore,
      honeypotProbability,
      penaltyScore: penalty,
      finalScore,
      confidence,
      atsScore,
      atsRank: 0,
      recruiterMindRank: 0,
      isHiddenTalent: false,
      hiddenTalentReasons: [] as string[],
      strengths: [] as string[],
      weaknesses: [] as string[],
      missingSkills: [] as string[],
      riskFactors: [] as string[],
      growthPotential: '',
      recruiterRecommendation: '',
      whyRanked: ''
    };
  });

  // Sort by ATS score for ATS ranking
  const atsSorted = [...rawScores].sort((a, b) => b.atsScore - a.atsScore);
  atsSorted.forEach((s, i) => s.atsRank = i + 1);

  // Sort by RecruiterMind score for RM ranking
  const rmSorted = [...rawScores].sort((a, b) => b.finalScore - a.finalScore);
  rmSorted.forEach((s, i) => s.recruiterMindRank = i + 1);

  // Detect hidden talent
  rawScores.forEach(s => {
    const candidate = candidates.find(c => c.id === s.candidateId)!;
    const rankDiff = s.atsRank - s.recruiterMindRank;

    if (rankDiff >= 3) {
      s.isHiddenTalent = true;
      if (candidate.signals.githubActivityScore >= 70) s.hiddenTalentReasons.push(`Strong GitHub activity (${candidate.signals.githubActivityScore}/100) missed by ATS`);
      if (s.recruiterInterest >= 60) s.hiddenTalentReasons.push(`High recruiter demand — ${candidate.signals.recruiterSaves30d} saves in 30 days`);
      if (s.careerMomentum >= 60) s.hiddenTalentReasons.push(`Excellent career growth trajectory`);
      if (s.skillEvidence >= 65) s.hiddenTalentReasons.push(`Skills backed by strong evidence, not just keywords`);
      if (s.hiringReadiness >= 60) s.hiddenTalentReasons.push(`Ready and responsive — likely to join quickly`);
    }
  });

  // Generate explanations
  rawScores.forEach(s => {
    const candidate = candidates.find(c => c.id === s.candidateId)!;
    s.strengths = generateStrengths(candidate, s);
    s.weaknesses = generateWeaknesses(candidate, s, ji);
    s.missingSkills = generateMissingSkills(candidate, ji);
    s.riskFactors = generateRiskFactors(candidate, s);
    s.growthPotential = generateGrowthPotential(candidate, s);
    s.recruiterRecommendation = generateRecommendation(candidate, s);
    s.whyRanked = generateWhyRanked(candidate, s, s.recruiterMindRank);
  });

  // Return sorted by RecruiterMind rank
  return rawScores.sort((a, b) => a.recruiterMindRank - b.recruiterMindRank);
}
