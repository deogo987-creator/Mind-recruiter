import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { candidates as defaultCandidates, defaultJobDescription, type Candidate } from '../data/candidates';
import { scoreAllCandidates, analyzeJobDescription, type CandidateScores, type JobIntelligence } from '../engines/scoring';
import { transformCandidates } from '../utils/candidateTransformer';
import { loadSavedCandidates } from '../services/candidateExtraction';
import { useAuth } from './AuthContext';

export type Page =
  | 'dashboard'
  | 'job-intelligence'
  | 'rankings'
  | 'candidate-detail'
  | 'comparison'
  | 'hidden-talent'
  | 'recruiter-interest'
  | 'hiring-readiness'
  | 'honeypot'
  | 'copilot'
  | 'explainability'
  | 'data-extraction';

export interface UploadResult {
  success: boolean;
  message: string;
  count?: number;
  warnings?: string[];
}

interface AppState {
  currentPage: Page;
  jobDescription: string;
  candidates: Candidate[];
  scores: CandidateScores[];
  jobIntelligence: JobIntelligence | null;
  selectedCandidateId: string | null;
  comparisonIds: string[];
  isAnalyzing: boolean;
  hasAnalyzed: boolean;
  isUsingUploadedCandidates: boolean;
  uploadedFileName: string | null;
  navigate: (page: Page) => void;
  setJobDescription: (jd: string) => void;
  analyzeJob: () => void;
  selectCandidate: (id: string) => void;
  toggleComparison: (id: string) => void;
  getCandidateById: (id: string) => Candidate | undefined;
  getScoreById: (id: string) => CandidateScores | undefined;
  uploadCandidates: (file: File) => Promise<UploadResult>;
  resetToDefaultCandidates: () => void;
  addExtractedCandidates: (newCandidates: Candidate[]) => void;
  isLoadingSavedCandidates: boolean;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [jobDescription, setJobDescription] = useState(defaultJobDescription);
  const [candidates, setCandidates] = useState<Candidate[]>(defaultCandidates);
  const [scores, setScores] = useState<CandidateScores[]>([]);
  const [jobIntelligence, setJobIntelligence] = useState<JobIntelligence | null>(null);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);
  const [comparisonIds, setComparisonIds] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [isUsingUploadedCandidates, setIsUsingUploadedCandidates] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isLoadingSavedCandidates, setIsLoadingSavedCandidates] = useState(true);
  const { user } = useAuth();

  // On login, load anything this user previously saved (deep-analyzed resumes etc.)
  // so their data persists across sessions/devices instead of resetting to demo data.
  useEffect(() => {
    if (!user) {
      setIsLoadingSavedCandidates(false);
      return;
    }
    let cancelled = false;
    setIsLoadingSavedCandidates(true);
    loadSavedCandidates()
      .then((saved) => {
        if (cancelled) return;
        if (saved.length > 0) {
          setCandidates(saved);
          setIsUsingUploadedCandidates(true);
          setUploadedFileName('Saved candidates');
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoadingSavedCandidates(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  const addExtractedCandidates = useCallback((newCandidates: Candidate[]) => {
    setCandidates((prev) => {
      // Avoid duplicate ids (e.g. re-uploading the same resume)
      const existingIds = new Set(prev.map((c) => c.id));
      const merged = [...prev, ...newCandidates.filter((c) => !existingIds.has(c.id))];
      return merged;
    });
    setIsUsingUploadedCandidates(true);
    setUploadedFileName((prev) => prev ?? 'AI-analyzed uploads');
    setHasAnalyzed(false);
    setScores([]);
  }, []);

  const navigate = useCallback((page: Page) => setCurrentPage(page), []);

  const analyzeJob = useCallback(() => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const ji = analyzeJobDescription(jobDescription);
      const scored = scoreAllCandidates(candidates, jobDescription);
      setJobIntelligence(ji);
      setScores(scored);
      setIsAnalyzing(false);
      setHasAnalyzed(true);
    }, 1500);
  }, [jobDescription, candidates]);

  const selectCandidate = useCallback((id: string) => {
    setSelectedCandidateId(id);
    setCurrentPage('candidate-detail');
  }, []);

  const toggleComparison = useCallback((id: string) => {
    setComparisonIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 4 ? [...prev, id] : prev
    );
  }, []);

  const getCandidateById = useCallback((id: string) => candidates.find(c => c.id === id), [candidates]);
  const getScoreById = useCallback((id: string) => scores.find(s => s.candidateId === id), [scores]);

  const uploadCandidates = useCallback(async (file: File): Promise<UploadResult> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const parsed = JSON.parse(content);
          
          // Check if it's an array or has a candidates property
          let candidatesArray: unknown[];
          if (Array.isArray(parsed)) {
            candidatesArray = parsed;
          } else if (parsed.candidates && Array.isArray(parsed.candidates)) {
            candidatesArray = parsed.candidates;
          } else if (typeof parsed === 'object' && parsed !== null) {
            // Single candidate object
            candidatesArray = [parsed];
          } else {
            resolve({
              success: false,
              message: 'Invalid format: Expected an array of candidates, an object with a "candidates" array, or a single candidate object'
            });
            return;
          }
          
          if (candidatesArray.length === 0) {
            resolve({
              success: false,
              message: 'No candidates found in the file'
            });
            return;
          }
          
          // Transform candidates using the smart transformer
          const { candidates: transformedCandidates, errors } = transformCandidates(candidatesArray);
          
          if (transformedCandidates.length === 0) {
            resolve({
              success: false,
              message: `Failed to process any candidates:\n${errors.slice(0, 5).join('\n')}${errors.length > 5 ? `\n...and ${errors.length - 5} more errors` : ''}`
            });
            return;
          }
          
          // Set the transformed candidates
          setCandidates(transformedCandidates);
          setIsUsingUploadedCandidates(true);
          setUploadedFileName(file.name);
          setHasAnalyzed(false);
          setScores([]);
          setComparisonIds([]);
          setSelectedCandidateId(null);
          
          // Build result message
          let message = `✅ Successfully loaded ${transformedCandidates.length} candidate${transformedCandidates.length > 1 ? 's' : ''} from ${file.name}`;
          
          if (errors.length > 0) {
            message += `\n\n⚠️ ${errors.length} candidate${errors.length > 1 ? 's' : ''} could not be processed`;
          }
          
          resolve({
            success: true,
            message,
            count: transformedCandidates.length,
            warnings: errors.length > 0 ? errors : undefined
          });
          
        } catch (error) {
          resolve({
            success: false,
            message: `Failed to parse JSON: ${error instanceof Error ? error.message : 'Unknown error'}\n\nMake sure your file is valid JSON format.`
          });
        }
      };
      
      reader.onerror = () => {
        resolve({
          success: false,
          message: 'Failed to read file. Please try again.'
        });
      };
      
      reader.readAsText(file);
    });
  }, []);

  const resetToDefaultCandidates = useCallback(() => {
    setCandidates(defaultCandidates);
    setIsUsingUploadedCandidates(false);
    setUploadedFileName(null);
    setHasAnalyzed(false);
    setScores([]);
    setComparisonIds([]);
    setSelectedCandidateId(null);
  }, []);

  return (
    <AppContext.Provider value={{
      currentPage,
      jobDescription,
      candidates,
      scores,
      jobIntelligence,
      selectedCandidateId,
      comparisonIds,
      isAnalyzing,
      hasAnalyzed,
      isUsingUploadedCandidates,
      uploadedFileName,
      navigate,
      setJobDescription,
      analyzeJob,
      selectCandidate,
      toggleComparison,
      getCandidateById,
      getScoreById,
      uploadCandidates,
      resetToDefaultCandidates,
      addExtractedCandidates,
      isLoadingSavedCandidates
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
