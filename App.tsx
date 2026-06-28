import type { ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { AppProvider, useApp } from './store/AppContext';
import { AuthProvider, useAuth } from './store/AuthContext';
import Auth from './pages/Auth';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { JobIntelligence } from './pages/JobIntelligence';
import { Rankings } from './pages/Rankings';
import { CandidateDetail } from './pages/CandidateDetail';
import { Comparison } from './pages/Comparison';
import { HiddenTalent } from './pages/HiddenTalent';
import { RecruiterInterest } from './pages/RecruiterInterest';
import { HiringReadiness } from './pages/HiringReadiness';
import { Honeypot } from './pages/Honeypot';
import { Copilot } from './pages/Copilot';
import { Explainability } from './pages/Explainability';
import { DataExtraction } from './pages/DataExtraction';

function AppContent() {
  const { currentPage } = useApp();

  const pages: Record<string, ReactNode> = {
    'dashboard': <Dashboard />,
    'job-intelligence': <JobIntelligence />,
    'rankings': <Rankings />,
    'candidate-detail': <CandidateDetail />,
    'comparison': <Comparison />,
    'hidden-talent': <HiddenTalent />,
    'recruiter-interest': <RecruiterInterest />,
    'hiring-readiness': <HiringReadiness />,
    'honeypot': <Honeypot />,
    'copilot': <Copilot />,
    'explainability': <Explainability />,
    'data-extraction': <DataExtraction />,
  };

  return (
    <Layout>
      {pages[currentPage] || <Dashboard />}
    </Layout>
  );
}

function Gate() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-0 flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-accent-cyan animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  );
}
