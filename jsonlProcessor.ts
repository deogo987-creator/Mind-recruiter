// Web Worker for processing large JSONL files
// This runs in a separate thread to avoid blocking the UI

export interface CandidateRecord {
  candidate_id: string;
  profile: {
    anonymized_name: string;
    headline: string;
    summary: string;
    location: string;
    country: string;
    years_of_experience: number;
    current_title: string;
    current_company: string;
    current_company_size: string;
    current_industry: string;
  };
  career_history: Array<{
    company: string;
    title: string;
    start_date: string;
    end_date: string | null;
    duration_months: number;
    is_current: boolean;
    industry: string;
    company_size: string;
    description: string;
  }>;
  education: Array<{
    institution: string;
    degree: string;
    field_of_study: string;
    start_year: number;
    end_year: number;
    grade: string;
    tier: 'tier_1' | 'tier_2' | 'tier_3';
  }>;
  skills: Array<{
    name: string;
    proficiency: 'beginner' | 'intermediate' | 'advanced';
    endorsements: number;
    duration_months: number;
  }>;
  certifications: Array<{
    name: string;
    issuer: string;
    date: string;
  }>;
  languages: Array<{
    language: string;
    proficiency: string;
  }>;
  redrob_signals: {
    profile_completeness_score: number;
    signup_date: string;
    last_active_date: string;
    open_to_work_flag: boolean;
    profile_views_received_30d: number;
    applications_submitted_30d: number;
    recruiter_response_rate: number;
    avg_response_time_hours: number;
    skill_assessment_scores: Record<string, number>;
    connection_count: number;
    endorsements_received: number;
    notice_period_days: number;
    expected_salary_range_inr_lpa: { min: number; max: number };
    preferred_work_mode: string;
    willing_to_relocate: boolean;
    github_activity_score: number;
    search_appearance_30d: number;
    saved_by_recruiters_30d: number;
    interview_completion_rate: number;
    offer_acceptance_rate: number;
    verified_email: boolean;
    verified_phone: boolean;
    linkedin_connected: boolean;
  };
}

export interface ProcessingMessage {
  type: 'progress' | 'complete' | 'error' | 'chunk';
  processed?: number;
  total?: number;
  percentage?: number;
  records?: CandidateRecord[];
  error?: string;
  stats?: ProcessingStats;
}

export interface ProcessingStats {
  totalRecords: number;
  industries: Record<string, number>;
  countries: Record<string, number>;
  skills: Record<string, number>;
  avgExperience: number;
  openToWork: number;
  educationTiers: Record<string, number>;
}

const workerCode = `
let records = [];
let stats = {
  totalRecords: 0,
  industries: {},
  countries: {},
  skills: {},
  totalExperience: 0,
  openToWork: 0,
  educationTiers: { tier_1: 0, tier_2: 0, tier_3: 0 }
};

function updateStats(record) {
  stats.totalRecords++;
  
  // Industry
  const industry = record.profile?.current_industry || 'Unknown';
  stats.industries[industry] = (stats.industries[industry] || 0) + 1;
  
  // Country
  const country = record.profile?.country || 'Unknown';
  stats.countries[country] = (stats.countries[country] || 0) + 1;
  
  // Skills
  if (record.skills) {
    record.skills.forEach(skill => {
      const skillName = skill.name || 'Unknown';
      stats.skills[skillName] = (stats.skills[skillName] || 0) + 1;
    });
  }
  
  // Experience
  stats.totalExperience += record.profile?.years_of_experience || 0;
  
  // Open to work
  if (record.redrob_signals?.open_to_work_flag) {
    stats.openToWork++;
  }
  
  // Education tiers
  if (record.education) {
    record.education.forEach(edu => {
      if (edu.tier && stats.educationTiers[edu.tier] !== undefined) {
        stats.educationTiers[edu.tier]++;
      }
    });
  }
}

self.onmessage = async function(e) {
  const { type, file, chunkSize = 1024 * 1024 } = e.data; // 1MB chunks
  
  if (type === 'process') {
    try {
      records = [];
      stats = {
        totalRecords: 0,
        industries: {},
        countries: {},
        skills: {},
        totalExperience: 0,
        openToWork: 0,
        educationTiers: { tier_1: 0, tier_2: 0, tier_3: 0 }
      };
      
      const fileSize = file.size;
      let offset = 0;
      let lineBuffer = '';
      let processedLines = 0;
      let batchRecords = [];
      const BATCH_SIZE = 1000;
      
      while (offset < fileSize) {
        const chunk = file.slice(offset, offset + chunkSize);
        const text = await chunk.text();
        lineBuffer += text;
        
        const lines = lineBuffer.split('\\n');
        // Keep the last potentially incomplete line in buffer
        lineBuffer = lines.pop() || '';
        
        for (const line of lines) {
          if (line.trim()) {
            try {
              const record = JSON.parse(line);
              records.push(record);
              batchRecords.push(record);
              updateStats(record);
              processedLines++;
              
              // Send batch to main thread periodically
              if (batchRecords.length >= BATCH_SIZE) {
                self.postMessage({
                  type: 'chunk',
                  records: batchRecords,
                  processed: processedLines,
                  total: Math.ceil(fileSize / 5000), // Rough estimate
                  percentage: Math.round((offset / fileSize) * 100)
                });
                batchRecords = [];
              }
            } catch (parseErr) {
              // Skip invalid JSON lines
              console.warn('Invalid JSON line:', parseErr);
            }
          }
        }
        
        offset += chunkSize;
        
        // Send progress update
        self.postMessage({
          type: 'progress',
          processed: processedLines,
          percentage: Math.round((offset / fileSize) * 100)
        });
      }
      
      // Process any remaining line in buffer
      if (lineBuffer.trim()) {
        try {
          const record = JSON.parse(lineBuffer);
          records.push(record);
          batchRecords.push(record);
          updateStats(record);
          processedLines++;
        } catch (e) {
          // Skip
        }
      }
      
      // Send final batch
      if (batchRecords.length > 0) {
        self.postMessage({
          type: 'chunk',
          records: batchRecords,
          processed: processedLines
        });
      }
      
      // Calculate final stats
      const finalStats = {
        totalRecords: stats.totalRecords,
        industries: stats.industries,
        countries: stats.countries,
        skills: stats.skills,
        avgExperience: stats.totalRecords > 0 ? stats.totalExperience / stats.totalRecords : 0,
        openToWork: stats.openToWork,
        educationTiers: stats.educationTiers
      };
      
      self.postMessage({
        type: 'complete',
        processed: processedLines,
        percentage: 100,
        stats: finalStats
      });
      
    } catch (error) {
      self.postMessage({
        type: 'error',
        error: error.message || 'Unknown error during processing'
      });
    }
  }
};
`;

export function createJSONLWorker(): Worker {
  const blob = new Blob([workerCode], { type: 'application/javascript' });
  const url = URL.createObjectURL(blob);
  return new Worker(url);
}
