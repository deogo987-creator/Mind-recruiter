import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export function ScoreRing({
  score,
  size = 56,
  strokeWidth = 4,
  color,
  label,
  className = ''
}: {
  score: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
  className?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (color) return color;
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#6366f1';
    if (score >= 40) return '#f59e0b';
    return '#f43f5e';
  };

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(63, 63, 70, 0.4)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={getColor()}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold" style={{ color: getColor() }}>
          {score}
        </span>
      </div>
      {label && <span className="text-[10px] text-surface-600 mt-1 text-center">{label}</span>}
    </div>
  );
}

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = 'brand'
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  trend?: string;
  color?: string;
}) {
  const colorClasses: Record<string, string> = {
    brand: 'from-brand-600/10 to-brand-500/5 border-brand-500/20',
    cyan: 'from-accent-cyan/10 to-accent-cyan/5 border-accent-cyan/20',
    emerald: 'from-accent-emerald/10 to-accent-emerald/5 border-accent-emerald/20',
    amber: 'from-accent-amber/10 to-accent-amber/5 border-accent-amber/20',
    rose: 'from-accent-rose/10 to-accent-rose/5 border-accent-rose/20',
    violet: 'from-accent-violet/10 to-accent-violet/5 border-accent-violet/20'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`bg-gradient-to-br ${colorClasses[color] || colorClasses.brand} rounded-xl border p-4`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs text-surface-600 font-medium uppercase tracking-wide">{title}</span>
        {icon && <span className="text-surface-500">{icon}</span>}
      </div>
      <div className="text-2xl font-bold text-surface-900">{value}</div>
      <div className="flex items-center gap-2 mt-1">
        {subtitle && <span className="text-xs text-surface-600">{subtitle}</span>}
        {trend && <span className="text-xs text-accent-emerald font-medium">{trend}</span>}
      </div>
    </motion.div>
  );
}

export function Badge({
  children,
  variant = 'default',
  className = ''
}: {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple';
  className?: string;
}) {
  const variants: Record<string, string> = {
    default: 'bg-surface-300/50 text-surface-700',
    success: 'bg-accent-emerald/15 text-accent-emerald border border-accent-emerald/20',
    warning: 'bg-accent-amber/15 text-accent-amber border border-accent-amber/20',
    danger: 'bg-accent-rose/15 text-accent-rose border border-accent-rose/20',
    info: 'bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/20',
    purple: 'bg-accent-violet/15 text-accent-violet border border-accent-violet/20'
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

export function ProgressBar({
  value,
  max = 100,
  color,
  height = 6,
  showLabel = false,
  className = ''
}: {
  value: number;
  max?: number;
  color?: string;
  height?: number;
  showLabel?: boolean;
  className?: string;
}) {
  const percentage = Math.min(100, (value / max) * 100);
  const barColor = color || (percentage >= 80 ? '#10b981' : percentage >= 60 ? '#6366f1' : percentage >= 40 ? '#f59e0b' : '#f43f5e');

  return (
    <div className={`w-full ${className}`}>
      <div className="bg-surface-300/40 rounded-full overflow-hidden" style={{ height }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="h-full rounded-full"
          style={{ backgroundColor: barColor }}
        />
      </div>
      {showLabel && (
        <span className="text-[10px] text-surface-600 mt-1 block text-right">{Math.round(percentage)}%</span>
      )}
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  icon,
  action
}: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600/20 to-accent-cyan/20 border border-brand-500/20 flex items-center justify-center text-brand-400">
            {icon}
          </div>
        )}
        <div>
          <h1 className="text-xl font-bold text-surface-900">{title}</h1>
          {subtitle && <p className="text-sm text-surface-600 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  icon,
  action
}: {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      {icon && (
        <div className="w-16 h-16 rounded-2xl bg-surface-200/50 border border-surface-300/50 flex items-center justify-center text-surface-500 mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-surface-800 mb-2">{title}</h3>
      <p className="text-sm text-surface-600 max-w-md mb-6">{description}</p>
      {action}
    </div>
  );
}
