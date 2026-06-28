import { useState, useRef, useCallback, useEffect } from 'react';
import type { ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload, FileJson, Search, Filter, Download, X,
  Database, BarChart3, Users, CheckCircle, AlertCircle, Loader2,
  Settings, Eye, MapPin, Briefcase, GraduationCap,
  Globe, ChevronLeft, ChevronRight
} from 'lucide-react';
import { createJSONLWorker, type ProcessingMessage, type ProcessingStats, type CandidateRecord } from '../workers/jsonlProcessor';
import {
  initDB, clearStore, addRecords, queryRecords, getRecordCount,
  getUniqueValues, getAllSkills, getAllFilteredRecords, type FilterCriteria
} from '../utils/indexedDB';
import { availableFields, exportAndDownload, type ExportField } from '../utils/exportUtils';
import { Badge, ProgressBar } from '../components/ui';

type ViewMode = 'upload' | 'browse' | 'export';

export function DataExtraction() {
  // State
  const [viewMode, setViewMode] = useState<ViewMode>('upload');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processProgress, setProcessProgress] = useState(0);
  const [processedCount, setProcessedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [stats, setStats] = useState<ProcessingStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Filter state
  const [filters, setFilters] = useState<FilterCriteria>({});
  const [searchText, setSearchText] = useState('');
  const [showFilters, setShowFilters] = useState(true);

  // Data state
  const [records, setRecords] = useState<CandidateRecord[]>([]);
  const [filteredTotal, setFilteredTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(25);

  // Dropdown options
  const [countries, setCountries] = useState<string[]>([]);
  const [industries, setIndustries] = useState<string[]>([]);
  const [skills, setSkills] = useState<Array<{ name: string; count: number }>>([]);

  // Export state
  const [exportFields, setExportFields] = useState<ExportField[]>(availableFields);
  const [isExporting, setIsExporting] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<CandidateRecord | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const workerRef = useRef<Worker | null>(null);

  // Load initial data
  useEffect(() => {
    async function loadInitialData() {
      try {
        await initDB();
        const count = await getRecordCount();
        if (count > 0) {
          setTotalCount(count);
          setViewMode('browse');
          await loadFilterOptions();
          await applyFilters();
        }
      } catch (e) {
        console.error('Failed to load initial data:', e);
      }
    }
    loadInitialData();
  }, []);

  const loadFilterOptions = async () => {
    const [countryList, industryList, skillList] = await Promise.all([
      getUniqueValues('profile.country'),
      getUniqueValues('profile.current_industry'),
      getAllSkills()
    ]);
    setCountries(countryList);
    setIndustries(industryList);
    setSkills(skillList.slice(0, 100)); // Top 100 skills
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.jsonl') && !file.name.endsWith('.json')) {
      setError('Please upload a .jsonl or .json file');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setProcessProgress(0);
    setProcessedCount(0);

    try {
      // Clear existing data
      await clearStore();

      // Create worker
      workerRef.current = createJSONLWorker();

      workerRef.current.onmessage = async (e: MessageEvent<ProcessingMessage>) => {
        const { type, processed, percentage, records: chunkRecords, stats: finalStats, error: errMsg } = e.data;

        if (type === 'progress') {
          setProcessProgress(percentage || 0);
          setProcessedCount(processed || 0);
        } else if (type === 'chunk' && chunkRecords) {
          // Store chunk in IndexedDB
          await addRecords(chunkRecords);
          setProcessedCount(processed || 0);
        } else if (type === 'complete') {
          setProcessProgress(100);
          setProcessedCount(processed || 0);
          setTotalCount(processed || 0);
          if (finalStats) setStats(finalStats);

          // Clean up worker
          workerRef.current?.terminate();
          workerRef.current = null;

          // Load filter options and switch to browse mode
          await loadFilterOptions();
          setIsProcessing(false);
          setViewMode('browse');
          await applyFilters();
        } else if (type === 'error') {
          setError(errMsg || 'Unknown error');
          setIsProcessing(false);
          workerRef.current?.terminate();
          workerRef.current = null;
        }
      };

      // Start processing
      workerRef.current.postMessage({ type: 'process', file });

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process file');
      setIsProcessing(false);
    }
  };

  const applyFilters = useCallback(async () => {
    const fullFilters: FilterCriteria = {
      ...filters,
      searchText: searchText || undefined
    };

    try {
      const { records: queryResults, total } = await queryRecords(fullFilters, currentPage, pageSize);
      setRecords(queryResults);
      setFilteredTotal(total);
    } catch (e) {
      console.error('Query failed:', e);
    }
  }, [filters, searchText, currentPage, pageSize]);

  useEffect(() => {
    if (viewMode === 'browse') {
      applyFilters();
    }
  }, [applyFilters, viewMode]);

  const handleExport = async (format: 'csv' | 'json') => {
    setIsExporting(true);
    try {
      const fullFilters: FilterCriteria = { ...filters, searchText: searchText || undefined };
      const allRecords = await getAllFilteredRecords(fullFilters);
      const timestamp = new Date().toISOString().slice(0, 10);
      exportAndDownload(allRecords, exportFields, format, `candidates_export_${timestamp}`);
    } catch (e) {
      setError('Export failed');
    }
    setIsExporting(false);
  };

  const resetFilters = () => {
    setFilters({});
    setSearchText('');
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(filteredTotal / pageSize);

  // Render upload view
  if (viewMode === 'upload' && !isProcessing) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-cyan/20 to-brand-600/20 border border-accent-cyan/30 mb-4">
              <Database size={28} className="text-accent-cyan" />
            </div>
            <h1 className="text-3xl font-bold text-surface-900 mb-2">Candidate Data Extractor</h1>
            <p className="text-surface-600">
              Upload a bulk <code className="text-accent-cyan">candidates.jsonl</code> dataset to search, filter, and export at scale
            </p>
            <p className="text-xs text-surface-500 mt-2">
              Got individual resumes (PDF/DOCX/CSV) instead of a structured dataset? Use the <strong>Deep AI Analysis</strong> uploader
              on the Dashboard — it reads and understands each file with AI rather than expecting this exact JSONL shape.
            </p>
          </div>

          <div className="glass rounded-2xl p-6">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-surface-300/50 rounded-xl p-10 text-center cursor-pointer hover:border-accent-cyan/50 hover:bg-accent-cyan/5 transition-all"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".jsonl,.json"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Upload size={40} className="text-surface-500 mx-auto mb-4" />
              <div className="text-sm font-medium text-surface-700 mb-1">
                Drop your JSONL file here or click to browse
              </div>
              <div className="text-xs text-surface-500">
                Supports large files (100K+ records) with streaming processing
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-accent-rose/10 border border-accent-rose/20 rounded-lg flex items-center gap-2"
              >
                <AlertCircle size={16} className="text-accent-rose" />
                <span className="text-sm text-accent-rose">{error}</span>
              </motion.div>
            )}

            <div className="mt-6 p-4 bg-surface-100/50 rounded-lg">
              <h3 className="text-xs font-semibold text-surface-700 mb-2">Expected Format</h3>
              <pre className="text-[9px] text-surface-500 overflow-x-auto">
{`{"candidate_id": "CAND_001", "profile": {"anonymized_name": "...", "headline": "...", ...}, "skills": [...], "redrob_signals": {...}}
{"candidate_id": "CAND_002", "profile": {...}, ...}
...`}
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Render processing view
  if (isProcessing) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-md w-full text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-600/20 border border-brand-500/30 mb-6"
          >
            <Loader2 size={28} className="text-brand-400" />
          </motion.div>

          <h2 className="text-xl font-bold text-surface-900 mb-2">Processing File...</h2>
          <p className="text-sm text-surface-600 mb-6">
            Streaming and indexing candidates for fast querying
          </p>

          <div className="glass rounded-xl p-4 mb-4">
            <div className="flex justify-between text-xs text-surface-600 mb-2">
              <span>Progress</span>
              <span>{processProgress}%</span>
            </div>
            <ProgressBar value={processProgress} height={8} color="#06b6d4" />
            <div className="text-xs text-surface-500 mt-2">
              {processedCount.toLocaleString()} records processed
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Render browse/export view
  return (
    <div className="flex h-screen">
      {/* Sidebar - Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="border-r border-surface-300/50 bg-surface-50 overflow-y-auto shrink-0"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-surface-800 flex items-center gap-2">
                  <Filter size={14} />
                  Filters
                </h2>
                <button onClick={resetFilters} className="text-[10px] text-brand-400 hover:text-brand-300">
                  Reset all
                </button>
              </div>

              {/* Search */}
              <div className="mb-4">
                <label className="text-[10px] text-surface-500 uppercase tracking-wide mb-1 block">Search</label>
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Name, title, company..."
                    className="w-full pl-9 pr-3 py-2 bg-surface-100 border border-surface-300/50 rounded-lg text-xs text-surface-800 placeholder-surface-500 focus:outline-none focus:border-brand-500/50"
                  />
                </div>
              </div>

              {/* Country */}
              <div className="mb-4">
                <label className="text-[10px] text-surface-500 uppercase tracking-wide mb-1 block">Country</label>
                <select
                  value={filters.country || ''}
                  onChange={(e) => setFilters({ ...filters, country: e.target.value || undefined })}
                  className="w-full px-3 py-2 bg-surface-100 border border-surface-300/50 rounded-lg text-xs text-surface-800 focus:outline-none focus:border-brand-500/50"
                >
                  <option value="">All Countries</option>
                  {countries.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Industry */}
              <div className="mb-4">
                <label className="text-[10px] text-surface-500 uppercase tracking-wide mb-1 block">Industry</label>
                <select
                  value={filters.industry || ''}
                  onChange={(e) => setFilters({ ...filters, industry: e.target.value || undefined })}
                  className="w-full px-3 py-2 bg-surface-100 border border-surface-300/50 rounded-lg text-xs text-surface-800 focus:outline-none focus:border-brand-500/50"
                >
                  <option value="">All Industries</option>
                  {industries.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>

              {/* Experience Range */}
              <div className="mb-4">
                <label className="text-[10px] text-surface-500 uppercase tracking-wide mb-1 block">
                  Experience (years)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minExperience || ''}
                    onChange={(e) => setFilters({ ...filters, minExperience: e.target.value ? Number(e.target.value) : undefined })}
                    className="flex-1 px-2 py-1.5 bg-surface-100 border border-surface-300/50 rounded text-xs text-surface-800"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxExperience || ''}
                    onChange={(e) => setFilters({ ...filters, maxExperience: e.target.value ? Number(e.target.value) : undefined })}
                    className="flex-1 px-2 py-1.5 bg-surface-100 border border-surface-300/50 rounded text-xs text-surface-800"
                  />
                </div>
              </div>

              {/* Education Tier */}
              <div className="mb-4">
                <label className="text-[10px] text-surface-500 uppercase tracking-wide mb-1 block">Education Tier</label>
                <select
                  value={filters.educationTier || ''}
                  onChange={(e) => setFilters({ ...filters, educationTier: e.target.value || undefined })}
                  className="w-full px-3 py-2 bg-surface-100 border border-surface-300/50 rounded-lg text-xs text-surface-800 focus:outline-none focus:border-brand-500/50"
                >
                  <option value="">All Tiers</option>
                  <option value="tier_1">Tier 1</option>
                  <option value="tier_2">Tier 2</option>
                  <option value="tier_3">Tier 3</option>
                </select>
              </div>

              {/* Open to Work */}
              <div className="mb-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.openToWork === true}
                    onChange={(e) => setFilters({ ...filters, openToWork: e.target.checked ? true : undefined })}
                    className="w-4 h-4 rounded border-surface-400"
                  />
                  <span className="text-xs text-surface-700">Open to Work Only</span>
                </label>
              </div>

              {/* Verified */}
              <div className="mb-4">
                <label className="flex items-center gap-2 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    checked={filters.verifiedEmail === true}
                    onChange={(e) => setFilters({ ...filters, verifiedEmail: e.target.checked ? true : undefined })}
                    className="w-4 h-4 rounded border-surface-400"
                  />
                  <span className="text-xs text-surface-700">Verified Email</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.verifiedPhone === true}
                    onChange={(e) => setFilters({ ...filters, verifiedPhone: e.target.checked ? true : undefined })}
                    className="w-4 h-4 rounded border-surface-400"
                  />
                  <span className="text-xs text-surface-700">Verified Phone</span>
                </label>
              </div>

              {/* Work Mode */}
              <div className="mb-4">
                <label className="text-[10px] text-surface-500 uppercase tracking-wide mb-1 block">Work Mode</label>
                <select
                  value={filters.workMode || ''}
                  onChange={(e) => setFilters({ ...filters, workMode: e.target.value || undefined })}
                  className="w-full px-3 py-2 bg-surface-100 border border-surface-300/50 rounded-lg text-xs text-surface-800 focus:outline-none focus:border-brand-500/50"
                >
                  <option value="">Any</option>
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="onsite">On-site</option>
                </select>
              </div>

              {/* Notice Period */}
              <div className="mb-4">
                <label className="text-[10px] text-surface-500 uppercase tracking-wide mb-1 block">
                  Max Notice Period (days)
                </label>
                <input
                  type="number"
                  placeholder="e.g., 30"
                  value={filters.maxNoticePeriod || ''}
                  onChange={(e) => setFilters({ ...filters, maxNoticePeriod: e.target.value ? Number(e.target.value) : undefined })}
                  className="w-full px-3 py-2 bg-surface-100 border border-surface-300/50 rounded-lg text-xs text-surface-800"
                />
              </div>

              {/* Willing to Relocate */}
              <div className="mb-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.willingToRelocate === true}
                    onChange={(e) => setFilters({ ...filters, willingToRelocate: e.target.checked ? true : undefined })}
                    className="w-4 h-4 rounded border-surface-400"
                  />
                  <span className="text-xs text-surface-700">Willing to Relocate</span>
                </label>
              </div>

              {/* Top Skills Multi-select */}
              <div className="mb-4">
                <label className="text-[10px] text-surface-500 uppercase tracking-wide mb-1 block">
                  Skills (top {skills.length})
                </label>
                <div className="max-h-32 overflow-y-auto bg-surface-100 border border-surface-300/50 rounded-lg p-2 space-y-1">
                  {skills.slice(0, 20).map(skill => (
                    <label key={skill.name} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.skills?.includes(skill.name) || false}
                        onChange={(e) => {
                          const current = filters.skills || [];
                          const updated = e.target.checked
                            ? [...current, skill.name]
                            : current.filter(s => s !== skill.name);
                          setFilters({ ...filters, skills: updated.length > 0 ? updated : undefined });
                        }}
                        className="w-3 h-3 rounded border-surface-400"
                      />
                      <span className="text-[10px] text-surface-700 flex-1 truncate">{skill.name}</span>
                      <span className="text-[9px] text-surface-500">{skill.count}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={() => { setCurrentPage(1); applyFilters(); }}
                className="w-full py-2 bg-brand-600 text-white rounded-lg text-xs font-semibold hover:bg-brand-500 transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="border-b border-surface-300/50 bg-surface-50 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2 rounded-lg transition-colors ${showFilters ? 'bg-brand-600/20 text-brand-400' : 'text-surface-600 hover:bg-surface-200/50'}`}
              >
                <Filter size={16} />
              </button>
              <div>
                <h1 className="text-sm font-semibold text-surface-800">Candidate Data</h1>
                <p className="text-[10px] text-surface-500">
                  {filteredTotal.toLocaleString()} of {totalCount.toLocaleString()} candidates
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('export')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  viewMode === 'export'
                    ? 'bg-brand-600 text-white'
                    : 'text-surface-600 hover:bg-surface-200/50'
                }`}
              >
                <Settings size={12} />
                Export Settings
              </button>
              <button
                onClick={() => handleExport('csv')}
                disabled={isExporting || filteredTotal === 0}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-emerald text-white rounded-lg text-xs font-medium hover:bg-accent-emerald/90 disabled:opacity-50"
              >
                {isExporting ? <Loader2 size={12} className="animate-spin" /> : <Download size={12} />}
                Export CSV
              </button>
              <button
                onClick={() => handleExport('json')}
                disabled={isExporting || filteredTotal === 0}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-cyan text-white rounded-lg text-xs font-medium hover:bg-accent-cyan/90 disabled:opacity-50"
              >
                <FileJson size={12} />
                Export JSON
              </button>
            </div>
          </div>
        </header>

        {/* Export Fields Panel */}
        <AnimatePresence>
          {viewMode === 'export' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-b border-surface-300/50 bg-surface-100/50 overflow-hidden"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold text-surface-700">Select Export Fields</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setExportFields(exportFields.map(f => ({ ...f, selected: true })))}
                      className="text-[10px] text-brand-400 hover:text-brand-300"
                    >
                      Select All
                    </button>
                    <button
                      onClick={() => setExportFields(exportFields.map(f => ({ ...f, selected: false })))}
                      className="text-[10px] text-surface-500 hover:text-surface-700"
                    >
                      Clear All
                    </button>
                    <button
                      onClick={() => setViewMode('browse')}
                      className="text-[10px] text-surface-500 hover:text-surface-700 ml-2"
                    >
                      <X size={12} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-1">
                  {['Basic Info', 'Career', 'Education', 'Skills', 'Signals'].map(group => (
                    <div key={group}>
                      <div className="text-[9px] text-surface-500 uppercase tracking-wide mb-1 font-semibold">{group}</div>
                      {exportFields.filter(f => f.group === group).map(field => (
                        <label key={field.key} className="flex items-center gap-1.5 cursor-pointer py-0.5">
                          <input
                            type="checkbox"
                            checked={field.selected}
                            onChange={() => setExportFields(exportFields.map(f =>
                              f.key === field.key ? { ...f, selected: !f.selected } : f
                            ))}
                            className="w-3 h-3 rounded border-surface-400"
                          />
                          <span className="text-[10px] text-surface-700 truncate">{field.label}</span>
                        </label>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Bar */}
        {stats && (
          <div className="border-b border-surface-300/50 bg-surface-100/30 px-4 py-2 flex items-center gap-4 overflow-x-auto">
            <div className="flex items-center gap-1.5 text-[10px] text-surface-600 shrink-0">
              <Users size={12} className="text-brand-400" />
              <span className="font-medium">{stats.totalRecords.toLocaleString()}</span> total
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-surface-600 shrink-0">
              <Briefcase size={12} className="text-accent-cyan" />
              <span className="font-medium">{stats.avgExperience.toFixed(1)}</span> avg years
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-surface-600 shrink-0">
              <CheckCircle size={12} className="text-accent-emerald" />
              <span className="font-medium">{stats.openToWork.toLocaleString()}</span> open to work
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-surface-600 shrink-0">
              <Globe size={12} className="text-accent-violet" />
              <span className="font-medium">{Object.keys(stats.countries).length}</span> countries
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-surface-600 shrink-0">
              <BarChart3 size={12} className="text-accent-amber" />
              <span className="font-medium">{Object.keys(stats.industries).length}</span> industries
            </div>
          </div>
        )}

        {/* Results Table */}
        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-surface-100 border-b border-surface-300/50">
              <tr>
                <th className="text-left px-4 py-2 text-[10px] text-surface-500 uppercase tracking-wide font-semibold">Candidate</th>
                <th className="text-left px-4 py-2 text-[10px] text-surface-500 uppercase tracking-wide font-semibold">Current Role</th>
                <th className="text-left px-4 py-2 text-[10px] text-surface-500 uppercase tracking-wide font-semibold">Location</th>
                <th className="text-left px-4 py-2 text-[10px] text-surface-500 uppercase tracking-wide font-semibold">Experience</th>
                <th className="text-left px-4 py-2 text-[10px] text-surface-500 uppercase tracking-wide font-semibold">Top Skills</th>
                <th className="text-left px-4 py-2 text-[10px] text-surface-500 uppercase tracking-wide font-semibold">Status</th>
                <th className="text-left px-4 py-2 text-[10px] text-surface-500 uppercase tracking-wide font-semibold w-10"></th>
              </tr>
            </thead>
            <tbody>
              {records.map((record, i) => (
                <motion.tr
                  key={record.candidate_id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="border-b border-surface-300/20 hover:bg-surface-200/20 cursor-pointer"
                  onClick={() => setSelectedRecord(record)}
                >
                  <td className="px-4 py-3">
                    <div className="text-xs font-medium text-surface-800">{record.profile?.anonymized_name || 'N/A'}</div>
                    <div className="text-[10px] text-surface-500 truncate max-w-[200px]">{record.profile?.headline || ''}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs text-surface-700">{record.profile?.current_title || 'N/A'}</div>
                    <div className="text-[10px] text-surface-500">{record.profile?.current_company || ''}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs text-surface-700 flex items-center gap-1">
                      <MapPin size={10} className="text-surface-400" />
                      {record.profile?.location || record.profile?.country || 'N/A'}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs text-surface-700">
                      {record.profile?.years_of_experience?.toFixed(1) || '0'} years
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {record.skills?.slice(0, 3).map((skill, j) => (
                        <Badge key={j} variant={skill.proficiency === 'advanced' ? 'success' : skill.proficiency === 'intermediate' ? 'info' : 'default'}>
                          {skill.name}
                        </Badge>
                      ))}
                      {(record.skills?.length || 0) > 3 && (
                        <span className="text-[9px] text-surface-500">+{record.skills!.length - 3}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {record.redrob_signals?.open_to_work_flag && (
                        <Badge variant="success">Open</Badge>
                      )}
                      {record.redrob_signals?.verified_email && (
                        <Badge variant="info">✉</Badge>
                      )}
                      {record.redrob_signals?.linkedin_connected && (
                        <Badge variant="purple">🔗</Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Eye size={14} className="text-surface-400" />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          {records.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Search size={32} className="text-surface-400 mb-3" />
              <p className="text-sm text-surface-600">No candidates match your filters</p>
              <button onClick={resetFilters} className="mt-2 text-xs text-brand-400 hover:text-brand-300">
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="border-t border-surface-300/50 bg-surface-50 px-4 py-2 flex items-center justify-between">
            <div className="text-[10px] text-surface-500">
              Showing {((currentPage - 1) * pageSize) + 1} - {Math.min(currentPage * pageSize, filteredTotal)} of {filteredTotal}
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded hover:bg-surface-200/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={14} className="text-surface-600" />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = currentPage <= 3 ? i + 1 : currentPage + i - 2;
                if (pageNum < 1 || pageNum > totalPages) return null;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-7 h-7 rounded text-xs font-medium ${
                      pageNum === currentPage
                        ? 'bg-brand-600 text-white'
                        : 'text-surface-600 hover:bg-surface-200/50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded hover:bg-surface-200/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={14} className="text-surface-600" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Detail Panel */}
      <AnimatePresence>
        {selectedRecord && (
          <motion.aside
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="w-96 border-l border-surface-300/50 bg-surface-50 overflow-y-auto shrink-0"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-surface-800">Candidate Details</h2>
                <button onClick={() => setSelectedRecord(null)} className="p-1 hover:bg-surface-200/50 rounded">
                  <X size={14} className="text-surface-500" />
                </button>
              </div>

              {/* Profile */}
              <div className="mb-4">
                <h3 className="text-lg font-bold text-surface-900">{selectedRecord.profile?.anonymized_name}</h3>
                <p className="text-xs text-surface-600 mb-2">{selectedRecord.profile?.headline}</p>
                <div className="flex flex-wrap gap-1">
                  {selectedRecord.redrob_signals?.open_to_work_flag && <Badge variant="success">Open to Work</Badge>}
                  {selectedRecord.redrob_signals?.verified_email && <Badge variant="info">Email Verified</Badge>}
                  {selectedRecord.redrob_signals?.verified_phone && <Badge variant="info">Phone Verified</Badge>}
                </div>
              </div>

              {/* Current Role */}
              <div className="mb-4 p-3 bg-surface-100/50 rounded-lg">
                <div className="text-xs font-semibold text-surface-700 mb-1">Current Position</div>
                <div className="text-sm text-surface-800">{selectedRecord.profile?.current_title}</div>
                <div className="text-xs text-surface-600">{selectedRecord.profile?.current_company}</div>
                <div className="flex items-center gap-2 mt-2 text-[10px] text-surface-500">
                  <span>{selectedRecord.profile?.current_industry}</span>
                  <span>•</span>
                  <span>{selectedRecord.profile?.current_company_size}</span>
                </div>
              </div>

              {/* Location */}
              <div className="mb-4 p-3 bg-surface-100/50 rounded-lg">
                <div className="text-xs font-semibold text-surface-700 mb-1">Location</div>
                <div className="text-sm text-surface-800 flex items-center gap-1">
                  <MapPin size={12} className="text-surface-500" />
                  {selectedRecord.profile?.location}, {selectedRecord.profile?.country}
                </div>
                <div className="flex items-center gap-2 mt-1 text-[10px] text-surface-500">
                  <span>Work mode: {selectedRecord.redrob_signals?.preferred_work_mode || 'N/A'}</span>
                  {selectedRecord.redrob_signals?.willing_to_relocate && <Badge variant="success">Will Relocate</Badge>}
                </div>
              </div>

              {/* Career History */}
              <div className="mb-4">
                <div className="text-xs font-semibold text-surface-700 mb-2 flex items-center gap-1">
                  <Briefcase size={12} />
                  Career History ({selectedRecord.career_history?.length || 0})
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {selectedRecord.career_history?.map((job, i) => (
                    <div key={i} className="p-2 bg-surface-100/50 rounded-lg">
                      <div className="text-xs font-medium text-surface-800">{job.title}</div>
                      <div className="text-[10px] text-surface-600">{job.company}</div>
                      <div className="text-[9px] text-surface-500">{job.start_date} - {job.end_date || 'Present'} • {job.duration_months}mo</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="mb-4">
                <div className="text-xs font-semibold text-surface-700 mb-2 flex items-center gap-1">
                  <GraduationCap size={12} />
                  Education
                </div>
                <div className="space-y-2">
                  {selectedRecord.education?.map((edu, i) => (
                    <div key={i} className="p-2 bg-surface-100/50 rounded-lg">
                      <div className="text-xs font-medium text-surface-800">{edu.degree} in {edu.field_of_study}</div>
                      <div className="text-[10px] text-surface-600">{edu.institution}</div>
                      <Badge variant={edu.tier === 'tier_1' ? 'success' : edu.tier === 'tier_2' ? 'info' : 'default'}>
                        {edu.tier?.replace('_', ' ')}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="mb-4">
                <div className="text-xs font-semibold text-surface-700 mb-2">
                  Skills ({selectedRecord.skills?.length || 0})
                </div>
                <div className="flex flex-wrap gap-1">
                  {selectedRecord.skills?.map((skill, i) => (
                    <Badge
                      key={i}
                      variant={skill.proficiency === 'advanced' ? 'success' : skill.proficiency === 'intermediate' ? 'info' : 'default'}
                    >
                      {skill.name} ({skill.endorsements})
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Signals */}
              <div className="mb-4">
                <div className="text-xs font-semibold text-surface-700 mb-2 flex items-center gap-1">
                  <BarChart3 size={12} />
                  Redrob Signals
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Profile Score', value: `${((selectedRecord.redrob_signals?.profile_completeness_score || 0) * 100).toFixed(0)}%` },
                    { label: 'Notice Period', value: `${selectedRecord.redrob_signals?.notice_period_days || 0}d` },
                    { label: 'Response Rate', value: `${((selectedRecord.redrob_signals?.recruiter_response_rate || 0) * 100).toFixed(0)}%` },
                    { label: 'GitHub Score', value: `${((selectedRecord.redrob_signals?.github_activity_score || 0) * 100).toFixed(0)}%` },
                    { label: 'Connections', value: selectedRecord.redrob_signals?.connection_count?.toLocaleString() || '0' },
                    { label: 'Endorsements', value: selectedRecord.redrob_signals?.endorsements_received?.toLocaleString() || '0' },
                  ].map((item, i) => (
                    <div key={i} className="p-2 bg-surface-100/50 rounded">
                      <div className="text-[9px] text-surface-500">{item.label}</div>
                      <div className="text-xs font-semibold text-surface-800">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Salary */}
              {selectedRecord.redrob_signals?.expected_salary_range_inr_lpa && (
                <div className="p-3 bg-accent-amber/10 border border-accent-amber/20 rounded-lg">
                  <div className="text-[10px] text-accent-amber font-semibold">Expected Salary (INR LPA)</div>
                  <div className="text-sm font-bold text-surface-800">
                    ₹{selectedRecord.redrob_signals.expected_salary_range_inr_lpa.min?.toFixed(1) || '0'} - ₹{selectedRecord.redrob_signals.expected_salary_range_inr_lpa.max?.toFixed(1) || '0'} LPA
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
