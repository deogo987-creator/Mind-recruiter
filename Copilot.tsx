import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../store/AppContext';
import { PageHeader } from '../components/ui';
import { MessageSquare, Send, Bot, User, Sparkles, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const suggestedQueries = [
  'Who are the strongest AI engineers?',
  'Show me hidden gems that ATS would miss',
  'Which candidates are most likely to join quickly?',
  'Why is the top candidate ranked #1?',
  'Show candidates with the highest trust scores',
  'Compare the top 3 candidates',
  'Explain how the scoring engine works',
  "What's the difference between hiring readiness and career momentum?",
];

export function Copilot() {
  const { scores, candidates, hasAnalyzed, jobDescription } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content:
        "👋 I'm RecruiterMind Copilot — a general-purpose AI assistant with full visibility into your candidate pool and rankings. Ask me about your candidates, or anything else — I'm not limited to canned recruiting answers."
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  async function handleSend(query?: string) {
    const text = query ?? input;
    if (!text.trim() || isThinking) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    const historyForApi = messages
      .filter((m) => m.id !== '0')
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);
    setErrorMsg(null);

    const sortedByScore = [...scores].sort((a, b) => b.finalScore - a.finalScore);
    const topCandidates = sortedByScore.slice(0, 10).map((s) => {
      const c = candidates.find((c) => c.id === s.candidateId);
      return {
        name: c?.name,
        title: c?.currentTitle,
        company: c?.currentCompany,
        finalScore: s.finalScore,
        isHiddenTalent: s.isHiddenTalent,
        honeypotProbability: s.honeypotProbability,
        whyRanked: s.whyRanked,
      };
    });

    try {
      const { data, error } = await supabase.functions.invoke('copilot-chat', {
        body: {
          message: text,
          history: historyForApi,
          context: {
            jobTitle: hasAnalyzed ? jobDescription.slice(0, 200) : undefined,
            candidateCount: candidates.length,
            topCandidates,
          },
        },
      });

      if (error) throw new Error(error.message);
      if (data?.error) throw new Error(data.error);

      const assistantMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: data.reply };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong talking to the Copilot.');
    } finally {
      setIsThinking(false);
    }
  }

  return (
    <div className="p-6 max-w-[1000px] mx-auto flex flex-col" style={{ height: 'calc(100vh - 0px)' }}>
      <PageHeader
        title="Recruiter Copilot"
        subtitle="Ask anything about candidates, rankings, and AI decisions"
        icon={<MessageSquare size={20} />}
      />

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-4 px-1">
        {messages.map(msg => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-lg bg-brand-600/20 border border-brand-500/20 flex items-center justify-center shrink-0">
                <Bot size={14} className="text-brand-400" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-xl px-4 py-3 ${
              msg.role === 'user'
                ? 'bg-brand-600 text-white'
                : 'glass'
            }`}>
              <div className={`text-sm whitespace-pre-wrap leading-relaxed ${
                msg.role === 'user' ? 'text-white' : 'text-surface-700'
              }`}>
                {msg.content.split('**').map((part, i) =>
                  i % 2 === 1 ? <strong key={i} className="font-semibold">{part}</strong> : <span key={i}>{part}</span>
                )}
              </div>
            </div>
            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-surface-200/50 border border-surface-300/50 flex items-center justify-center shrink-0">
                <User size={14} className="text-surface-600" />
              </div>
            )}
          </motion.div>
        ))}
        {isThinking && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-600/20 border border-brand-500/20 flex items-center justify-center shrink-0">
              <Bot size={14} className="text-brand-400" />
            </div>
            <div className="glass rounded-xl px-4 py-3 flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-surface-500"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </motion.div>
        )}
        {errorMsg && (
          <div className="flex items-start gap-2 text-xs text-accent-rose bg-accent-rose/10 border border-accent-rose/30 rounded-lg px-3 py-2">
            <AlertCircle size={14} className="mt-0.5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested Queries */}
      {messages.length <= 2 && (
        <div className="mb-3">
          <div className="text-[10px] text-surface-500 mb-2 flex items-center gap-1">
            <Sparkles size={10} />
            Suggested queries
          </div>
          <div className="flex flex-wrap gap-1.5">
            {suggestedQueries.map((query, i) => (
              <button
                key={i}
                onClick={() => handleSend(query)}
                className="px-2.5 py-1 rounded-full text-[10px] text-surface-600 bg-surface-100 border border-surface-300/50 hover:bg-surface-200/50 hover:text-surface-800 transition-colors"
              >
                {query}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          disabled={isThinking}
          placeholder="Ask about candidates, rankings, or anything else..."
          className="flex-1 px-4 py-3 bg-surface-100 border border-surface-300/50 rounded-xl text-sm text-surface-800 placeholder-surface-500 focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20 disabled:opacity-60"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleSend()}
          disabled={isThinking}
          className="px-4 py-3 bg-brand-600 text-white rounded-xl hover:bg-brand-500 transition-colors disabled:opacity-50"
        >
          <Send size={16} />
        </motion.button>
      </div>
    </div>
  );
}
