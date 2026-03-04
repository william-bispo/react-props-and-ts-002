import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import type React from 'react';

// ─── TypeScript Badge ─────────────────────────────────────────────────────────

interface TsBadgeProps {
  label: string;
}

export function TsBadge({ label }: TsBadgeProps) {
  return (
    <span className='inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-mono font-medium bg-violet-500/15 text-violet-400 border border-violet-500/20'>
      {label}
    </span>
  );
}

// ─── Section Card ─────────────────────────────────────────────────────────────

interface SectionCardProps {
  title: string;
  description: string;
  badges?: string[];
  demoSlot: ReactNode;
  codeSlot: ReactNode;
  className?: string;
}

export function SectionCard({
  title,
  description,
  badges = [],
  demoSlot,
  codeSlot,
  className,
}: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={cn('space-y-5', className)}
    >
      {/* Header */}
      <div className='space-y-2'>
        <h2 className='text-2xl font-bold text-zinc-50'>{title}</h2>
        <p className='text-zinc-400 leading-relaxed max-w-2xl'>{description}</p>
        {badges.length > 0 && (
          <div className='flex flex-wrap gap-2 pt-1'>
            {badges.map(b => (
              <TsBadge key={b} label={b} />
            ))}
          </div>
        )}
      </div>

      {/* Content grid */}
      <div className='grid grid-cols-1 xl:grid-cols-2 gap-4'>
        {/* Demo panel */}
        <div className='rounded-xl border border-zinc-700 bg-zinc-900/50 overflow-hidden'>
          <div className='flex items-center gap-2 px-4 py-2.5 bg-zinc-800/60 border-b border-zinc-700'>
            <span className='w-2 h-2 rounded-full bg-violet-500' />
            <span className='text-xs font-medium text-zinc-400 uppercase tracking-wider'>
              Live Demo
            </span>
          </div>
          <div className='p-5'>{demoSlot}</div>
        </div>

        {/* Code panel */}
        <div>{codeSlot}</div>
      </div>
    </motion.div>
  );
}

// ─── Demo Label ───────────────────────────────────────────────────────────────

interface DemoLabelProps {
  children: ReactNode;
}

export function DemoLabel({ children }: DemoLabelProps) {
  return (
    <p className='text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1.5'>
      {children}
    </p>
  );
}

// ─── Demo Control Row ─────────────────────────────────────────────────────────

interface DemoControlProps {
  label: string;
  children: ReactNode;
}

export function ControlRow({ label, children }: DemoControlProps) {
  return (
    <div className='flex items-center justify-between gap-4'>
      <span className='text-sm text-zinc-400 min-w-0 shrink-0'>{label}</span>
      <div className='min-w-0'>{children}</div>
    </div>
  );
}

// ─── Demo Input ───────────────────────────────────────────────────────────────

interface DemoInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export function DemoInput({ className, ...rest }: DemoInputProps) {
  return (
    <input
      className={cn(
        'bg-zinc-800 border border-zinc-600 rounded-lg px-3 py-1.5 text-sm text-zinc-100',
        'focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50',
        'placeholder:text-zinc-500 transition-colors w-full',
        className,
      )}
      {...rest}
    />
  );
}

// ─── Demo Select ─────────────────────────────────────────────────────────────

interface DemoSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[];
  className?: string;
}

export function DemoSelect({ options, className, ...rest }: DemoSelectProps) {
  return (
    <select
      className={cn(
        'bg-zinc-800 border border-zinc-600 rounded-lg px-3 py-1.5 text-sm text-zinc-100',
        'focus:outline-none focus:border-violet-500 cursor-pointer',
        className,
      )}
      {...rest}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

// ─── Toggle ───────────────────────────────────────────────────────────────────

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <label
      htmlFor=''
      className='flex items-center gap-2 cursor-pointer select-none'
    >
      <button
        role='switch'
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative w-9 h-5 rounded-full transition-colors duration-200',
          checked ? 'bg-violet-500' : 'bg-zinc-600',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200',
            checked && 'translate-x-4',
          )}
        />
      </button>
      {label && <span className='text-sm text-zinc-300'>{label}</span>}
    </label>
  );
}

// ─── Divider ─────────────────────────────────────────────────────────────────

export function DemoDivider() {
  return <div className='border-t border-zinc-700 my-4' />;
}
