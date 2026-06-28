import { motion, AnimatePresence } from 'framer-motion';
import { useApp, type Page } from '../store/AppContext';
import { useAuth } from '../store/AuthContext';
import {
  LayoutDashboard, Brain, Users, Search, GitCompare, Eye,
  Clock, Shield, MessageSquare, Lightbulb, ChevronLeft,
  ChevronRight, Sparkles, Zap, Database, LogOut
} from 'lucide-react';
import { useState, type ReactNode } from 'react';

const navItems: { id: Page; label: string; icon: ReactNode; section?: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} />, section: 'Overview' },
  { id: 'job-intelligence', label: 'Job Intelligence', icon: <Brain size={18} /> },
  { id: 'rankings', label: 'Candidate Rankings', icon: <Users size={18} />, section: 'Discovery' },
  { id: 'hidden-talent', label: 'Hidden Talent', icon: <Search size={18} /> },
  { id: 'comparison', label: 'Compare', icon: <GitCompare size={18} /> },
  { id: 'recruiter-interest', label: 'Recruiter Interest', icon: <Eye size={18} />, section: 'Analytics' },
  { id: 'hiring-readiness', label: 'Hiring Readiness', icon: <Clock size={18} /> },
  { id: 'honeypot', label: 'Honeypot Detection', icon: <Shield size={18} /> },
  { id: 'explainability', label: 'Explainability', icon: <Lightbulb size={18} />, section: 'AI' },
  { id: 'copilot', label: 'Recruiter Copilot', icon: <MessageSquare size={18} /> },
  { id: 'data-extraction', label: 'Data Extractor', icon: <Database size={18} />, section: 'Tools' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { currentPage, navigate, hasAnalyzed } = useApp();
  const { user, signOut } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-surface-0">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 68 : 260 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="flex flex-col border-r border-surface-300/50 bg-surface-50 relative z-20 shrink-0"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-16 border-b border-surface-300/50">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-cyan flex items-center justify-center shrink-0">
            <Sparkles size={16} className="text-white" />
          </div>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="text-sm font-bold text-surface-900 whitespace-nowrap">RecruiterMind</div>
              <div className="text-[10px] text-brand-400 font-medium whitespace-nowrap">AI ELITE X</div>
            </motion.div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          {navItems.map((item, i) => {
            const isActive = currentPage === item.id;
            const isDisabled = !hasAnalyzed && item.id !== 'dashboard' && item.id !== 'job-intelligence' && item.id !== 'data-extraction';

            return (
              <div key={item.id}>
                {item.section && !collapsed && (
                  <div className="text-[10px] uppercase tracking-wider text-surface-500 font-semibold px-3 mt-4 mb-2">
                    {item.section}
                  </div>
                )}
                {item.section && collapsed && i > 0 && (
                  <div className="border-t border-surface-300/30 my-2 mx-2" />
                )}
                <button
                  onClick={() => !isDisabled && navigate(item.id)}
                  disabled={isDisabled}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium
                    transition-all duration-150 mb-0.5 group relative
                    ${isActive
                      ? 'bg-brand-600/20 text-brand-400 shadow-sm'
                      : isDisabled
                        ? 'text-surface-500/50 cursor-not-allowed'
                        : 'text-surface-600 hover:text-surface-800 hover:bg-surface-200/50'
                    }
                  `}
                >
                  <span className={`shrink-0 ${isActive ? 'text-brand-400' : ''}`}>
                    {item.icon}
                  </span>
                  {!collapsed && (
                    <span className="whitespace-nowrap overflow-hidden text-ellipsis">
                      {item.label}
                    </span>
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-brand-500"
                    />
                  )}
                </button>
              </div>
            );
          })}
        </nav>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-surface-200 border border-surface-300 flex items-center justify-center text-surface-600 hover:text-surface-800 hover:bg-surface-300 transition-colors z-10"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>

        {/* Bottom section */}
        <div className="p-3 border-t border-surface-300/50 space-y-2">
          {!collapsed && (
            <div className="bg-gradient-to-br from-brand-600/10 to-accent-cyan/10 rounded-lg p-3 border border-brand-500/20">
              <div className="flex items-center gap-2 mb-1">
                <Zap size={14} className="text-brand-400" />
                <span className="text-xs font-semibold text-brand-300">AI Powered</span>
              </div>
              <p className="text-[10px] text-surface-600 leading-relaxed">
                Beyond keywords. Understanding people, not matching strings.
              </p>
            </div>
          )}
          <button
            onClick={() => signOut()}
            title={user?.email ?? 'Sign out'}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-surface-600 hover:text-accent-rose hover:bg-accent-rose/10 transition-colors"
          >
            <LogOut size={16} className="shrink-0" />
            {!collapsed && (
              <span className="whitespace-nowrap overflow-hidden text-ellipsis text-left flex-1">
                {user?.email ?? 'Sign out'}
              </span>
            )}
          </button>
        </div>
      </motion.aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="min-h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
