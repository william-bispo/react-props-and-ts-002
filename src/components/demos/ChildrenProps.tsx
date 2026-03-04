/**
 * CONCEPT: Children Props
 * `children` is a special prop for content nested inside a JSX tag.
 * TypeScript types for children: React.ReactNode (anything renderable),
 * React.ReactElement (a JSX element specifically), string, number.
 * React.PropsWithChildren<T> is a shorthand that adds children to your props type.
 */

import { useState, type ReactNode } from 'react';
import { DemoDivider, DemoLabel, SectionCard } from '../ui/SectionCard';
import { cn } from '../../lib/utils';
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { motion } from 'framer-motion';
import { CodeBlock } from '../ui/CodeBlock';

// ─── Example 1: Card with children (explicit type) ────────────────────────────

interface CardProps {
  title: string;
  children: ReactNode; // explicit children type
  footer?: ReactNode; // ReactNode for optional slot too
}

function Card({ title, children, footer }: CardProps) {
  return (
    <div className='rounded-xl border border-zinc-700 bg-zinc-800 overflow-hidden'>
      <div className='px-4 py-3 border-b border-zinc-700 font-medium text-zinc-200 text-sm'>
        {title}
      </div>
      <div className='p-4 mask-x-to-zinc-300 text-sm'>{children}</div>
      {footer && (
        <div className='px-4 py-2.5 border-t border-zinc-700 bg-zinc-800/50 text-xs text-zinc-500'>
          {footer}
        </div>
      )}
    </div>
  );
}

// ─── Example 2: PropsWithChildren shorthand ───────────────────────────────────

// React.PropsWithChildren<T> adds `children?: ReactNode` to your type
interface BadgeProps {
  color?: 'violet' | 'green' | 'amber' | 'red';
}

// Using React.PropsWithChildren to inject children into the interface
type BadgeWithChildrenProps = React.PropsWithChildren<BadgeProps>;

const BADGE_COLORS: Record<NonNullable<BadgeProps['color']>, string> = {
  violet: 'bg-violet-500/15 text-violet-400 border-violet-500/25',
  green: 'bg-green-500/15 text-green-400 border-green-500/25',
  amber: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  red: 'bg-red-500/15 text-red-400 border-red-500/25',
};

function Badge({ children, color = 'violet' }: BadgeWithChildrenProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border',
        BADGE_COLORS[color],
      )}
    >
      {children}
    </span>
  );
}

// ─── Example 3: Alert with icon children ─────────────────────────────────────

interface AlertProps {
  type: 'info' | 'success' | 'warning';
  children: ReactNode;
  onClose?: () => void;
}

const ALERT_STYLES = {
  info: {
    wrapper: 'border-blue-500/25 bg-blue-500/10',
    icon: <Info size={15} className='text-blue-400 shrink-0 mt-0.5' />,
  },
  success: {
    wrapper: 'border-green-500/25 bg-green-500/10',
    icon: <CheckCircle size={15} className='text-green-400 shrink-0 mt-0.5' />,
  },
  warning: {
    wrapper: 'border-amger-500/25 bg-amber-500/10',
    icon: <AlertCircle size={15} className='text-amber-400 shrink-0 mt-0.5' />,
  },
};

function Alert({ type, children, onClose }: AlertProps) {
  const { wrapper, icon } = ALERT_STYLES[type];

  return (
    <div
      className={cn(
        'flex items-start gap-2.5 rounded-xl border p-3 text-sm text-zinc-200',
        wrapper,
      )}
    >
      {icon}
      <div className='flex-1'>{children}</div>
      {onClose && (
        <button
          onClick={onClose}
          className='text-zinc-400 hover:text-zinc-200 mt-0.5'
        >
          <X size={13} />
        </button>
      )}
    </div>
  );
}

// ─── Demo ─────────────────────────────────────────────────────────────────────

const CODE = `import type { ReactNode } from "react";

// 1. Explicit children: ReactNode
interface CardProps {
  title: string;
  children: ReactNode;  // anything React can render
  footer?: ReactNode;   // optional slot
}

function Card({ title, children, footer }: CardProps) {
  return (
    <div>
      <h3>{title}</h3>
      <div>{children}</div>        {/* ← render children here */}
      {footer && <footer>{footer}</footer>}
    </div>
  );
}

// 2. PropsWithChildren<T> shorthand
// Adds children?: ReactNode automatically
type BadgeProps = React.PropsWithChildren<{
  color?: "violet" | "green" | "amber";
}>;

function Badge({ children, color = "violet" }: BadgeProps) {
  return <span className={colorClass[color]}>{children}</span>;
}

// Usage: content goes BETWEEN the tags
<Card title="My Card">
  <p>This becomes the children prop</p>
  <Badge color="green">Active</Badge>
</Card>`;

export default function ChildrenPropsDemo() {
  const [showAlert, setShowAlert] = useState(true);
  const [alertType, setAlertType] = useState<AlertProps['type']>('info');

  return (
    <SectionCard
      title={'Children Props'}
      description={
        'Children let you compose components by nesting JSX inside them. ReactNode accepts any renderable value. React.PropsWithChildren<T> is a helper that adds children to your existing props type.'
      }
      badges={['ReactNode', 'PropsWithChildren', 'ReactElement', 'composition']}
      demoSlot={
        <div className='space-y-4'>
          {/* Card with children */}
          <Card
            title='Card with children prop'
            footer={
              <div className='flex gap-2'>
                <Badge color='green'>Active</Badge>
                <Badge color='amber'>Beta</Badge>
                <Badge color='violet'>Pro</Badge>
              </div>
            }
          >
            <p className='text-zinc-300'>
              This paragraph is the{' '}
              <code className='font-mono text-violet-400 bg-violet-500/10 px-1 rounded'>
                children
              </code>{' '}
              prop. You can nest{' '}
              <strong className='text-zinc-100'>any JSX</strong> here.
            </p>
          </Card>

          <DemoDivider />
          <DemoLabel>Alert with switchable children content</DemoLabel>

          <div className='flex gap-2'>
            {(['info', 'success', 'warning'] as const).map(t => (
              <button
                key={t}
                onClick={() => {
                  setAlertType(t);
                  setShowAlert(true);
                }}
                className={cn(
                  'px-3 py-1 rounded-lg text-xs font-medium border transition-colors',
                  alertType === t && showAlert
                    ? 'bg-violet-500/20 text-violet-300 border-violet-500/30'
                    : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-200',
                )}
              >
                {t}
              </button>
            ))}
          </div>

          <AnimatePresence>
            {showAlert && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <Alert type={alertType} onClose={() => setShowAlert(false)}>
                  {alertType === 'info' && 'This is an informational message.'}
                  {alertType === 'success' && (
                    <span>
                      Operational <strong>completed</strong> successfully!
                    </span>
                  )}
                  {alertType === 'warning' &&
                    'Please review before processing.'}
                </Alert>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      }
      codeSlot={<CodeBlock code={CODE} />}
    />
  );
}
