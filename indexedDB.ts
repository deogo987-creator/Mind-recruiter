// IndexedDB wrapper for storing and querying candidate data
import type { CandidateRecord } from '../workers/jsonlProcessor';

const DB_NAME = 'RecruiterMindDB';
const DB_VERSION = 1;
const STORE_NAME = 'candidates';

let db: IDBDatabase | null = null;

export async function initDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);

    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result;

      // Create main store
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        const store = database.createObjectStore(STORE_NAME, { keyPath: 'candidate_id' });

        // Create indexes for common query fields
        store.createIndex('country', 'profile.country', { unique: false });
        store.createIndex('current_industry', 'profile.current_industry', { unique: false });
        store.createIndex('years_of_experience', 'profile.years_of_experience', { unique: false });
        store.createIndex('open_to_work', 'redrob_signals.open_to_work_flag', { unique: false });
        store.createIndex('current_title', 'profile.current_title', { unique: false });
        store.createIndex('current_company', 'profile.current_company', { unique: false });
      }
    };
  });
}

export async function clearStore(): Promise<void> {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.clear();

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

export async function addRecords(records: CandidateRecord[]): Promise<void> {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    let completed = 0;
    const total = records.length;

    records.forEach(record => {
      const request = store.put(record);
      request.onsuccess = () => {
        completed++;
        if (completed === total) resolve();
      };
      request.onerror = () => reject(request.error);
    });

    if (total === 0) resolve();
  });
}

export async function getRecordCount(): Promise<number> {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.count();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export interface FilterCriteria {
  searchText?: string;
  country?: string;
  industry?: string;
  minExperience?: number;
  maxExperience?: number;
  skills?: string[];
  skillProficiency?: 'beginner' | 'intermediate' | 'advanced';
  educationTier?: string;
  fieldOfStudy?: string;
  openToWork?: boolean;
  minNoticePeriod?: number;
  maxNoticePeriod?: number;
  minSalary?: number;
  maxSalary?: number;
  workMode?: string;
  willingToRelocate?: boolean;
  verifiedEmail?: boolean;
  verifiedPhone?: boolean;
  minProfileCompleteness?: number;
}

export async function queryRecords(
  filters: FilterCriteria,
  page: number = 1,
  pageSize: number = 50
): Promise<{ records: CandidateRecord[]; total: number }> {
  const database = await initDB();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const allRecords: CandidateRecord[] = [];

    const request = store.openCursor();

    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest).result;

      if (cursor) {
        const record = cursor.value as CandidateRecord;

        if (matchesFilters(record, filters)) {
          allRecords.push(record);
        }

        cursor.continue();
      } else {
        // All records processed, now paginate
        const total = allRecords.length;
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const paginatedRecords = allRecords.slice(start, end);

        resolve({ records: paginatedRecords, total });
      }
    };

    request.onerror = () => reject(request.error);
  });
}

function matchesFilters(record: CandidateRecord, filters: FilterCriteria): boolean {
  // Search text filter
  if (filters.searchText) {
    const searchLower = filters.searchText.toLowerCase();
    const searchFields = [
      record.profile?.headline,
      record.profile?.summary,
      record.profile?.current_title,
      record.profile?.current_company,
      record.profile?.anonymized_name
    ].filter(Boolean).join(' ').toLowerCase();

    if (!searchFields.includes(searchLower)) return false;
  }

  // Country filter
  if (filters.country && record.profile?.country !== filters.country) {
    return false;
  }

  // Industry filter
  if (filters.industry && record.profile?.current_industry !== filters.industry) {
    return false;
  }

  // Experience range filter
  const exp = record.profile?.years_of_experience || 0;
  if (filters.minExperience !== undefined && exp < filters.minExperience) return false;
  if (filters.maxExperience !== undefined && exp > filters.maxExperience) return false;

  // Skills filter
  if (filters.skills && filters.skills.length > 0) {
    const recordSkills = record.skills?.map(s => s.name.toLowerCase()) || [];
    const hasMatchingSkill = filters.skills.some(skill =>
      recordSkills.some(rs => rs.includes(skill.toLowerCase()))
    );
    if (!hasMatchingSkill) return false;

    // Skill proficiency filter
    if (filters.skillProficiency) {
      const proficiencyLevels = { beginner: 1, intermediate: 2, advanced: 3 };
      const minLevel = proficiencyLevels[filters.skillProficiency];
      const hasRequiredProficiency = record.skills?.some(s => {
        const skillMatches = filters.skills!.some(fs => s.name.toLowerCase().includes(fs.toLowerCase()));
        const levelMatches = proficiencyLevels[s.proficiency] >= minLevel;
        return skillMatches && levelMatches;
      });
      if (!hasRequiredProficiency) return false;
    }
  }

  // Education tier filter
  if (filters.educationTier) {
    const hasTier = record.education?.some(e => e.tier === filters.educationTier);
    if (!hasTier) return false;
  }

  // Field of study filter
  if (filters.fieldOfStudy) {
    const fieldLower = filters.fieldOfStudy.toLowerCase();
    const hasField = record.education?.some(e =>
      e.field_of_study?.toLowerCase().includes(fieldLower)
    );
    if (!hasField) return false;
  }

  // Open to work filter
  if (filters.openToWork !== undefined && record.redrob_signals?.open_to_work_flag !== filters.openToWork) {
    return false;
  }

  // Notice period filter
  const noticePeriod = record.redrob_signals?.notice_period_days || 0;
  if (filters.minNoticePeriod !== undefined && noticePeriod < filters.minNoticePeriod) return false;
  if (filters.maxNoticePeriod !== undefined && noticePeriod > filters.maxNoticePeriod) return false;

  // Salary range filter
  const salaryMin = record.redrob_signals?.expected_salary_range_inr_lpa?.min || 0;
  const salaryMax = record.redrob_signals?.expected_salary_range_inr_lpa?.max || 0;
  if (filters.minSalary !== undefined && salaryMax < filters.minSalary) return false;
  if (filters.maxSalary !== undefined && salaryMin > filters.maxSalary) return false;

  // Work mode filter
  if (filters.workMode && record.redrob_signals?.preferred_work_mode !== filters.workMode) {
    return false;
  }

  // Willing to relocate filter
  if (filters.willingToRelocate !== undefined && record.redrob_signals?.willing_to_relocate !== filters.willingToRelocate) {
    return false;
  }

  // Verified email filter
  if (filters.verifiedEmail !== undefined && record.redrob_signals?.verified_email !== filters.verifiedEmail) {
    return false;
  }

  // Verified phone filter
  if (filters.verifiedPhone !== undefined && record.redrob_signals?.verified_phone !== filters.verifiedPhone) {
    return false;
  }

  // Profile completeness filter
  if (filters.minProfileCompleteness !== undefined) {
    const completeness = record.redrob_signals?.profile_completeness_score || 0;
    if (completeness < filters.minProfileCompleteness) return false;
  }

  return true;
}

export async function getAllFilteredRecords(filters: FilterCriteria): Promise<CandidateRecord[]> {
  const database = await initDB();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const allRecords: CandidateRecord[] = [];

    const request = store.openCursor();

    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest).result;

      if (cursor) {
        const record = cursor.value as CandidateRecord;

        if (matchesFilters(record, filters)) {
          allRecords.push(record);
        }

        cursor.continue();
      } else {
        resolve(allRecords);
      }
    };

    request.onerror = () => reject(request.error);
  });
}

export async function getUniqueValues(field: string): Promise<string[]> {
  const database = await initDB();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const uniqueValues = new Set<string>();

    const request = store.openCursor();

    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest).result;

      if (cursor) {
        const record = cursor.value as CandidateRecord;

        // Navigate nested fields
        const parts = field.split('.');
        let obj: unknown = record;
        for (const part of parts) {
          if (obj && typeof obj === 'object') {
            obj = (obj as Record<string, unknown>)[part];
          } else {
            obj = undefined;
            break;
          }
        }

        if (typeof obj === 'string' && obj) {
          uniqueValues.add(obj);
        }

        cursor.continue();
      } else {
        resolve(Array.from(uniqueValues).sort());
      }
    };

    request.onerror = () => reject(request.error);
  });
}

export async function getAllSkills(): Promise<Array<{ name: string; count: number }>> {
  const database = await initDB();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const skillCounts: Record<string, number> = {};

    const request = store.openCursor();

    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest).result;

      if (cursor) {
        const record = cursor.value as CandidateRecord;

        record.skills?.forEach(skill => {
          const name = skill.name;
          skillCounts[name] = (skillCounts[name] || 0) + 1;
        });

        cursor.continue();
      } else {
        const sorted = Object.entries(skillCounts)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count);
        resolve(sorted);
      }
    };

    request.onerror = () => reject(request.error);
  });
}
