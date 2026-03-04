/**
 * CONCEPT: Callback Props
 * Callbacks are function props - they let child components communicate back up
 * to parents. TypeScript gives you precise types for every event handler.
 */

import { AnimatePresence, motion } from 'framer-motion';
import React, { useState } from 'react';
import {
  ControlRow,
  DemoDivider,
  DemoInput,
  DemoLabel,
  SectionCard,
} from '../ui/SectionCard';
import { Minus, Plus, RotateCcw, Terminal } from 'lucide-react';
import { cn } from '../../lib/utils';
import { CodeBlock } from '../ui/CodeBlock';

// ─── Event log entry type ─────────────────────────────────────────────────────

interface LogEntry {
  id: number;
  message: string;
  ts: string;
}

// ─── Counter with callback props ──────────────────────────────────────────────

interface CounterProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  // Callback prop types - parentheses show the function signature
  onIncrement: () => void; // no argd, no return value
  onDecrement: () => void;
  onChange: (value: number) => void; // receives the new value
  onReset?: () => void; // optional callback
}

function Counter({
  value,
  min = 0,
  max = 10,
  step = 1,
  onIncrement,
  onDecrement,
  onChange,
  onReset,
}: CounterProps) {
  const atMin = value <= min;
  const atMax = value >= max;

  return (
    <div className='rounded-xl border border-zinc-700 bg-zinc-800 p-4 space-y-4'>
      {/* Display */}
      <div className='flex items-center justify-center'>
        <motion.span
          key={value}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className='text-5xl font-bold font-mono text-zinc-50 w-24 text-center'
        >
          {value}
        </motion.span>
      </div>

      {/* Controls */}
      <div className='flex items-center justify-center gap-3'>
        <button
          onClick={onDecrement}
          disabled={atMin}
          className='w-10 h-10 rounded-xl bg-zinc-700 hover:bg-zinc-600 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors text-zinc-200'
        >
          <Minus size={16} />
        </button>

        <input
          type='range'
          min={min}
          max={max}
          step={step}
          value={value}
          // React.ChangeEvent<HTMLInputElement> - the full event handler type
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            onChange(Number(e.target.value))
          }
          className='w-32 accent-violet-500'
        />

        <button
          onClick={onIncrement}
          disabled={atMax}
          className='w-10 h-10 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors text-white'
        >
          <Plus size={16} />
        </button>
      </div>

      {onReset && (
        <div className='flex justify-center'>
          <button
            onClick={onReset}
            className='flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors'
          >
            <RotateCcw size={11} />
            Reset
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Input with typed event handler ──────────────────────────────────────────

interface SearchInputProps {
  // React provides handler types for every element + event combo:
  onChange: React.ChangeEventHandler<HTMLInputElement>; // same as (e: React.ChangeEvent<HTMLInputElement>) => void
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  placeholder?: string;
}

function SearchInput({ onChange, onKeyDown, placeholder }: SearchInputProps) {
  return (
    <DemoInput
      placeholder={placeholder ?? 'Type to fire onChange...'}
      onChange={onChange}
      onKeyDown={onKeyDown}
    />
  );
}

// ─── Demo ─────────────────────────────────────────────────────────────────────

const CODE = `interface CounterProps {
  value: number;
  // Simple callback — no args, no return:
  onIncrement: () => void;
  onDecrement: () => void;
  // Callback with a typed argument:
  onChange: (value: number) => void;
  onReset?: () => void; // optional
}

function Counter({ value, onIncrement, onDecrement, onChange }: CounterProps) {
  return (
    <div>
      <button onClick={onDecrement}>-</button>
      <span>{value}</span>
      <button onClick={onIncrement}>+</button>
      <input
        type="range"
        value={value}
        // React ships precise event-handler types:
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange(Number(e.target.value))
        }
      />
    </div>
  );
}

// Shorthand types React ships for you:
type BtnClick = React.MouseEventHandler<HTMLButtonElement>;
type InputChange = React.ChangeEventHandler<HTMLInputElement>;
type KeyDown = React.KeyboardEventHandler<HTMLInputElement>;

// Parent passes handlers as props:
<Counter
  value={count}
  onIncrement={() => setCount(c => c + 1)}
  onDecrement={() => setCount(c => c - 1)}
  onChange={(v) => setCount(v)}
/>`;

let nextId = 0;

export default function CallbackPropsDemo() {
  const [count, setCount] = useState(5);
  const [log, setLog] = useState<LogEntry[]>([]);

  function addLog(msg: string) {
    const now = new Date().toLocaleTimeString();
    setLog(prev =>
      [{ id: nextId++, message: msg, ts: now }, ...prev].slice(0, 6),
    );
  }

  return (
    <SectionCard
      title='Callback Props'
      description="Callback Props are functions passed down to children so they can notify the parent of events. TypeScript gives you precise types - from simple () => void to React's built-in event handler types."
      badges={[
        '() => void',
        '(value: T) => void',
        'React.ChangeEventHandler',
        'React.MouseEventHandler',
      ]}
      demoSlot={
        <div className='space-y-4'>
          <Counter
            value={count}
            min={0}
            max={10}
            onIncrement={() => {
              setCount(c => Math.min(10, c + 1));
              addLog('onIncrement() called');
            }}
            onDecrement={() => {
              setCount(c => Math.max(0, c - 1));
              addLog('onDecrement() called');
            }}
            onChange={v => {
              setCount(v);
              addLog(`onChange(${v}) called`);
            }}
            onReset={() => {
              setCount(5);
              addLog('onReset() called');
            }}
          />

          <DemoDivider />
          <DemoLabel>SearchInput - typed onChange + onKeyDown</DemoLabel>
          <ControlRow label='onChange / onKeyDown'>
            <SearchInput
              onChange={e => addLog(`onChange("${e.target.value}")`)}
              onKeyDown={e =>
                e.key === 'Enter' && addLog(`onKeyDown(key: "${e.key}")`)
              }
            />
          </ControlRow>

          <DemoDivider />
          <div className='rounded-xl border border-zinc-700 bg-zinc-900 overflow-hidden'>
            <div className='flex items-center gap-2 px-3 py-2 border-b border-zinc-700 bg-zinc-800/60'>
              <Terminal size={12} className='text-zinc-500' />
              <span className='text-xs text-zinc-500'>Event log</span>
            </div>
            <div className='p-3 space-y-1 min-h-20'>
              <AnimatePresence initial={false}>
                {log.length === 0 && (
                  <p className='text-xs text-zinc-600 italic'>
                    Interact above to see callbacks fire...
                  </p>
                )}
                {log.map(entry => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 1 }}
                    className='flex items-center gap-2 font-mono'
                  >
                    <span className='text-zinc-600'>{entry.ts}</span>
                    <span className={cn('text-violet-400')}>
                      {entry.message}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      }
      codeSlot={<CodeBlock code={CODE} />}
    />
  );
}
