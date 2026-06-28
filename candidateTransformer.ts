import type { Candidate, WorkHistory, Education, Skill, Certification, Language, RedrobSignals } from '../data/candidates';

// Common field name mappings for different input formats
const fieldMappings: Record<string, string[]> = {
  // Basic info
  id: ['id', 'candidateId', 'candidate_id', 'uid', 'uuid', '_id'],
  name: ['name', 'fullName', 'full_name', 'candidateName', 'candidate_name', 'displayName'],
  avatar: ['avatar', 'emoji', 'icon', 'photo', 'picture', 'profilePic'],
  headline: ['headline', 'tagline', 'title', 'professionalHeadline', 'professional_headline', 'bio_headline'],
  summary: ['summary', 'about', 'bio', 'description', 'professionalSummary', 'professional_summary', 'aboutMe'],
  currentTitle: ['currentTitle', 'current_title', 'jobTitle', 'job_title', 'title', 'position', 'role', 'currentPosition', 'currentRole'],
  currentCompany: ['currentCompany', 'current_company', 'company', 'employer', 'organization', 'currentEmployer', 'companyName'],
  companySize: ['companySize', 'company_size', 'employeeCount', 'employee_count', 'size', 'orgSize'],
  industry: ['industry', 'sector', 'field', 'domain', 'businessArea', 'vertical'],
  yearsOfExperience: ['yearsOfExperience', 'years_of_experience', 'experience', 'totalExperience', 'total_experience', 'yoe', 'experienceYears'],
  location: ['location', 'city', 'address', 'region', 'place', 'geo', 'currentLocation', 'current_location'],
  
  // Arrays
  workHistory: ['workHistory', 'work_history', 'experience', 'experiences', 'employment', 'jobs', 'positions', 'workExperience', 'work_experience', 'employmentHistory'],
  education: ['education', 'educations', 'academics', 'schooling', 'degrees', 'educationHistory', 'education_history'],
  skills: ['skills', 'skillset', 'skill_set', 'abilities', 'competencies', 'expertise', 'technicalSkills', 'technical_skills'],
  certifications: ['certifications', 'certificates', 'certs', 'credentials', 'licenses', 'qualifications'],
  languages: ['languages', 'languageSkills', 'language_skills', 'spokenLanguages'],
  
  // Signals
  signals: ['signals', 'metadata', 'stats', 'metrics', 'analytics', 'redrobSignals', 'candidateSignals', 'profileData']
};

// Work history field mappings
const workHistoryMappings: Record<string, string[]> = {
  company: ['company', 'companyName', 'company_name', 'employer', 'organization', 'org'],
  title: ['title', 'position', 'role', 'jobTitle', 'job_title', 'designation'],
  duration: ['duration', 'period', 'tenure', 'dateRange', 'date_range', 'dates'],
  durationMonths: ['durationMonths', 'duration_months', 'months', 'tenureMonths', 'lengthMonths'],
  industry: ['industry', 'sector', 'field', 'domain'],
  companySize: ['companySize', 'company_size', 'size', 'employeeCount'],
  achievements: ['achievements', 'accomplishments', 'highlights', 'results', 'impact', 'keyAchievements'],
  responsibilities: ['responsibilities', 'duties', 'tasks', 'jobDuties', 'roleResponsibilities', 'description']
};

// Education field mappings
const educationMappings: Record<string, string[]> = {
  institution: ['institution', 'school', 'university', 'college', 'name', 'institutionName', 'schoolName'],
  degree: ['degree', 'qualification', 'degreeType', 'level', 'award'],
  field: ['field', 'major', 'fieldOfStudy', 'field_of_study', 'specialization', 'subject', 'course'],
  tier: ['tier', 'ranking', 'prestige', 'level', 'institutionTier'],
  year: ['year', 'graduationYear', 'graduation_year', 'endYear', 'completionYear', 'yearCompleted']
};

// Skill field mappings
const skillMappings: Record<string, string[]> = {
  name: ['name', 'skill', 'skillName', 'skill_name', 'title', 'technology', 'tool'],
  proficiency: ['proficiency', 'level', 'expertise', 'skillLevel', 'skill_level', 'rating'],
  endorsements: ['endorsements', 'endorsement_count', 'votes', 'recommendations', 'validations'],
  durationYears: ['durationYears', 'duration_years', 'years', 'experience', 'yearsUsed', 'yearsOfExperience'],
  category: ['category', 'type', 'skillCategory', 'skill_category', 'group', 'domain']
};

// Signal field mappings
const signalMappings: Record<string, string[]> = {
  profileCompleteness: ['profileCompleteness', 'profile_completeness', 'completeness', 'profileScore', 'completenessScore'],
  openToWork: ['openToWork', 'open_to_work', 'seeking', 'available', 'lookingForJob', 'activelyLooking', 'isOpenToWork'],
  recruiterResponseRate: ['recruiterResponseRate', 'recruiter_response_rate', 'responseRate', 'response_rate', 'replyRate'],
  avgResponseTimeHours: ['avgResponseTimeHours', 'avg_response_time_hours', 'responseTime', 'response_time', 'avgReplyTime'],
  profileViews30d: ['profileViews30d', 'profile_views_30d', 'profileViews', 'views', 'viewsLast30Days'],
  recruiterSaves30d: ['recruiterSaves30d', 'recruiter_saves_30d', 'saves', 'savedByRecruiters', 'bookmarks'],
  searchAppearances30d: ['searchAppearances30d', 'search_appearances_30d', 'searchAppearances', 'impressions', 'searchImpressions'],
  githubActivityScore: ['githubActivityScore', 'github_activity_score', 'githubScore', 'github_score', 'githubActivity', 'codingActivity'],
  interviewCompletionRate: ['interviewCompletionRate', 'interview_completion_rate', 'interviewCompletion', 'completedInterviews'],
  offerAcceptanceRate: ['offerAcceptanceRate', 'offer_acceptance_rate', 'acceptanceRate', 'offerAcceptance'],
  endorsementsReceived: ['endorsementsReceived', 'endorsements_received', 'totalEndorsements', 'endorsements'],
  noticePeriodDays: ['noticePeriodDays', 'notice_period_days', 'noticePeriod', 'notice_period', 'availability'],
  salaryExpectation: ['salaryExpectation', 'salary_expectation', 'expectedSalary', 'salary', 'compensation', 'expectedCompensation'],
  relocationPreference: ['relocationPreference', 'relocation_preference', 'willingToRelocate', 'relocate', 'openToRelocation'],
  verifiedEmail: ['verifiedEmail', 'verified_email', 'emailVerified', 'email_verified', 'hasVerifiedEmail'],
  verifiedPhone: ['verifiedPhone', 'verified_phone', 'phoneVerified', 'phone_verified', 'hasVerifiedPhone'],
  linkedinConnected: ['linkedinConnected', 'linkedin_connected', 'hasLinkedin', 'linkedIn', 'linkedinVerified'],
  connectionCount: ['connectionCount', 'connection_count', 'connections', 'networkSize', 'linkedinConnections']
};

// Avatar emojis based on name/characteristics
const avatarEmojis = ['👨‍💻', '👩‍💻', '👨🏻‍💻', '👩🏻‍💻', '👨🏼‍💻', '👩🏼‍💻', '👨🏽‍💻', '👩🏽‍💻', '👨🏾‍💻', '👩🏾‍💻', '👨🏿‍💻', '👩🏿‍💻', '🧑‍💻', '🧑🏻‍💻', '🧑🏼‍💻', '🧑🏽‍💻', '🧑🏾‍💻', '🧑🏿‍💻'];

// Tier 1 institutions
const tier1Institutions = [
  'stanford', 'mit', 'harvard', 'berkeley', 'caltech', 'princeton', 'yale', 'columbia', 'cornell', 'upenn',
  'carnegie mellon', 'cmu', 'georgia tech', 'michigan', 'ucla', 'uc berkeley', 'oxford', 'cambridge',
  'iit', 'iit bombay', 'iit delhi', 'iit madras', 'iit kanpur', 'tsinghua', 'peking', 'tokyo', 'eth zurich',
  'imperial', 'toronto', 'waterloo', 'ntu', 'nus', 'kaist', 'technion'
];

// Skill categories
const skillCategories: Record<string, string[]> = {
  'ML Framework': ['pytorch', 'tensorflow', 'keras', 'jax', 'scikit-learn', 'sklearn', 'mxnet', 'caffe'],
  'Programming': ['python', 'java', 'javascript', 'typescript', 'go', 'golang', 'rust', 'c++', 'c#', 'scala', 'ruby', 'php', 'swift', 'kotlin'],
  'Frontend': ['react', 'vue', 'angular', 'svelte', 'next.js', 'nextjs', 'html', 'css', 'tailwind'],
  'Backend': ['node.js', 'nodejs', 'express', 'fastapi', 'django', 'flask', 'spring', 'rails', 'asp.net'],
  'Database': ['postgresql', 'postgres', 'mysql', 'mongodb', 'redis', 'elasticsearch', 'cassandra', 'dynamodb', 'sqlite'],
  'Cloud': ['aws', 'gcp', 'azure', 'cloud', 'ec2', 's3', 'lambda', 'cloudformation'],
  'Infrastructure': ['kubernetes', 'k8s', 'docker', 'terraform', 'ansible', 'jenkins', 'ci/cd', 'devops'],
  'Vector Search': ['faiss', 'pinecone', 'weaviate', 'milvus', 'qdrant', 'chroma', 'vector database'],
  'AI Domain': ['machine learning', 'deep learning', 'nlp', 'computer vision', 'recommendation', 'search', 'ranking', 'llm', 'genai', 'generative ai'],
  'Deep Learning': ['transformer', 'bert', 'gpt', 'cnn', 'rnn', 'lstm', 'attention', 'neural network'],
  'NLP': ['nlp', 'natural language', 'text processing', 'sentiment', 'ner', 'pos tagging', 'language model'],
  'MLOps': ['mlflow', 'kubeflow', 'mlops', 'model serving', 'feature store', 'model monitoring'],
  'Data Engineering': ['spark', 'kafka', 'airflow', 'hadoop', 'hive', 'presto', 'dbt', 'etl', 'data pipeline'],
  'LLM Tooling': ['langchain', 'llamaindex', 'openai api', 'anthropic', 'hugging face', 'prompt engineering'],
  'Leadership': ['management', 'leadership', 'mentorship', 'team lead', 'tech lead', 'people management']
};

// Helper to find mapped field value
function findMappedValue(obj: Record<string, unknown>, mappings: string[]): unknown {
  for (const key of mappings) {
    if (obj[key] !== undefined) return obj[key];
    // Try case-insensitive match
    const lowerKey = key.toLowerCase();
    for (const objKey of Object.keys(obj)) {
      if (objKey.toLowerCase() === lowerKey) return obj[objKey];
    }
  }
  return undefined;
}

// Generate avatar based on name
function generateAvatar(name: string): string {
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return avatarEmojis[hash % avatarEmojis.length];
}

// Determine institution tier
function determineInstitutionTier(institution: string): 'Tier 1' | 'Tier 2' | 'Tier 3' {
  const lower = institution.toLowerCase();
  if (tier1Institutions.some(t => lower.includes(t))) return 'Tier 1';
  if (lower.includes('university') || lower.includes('institute') || lower.includes('college')) return 'Tier 2';
  return 'Tier 3';
}

// Determine skill category
function determineSkillCategory(skillName: string): string {
  const lower = skillName.toLowerCase();
  for (const [category, keywords] of Object.entries(skillCategories)) {
    if (keywords.some(k => lower.includes(k) || k.includes(lower))) {
      return category;
    }
  }
  return 'Technical';
}

// Parse proficiency level
function parseProficiency(value: unknown): 'Expert' | 'Advanced' | 'Intermediate' | 'Beginner' {
  if (typeof value === 'string') {
    const lower = value.toLowerCase();
    if (lower.includes('expert') || lower.includes('master') || lower === '5' || lower === 'senior') return 'Expert';
    if (lower.includes('advanced') || lower.includes('proficient') || lower === '4') return 'Advanced';
    if (lower.includes('intermediate') || lower.includes('moderate') || lower === '3') return 'Intermediate';
    return 'Beginner';
  }
  if (typeof value === 'number') {
    if (value >= 4) return 'Expert';
    if (value >= 3) return 'Advanced';
    if (value >= 2) return 'Intermediate';
    return 'Beginner';
  }
  return 'Intermediate';
}

// Parse language proficiency
function parseLanguageProficiency(value: unknown): 'Native' | 'Fluent' | 'Professional' | 'Conversational' {
  if (typeof value === 'string') {
    const lower = value.toLowerCase();
    if (lower.includes('native') || lower.includes('mother tongue')) return 'Native';
    if (lower.includes('fluent') || lower.includes('bilingual')) return 'Fluent';
    if (lower.includes('professional') || lower.includes('business')) return 'Professional';
    return 'Conversational';
  }
  return 'Professional';
}

// Calculate duration in months from date strings
function calculateDurationMonths(duration: string | undefined, startDate?: string, endDate?: string): number {
  if (typeof duration === 'string') {
    // Try to parse "2020 - Present" or "Jan 2020 - Dec 2023" format
    const match = duration.match(/(\d{4})\s*[-–]\s*(\d{4}|present|current|now)/i);
    if (match) {
      const startYear = parseInt(match[1]);
      const endYear = match[2].toLowerCase() === 'present' || match[2].toLowerCase() === 'current' || match[2].toLowerCase() === 'now'
        ? new Date().getFullYear()
        : parseInt(match[2]);
      return Math.max(1, (endYear - startYear) * 12);
    }
  }
  // Try start/end dates
  if (startDate && endDate) {
    try {
      const start = new Date(startDate);
      const end = endDate.toLowerCase().includes('present') ? new Date() : new Date(endDate);
      return Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 30)));
    } catch {
      // Fallback
    }
  }
  return 24; // Default 2 years
}

// Transform work history entry
function transformWorkHistory(entry: unknown): WorkHistory {
  if (typeof entry !== 'object' || entry === null) {
    return {
      company: 'Unknown Company',
      title: 'Unknown Position',
      duration: 'Unknown',
      durationMonths: 12,
      industry: 'Unknown',
      companySize: 'Unknown',
      achievements: [],
      responsibilities: []
    };
  }

  const obj = entry as Record<string, unknown>;
  const duration = findMappedValue(obj, workHistoryMappings.duration) as string || '';
  const startDate = (obj.startDate || obj.start_date || obj.from) as string | undefined;
  const endDate = (obj.endDate || obj.end_date || obj.to) as string | undefined;

  // Parse achievements - could be string or array
  let achievements: string[] = [];
  const achievementsRaw = findMappedValue(obj, workHistoryMappings.achievements);
  if (Array.isArray(achievementsRaw)) {
    achievements = achievementsRaw.map(a => String(a));
  } else if (typeof achievementsRaw === 'string') {
    achievements = achievementsRaw.split(/[;•\n]/).map(s => s.trim()).filter(Boolean);
  }

  // Parse responsibilities
  let responsibilities: string[] = [];
  const responsibilitiesRaw = findMappedValue(obj, workHistoryMappings.responsibilities);
  if (Array.isArray(responsibilitiesRaw)) {
    responsibilities = responsibilitiesRaw.map(r => String(r));
  } else if (typeof responsibilitiesRaw === 'string') {
    responsibilities = responsibilitiesRaw.split(/[;•\n]/).map(s => s.trim()).filter(Boolean);
  }

  // Build duration string if not present
  let durationStr = duration;
  if (!durationStr && startDate) {
    const endStr = endDate || 'Present';
    durationStr = `${startDate} - ${endStr}`;
  }

  return {
    company: String(findMappedValue(obj, workHistoryMappings.company) || 'Unknown Company'),
    title: String(findMappedValue(obj, workHistoryMappings.title) || 'Unknown Position'),
    duration: durationStr || 'Unknown',
    durationMonths: Number(findMappedValue(obj, workHistoryMappings.durationMonths)) || calculateDurationMonths(duration, startDate, endDate),
    industry: String(findMappedValue(obj, workHistoryMappings.industry) || 'Unknown'),
    companySize: String(findMappedValue(obj, workHistoryMappings.companySize) || 'Unknown'),
    achievements,
    responsibilities
  };
}

// Transform education entry
function transformEducation(entry: unknown): Education {
  if (typeof entry !== 'object' || entry === null) {
    return {
      institution: 'Unknown Institution',
      degree: 'Unknown',
      field: 'Unknown',
      tier: 'Tier 3',
      year: 2020
    };
  }

  const obj = entry as Record<string, unknown>;
  const institution = String(findMappedValue(obj, educationMappings.institution) || 'Unknown Institution');

  return {
    institution,
    degree: String(findMappedValue(obj, educationMappings.degree) || 'BS'),
    field: String(findMappedValue(obj, educationMappings.field) || 'Unknown'),
    tier: (findMappedValue(obj, educationMappings.tier) as Education['tier']) || determineInstitutionTier(institution),
    year: Number(findMappedValue(obj, educationMappings.year)) || 2020
  };
}

// Transform skill entry
function transformSkill(entry: unknown): Skill {
  if (typeof entry === 'string') {
    return {
      name: entry,
      proficiency: 'Intermediate',
      endorsements: Math.floor(Math.random() * 50) + 10,
      durationYears: Math.floor(Math.random() * 3) + 1,
      category: determineSkillCategory(entry)
    };
  }

  if (typeof entry !== 'object' || entry === null) {
    return {
      name: 'Unknown Skill',
      proficiency: 'Intermediate',
      endorsements: 10,
      durationYears: 1,
      category: 'Technical'
    };
  }

  const obj = entry as Record<string, unknown>;
  const name = String(findMappedValue(obj, skillMappings.name) || 'Unknown Skill');

  return {
    name,
    proficiency: parseProficiency(findMappedValue(obj, skillMappings.proficiency)),
    endorsements: Number(findMappedValue(obj, skillMappings.endorsements)) || Math.floor(Math.random() * 50) + 10,
    durationYears: Number(findMappedValue(obj, skillMappings.durationYears)) || Math.floor(Math.random() * 3) + 1,
    category: String(findMappedValue(obj, skillMappings.category)) || determineSkillCategory(name)
  };
}

// Transform certification entry
function transformCertification(entry: unknown): Certification {
  if (typeof entry === 'string') {
    return {
      name: entry,
      issuer: 'Unknown Issuer',
      year: new Date().getFullYear()
    };
  }

  if (typeof entry !== 'object' || entry === null) {
    return {
      name: 'Unknown Certification',
      issuer: 'Unknown Issuer',
      year: 2023
    };
  }

  const obj = entry as Record<string, unknown>;
  return {
    name: String(obj.name || obj.title || obj.certification || 'Unknown Certification'),
    issuer: String(obj.issuer || obj.organization || obj.provider || obj.authority || 'Unknown Issuer'),
    year: Number(obj.year || obj.date || obj.issued || new Date().getFullYear())
  };
}

// Transform language entry
function transformLanguage(entry: unknown): Language {
  if (typeof entry === 'string') {
    return {
      language: entry,
      proficiency: 'Professional'
    };
  }

  if (typeof entry !== 'object' || entry === null) {
    return {
      language: 'English',
      proficiency: 'Professional'
    };
  }

  const obj = entry as Record<string, unknown>;
  return {
    language: String(obj.language || obj.name || obj.lang || 'English'),
    proficiency: parseLanguageProficiency(obj.proficiency || obj.level || obj.fluency)
  };
}

// Transform signals
function transformSignals(obj: Record<string, unknown>, yearsOfExperience: number): RedrobSignals {
  const signalsObj = (findMappedValue(obj, fieldMappings.signals) || obj) as Record<string, unknown>;

  // Generate sensible defaults based on experience level
  const baseViews = yearsOfExperience * 20;
  const baseSaves = yearsOfExperience * 2;
  const baseSearches = yearsOfExperience * 100;
  const baseConnections = yearsOfExperience * 150;
  const baseEndorsements = yearsOfExperience * 30;

  return {
    profileCompleteness: Number(findMappedValue(signalsObj, signalMappings.profileCompleteness)) || Math.min(95, 60 + yearsOfExperience * 3),
    openToWork: Boolean(findMappedValue(signalsObj, signalMappings.openToWork) ?? Math.random() > 0.5),
    recruiterResponseRate: Number(findMappedValue(signalsObj, signalMappings.recruiterResponseRate)) || Math.floor(Math.random() * 40) + 50,
    avgResponseTimeHours: Number(findMappedValue(signalsObj, signalMappings.avgResponseTimeHours)) || Math.floor(Math.random() * 24) + 4,
    profileViews30d: Number(findMappedValue(signalsObj, signalMappings.profileViews30d)) || baseViews + Math.floor(Math.random() * 100),
    recruiterSaves30d: Number(findMappedValue(signalsObj, signalMappings.recruiterSaves30d)) || baseSaves + Math.floor(Math.random() * 10),
    searchAppearances30d: Number(findMappedValue(signalsObj, signalMappings.searchAppearances30d)) || baseSearches + Math.floor(Math.random() * 500),
    githubActivityScore: Number(findMappedValue(signalsObj, signalMappings.githubActivityScore)) || Math.floor(Math.random() * 50) + 30,
    interviewCompletionRate: Number(findMappedValue(signalsObj, signalMappings.interviewCompletionRate)) || Math.floor(Math.random() * 20) + 75,
    offerAcceptanceRate: Number(findMappedValue(signalsObj, signalMappings.offerAcceptanceRate)) || Math.floor(Math.random() * 30) + 50,
    endorsementsReceived: Number(findMappedValue(signalsObj, signalMappings.endorsementsReceived)) || baseEndorsements + Math.floor(Math.random() * 100),
    noticePeriodDays: Number(findMappedValue(signalsObj, signalMappings.noticePeriodDays)) || [15, 30, 30, 45, 60, 90][Math.floor(Math.random() * 6)],
    salaryExpectation: String(findMappedValue(signalsObj, signalMappings.salaryExpectation) || generateSalaryExpectation(yearsOfExperience)),
    relocationPreference: Boolean(findMappedValue(signalsObj, signalMappings.relocationPreference) ?? Math.random() > 0.6),
    verifiedEmail: Boolean(findMappedValue(signalsObj, signalMappings.verifiedEmail) ?? true),
    verifiedPhone: Boolean(findMappedValue(signalsObj, signalMappings.verifiedPhone) ?? Math.random() > 0.3),
    linkedinConnected: Boolean(findMappedValue(signalsObj, signalMappings.linkedinConnected) ?? Math.random() > 0.2),
    connectionCount: Number(findMappedValue(signalsObj, signalMappings.connectionCount)) || baseConnections + Math.floor(Math.random() * 500)
  };
}

// Generate salary expectation based on experience
function generateSalaryExpectation(yearsOfExperience: number): string {
  const baseMin = 80000 + yearsOfExperience * 15000;
  const baseMax = baseMin + 50000;
  const minK = Math.round(baseMin / 1000);
  const maxK = Math.round(baseMax / 1000);
  return `$${minK}K - $${maxK}K`;
}

// Calculate years of experience from work history
function calculateYearsOfExperience(workHistory: WorkHistory[]): number {
  if (workHistory.length === 0) return 0;
  const totalMonths = workHistory.reduce((sum, w) => sum + (w.durationMonths || 0), 0);
  return Math.max(1, Math.round(totalMonths / 12));
}

// Generate headline from title and skills
function generateHeadline(title: string, company: string, skills: string[]): string {
  const topSkills = skills.slice(0, 3).join(' | ');
  if (topSkills) {
    return `${title} | ${topSkills}`;
  }
  return `${title} at ${company}`;
}

// Main transformation function
export function transformCandidate(input: unknown, index: number): Candidate {
  if (typeof input !== 'object' || input === null) {
    throw new Error(`Candidate ${index + 1}: Invalid input - expected object`);
  }

  const obj = input as Record<string, unknown>;

  // Transform arrays first to calculate derived values
  const workHistoryRaw = findMappedValue(obj, fieldMappings.workHistory) as unknown[];
  const workHistory = Array.isArray(workHistoryRaw) 
    ? workHistoryRaw.map(transformWorkHistory)
    : [];

  const educationRaw = findMappedValue(obj, fieldMappings.education) as unknown[];
  const education = Array.isArray(educationRaw)
    ? educationRaw.map(transformEducation)
    : [];

  const skillsRaw = findMappedValue(obj, fieldMappings.skills) as unknown[];
  const skills = Array.isArray(skillsRaw)
    ? skillsRaw.map(transformSkill)
    : [];

  const certificationsRaw = findMappedValue(obj, fieldMappings.certifications) as unknown[];
  const certifications = Array.isArray(certificationsRaw)
    ? certificationsRaw.map(transformCertification)
    : [];

  const languagesRaw = findMappedValue(obj, fieldMappings.languages) as unknown[];
  const languages = Array.isArray(languagesRaw)
    ? languagesRaw.map(transformLanguage)
    : [{ language: 'English', proficiency: 'Professional' as const }];

  // Get basic fields
  const name = String(findMappedValue(obj, fieldMappings.name) || `Candidate ${index + 1}`);
  const currentTitle = String(findMappedValue(obj, fieldMappings.currentTitle) || workHistory[0]?.title || 'Unknown Position');
  const currentCompany = String(findMappedValue(obj, fieldMappings.currentCompany) || workHistory[0]?.company || 'Unknown Company');
  
  // Calculate or get years of experience
  let yearsOfExperience = Number(findMappedValue(obj, fieldMappings.yearsOfExperience));
  if (!yearsOfExperience || isNaN(yearsOfExperience)) {
    yearsOfExperience = calculateYearsOfExperience(workHistory);
  }

  // Generate headline if not present
  const headline = String(findMappedValue(obj, fieldMappings.headline) || 
    generateHeadline(currentTitle, currentCompany, skills.map(s => s.name)));

  // Transform signals with years of experience context
  const signals = transformSignals(obj, yearsOfExperience);

  return {
    id: String(findMappedValue(obj, fieldMappings.id) || `uploaded-${index + 1}-${Date.now()}`),
    name,
    avatar: String(findMappedValue(obj, fieldMappings.avatar) || generateAvatar(name)),
    headline,
    summary: String(findMappedValue(obj, fieldMappings.summary) || `${name} is a ${currentTitle} at ${currentCompany} with ${yearsOfExperience} years of experience.`),
    currentTitle,
    currentCompany,
    companySize: String(findMappedValue(obj, fieldMappings.companySize) || workHistory[0]?.companySize || 'Unknown'),
    industry: String(findMappedValue(obj, fieldMappings.industry) || workHistory[0]?.industry || 'Technology'),
    yearsOfExperience,
    location: String(findMappedValue(obj, fieldMappings.location) || 'Unknown Location'),
    workHistory,
    education,
    skills,
    certifications,
    languages,
    signals
  };
}

// Transform array of candidates
export function transformCandidates(input: unknown[]): { candidates: Candidate[]; errors: string[] } {
  const candidates: Candidate[] = [];
  const errors: string[] = [];

  for (let i = 0; i < input.length; i++) {
    try {
      const candidate = transformCandidate(input[i], i);
      candidates.push(candidate);
    } catch (error) {
      errors.push(error instanceof Error ? error.message : `Candidate ${i + 1}: Unknown error`);
    }
  }

  return { candidates, errors };
}
