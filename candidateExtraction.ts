// src/services/candidateExtraction.ts
//
// Client-side glue: parse any supported file → send raw text to the
// `extract-candidate` Edge Function → get back a structured, saved Candidate.

import { supabase } from '../lib/supabaseClient';
import { parseFile } from '../utils/fileParser';
import type { Candidate } from '../data/candidates';

export interface ExtractionResult {
  fileName: string;
  success: boolean;
  candidate?: Candidate;
  error?: string;
  extractionConfidence?: number;
  extractionNotes?: string;
}

/** Maps the Gemini-extracted JSON (snake/loose shape) onto our strict Candidate type,
 *  filling small gaps so the scoring engine never crashes on a missing field. */
function normalizeExtracted(raw: Record<string, unknown>, id: string): Candidate {
  return {
    id,
    name: (raw.name as string) || 'Unknown Candidate',
    avatar: '👤',
    headline: (raw.headline as string) || '',
    summary: (raw.summary as string) || '',
    currentTitle: (raw.currentTitle as string) || '',
    currentCompany: (raw.currentCompany as string) || '',
    companySize: (raw.companySize as string) || '51-200',
    industry: (raw.industry as string) || 'Technology',
    yearsOfExperience: typeof raw.yearsOfExperience === 'number' ? raw.yearsOfExperience : 0,
    location: (raw.location as string) || '',
    workHistory: Array.isArray(raw.workHistory) ? (raw.workHistory as Candidate['workHistory']) : [],
    education: Array.isArray(raw.education) ? (raw.education as Candidate['education']) : [],
    skills: Array.isArray(raw.skills) ? (raw.skills as Candidate['skills']) : [],
    certifications: Array.isArray(raw.certifications) ? (raw.certifications as Candidate['certifications']) : [],
    languages: Array.isArray(raw.languages) ? (raw.languages as Candidate['languages']) : [],
    signals: {
      profileCompleteness: typeof raw.extractionConfidence === 'number' ? raw.extractionConfidence : 60,
      openToWork: true,
      recruiterResponseRate: 50,
      avgResponseTimeHours: 24,
      profileViews30d: 0,
      recruiterSaves30d: 0,
      searchAppearances30d: 0,
      githubActivityScore: 0,
      interviewCompletionRate: 0,
      offerAcceptanceRate: 0,
      endorsementsReceived: 0,
      noticePeriodDays: 30,
      salaryExpectation: '',
      relocationPreference: false,
      verifiedEmail: false,
      verifiedPhone: false,
      linkedinConnected: false,
      connectionCount: 0,
      ...(raw.signals as Record<string, unknown> | undefined),
    },
  } as Candidate;
}

/**
 * Parses a file, sends each extracted text block to the extract-candidate
 * Edge Function for deep AI analysis, and returns one ExtractionResult per
 * candidate found (a CSV/XLSX with 50 rows returns up to 50 results).
 */
export async function deepAnalyzeFile(
  file: File,
  onProgress?: (done: number, total: number) => void
): Promise<ExtractionResult[]> {
  const { data: sessionData } = await supabase.auth.getSession();
  const token = sessionData.session?.access_token;
  if (!token) {
    return [{ fileName: file.name, success: false, error: 'Not signed in.' }];
  }

  let parsed;
  try {
    parsed = await parseFile(file);
  } catch (err) {
    return [{ fileName: file.name, success: false, error: err instanceof Error ? err.message : 'Failed to parse file' }];
  }

  const results: ExtractionResult[] = [];
  const total = parsed.textBlocks.length;

  for (let i = 0; i < total; i++) {
    const rawText = parsed.textBlocks[i];
    if (!rawText || rawText.trim().length < 10) {
      results.push({ fileName: file.name, success: false, error: 'Block too short to analyze' });
      onProgress?.(i + 1, total);
      continue;
    }

    try {
      const { data, error } = await supabase.functions.invoke('extract-candidate', {
        body: { rawText, fileName: file.name, fileType: parsed.fileType },
      });

      if (error) throw new Error(error.message);
      if (data?.error) throw new Error(data.error);

      const row = data.candidate;
      const candidate = normalizeExtracted(row.candidate, row.id);

      results.push({
        fileName: file.name,
        success: true,
        candidate,
        extractionConfidence: row.candidate?.extractionConfidence,
        extractionNotes: row.candidate?.extractionNotes,
      });
    } catch (err) {
      results.push({
        fileName: file.name,
        success: false,
        error: err instanceof Error ? err.message : 'Analysis failed',
      });
    }

    onProgress?.(i + 1, total);
  }

  return results;
}

/** Loads every candidate this user has previously saved, newest first. */
export async function loadSavedCandidates(): Promise<Candidate[]> {
  const { data, error } = await supabase
    .from('candidates')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data) return [];

  return data
    .filter((row) => row.analysis_status === 'done' && row.candidate)
    .map((row) => normalizeExtracted(row.candidate as Record<string, unknown>, row.id as string));
}
