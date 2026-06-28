import type { CandidateRecord } from '../workers/jsonlProcessor';

export interface ExportField {
  key: string;
  label: string;
  path: string;
  selected: boolean;
  group: string;
}

export const availableFields: ExportField[] = [
  // Profile fields
  { key: 'candidate_id', label: 'Candidate ID', path: 'candidate_id', selected: true, group: 'Basic Info' },
  { key: 'anonymized_name', label: 'Name', path: 'profile.anonymized_name', selected: true, group: 'Basic Info' },
  { key: 'headline', label: 'Headline', path: 'profile.headline', selected: true, group: 'Basic Info' },
  { key: 'summary', label: 'Summary', path: 'profile.summary', selected: false, group: 'Basic Info' },
  { key: 'location', label: 'Location', path: 'profile.location', selected: true, group: 'Basic Info' },
  { key: 'country', label: 'Country', path: 'profile.country', selected: true, group: 'Basic Info' },
  { key: 'years_of_experience', label: 'Years of Experience', path: 'profile.years_of_experience', selected: true, group: 'Basic Info' },
  { key: 'current_title', label: 'Current Title', path: 'profile.current_title', selected: true, group: 'Basic Info' },
  { key: 'current_company', label: 'Current Company', path: 'profile.current_company', selected: true, group: 'Basic Info' },
  { key: 'current_company_size', label: 'Company Size', path: 'profile.current_company_size', selected: false, group: 'Basic Info' },
  { key: 'current_industry', label: 'Industry', path: 'profile.current_industry', selected: true, group: 'Basic Info' },

  // Career history (flattened)
  { key: 'career_history_count', label: 'Number of Positions', path: 'career_history.length', selected: false, group: 'Career' },
  { key: 'latest_company', label: 'Latest Company', path: 'career_history[0].company', selected: false, group: 'Career' },
  { key: 'latest_title', label: 'Latest Title', path: 'career_history[0].title', selected: false, group: 'Career' },
  { key: 'latest_duration', label: 'Latest Duration (months)', path: 'career_history[0].duration_months', selected: false, group: 'Career' },
  { key: 'career_history_json', label: 'Full Career History (JSON)', path: 'career_history', selected: false, group: 'Career' },

  // Education
  { key: 'education_count', label: 'Number of Degrees', path: 'education.length', selected: false, group: 'Education' },
  { key: 'highest_degree', label: 'Highest Degree', path: 'education[0].degree', selected: false, group: 'Education' },
  { key: 'highest_institution', label: 'Institution', path: 'education[0].institution', selected: false, group: 'Education' },
  { key: 'highest_field', label: 'Field of Study', path: 'education[0].field_of_study', selected: false, group: 'Education' },
  { key: 'education_tier', label: 'Education Tier', path: 'education[0].tier', selected: false, group: 'Education' },
  { key: 'education_json', label: 'Full Education (JSON)', path: 'education', selected: false, group: 'Education' },

  // Skills
  { key: 'skills_count', label: 'Number of Skills', path: 'skills.length', selected: false, group: 'Skills' },
  { key: 'skills_list', label: 'Skills (comma-separated)', path: 'skills[*].name', selected: true, group: 'Skills' },
  { key: 'advanced_skills', label: 'Advanced Skills', path: 'skills[*:advanced].name', selected: false, group: 'Skills' },
  { key: 'skills_json', label: 'Full Skills (JSON)', path: 'skills', selected: false, group: 'Skills' },

  // Languages
  { key: 'languages_list', label: 'Languages', path: 'languages[*].language', selected: false, group: 'Skills' },

  // Certifications
  { key: 'certifications_count', label: 'Certifications Count', path: 'certifications.length', selected: false, group: 'Skills' },
  { key: 'certifications_list', label: 'Certifications', path: 'certifications[*].name', selected: false, group: 'Skills' },

  // Redrob Signals
  { key: 'profile_completeness', label: 'Profile Completeness', path: 'redrob_signals.profile_completeness_score', selected: false, group: 'Signals' },
  { key: 'open_to_work', label: 'Open to Work', path: 'redrob_signals.open_to_work_flag', selected: true, group: 'Signals' },
  { key: 'notice_period', label: 'Notice Period (days)', path: 'redrob_signals.notice_period_days', selected: false, group: 'Signals' },
  { key: 'expected_salary_min', label: 'Expected Salary Min (LPA)', path: 'redrob_signals.expected_salary_range_inr_lpa.min', selected: false, group: 'Signals' },
  { key: 'expected_salary_max', label: 'Expected Salary Max (LPA)', path: 'redrob_signals.expected_salary_range_inr_lpa.max', selected: false, group: 'Signals' },
  { key: 'preferred_work_mode', label: 'Preferred Work Mode', path: 'redrob_signals.preferred_work_mode', selected: false, group: 'Signals' },
  { key: 'willing_to_relocate', label: 'Willing to Relocate', path: 'redrob_signals.willing_to_relocate', selected: false, group: 'Signals' },
  { key: 'github_activity', label: 'GitHub Activity Score', path: 'redrob_signals.github_activity_score', selected: false, group: 'Signals' },
  { key: 'verified_email', label: 'Email Verified', path: 'redrob_signals.verified_email', selected: false, group: 'Signals' },
  { key: 'verified_phone', label: 'Phone Verified', path: 'redrob_signals.verified_phone', selected: false, group: 'Signals' },
  { key: 'linkedin_connected', label: 'LinkedIn Connected', path: 'redrob_signals.linkedin_connected', selected: false, group: 'Signals' },
  { key: 'profile_views_30d', label: 'Profile Views (30d)', path: 'redrob_signals.profile_views_received_30d', selected: false, group: 'Signals' },
  { key: 'recruiter_response_rate', label: 'Recruiter Response Rate', path: 'redrob_signals.recruiter_response_rate', selected: false, group: 'Signals' },
  { key: 'connection_count', label: 'Connection Count', path: 'redrob_signals.connection_count', selected: false, group: 'Signals' },
  { key: 'endorsements_received', label: 'Endorsements', path: 'redrob_signals.endorsements_received', selected: false, group: 'Signals' },
];

function getValueByPath(obj: unknown, path: string): unknown {
  if (!path) return obj;

  // Handle array notation like skills[*].name or skills[0].name
  const arrayMatch = path.match(/^([^[]+)\[([^\]]+)\]\.?(.*)$/);

  if (arrayMatch) {
    const [, arrayField, indexOrWildcard, remainingPath] = arrayMatch;
    const arr = getValueByPath(obj, arrayField) as unknown[];

    if (!Array.isArray(arr)) return null;

    if (indexOrWildcard === '*') {
      // Get all values
      const values = arr.map(item => getValueByPath(item, remainingPath)).filter(v => v != null);
      return values;
    } else if (indexOrWildcard.includes(':')) {
      // Filter notation like skills[*:advanced].name
      const [, filter] = indexOrWildcard.split(':');
      const filtered = arr.filter(item => {
        const prof = (item as Record<string, unknown>).proficiency;
        return prof === filter;
      });
      return filtered.map(item => getValueByPath(item, remainingPath)).filter(v => v != null);
    } else {
      // Specific index
      const index = parseInt(indexOrWildcard);
      if (isNaN(index) || !arr[index]) return null;
      return getValueByPath(arr[index], remainingPath);
    }
  }

  // Handle .length
  if (path === 'length' && Array.isArray(obj)) {
    return obj.length;
  }

  // Regular dot notation
  const parts = path.split('.');
  let current: unknown = obj;

  for (const part of parts) {
    if (current == null || typeof current !== 'object') return null;
    current = (current as Record<string, unknown>)[part];
  }

  return current;
}

function formatValue(value: unknown): string {
  if (value == null) return '';
  if (Array.isArray(value)) return value.join(', ');
  if (typeof value === 'object') return JSON.stringify(value);
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  return String(value);
}

export function extractFields(record: CandidateRecord, fields: ExportField[]): Record<string, string> {
  const result: Record<string, string> = {};

  for (const field of fields) {
    if (field.selected) {
      const value = getValueByPath(record, field.path);
      result[field.label] = formatValue(value);
    }
  }

  return result;
}

export function exportToCSV(records: CandidateRecord[], fields: ExportField[]): string {
  const selectedFields = fields.filter(f => f.selected);
  const headers = selectedFields.map(f => `"${f.label.replace(/"/g, '""')}"`).join(',');

  const rows = records.map(record => {
    const extracted = extractFields(record, fields);
    return selectedFields.map(f => {
      const value = extracted[f.label] || '';
      // Escape quotes and wrap in quotes
      return `"${value.replace(/"/g, '""')}"`;
    }).join(',');
  });

  return [headers, ...rows].join('\n');
}

export function exportToJSON(records: CandidateRecord[], fields: ExportField[]): string {
  const extracted = records.map(record => extractFields(record, fields));
  return JSON.stringify(extracted, null, 2);
}

export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportAndDownload(
  records: CandidateRecord[],
  fields: ExportField[],
  format: 'csv' | 'json',
  filename: string
): void {
  if (format === 'csv') {
    const csv = exportToCSV(records, fields);
    downloadFile(csv, `${filename}.csv`, 'text/csv;charset=utf-8;');
  } else {
    const json = exportToJSON(records, fields);
    downloadFile(json, `${filename}.json`, 'application/json');
  }
}
